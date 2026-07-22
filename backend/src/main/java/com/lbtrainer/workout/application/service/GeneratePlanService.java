package com.lbtrainer.workout.application.service;

import com.lbtrainer.auth.application.port.outbound.PersonalTrainerRepository;
import com.lbtrainer.auth.domain.PersonalTrainer;
import com.lbtrainer.exercise.application.port.outbound.ExerciseRepository;
import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.Exercise;
import com.lbtrainer.exercise.domain.MuscleGroup;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.util.SecurityUtils;
import com.lbtrainer.workout.application.dto.GeneratePlanRequest;
import com.lbtrainer.workout.application.dto.GeneratePlanResponse;
import com.lbtrainer.workout.application.dto.WorkoutPlanResponse;
import com.lbtrainer.workout.application.port.inbound.GeneratePlanUseCase;
import com.lbtrainer.workout.application.port.outbound.WorkoutPlanRepository;
import com.lbtrainer.workout.domain.DayOfWeek;
import com.lbtrainer.workout.domain.PlanStatus;
import com.lbtrainer.workout.domain.WorkoutDay;
import com.lbtrainer.workout.domain.WorkoutExercise;
import com.lbtrainer.workout.domain.WorkoutPlan;
import com.lbtrainer.workout.infrastructure.ai.AiDay;
import com.lbtrainer.workout.infrastructure.ai.AiExercise;
import com.lbtrainer.workout.infrastructure.ai.AiPlanResult;
import com.lbtrainer.workout.infrastructure.ai.AIClient;
import com.lbtrainer.workout.infrastructure.persistence.mapper.WorkoutPlanMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GeneratePlanService implements GeneratePlanUseCase {

    private final AIClient aiClient;
    private final ExerciseRepository exerciseRepository;
    private final WorkoutPlanRepository workoutPlanRepository;
    private final WorkoutPlanMapper workoutPlanMapper;
    private final PersonalTrainerRepository personalTrainerRepository;

    @Override
    @Transactional
    public GeneratePlanResponse execute(GeneratePlanRequest request) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        PersonalTrainer trainer = personalTrainerRepository.findByUserId(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("PersonalTrainer", "userId", currentUserId));
        UUID trainerId = trainer.getId();

        String prompt = buildPrompt(request);
        AiPlanResult aiResult = aiClient.generatePlan(prompt);

        WorkoutPlan plan = new WorkoutPlan();
        plan.setTrainerId(trainerId);
        plan.setName(aiResult.name());
        plan.setDescription(aiResult.description());
        plan.setStartDate(LocalDate.now());
        plan.setEndDate(LocalDate.now().plusMonths(3));
        plan.setStatus(PlanStatus.ACTIVE);

        List<WorkoutDay> days = new ArrayList<>();
        int dayOrder = 0;
        for (AiDay aiDay : aiResult.days()) {
            WorkoutDay day = new WorkoutDay();
            day.setDayOfWeek(DayOfWeek.valueOf(aiDay.dayOfWeek().toUpperCase()));
            day.setName(aiDay.name());
            day.setOrder(dayOrder++);
            day.setWorkoutPlan(plan);

            List<WorkoutExercise> exercises = new ArrayList<>();
            int exOrder = 0;
            for (AiExercise aiEx : aiDay.exercises()) {
                UUID exerciseId = resolveExerciseId(aiEx, trainerId);
                WorkoutExercise we = new WorkoutExercise();
                we.setExerciseId(exerciseId);
                we.setSets(aiEx.sets());
                we.setReps(aiEx.reps());
                we.setRestTime(aiEx.restTime());
                we.setOrder(exOrder++);
                we.setNotes(aiEx.notes());
                we.setWorkoutDay(day);
                exercises.add(we);
            }
            day.setExercises(exercises);
            days.add(day);
        }
        plan.setDays(days);

        plan = workoutPlanRepository.save(plan);
        WorkoutPlanResponse response = workoutPlanMapper.toResponse(plan);
        populateExerciseNames(response);

        return new GeneratePlanResponse(response, prompt, null);
    }

    private UUID resolveExerciseId(AiExercise aiEx, UUID trainerId) {
        Optional<Exercise> existing = exerciseRepository.findByNameIgnoreCase(aiEx.exerciseName().trim());
        if (existing.isPresent()) {
            return existing.get().getId();
        }

        Exercise newEx = new Exercise();
        newEx.setName(aiEx.exerciseName().trim());
        newEx.setDescription("AI-generated exercise");
        newEx.setMuscleGroup(aiEx.muscleGroup() != null ? aiEx.muscleGroup() : MuscleGroup.FULL_BODY);
        newEx.setEquipment(aiEx.equipment() != null ? aiEx.equipment() : Equipment.BODYWEIGHT);
        newEx.setDifficulty(aiEx.difficulty() != null ? aiEx.difficulty() : DifficultyLevel.INTERMEDIATE);
        newEx.setCustom(true);
        newEx.setCreatedBy(trainerId);
        newEx.setActive(true);
        newEx = exerciseRepository.save(newEx);
        return newEx.getId();
    }

    private void populateExerciseNames(WorkoutPlanResponse response) {
        if (response.getDays() != null) {
            response.getDays().forEach(day -> {
                if (day.getExercises() != null) {
                    day.getExercises().forEach(ex -> {
                        exerciseRepository.findById(ex.getExerciseId())
                                .ifPresent(e -> ex.setExerciseName(e.getName()));
                    });
                }
            });
        }
    }

    private String buildPrompt(GeneratePlanRequest request) {
        List<Exercise> allExercises = exerciseRepository.findAll();
        String exerciseCatalog = allExercises.stream()
                .map(e -> "- " + e.getName() + " (" + e.getMuscleGroup() + ", " + e.getEquipment() + ", " + e.getDifficulty() + ")")
                .collect(Collectors.joining("\n"));

        return String.format("""
                Create a detailed workout plan based on these requirements:
                
                GOAL: %s
                EXPERIENCE LEVEL: %s
                AVAILABLE EQUIPMENT: %s
                LIMITATIONS/INJURIES: %s
                DAYS PER WEEK: %d
                
                Use ONLY exercises from the catalog below. If the user requests an exercise not in the catalog,
                you may suggest it but prefer catalog exercises. For each exercise, include sets, reps, and rest time.
                
                EXERCISE CATALOG:
                %s
                
                Respond with valid JSON in this exact structure (no markdown, no code fences):
                {
                  "name": "Plan name (max 60 chars)",
                  "description": "Brief plan description",
                  "days": [
                    {
                      "dayOfWeek": "MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY|SATURDAY|SUNDAY",
                      "name": "Day name (e.g. Upper Body)",
                      "exercises": [
                        {
                          "exerciseName": "Exact name from catalog",
                          "sets": 4,
                          "reps": 10,
                          "restTime": 90,
                          "notes": "Optional notes",
                          "muscleGroup": "CHEST|BACK|LEGS|SHOULDERS|ARMS|CORE|GLUTES|FULL_BODY|CARDIO",
                          "equipment": "BARBELL|DUMBBELL|KETTLEBELL|MACHINE|CABLE|BODYWEIGHT|BANDS|MEDICINE_BALL|BENCH|SMITH_MACHINE|NONE",
                          "difficulty": "BEGINNER|INTERMEDIATE|ADVANCED"
                        }
                      ]
                    }
                  ]
                }
                """,
                request.goal(),
                request.experienceLevel() != null ? request.experienceLevel() : "intermediate",
                request.availableEquipment() != null ? request.availableEquipment() : "bodyweight",
                request.limitations() != null ? request.limitations() : "none",
                request.daysPerWeek() != null ? request.daysPerWeek() : 3,
                exerciseCatalog
        );
    }
}
