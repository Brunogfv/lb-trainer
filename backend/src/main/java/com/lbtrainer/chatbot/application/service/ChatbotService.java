package com.lbtrainer.chatbot.application.service;

import com.lbtrainer.chatbot.application.dto.ChatbotRequest;
import com.lbtrainer.chatbot.application.dto.ChatbotResponse;
import com.lbtrainer.chatbot.application.port.inbound.ChatbotUseCase;
import com.lbtrainer.exercise.application.port.outbound.ExerciseRepository;
import com.lbtrainer.exercise.domain.Exercise;
import com.lbtrainer.progress.application.port.outbound.ProgressRepository;
import com.lbtrainer.progress.domain.ProgressRecord;
import com.lbtrainer.workout.application.port.outbound.WorkoutPlanRepository;
import com.lbtrainer.workout.application.port.outbound.WorkoutSessionRepository;
import com.lbtrainer.workout.domain.DayOfWeek;
import com.lbtrainer.workout.domain.PlanStatus;
import com.lbtrainer.workout.domain.WorkoutDay;
import com.lbtrainer.workout.domain.WorkoutExercise;
import com.lbtrainer.workout.domain.WorkoutPlan;
import com.lbtrainer.workout.domain.WorkoutSession;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ChatbotService implements ChatbotUseCase {

    private final WorkoutPlanRepository workoutPlanRepository;
    private final WorkoutSessionRepository workoutSessionRepository;
    private final ProgressRepository progressRepository;
    private final ExerciseRepository exerciseRepository;

    @Override
    public ChatbotResponse ask(ChatbotRequest request) {
        String question = request.question().trim().toLowerCase();
        UUID clientId = request.clientId();

        String intent = detectIntent(question);

        return switch (intent) {
            case "workout_today" -> handleWorkoutToday(clientId);
            case "workout_next" -> handleWorkoutNext(clientId);
            case "plan_overview" -> handlePlanOverview(clientId);
            case "progress" -> handleProgress(clientId);
            case "last_session" -> handleLastSession(clientId);
            case "exercise_howto" -> handleExerciseHowto(question);
            case "schedule" -> handleSchedule(clientId);
            case "dica" -> handleTip(clientId);
            default -> handleGeneral(question);
        };
    }

    private String detectIntent(String question) {
        if (matchesAny(question, "hoje", "treino de hoje", "o que tenho hoje", "treino hoje")) return "workout_today";
        if (matchesAny(question, "próximo", "proximo treino", "amanhã", "proximo")) return "workout_next";
        if (matchesAny(question, "meu plano", "plano de treino", "visão geral", "resumo do plano", "qual meu plano"))
            return "plan_overview";
        if (matchesAny(question, "progresso", "evolução", "como estou", "resultado", "melhorei"))
            return "progress";
        if (matchesAny(question, "último treino", "ultimo treino", "última sessão", "ultima sessao"))
            return "last_session";
        if (matchesAny(question, "como fazer", "execução", "como executar", "técnica", "forma correta"))
            return "exercise_howto";
        if (matchesAny(question, "dias", "frequência", "semanas", "quantas vezes", "agenda", "quando"))
            return "schedule";
        if (matchesAny(question, "dica", "sugestão", "conselho", "recomendação", "melhorar"))
            return "dica";
        return "general";
    }

    private boolean matchesAny(String text, String... keywords) {
        for (String kw : keywords) {
            if (text.contains(kw)) return true;
        }
        return false;
    }

    private WorkoutPlan findActivePlan(UUID clientId) {
        var plans = workoutPlanRepository.findByClientId(clientId, PageRequest.of(0, 10));
        return plans.getContent().stream()
                .filter(p -> p.getStatus() == PlanStatus.ACTIVE)
                .findFirst()
                .orElse(null);
    }

    private ChatbotResponse handleWorkoutToday(UUID clientId) {
        WorkoutPlan plan = findActivePlan(clientId);
        if (plan == null) return noActivePlanResponse();

        DayOfWeek today = toDomainDayOfWeek(LocalDate.now().getDayOfWeek());
        Optional<WorkoutDay> todayDay = plan.getDays().stream()
                .filter(d -> d.getDayOfWeek() == today)
                .findFirst();

        if (todayDay.isEmpty()) {
            WorkoutDay next = findNextDay(plan);
            return new ChatbotResponse(
                    "Hoje não tem treino no seu plano :) " +
                            (next != null ? "Seu próximo treino é " + translateDay(next.getDayOfWeek()) +
                                    " — " + next.getName() + "." : ""),
                    "workout_today",
                    List.of("Qual meu próximo treino?", "Resumo do meu plano", "Como estou progredindo?")
            );
        }

        WorkoutDay day = todayDay.get();
        StringBuilder sb = new StringBuilder();
        sb.append("Treino de hoje: **").append(day.getName()).append("**\n\n");
        sb.append("Exercícios:\n");
        for (WorkoutExercise ex : day.getExercises()) {
            String exName = getExerciseName(ex.getExerciseId());
            sb.append("• ").append(exName)
                    .append(" — ").append(ex.getSets()).append("x").append(ex.getReps())
                    .append(" (descanso: ").append(ex.getRestTime()).append("s)\n");
        }

        return new ChatbotResponse(sb.toString(), "workout_today",
                List.of("Como fazer " + getFirstExerciseName(day), "Qual meu próximo treino?", "Dica de treino"));
    }

    private ChatbotResponse handleWorkoutNext(UUID clientId) {
        WorkoutPlan plan = findActivePlan(clientId);
        if (plan == null) return noActivePlanResponse();

        DayOfWeek today = toDomainDayOfWeek(LocalDate.now().getDayOfWeek());
        WorkoutDay next = null;
        for (WorkoutDay d : plan.getDays()) {
            if (d.getDayOfWeek().ordinal() > today.ordinal()) {
                next = d;
                break;
            }
        }
        if (next == null && !plan.getDays().isEmpty()) {
            next = plan.getDays().get(0);
        }

        if (next == null) {
            return new ChatbotResponse("Seu plano não tem dias definidos.", "workout_next",
                    List.of("Resumo do meu plano", "Treino de hoje"));
        }

        StringBuilder sb = new StringBuilder();
        sb.append("Próximo treino: **").append(translateDay(next.getDayOfWeek())).append(" — ")
                .append(next.getName()).append("**\n\n");
        sb.append("Exercícios:\n");
        for (WorkoutExercise ex : next.getExercises()) {
            sb.append("• ").append(getExerciseName(ex.getExerciseId()))
                    .append(" — ").append(ex.getSets()).append("x").append(ex.getReps())
                    .append("\n");
        }

        return new ChatbotResponse(sb.toString(), "workout_next",
                List.of("Treino de hoje", "Como fazer " + getFirstExerciseName(next), "Meu progresso"));
    }

    private ChatbotResponse handlePlanOverview(UUID clientId) {
        WorkoutPlan plan = findActivePlan(clientId);
        if (plan == null) return noActivePlanResponse();

        long totalExercises = plan.getDays().stream()
                .mapToLong(d -> d.getExercises().size())
                .sum();

        long daysPerWeek = plan.getDays().size();

        StringBuilder sb = new StringBuilder();
        sb.append("**").append(plan.getName()).append("**\n");
        if (plan.getDescription() != null && !plan.getDescription().isBlank()) {
            sb.append(plan.getDescription()).append("\n");
        }
        sb.append("\n").append(daysPerWeek).append(" dias por semana\n");
        sb.append(totalExercises).append(" exercícios no total\n");
        sb.append("Status: ").append(translateStatus(plan.getStatus())).append("\n");
        sb.append("Válido de ").append(plan.getStartDate().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")))
                .append(" até ").append(plan.getEndDate().format(DateTimeFormatter.ofPattern("dd/MM/yyyy"))).append("\n\n");
        sb.append("Dias de treino:\n");
        for (WorkoutDay d : plan.getDays()) {
            sb.append("• ").append(translateDay(d.getDayOfWeek())).append(" — ").append(d.getName())
                    .append(" (").append(d.getExercises().size()).append(" exercícios)\n");
        }

        return new ChatbotResponse(sb.toString(), "plan_overview",
                List.of("Treino de hoje", "Meu progresso", "Próximo treino"));
    }

    private ChatbotResponse handleProgress(UUID clientId) {
        List<ProgressRecord> records = progressRepository.findByClientIdOrderByDateDesc(clientId);
        if (records.isEmpty()) {
            return new ChatbotResponse("Você ainda não tem registros de progresso. Que tal começar hoje?",
                    "progress", List.of("Registrar progresso", "Meu plano de treino", "Treino de hoje"));
        }

        ProgressRecord latest = records.get(0);
        StringBuilder sb = new StringBuilder();
        sb.append("**Último registro:** ").append(latest.getDate().format(DateTimeFormatter.ofPattern("dd/MM/yyyy"))).append("\n");

        if (latest.getWeight() != null) {
            sb.append("Peso: ").append(latest.getWeight()).append(" kg\n");
        }
        if (latest.getMeasurements() != null) {
            if (latest.getMeasurements().getChest() != null)
                sb.append("Peito: ").append(latest.getMeasurements().getChest()).append(" cm\n");
            if (latest.getMeasurements().getWaist() != null)
                sb.append("Cintura: ").append(latest.getMeasurements().getWaist()).append(" cm\n");
            if (latest.getMeasurements().getArm() != null)
                sb.append("Braço: ").append(latest.getMeasurements().getArm()).append(" cm\n");
        }

        if (records.size() >= 2) {
            ProgressRecord first = records.get(records.size() - 1);
            if (first.getWeight() != null && latest.getWeight() != null) {
                double diff = latest.getWeight().doubleValue() - first.getWeight().doubleValue();
                sb.append("\nVariação total: ");
                if (diff > 0) sb.append("+");
                sb.append(String.format("%.1f kg", diff));
            }
        }

        return new ChatbotResponse(sb.toString(), "progress",
                List.of("Treino de hoje", "Próximo treino", "Meu plano"));
    }

    private ChatbotResponse handleLastSession(UUID clientId) {
        Optional<WorkoutSession> session = workoutSessionRepository.findFirstByClientIdOrderByDateDesc(clientId);
        if (session.isEmpty()) {
            return new ChatbotResponse("Você ainda não realizou nenhuma sessão de treino.",
                    "last_session", List.of("Treino de hoje", "Meu plano de treino"));
        }

        WorkoutSession s = session.get();
        StringBuilder sb = new StringBuilder();
        sb.append("**Último treino:** ").append(s.getDate().format(DateTimeFormatter.ofPattern("dd/MM/yyyy"))).append("\n");
        if (s.getStartTime() != null && s.getEndTime() != null) {
            long minutes = ChronoUnit.MINUTES.between(s.getStartTime(), s.getEndTime());
            sb.append("Duração: ").append(minutes).append(" minutos\n");
        }
        sb.append("Status: ").append(translateSessionStatus(s.getStatus())).append("\n");

        return new ChatbotResponse(sb.toString(), "last_session",
                List.of("Treino de hoje", "Meu progresso", "Próximo treino"));
    }

    private ChatbotResponse handleExerciseHowto(String question) {
        String exerciseName = extractExerciseName(question);
        if (exerciseName == null) {
            return new ChatbotResponse("Qual exercício você quer saber? Por exemplo: 'Como fazer agachamento?'",
                    "exercise_howto", List.of("Como fazer agachamento?", "Como fazer supino?", "Treino de hoje"));
        }

        Optional<Exercise> exercise = exerciseRepository.findByNameIgnoreCase(exerciseName);
        if (exercise.isEmpty()) {
            return new ChatbotResponse("Não encontrei o exercício \"" + exerciseName
                    + "\" na base. Pode perguntar por outro?", "exercise_howto",
                    List.of("Como fazer agachamento?", "Como fazer supino?", "Como fazer remada?"));
        }

        Exercise ex = exercise.get();
        return new ChatbotResponse(
                "**" + ex.getName() + "**\n" +
                        (ex.getDescription() != null ? ex.getDescription() + "\n\n" : "") +
                        "Grupo muscular: " + translateMuscleGroup(ex.getMuscleGroup()) + "\n" +
                        "Equipamento: " + translateEquipment(ex.getEquipment()) + "\n" +
                        "Dificuldade: " + translateDifficulty(ex.getDifficulty()),
                "exercise_howto",
                List.of("Treino de hoje", "Meu plano", "Dica de treino"));
    }

    private ChatbotResponse handleSchedule(UUID clientId) {
        WorkoutPlan plan = findActivePlan(clientId);
        if (plan == null) return noActivePlanResponse();

        StringBuilder sb = new StringBuilder();
        sb.append("Sua frequência é de **").append(plan.getDays().size()).append(" dias por semana**:\n\n");
        for (WorkoutDay d : plan.getDays()) {
            sb.append("• ").append(translateDay(d.getDayOfWeek())).append(" — ").append(d.getName()).append("\n");
        }

        return new ChatbotResponse(sb.toString(), "schedule",
                List.of("Treino de hoje", "Próximo treino", "Meu progresso"));
    }

    private ChatbotResponse handleTip(UUID clientId) {
        String[] tips = {
                "**Hidratação**: Beba água antes, durante e depois do treino. A desidratação reduz o desempenho em até 20%.",
                "**Aquecimento**: Sempre aqueça por 5-10 minutos antes de treinar. Ativa o sistema nervoso e previne lesões.",
                "**Respiração**: Inspire na fase excêntrica (descida) e expire na concêntrica (subida). Nunca segure a respiração.",
                "**Progressão de carga**: Aumente o peso apenas quando conseguir fazer todas as repetições com boa forma nas últimas séries.",
                "**Descanso**: O músculo cresce durante o descanso, não durante o treino. Respeite os dias de recuperação.",
                "**Postura**: Mantenha a coluna neutra em todos os exercícios. Costas retas, ombros para trás, core contraído.",
                "**Alimentação**: Faça uma refeição com carboidratos 1-2h antes do treino e proteínas até 2h depois.",
                "**Sono**: Dormir 7-9h por noite é essencial para recuperação muscular e regulação hormonal."
        };
        String tip = tips[(int) (System.currentTimeMillis() % tips.length)];
        return new ChatbotResponse("💡 " + tip, "dica",
                List.of("Treino de hoje", "Meu progresso", "Próximo treino"));
    }

    private ChatbotResponse handleGeneral(String question) {
        if (matchesAny(question, "obrigado", "valeu", "brigado")) {
            return new ChatbotResponse("De nada! Estou aqui para ajudar. Qualquer dúvida é só perguntar.",
                    "general", List.of("Treino de hoje", "Meu progresso", "Dica de treino"));
        }
        if (matchesAny(question, "oi", "olá", "ola", "bom dia", "boa tarde", "boa noite")) {
            return new ChatbotResponse("Olá! Como posso ajudar? Pergunte sobre seu treino, progresso, exercícios ou peça dicas!",
                    "general", List.of("Treino de hoje", "Meu progresso", "Dica de treino"));
        }

        return new ChatbotResponse(
                "Não entendi completamente. Pergunte sobre:\n" +
                        "• **Treino**: \"O que tenho hoje?\", \"Próximo treino\"\n" +
                        "• **Plano**: \"Resumo do meu plano\", \"Meus dias de treino\"\n" +
                        "• **Progresso**: \"Como estou progredindo?\", \"Meu último registro\"\n" +
                        "• **Exercícios**: \"Como fazer agachamento?\"\n" +
                        "• **Dicas**: \"Me dê uma dica\"",
                "general",
                List.of("Treino de hoje", "Meu progresso", "Dica de treino")
        );
    }

    private ChatbotResponse noActivePlanResponse() {
        return new ChatbotResponse(
                "Você ainda não tem um plano de treino ativo. Fale com seu personal trainer para criar um!",
                "no_plan", List.of("Dica de treino", "O que você sabe fazer?"));
    }

    private WorkoutDay findNextDay(WorkoutPlan plan) {
        DayOfWeek today = toDomainDayOfWeek(LocalDate.now().getDayOfWeek());
        DayOfWeek[] values = DayOfWeek.values();
        for (int i = 1; i <= 7; i++) {
            DayOfWeek nextDay = values[(today.ordinal() + i) % 7];
            for (WorkoutDay d : plan.getDays()) {
                if (d.getDayOfWeek() == nextDay) return d;
            }
        }
        return null;
    }

    private DayOfWeek toDomainDayOfWeek(java.time.DayOfWeek day) {
        return DayOfWeek.valueOf(day.name());
    }

    private String getExerciseName(UUID exerciseId) {
        return exerciseRepository.findById(exerciseId)
                .map(Exercise::getName)
                .orElse("Exercício #" + exerciseId.toString().substring(0, 8));
    }

    private String getFirstExerciseName(WorkoutDay day) {
        if (day.getExercises().isEmpty()) return "exercício";
        return getExerciseName(day.getExercises().get(0).getExerciseId());
    }

    private String extractExerciseName(String question) {
        String[] stopWords = {"como fazer", "como executar", "técnica de", "execução de", "como"};
        String cleaned = question;
        for (String sw : stopWords) {
            cleaned = cleaned.replace(sw, "").trim();
        }
        cleaned = cleaned.replace("?", "").replace("!", "").trim();
        return cleaned.isEmpty() ? null : cleaned;
    }

    private String translateDay(DayOfWeek day) {
        return switch (day) {
            case MONDAY -> "Segunda";
            case TUESDAY -> "Terça";
            case WEDNESDAY -> "Quarta";
            case THURSDAY -> "Quinta";
            case FRIDAY -> "Sexta";
            case SATURDAY -> "Sábado";
            case SUNDAY -> "Domingo";
        };
    }

    private String translateStatus(PlanStatus status) {
        return switch (status) {
            case ACTIVE -> "Ativo";
            case COMPLETED -> "Concluído";
            case PAUSED -> "Pausado";
            case CANCELLED -> "Cancelado";
        };
    }

    private String translateSessionStatus(com.lbtrainer.workout.domain.SessionStatus status) {
        return switch (status) {
            case PLANNED -> "Planejado";
            case IN_PROGRESS -> "Em andamento";
            case COMPLETED -> "Concluído";
            case SKIPPED -> "Pulado";
        };
    }

    private String translateMuscleGroup(com.lbtrainer.exercise.domain.MuscleGroup mg) {
        return switch (mg) {
            case CHEST -> "Peito";
            case BACK -> "Costas";
            case LEGS -> "Pernas";
            case SHOULDERS -> "Ombros";
            case ARMS -> "Braços";
            case CORE -> "Abdômen";
            case GLUTES -> "Glúteos";
            case FULL_BODY -> "Corpo inteiro";
            case CARDIO -> "Cardio";
        };
    }

    private String translateEquipment(com.lbtrainer.exercise.domain.Equipment eq) {
        return switch (eq) {
            case BARBELL -> "Barra";
            case DUMBBELL -> "Halteres";
            case KETTLEBELL -> "Kettlebell";
            case MACHINE -> "Máquina";
            case CABLE -> "Polia";
            case BODYWEIGHT -> "Peso corporal";
            case BANDS -> "Elásticos";
            case MEDICINE_BALL -> "Bola medicinal";
            case BENCH -> "Banco";
            case SMITH_MACHINE -> "Smith Machine";
            case NONE -> "Nenhum";
        };
    }

    private String translateDifficulty(com.lbtrainer.exercise.domain.DifficultyLevel d) {
        return switch (d) {
            case BEGINNER -> "Iniciante";
            case INTERMEDIATE -> "Intermediário";
            case ADVANCED -> "Avançado";
        };
    }
}
