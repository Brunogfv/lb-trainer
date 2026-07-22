package com.lbtrainer.workout.infrastructure.ai;

import com.lbtrainer.exercise.domain.DifficultyLevel;
import com.lbtrainer.exercise.domain.Equipment;
import com.lbtrainer.exercise.domain.MuscleGroup;
import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Component
@ConditionalOnMissingBean(AIClient.class)
public class LocalPlanGenerator implements AIClient {

    private static final Map<String, MuscleGroup> EXERCISE_MUSCLE = Map.ofEntries(
            Map.entry("supino reto", MuscleGroup.CHEST),
            Map.entry("supino inclinado", MuscleGroup.CHEST),
            Map.entry("supino", MuscleGroup.CHEST),
            Map.entry("crucifixo", MuscleGroup.CHEST),
            Map.entry("puxada frontal", MuscleGroup.BACK),
            Map.entry("remada curvada", MuscleGroup.BACK),
            Map.entry("remada unilateral", MuscleGroup.BACK),
            Map.entry("barra fixa", MuscleGroup.BACK),
            Map.entry("puxada alta", MuscleGroup.BACK),
            Map.entry("agachamento", MuscleGroup.LEGS),
            Map.entry("leg press", MuscleGroup.LEGS),
            Map.entry("cadeira extensora", MuscleGroup.LEGS),
            Map.entry("cadeira flexora", MuscleGroup.LEGS),
            Map.entry("stiff", MuscleGroup.LEGS),
            Map.entry("desenvolvimento", MuscleGroup.SHOULDERS),
            Map.entry("elevacao lateral", MuscleGroup.SHOULDERS),
            Map.entry("elevacao frontal", MuscleGroup.SHOULDERS),
            Map.entry("rosca direta", MuscleGroup.ARMS),
            Map.entry("rosca martelo", MuscleGroup.ARMS),
            Map.entry("triceps testa", MuscleGroup.ARMS),
            Map.entry("triceps polia", MuscleGroup.ARMS),
            Map.entry("prancha", MuscleGroup.CORE),
            Map.entry("abdominal", MuscleGroup.CORE),
            Map.entry("elevacao de pernas", MuscleGroup.CORE),
            Map.entry("panturrilha", MuscleGroup.LEGS),
            Map.entry("agachamento bulgaro", MuscleGroup.LEGS),
            Map.entry("passada", MuscleGroup.LEGS),
            Map.entry("voador", MuscleGroup.CHEST)
    );

    private static final Map<String, Equipment> EXERCISE_EQUIPMENT = Map.ofEntries(
            Map.entry("supino", Equipment.BARBELL),
            Map.entry("crucifixo", Equipment.DUMBBELL),
            Map.entry("puxada", Equipment.CABLE),
            Map.entry("remada", Equipment.BARBELL),
            Map.entry("barra fixa", Equipment.BODYWEIGHT),
            Map.entry("agachamento", Equipment.BARBELL),
            Map.entry("leg press", Equipment.MACHINE),
            Map.entry("cadeira", Equipment.MACHINE),
            Map.entry("desenvolvimento", Equipment.DUMBBELL),
            Map.entry("elevacao", Equipment.DUMBBELL),
            Map.entry("rosca", Equipment.DUMBBELL),
            Map.entry("triceps", Equipment.DUMBBELL),
            Map.entry("prancha", Equipment.BODYWEIGHT),
            Map.entry("abdominal", Equipment.BODYWEIGHT),
            Map.entry("panturrilha", Equipment.MACHINE),
            Map.entry("passada", Equipment.DUMBBELL),
            Map.entry("voador", Equipment.MACHINE)
    );

    @Override
    public AiPlanResult generatePlan(String prompt) {
        String goal = extractGoal(prompt);
        int daysPerWeek = extractDays(prompt);
        String level = extractLevel(prompt);

        String planName = switch (goal.toLowerCase()) {
            case "hipertrofia" -> "Plano de Hipertrofia " + daysPerWeek + "x";
            case "emagrecimento" -> "Plano de Emagrecimento " + daysPerWeek + "x";
            case "força" -> "Plano de Força " + daysPerWeek + "x";
            default -> "Plano de Treino " + daysPerWeek + "x";
        };

        List<AiDay> days = generateDays(daysPerWeek, goal, level);
        return new AiPlanResult(planName, "Plano gerado automaticamente para: " + goal + " | Nível: " + level, days);
    }

    private List<AiDay> generateDays(int daysPerWeek, String goal, String level) {
        List<AiDay> days = new ArrayList<>();
        String[] weekDays = {"MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"};
        String[][] splits = getSplit(daysPerWeek);

        for (int i = 0; i < daysPerWeek; i++) {
            String focus = splits[i % splits.length][0];
            String focusPt = splits[i % splits.length][1];
            List<AiExercise> exercises = generateExercisesForFocus(focus, goal, level);
            days.add(new AiDay(weekDays[i], focusPt, exercises));
        }
        return days;
    }

