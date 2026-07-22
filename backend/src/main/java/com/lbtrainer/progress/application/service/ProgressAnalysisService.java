package com.lbtrainer.progress.application.service;

import com.lbtrainer.progress.application.dto.ProgressAnalysisResponse;
import com.lbtrainer.progress.application.dto.ProgressTrend;
import com.lbtrainer.progress.application.dto.Recommendation;
import com.lbtrainer.progress.application.port.inbound.AnalyzeProgressUseCase;
import com.lbtrainer.progress.application.port.outbound.ProgressRepository;
import com.lbtrainer.progress.domain.ProgressRecord;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProgressAnalysisService implements AnalyzeProgressUseCase {

    private final ProgressRepository progressRepository;

    @Override
    public ProgressAnalysisResponse execute(UUID clientId) {
        List<ProgressRecord> records = progressRepository.findByClientIdOrderByDateDesc(clientId);

        if (records.isEmpty()) {
            return new ProgressAnalysisResponse(0, 0, 0, List.of(), List.of(
                    new Recommendation("adherence", "high", "Nenhum registro encontrado",
                            "Cliente ainda não possui registros de progresso.",
                            "Iniciar registro de progresso o mais rápido possível")
            ));
        }

        List<ProgressRecord> sorted = records.stream()
                .sorted(Comparator.comparing(ProgressRecord::getDate))
                .toList();

        int totalRecords = sorted.size();
        int weeksTracked = calculateWeeksTracked(sorted);
        double adherenceRate = calculateAdherence(sorted, weeksTracked);

        List<ProgressTrend> trends = analyzeTrends(sorted);
        List<Recommendation> recommendations = generateRecommendations(sorted, trends, adherenceRate, weeksTracked);

        return new ProgressAnalysisResponse(totalRecords, weeksTracked, adherenceRate, trends, recommendations);
    }

    private int calculateWeeksTracked(List<ProgressRecord> sorted) {
        if (sorted.size() < 2) return 1;
        long days = ChronoUnit.DAYS.between(sorted.get(0).getDate(), sorted.get(sorted.size() - 1).getDate());
        return Math.max(1, (int) (days / 7));
    }

    private double calculateAdherence(List<ProgressRecord> sorted, int weeksTracked) {
        if (weeksTracked == 0) return 0;
        double expected = weeksTracked;
        double actual = sorted.size();
        double rate = (actual / expected);
        if (rate > 2.0) rate = 2.0;
        return BigDecimal.valueOf(rate * 50)
                .setScale(1, RoundingMode.HALF_UP)
                .doubleValue();
    }

    private List<ProgressTrend> analyzeTrends(List<ProgressRecord> sorted) {
        List<ProgressTrend> trends = new ArrayList<>();
        if (sorted.size() < 2) return trends;

        ProgressRecord first = sorted.get(0);
        ProgressRecord last = sorted.get(sorted.size() - 1);
        long totalDays = ChronoUnit.DAYS.between(first.getDate(), last.getDate());
        double totalWeeks = totalDays > 0 ? totalDays / 7.0 : 1.0;

        addTrend(trends, "weight", "Peso (kg)", first.getWeight(), last.getWeight(), totalWeeks);
        addTrend(trends, "chest", "Peito (cm)", first.getMeasurements() != null ? first.getMeasurements().getChest() : null,
                last.getMeasurements() != null ? last.getMeasurements().getChest() : null, totalWeeks);
        addTrend(trends, "waist", "Cintura (cm)", first.getMeasurements() != null ? first.getMeasurements().getWaist() : null,
                last.getMeasurements() != null ? last.getMeasurements().getWaist() : null, totalWeeks);
        addTrend(trends, "hip", "Quadril (cm)", first.getMeasurements() != null ? first.getMeasurements().getHip() : null,
                last.getMeasurements() != null ? last.getMeasurements().getHip() : null, totalWeeks);
        addTrend(trends, "arm", "Braço (cm)", first.getMeasurements() != null ? first.getMeasurements().getArm() : null,
                last.getMeasurements() != null ? last.getMeasurements().getArm() : null, totalWeeks);
        addTrend(trends, "thigh", "Coxa (cm)", first.getMeasurements() != null ? first.getMeasurements().getThigh() : null,
                last.getMeasurements() != null ? last.getMeasurements().getThigh() : null, totalWeeks);

        return trends;
    }

    private void addTrend(List<ProgressTrend> trends, String metric, String label, BigDecimal first, BigDecimal last, double totalWeeks) {
        if (first == null || last == null) return;
        BigDecimal change = last.subtract(first);
        double changePercent = first.compareTo(BigDecimal.ZERO) != 0
                ? change.multiply(BigDecimal.valueOf(100)).divide(first, 2, RoundingMode.HALF_UP).doubleValue()
                : 0;
        double weeklyRate = totalWeeks > 0 ? change.doubleValue() / totalWeeks : 0;

        String trend;
        if (metric.equals("weight") || metric.equals("waist")) {
            trend = change.doubleValue() < -0.5 ? "decreasing" :
                    change.doubleValue() > 0.5 ? "increasing" : "stable";
        } else {
            trend = change.doubleValue() > 0.5 ? "increasing" :
                    change.doubleValue() < -0.5 ? "decreasing" : "stable";
        }

        trends.add(new ProgressTrend(label, first, last, change.setScale(2, RoundingMode.HALF_UP),
                BigDecimal.valueOf(changePercent).setScale(1, RoundingMode.HALF_UP).doubleValue(),
                trend, BigDecimal.valueOf(weeklyRate).setScale(2, RoundingMode.HALF_UP).doubleValue()));
    }

    private List<Recommendation> generateRecommendations(List<ProgressRecord> sorted, List<ProgressTrend> trends,
                                                          double adherenceRate, int weeksTracked) {
        List<Recommendation> recs = new ArrayList<>();

        recs.addAll(analyzeAdherence(sorted, adherenceRate, weeksTracked));
        recs.addAll(analyzeWeightTrend(trends));
        recs.addAll(analyzeBodyComposition(trends));
        recs.addAll(analyzeMeasurementTrends(trends));

        if (recs.isEmpty()) {
            recs.add(new Recommendation("maintenance", "info", "Bom progresso!",
                    "Todas as métricas estão evoluindo positivamente.",
                    "Continue com o plano atual e reavalie em 4 semanas"));
        }

        return recs;
    }

    private List<Recommendation> analyzeAdherence(List<ProgressRecord> sorted, double adherenceRate, int weeksTracked) {
        List<Recommendation> recs = new ArrayList<>();
        if (sorted.isEmpty()) return recs;

        LocalDate lastRecord = sorted.get(sorted.size() - 1).getDate();
        long daysSinceLast = ChronoUnit.DAYS.between(lastRecord, LocalDate.now());

        if (daysSinceLast > 14) {
            recs.add(new Recommendation("adherence", "high", "Sem registros há " + daysSinceLast + " dias",
                    "Cliente não registra progresso há mais de 2 semanas.",
                    "Enviar mensagem de check-in e incentivar registro semanal"));
        } else if (daysSinceLast > 7) {
            recs.add(new Recommendation("adherence", "medium", "Registro atrasado",
                    "Último registro foi há " + daysSinceLast + " dias.",
                    "Lembrar cliente de fazer o registro semanal"));
        }

        if (adherenceRate < 30) {
            recs.add(new Recommendation("adherence", "high", "Baixa adesão aos registros",
                    "Taxa de adesão de apenas " + String.format("%.0f", adherenceRate) + "%.",
                    "Combinar com o cliente um dia fixo da semana para registro"));
        }

        return recs;
    }

    private List<Recommendation> analyzeWeightTrend(List<ProgressTrend> trends) {
        List<Recommendation> recs = new ArrayList<>();
        for (ProgressTrend t : trends) {
            if (!t.metric().equals("Peso (kg)")) continue;

            if (t.trend().equals("stable")) {
                recs.add(new Recommendation("nutrition", "medium", "Peso estabilizado",
                        "Peso não varia significativamente há " + formatWeeks(t.weeklyRate()) + ".",
                        "Revisar ingestão calórica ou aumentar volume de treino"));
            } else if (t.trend().equals("decreasing") && t.weeklyRate() < -0.5) {
                recs.add(new Recommendation("nutrition", "high", "Perda de peso acelerada",
                        "Perda de " + String.format("%.1f", Math.abs(t.weeklyRate())) + " kg/semana.",
                        "Aumentar ingestão calórica em ~200kcal e reduzir cardio"));
            } else if (t.trend().equals("increasing") && t.weeklyRate() > 0.5) {
                recs.add(new Recommendation("nutrition", "medium", "Ganho de peso acelerado",
                        "Ganho de " + String.format("%.1f", t.weeklyRate()) + " kg/semana.",
                        "Ajustar superávit calórico ou aumentar gasto energético"));
            }
        }
        return recs;
    }

    private List<Recommendation> analyzeBodyComposition(List<ProgressTrend> trends) {
        List<Recommendation> recs = new ArrayList<>();
        ProgressTrend weight = null;
        ProgressTrend waist = null;

        for (ProgressTrend t : trends) {
            if (t.metric().equals("Peso (kg)")) weight = t;
            if (t.metric().equals("Cintura (cm)")) waist = t;
        }

        if (weight != null && waist != null && weight.trend().equals("stable") && waist.trend().equals("decreasing")) {
            recs.add(new Recommendation("composition", "positive", "Recomposição corporal detectada",
                    "Peso estável com redução de cintura — ótimo sinal de recomposição!",
                    "Manter plano atual — estratégia está funcionando"));
        }

        if (waist != null && waist.trend().equals("increasing")) {
            recs.add(new Recommendation("composition", "high", "Aumento de circunferência abdominal",
                    "Cintura aumentou " + String.format("%.1f", waist.change()) + " cm no período.",
                    "Revisar dieta, priorizar déficit calórico e adicionar cardio"));
        }

        return recs;
    }

    private List<Recommendation> analyzeMeasurementTrends(List<ProgressTrend> trends) {
        List<Recommendation> recs = new ArrayList<>();
        int progressCount = 0;

        for (ProgressTrend t : trends) {
            if (t.metric().equals("Peso (kg)") || t.metric().equals("Cintura (cm)")) continue;
            if (t.trend().equals("increasing") && t.change().doubleValue() > 1.0) progressCount++;
            if (t.trend().equals("stable") && t.change().abs().doubleValue() < 1.0) {
                recs.add(new Recommendation("training", "low", "Estagnação em " + t.metric(),
                        t.metric() + " não apresenta mudanças significativas.",
                        "Avaliar progressão de carga nos exercícios para " + t.metric().toLowerCase()));
            }
        }

        if (progressCount >= 2) {
            recs.add(new Recommendation("training", "positive", "Ganhos musculares detectados",
                    progressCount + " medidas apresentaram crescimento no período.",
                    "Ótimo! Considere aumentar ligeiramente as cargas"));
        }

        return recs;
    }

    private String formatWeeks(double weeklyRate) {
        if (Math.abs(weeklyRate) < 0.01) return "várias semanas";
        return String.format("%.1f semanas", 1.0 / Math.max(Math.abs(weeklyRate), 0.01));
    }
}
