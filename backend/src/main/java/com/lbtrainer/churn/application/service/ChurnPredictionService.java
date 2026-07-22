package com.lbtrainer.churn.application.service;

import com.lbtrainer.billing.application.port.outbound.PaymentRepository;
import com.lbtrainer.billing.domain.PaymentStatus;
import com.lbtrainer.churn.application.dto.ChurnAnalysisResponse;
import com.lbtrainer.churn.application.dto.ChurnAnalysisResponse.ChurnSignal;
import com.lbtrainer.client.application.port.outbound.ClientRepository;
import com.lbtrainer.client.domain.ClientProfile;
import com.lbtrainer.notification.application.port.outbound.NotificationRepository;
import com.lbtrainer.progress.application.port.outbound.ProgressRepository;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.workout.application.port.outbound.WorkoutPlanRepository;
import com.lbtrainer.workout.application.port.outbound.WorkoutSessionRepository;
import com.lbtrainer.workout.domain.PlanStatus;
import com.lbtrainer.workout.domain.WorkoutSession;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ChurnPredictionService {

    private final ClientRepository clientRepository;
    private final WorkoutSessionRepository workoutSessionRepository;
    private final ProgressRepository progressRepository;
    private final PaymentRepository paymentRepository;
    private final NotificationRepository notificationRepository;
    private final WorkoutPlanRepository workoutPlanRepository;

    public ChurnAnalysisResponse analyze(UUID clientId) {
        ClientProfile client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResourceNotFoundException("Client", "id", clientId));

        List<ChurnSignal> signals = new ArrayList<>();
        int totalScore = 0;

        ChurnSignal lastSessionSignal = analyzeLastSession(clientId);
        signals.add(lastSessionSignal);
        totalScore += lastSessionSignal.points();

        ChurnSignal frequencySignal = analyzeFrequency(clientId);
        signals.add(frequencySignal);
        totalScore += frequencySignal.points();

        ChurnSignal progressSignal = analyzeProgressRecency(clientId);
        signals.add(progressSignal);
        totalScore += progressSignal.points();

        ChurnSignal paymentSignal = analyzePayments(clientId);
        signals.add(paymentSignal);
        totalScore += paymentSignal.points();

        ChurnSignal notificationSignal = analyzeNotifications(client.getUserId());
        signals.add(notificationSignal);
        totalScore += notificationSignal.points();

        ChurnSignal planSignal = analyzeActivePlan(clientId);
        signals.add(planSignal);
        totalScore += planSignal.points();

        String riskLevel = classifyRisk(totalScore);
        String summary = buildSummary(riskLevel, totalScore, signals);
        List<String> recommendations = buildRecommendations(signals, riskLevel);

        return new ChurnAnalysisResponse(riskLevel, totalScore, signals, summary, recommendations);
    }

    private ChurnSignal analyzeLastSession(UUID clientId) {
        Optional<WorkoutSession> lastSession = workoutSessionRepository.findFirstByClientIdOrderByDateDesc(clientId);
        if (lastSession.isEmpty()) {
            return new ChurnSignal("Último treino", "Nunca treinou", 60);
        }
        long daysSince = ChronoUnit.DAYS.between(lastSession.get().getDate(), LocalDate.now());
        int points;
        if (daysSince <= 3) points = 0;
        else if (daysSince <= 7) points = 10;
        else if (daysSince <= 14) points = 25;
        else if (daysSince <= 30) points = 50;
        else points = 75;

        String status = daysSince + " dia(s) atrás";
        return new ChurnSignal("Último treino", status, points);
    }

    private ChurnSignal analyzeFrequency(UUID clientId) {
        LocalDate now = LocalDate.now();
        LocalDate thirtyDaysAgo = now.minusDays(30);
        long sessionsIn30Days = workoutSessionRepository.countByClientIdAndDateBetween(clientId, thirtyDaysAgo, now);

        var plans = workoutPlanRepository.findByClientId(clientId, PageRequest.of(0, 10));
        int expectedDaysPerWeek = plans.getContent().stream()
                .filter(p -> p.getStatus() == PlanStatus.ACTIVE)
                .findFirst()
                .map(p -> p.getDays().size())
                .orElse(3);

        long expectedSessions = (long) expectedDaysPerWeek * 4;
        double ratio = expectedSessions > 0 ? (double) sessionsIn30Days / expectedSessions : 0;

        int points;
        if (ratio >= 0.75) points = 0;
        else if (ratio >= 0.5) points = 15;
        else if (ratio >= 0.25) points = 30;
        else points = 50;

        String status = sessionsIn30Days + " treinos nos últimos 30 dias (" + expectedDaysPerWeek + "x/sem esperado)";
        return new ChurnSignal("Frequência", status, points);
    }

    private ChurnSignal analyzeProgressRecency(UUID clientId) {
        var records = progressRepository.findByClientIdOrderByDateDesc(clientId);
        if (records.isEmpty()) {
            return new ChurnSignal("Registro de progresso", "Nenhum registro", 30);
        }
        long daysSince = ChronoUnit.DAYS.between(records.get(0).getDate(), LocalDate.now());
        int points;
        if (daysSince <= 7) points = 0;
        else if (daysSince <= 14) points = 5;
        else if (daysSince <= 30) points = 15;
        else points = 30;

        String status = daysSince + " dia(s) atrás";
        return new ChurnSignal("Registro de progresso", status, points);
    }

    private ChurnSignal analyzePayments(UUID clientId) {
        var payments = paymentRepository.findByClientId(clientId);
        long overdueCount = payments.stream()
                .filter(p -> p.getStatus() == PaymentStatus.OVERDUE)
                .count();

        int points;
        if (overdueCount == 0) points = 0;
        else if (overdueCount == 1) points = 20;
        else points = 40;

        String status = overdueCount + " fatura(s) vencida(s)";
        return new ChurnSignal("Situação financeira", status, points);
    }

    private ChurnSignal analyzeNotifications(UUID userId) {
        var unread = notificationRepository.findByUserIdAndReadFalseOrderByCreatedAtDesc(userId);
        var all = notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);

        int unreadCount = unread.size();
        int totalCount = all.size();
        double unreadRatio = totalCount > 0 ? (double) unreadCount / totalCount : 0;

        int points;
        if (totalCount == 0) points = 0;
        else if (unreadRatio < 0.3) points = 0;
        else if (unreadRatio < 0.6) points = 10;
        else points = 20;

        String status = unreadCount + "/" + totalCount + " não lidas";
        return new ChurnSignal("Engajamento (notificações)", status, points);
    }

    private ChurnSignal analyzeActivePlan(UUID clientId) {
        var plans = workoutPlanRepository.findByClientId(clientId, PageRequest.of(0, 10));
        boolean hasActive = plans.getContent().stream()
                .anyMatch(p -> p.getStatus() == PlanStatus.ACTIVE);

        int points = hasActive ? 0 : 40;
        String status = hasActive ? "Plano ativo" : "Sem plano ativo";
        return new ChurnSignal("Plano de treino", status, points);
    }

    private String classifyRisk(int score) {
        if (score >= 70) return "CRITICAL";
        if (score >= 45) return "HIGH";
        if (score >= 20) return "MEDIUM";
        return "LOW";
    }

    private String buildSummary(String riskLevel, int score, List<ChurnSignal> signals) {
        return switch (riskLevel) {
            case "CRITICAL" ->
                    "Risco crítico de evasão (pontuação " + score + "). O cliente apresenta múltiplos sinais de desengajamento. Ação imediata necessária.";
            case "HIGH" ->
                    "Risco alto de evasão (pontuação " + score + "). Intervenção recomendada para reverter o quadro.";
            case "MEDIUM" ->
                    "Risco médio de evasão (pontuação " + score + "). Monitorar e incentivar maior frequência.";
            default ->
                    "Risco baixo de evasão (pontuação " + score + "). Cliente engajado, manter o acompanhamento regular.";
        };
    }

    private List<String> buildRecommendations(List<ChurnSignal> signals, String riskLevel) {
        List<String> recs = new ArrayList<>();

        for (ChurnSignal s : signals) {
            switch (s.name()) {
                case "Último treino" -> {
                    if (s.points() >= 25)
                        recs.add("Enviar mensagem de incentivo para agendar o próximo treino.");
                    if (s.points() >= 50)
                        recs.add("Oferecer uma sessão de reavaliação ou treino experimental gratuito.");
                }
                case "Frequência" -> {
                    if (s.points() >= 15)
                        recs.add("Revisar a carga de treino — talvez o plano atual esteja muito exigente.");
                    if (s.points() >= 30)
                        recs.add("Agendar uma conversa para entender as barreiras à frequência regular.");
                }
                case "Registro de progresso" -> {
                    if (s.points() >= 15)
                        recs.add("Solicitar atualização de fotos e medidas para renovar o engajamento.");
                }
                case "Situação financeira" -> {
                    if (s.points() >= 20)
                        recs.add("Enviar lembrete sobre faturas vencidas e oferecer negociação.");
                }
                case "Engajamento (notificações)" -> {
                    if (s.points() >= 10)
                        recs.add("Revisar canais de comunicação — talvez o cliente prefira WhatsApp a push.");
                }
                case "Plano de treino" -> {
                    if (s.points() >= 40)
                        recs.add("Propor a criação de um novo plano de treino personalizado.");
                }
            }
        }

        if (riskLevel.equals("CRITICAL") || riskLevel.equals("HIGH")) {
            recs.add("Priorizar contato telefônico ou presencial com o cliente.");
        }

        return recs;
    }
}