    private String[][] getSplit(int days) {
        return switch (days) {
            case 2 -> new String[][]{{"fullbody", "Full Body"}};
            case 3 -> new String[][]{{"push", "Push"}, {"pull", "Pull"}, {"legs", "Legs"}};
            case 4 -> new String[][]{{"upper", "Upper Body"}, {"lower", "Lower Body"}};
            case 5 -> new String[][]{{"push", "Push"}, {"pull", "Pull"}, {"legs", "Legs"}, {"upper", "Upper Body"}, {"lower", "Lower Body"}};
            default -> new String[][]{{"upper", "Upper Body"}, {"lower", "Lower Body"}};
        };
    }

    private List<AiExercise> generateExercisesForFocus(String focus, String goal, String level) {
        List<AiExercise> exercises = new ArrayList<>();
        int baseSets = level.equals("iniciante") ? 3 : 4;
        int baseReps = goal.equalsIgnoreCase("força") ? 6 : goal.equalsIgnoreCase("hipertrofia") ? 10 : 15;

        String[][] exercisePool = switch (focus) {
            case "push" -> new String[][]{
                    {"Supino Reto", "4", "10", "90"},
                    {"Desenvolvimento", "4", "10", "90"},
                    {"Crucifixo", "3", "12", "60"},
                    {"Elevação Lateral", "3", "15", "60"},
                    {"Tríceps Testa", "3", "12", "60"}
            };
            case "pull" -> new String[][]{
                    {"Puxada Frontal", "4", "10", "90"},
                    {"Remada Curvada", "4", "10", "90"},
                    {"Rosca Direta", "3", "12", "60"},
                    {"Rosca Martelo", "3", "12", "60"},
                    {"Puxada Alta", "3", "12", "60"}
            };
            case "legs" -> new String[][]{
                    {"Agachamento", "4", "10", "120"},
                    {"Leg Press", "4", "12", "90"},
                    {"Cadeira Extensora", "3", "12", "60"},
                    {"Cadeira Flexora", "3", "12", "60"},
                    {"Panturrilha", "4", "15", "60"}
            };
            case "upper" -> new String[][]{
                    {"Supino Reto", "4", "10", "90"},
                    {"Puxada Frontal", "4", "10", "90"},
                    {"Desenvolvimento", "3", "10", "90"},
                    {"Rosca Direta", "3", "12", "60"},
                    {"Tríceps Polia", "3", "12", "60"}
            };
            case "lower" -> new String[][]{
                    {"Agachamento", "4", "10", "120"},
                    {"Stiff", "4", "10", "90"},
                    {"Leg Press", "3", "12", "90"},
                    {"Cadeira Extensora", "3", "12", "60"},
                    {"Panturrilha", "4", "15", "60"}
            };
            case "fullbody" -> new String[][]{
                    {"Agachamento", "3", "10", "90"},
                    {"Supino Reto", "3", "10", "90"},
                    {"Puxada Frontal", "3", "10", "90"},
                    {"Desenvolvimento", "3", "10", "90"},
                    {"Rosca Direta", "2", "12", "60"},
                    {"Abdominal", "3", "20", "60"}
            };
            default -> new String[][]{
                    {"Supino Reto", "3", "10", "90"},
                    {"Puxada Frontal", "3", "10", "90"},
                    {"Agachamento", "3", "10", "120"}
            };
        };

        for (String[] ex : exercisePool) {
            String name = ex[0];
            int sets = Integer.parseInt(ex[1]);
            int reps = Integer.parseInt(ex[2]);
            int rest = Integer.parseInt(ex[3]);

            MuscleGroup mg = detectMuscleGroup(name);
            Equipment eq = detectEquipment(name);

            exercises.add(new AiExercise(name, sets, reps, rest, null, mg, eq, DifficultyLevel.valueOf(level.toUpperCase())));
        }

        return exercises;
    }

    private MuscleGroup detectMuscleGroup(String exerciseName) {
        String lower = exerciseName.toLowerCase();
        for (var entry : EXERCISE_MUSCLE.entrySet()) {
            if (lower.contains(entry.getKey())) return entry.getValue();
        }
        return MuscleGroup.FULL_BODY;
    }

    private Equipment detectEquipment(String exerciseName) {
        String lower = exerciseName.toLowerCase();
        for (var entry : EXERCISE_EQUIPMENT.entrySet()) {
            if (lower.contains(entry.getKey())) return entry.getValue();
        }
        return Equipment.BODYWEIGHT;
    }

    private String extractGoal(String prompt) {
        if (prompt.contains("hipertrofia") || prompt.contains("Hipertrofia")) return "hipertrofia";
        if (prompt.contains("emagrecimento") || prompt.contains("perder")) return "emagrecimento";
        if (prompt.contains("força") || prompt.contains("forca")) return "força";
        return "hipertrofia";
    }

    private int extractDays(String prompt) {
        for (int d = 6; d >= 2; d--) {
            if (prompt.contains(d + "x") || prompt.contains(d + " vezes")) return d;
        }
        return 4;
    }

    private String extractLevel(String prompt) {
        if (prompt.contains("iniciante") || prompt.contains("iniciante")) return "BEGINNER";
        if (prompt.contains("avançado") || prompt.contains("avancado")) return "ADVANCED";
        return "INTERMEDIATE";
    }
}
