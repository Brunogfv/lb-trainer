package com.lbtrainer.progress.application.service;

import com.lbtrainer.exercise.application.port.outbound.ExerciseRepository;
import com.lbtrainer.exercise.domain.Exercise;
import com.lbtrainer.progress.application.dto.FormAnalysisRequest;
import com.lbtrainer.progress.application.dto.FormAnalysisResponse;
import com.lbtrainer.progress.application.dto.FormCheckItem;
import com.lbtrainer.progress.application.port.inbound.AnalyzeFormUseCase;
import com.lbtrainer.shared.exception.ResourceNotFoundException;
import com.lbtrainer.shared.infrastructure.storage.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class FormAnalysisService implements AnalyzeFormUseCase {

    private final ExerciseRepository exerciseRepository;
    private final FileStorageService fileStorageService;

    @Override
    public FormAnalysisResponse execute(FormAnalysisRequest request, MultipartFile image) {
        Exercise exercise = exerciseRepository.findById(request.exerciseId())
                .orElseThrow(() -> new ResourceNotFoundException("Exercise", "id", request.exerciseId()));

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            imageUrl = fileStorageService.store(image);
        }

        var knowledge = FORM_KNOWLEDGE.getOrDefault(exercise.getName().toLowerCase(), null);
        if (knowledge != null) {
            return new FormAnalysisResponse(knowledge.score(), exercise.getName(),
                    knowledge.summary(), knowledge.checks(), knowledge.cues(), imageUrl);
        }

        return new FormAnalysisResponse(70, exercise.getName(),
                "Análise baseada em princípios gerais. Consulte um profissional para avaliação presencial.",
                List.of(
                        new FormCheckItem("Coluna neutra", true, "Mantenha a coluna alinhada sem arquear ou arredondar"),
                        new FormCheckItem("Amplitude completa", true, "Realize o movimento completo sem travar articulações"),
                        new FormCheckItem("Controle do movimento", true, "Evite usar impulso — controle a fase excêntrica")
                ),
                List.of("Mantenha o core contraído", "Respire: inspire na descida, expire na subida"),
                imageUrl);
    }

    private static final Map<String, FormKnowledge> FORM_KNOWLEDGE = Map.ofEntries(
            entry("supino reto", 75, "Mantenha escápulas retraídas, cotovelos a 45° do tronco.",
                    check("Pés firmes no chão", "true", "Plante bem os pés para gerar estabilidade"),
                    check("Cotovelos em 45°", "true", "Evite abrir demais os cotovelos (risco de ombro)"),
                    check("Barra na altura do peito", "true", "A barra deve tocar o esterno a cada repetição"),
                    check("Punhos retos", "true", "Não flexione os punhos para trás"),
                    check("Escápulas retraídas", "true", "Mantenha as escápulas unidas durante todo o movimento"),
                    cue("Empurre a barra como se fosse afastar o teto"),
                    cue("Inspire ao descer, expire ao subir"),
                    cue("Trave o core antes de iniciar o movimento")),

            entry("agachamento", 70, "Profundidade adequada e joelho alinhado com o pé.",
                    check("Joelhos alinhados com os pés", "true", "Nunca deixe os joelhos fecharem para dentro"),
                    check("Profundidade mínima", "true", "Desça até o quadril ficar abaixo do joelho"),
                    check("Coluna neutra", "true", "Olhe para frente e mantenha a lordose lombar"),
                    check("Peso no meio do pé", "true", "Não transfira o peso para os calcanhares ou pontas"),
                    check("Quadril recua primeiro", "true", "Inicie o movimento levando o quadril para trás"),
                    cue("Empurre o chão para longe de você"),
                    cue("Abra o peito e puxe os ombros para trás"),
                    cue("Respire fundo e trave o abdômen antes de descer")),

            entry("leg press", 80, "Controle total e sem travar joelhos.",
                    check("Joelhos alinhados", "true", "Mantenha joelhos na direção dos pés"),
                    check("Amplitude completa", "true", "Desça até 90° sem soltar o peso"),
                    check("Não travar joelhos", "true", "Mantenha leve flexão no topo — nunca estique completamente"),
                    check("Quadril e costas fixos", "true", "Não deixe o quadril descolar do banco"),
                    cue("Controle a descida em 3 segundos"),
                    cue("Expire ao empurrar o peso")),

            entry("puxada frontal", 75, "Puxe a barra na direção do peito, não atrás da nuca.",
                    check("Barra na frente do corpo", "true", "A barra deve descer na frente do rosto até o peito"),
                    check("Cotovelos para baixo e para trás", "true", "Dirija os cotovelos em direção ao tronco"),
                    check("Escápulas ativadas", "true", "Aperte as escápulas no final do movimento"),
                    check("Tronco estável", "true", "Não balance o tronco — só os braços devem se mover"),
                    cue("Puxe a barra como se fosse quebrá-la ao meio"),
                    cue("Olhe para frente, não para cima")),

            entry("remada curvada", 70, "Coluna reta e cotovelos próximos ao corpo.",
                    check("Coluna neutra", "true", "Não arredonde as costas — mantenha a curvatura natural"),
                    check("Cotovelos próximos", "true", "Não abra os cotovelos para os lados"),
                    check("Retração escapular", "true", "Aperte as escápulas ao puxar a barra"),
                    check("Puxar até o abdômen", "true", "A barra deve tocar a região do estômago"),
                    cue("Puxe a barra como se fosse iniciar uma moto"),
                    cue("Controle a descida — não deixe o peso cair")),

            entry("desenvolvimento", 72, "Barra desce na frente do rosto, cotovelos levemente à frente.",
                    check("Barra na frente da cabeça", "true", "A barra desce na frente do rosto até o queixo"),
                    check("Cotovelos a 45°", "true", "Não abra os cotovelos para os lados (risco de ombro)"),
                    check("Punhos retos", "true", "Mantenha os punhos retos — não flexione para trás"),
                    check("Core contraído", "true", "Não arqueie as costas — mantenha o abdômen firme"),
                    cue("Empurre a barra em direção ao teto"),
                    cue("Mantenha o queixo neutro — não jogue a cabeça para trás")),

            entry("rosca direta", 78, "Cotovelos fixos ao lado do corpo.",
                    check("Cotovelos imóveis", "true", "Não mova os cotovelos — só o antebraço se move"),
                    check("Punhos retos", "true", "Não flexione os punhos durante o movimento"),
                    check("Movimento completo", "true", "Estenda completamente na descida, contraia no topo"),
                    check("Sem balanço", "true", "Não use o tronco para ajudar — sem 'roubo'"),
                    cue("Suba em 1 segundo, desça em 2 segundos"),
                    cue("Aperte o bíceps no topo por 1 segundo")),

            entry("triceps testa", 72, "Cotovelos apontando para o teto o tempo todo.",
                    check("Cotovelos fixos", "true", "Mantenha os cotovelos apontando para o teto"),
                    check("Barra atrás da cabeça", "true", "A barra desce atrás da linha dos olhos"),
                    check("Movimento apenas do antebraço", "true", "Braço fica parado — só antebraço se move"),
                    cue("Aponte os cotovelos para o teto e não mexa"),
                    cue("Controle a descida em 3 segundos")),

            entry("cadeira extensora", 80, "Movimento completo e controlado.",
                    check("Assento ajustado", "true", "O joelho deve ficar alinhado com o eixo da máquina"),
                    check("Extensão completa", "true", "Estenda totalmente a perna sem travar o joelho"),
                    check("Controle na descida", "true", "Não solte o peso — desça controlando"),
                    cue("Contraia o quadríceps no topo"),
                    cue("Não balance o tronco para ajudar")),

            entry("cadeira flexora", 80, "Quadril fixo no banco.",
                    check("Quadril colado no banco", "true", "Não levante o quadril — mantenha-o pressionado"),
                    check("Amplitude total", "true", "Leve o calcanhar em direção ao glúteo"),
                    check("Movimento lento", "true", "Evite velocidade — foque na contração"),
                    cue("Aperte os isquiotibiais no topo"),
                    cue("Desça em 3 segundos")),

            entry("stiff", 75, "Costas retas, movimento só do quadril.",
                    check("Coluna neutra", "true", "Não arredonde as costas em nenhum momento"),
                    check("Joelhos levemente flexionados", "true", "Não estique os joelhos — mantenha leve flexão"),
                    check("Barra próxima ao corpo", "true", "A barra desce rente às pernas"),
                    check("Movimento de quadril", "true", "Empine o quadril para trás — não dobre as costas"),
                    cue("Empurre o quadril para trás como se fosse fechar uma gaveta"),
                    cue("Olhe para frente e mantenha o peito aberto")),

            entry("crucifixo", 82, "Leve flexão nos cotovelos, movimento em arco.",
                    check("Leve flexão nos cotovelos", "true", "Mantenha os cotovelos levemente flexionados — fixos"),
                    check("Movimento em arco", "true", "Abra os braços em um arco, como se fosse abraçar uma árvore"),
                    check("Cotovelos na altura do ombro", "true", "Não desça além da linha dos ombros"),
                    check("Contração no centro", "true", "Aperte o peito no topo do movimento"),
                    cue("Abrace uma árvore imaginária"),
                    cue("Não estique os braços — mantenha o arco")),

            entry("elevação lateral", 80, "Cotovelos levemente flexionados, até a altura dos ombros.",
                    check("Cotovelos fixos", "true", "Mantenha leve flexão — não estique nem flexione mais durante o movimento"),
                    check("Altura correta", "true", "Pare quando os cotovelos estiverem na altura dos ombros"),
                    check("Sem impulso", "true", "Não balance o tronco para ajudar — use carga adequada"),
                    check("Polegar virado para baixo", "true", "Gire levemente os halteres como se fosse derramar água"),
                    cue("Levante os cotovelos, não os halteres"),
                    cue("Controle a descida em 2 segundos")),

            entry("prancha", 85, "Corpo em linha reta, abdômen contraído.",
                    check("Linha reta da cabeça ao calcanhar", "true", "Não deixe o quadril subir ou descer"),
                    check("Abdômen contraído", "true", "Puxe o umbigo em direção à coluna"),
                    check("Olhar para o chão", "true", "Não levante a cabeça — olhe entre as mãos"),
                    check("Respiração contínua", "true", "Não segure a respiração — inspire e expire profundamente"),
                    cue("Aperte o glúteo e contraia o abdômen"),
                    cue("Empurre o chão com os antebraços")),

            entry("abdominal", 82, "Curvatura da coluna, não elevação do tronco.",
                    check("Mãos na altura das orelhas", "true", "Não entrelace os dedos atrás da cabeça"),
                    check("Queixo longe do peito", "true", "Mantenha um punho de distância entre queixo e peito"),
                    check("Coluna curva", "true", "Role a coluna como se fosse um ouriço — não suba reto"),
                    check("Pés no chão", "true", "Pés firmes, joelhos a 90°"),
                    cue("Expire ao subir contraindo o abdômen"),
                    cue("Role a coluna vértebra por vértebra")),

            entry("panturrilha", 88, "Amplitude total, controle no topo e na descida.",
                    check("Amplitude completa", "true", "Desça até sentir o alongamento, suba até a ponta dos pés"),
                    check("Contração no topo", "true", "Segure 1 segundo no topo com máxima contração"),
                    check("Joelhos levemente flexionados", "true", "Não tranque os joelhos"),
                    cue("Suba o mais alto possível nos pés"),
                    cue("Desça lentamente em 3 segundos")),
            entry("passada", 75, "Joelho traseiro quase toca o chão, tronco reto.",
                    check("Joelho da frente alinhado", "true", "O joelho da frente não deve passar a ponta do pé"),
                    check("Tronco ereto", "true", "Não incline o tronco para frente — mantenha-o reto"),
                    check("Joelho traseiro próximo ao chão", "true", "Desça até o joelho de trás quase tocar o chão"),
                    check("Passo largo o suficiente", "true", "O passo deve ser largo — não curto"),
                    cue("Empurre o chão com o pé da frente para voltar"),
                    cue("Mantenha o peso distribuído entre os dois pés")),
            entry("barra fixa", 72, "Subida controlada, queixo acima da barra.",
                    check("Pegada firme", "true", "Mãos na largura dos ombros ou maior"),
                    check("Subida completa", "true", "Queixo acima da barra"),
                    check("Descida controlada", "true", "Não desça caindo — controle a fase excêntrica"),
                    check("Sem balanço", "true", "Não use o balanço do corpo — movimento limpo"),
                    cue("Puxe a barra em direção ao peito"),
                    cue("Aperte as escápulas no topo")),
            entry("voador", 82, "Movimento controlado sem usar impulso.",
                    check("Braços paralelos ao chão", "true", "Mantenha os braços na altura dos ombros"),
                    check("Leve flexão nos cotovelos", "true", "Não estique os braços completamente"),
                    check("Aperte no centro", "true", "Ao fechar, contraia o peito por 1 segundo"),
                    cue("Abrace à frente do peito"),
                    cue("Controle a abertura — não solte o peso"))
    );

    private static Map.Entry<String, FormKnowledge> entry(String name, int score, String summary,
                                                           FormCheckItem... checksAndCues) {
        List<FormCheckItem> checks = new java.util.ArrayList<>();
        List<String> cues = new java.util.ArrayList<>();
        boolean parsingCues = false;
        for (var item : checksAndCues) {
            if (item.description().equals("__cue__")) {
                cues.add(item.correction());
            } else {
                checks.add(item);
            }
        }
        return Map.entry(name.toLowerCase(), new FormKnowledge(score, summary,
                List.copyOf(checks), List.copyOf(cues)));
    }

    private static FormCheckItem check(String desc, String passed, String correction) {
        return new FormCheckItem(desc, "true".equals(passed), correction);
    }

    private static FormCheckItem cue(String text) {
        return new FormCheckItem("__cue__", true, text);
    }

    private record FormKnowledge(int score, String summary, List<FormCheckItem> checks, List<String> cues) {}
}
