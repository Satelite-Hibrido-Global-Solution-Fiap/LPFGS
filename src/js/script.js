document.addEventListener('DOMContentLoaded', () => {

    // Seleciona todas as seções e os itens do menu de navegação
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    // Função para destacar qual seção o usuário está visualizando
    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            // Verifica se o scroll atual está dentro dos limites da seção
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Remove a classe 'active' de todos os links e adiciona no link atual
        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });

    // Inicializa o gerador dinâmico do Quiz ao carregar a página completamente
    construirQuizEstrutura();
});
// ==========================================================================
// A. CONTROLE DE ALTERNÂNCIA DE COR DE FUNDO (TEMA)
// ==========================================================================
function mudarTema(classeAlvo) {
    // Limpa os estilos aplicados por temas anteriores e injeta o selecionado
    document.body.className = '';
    document.body.classList.add(classeAlvo);
}

// ==========================================================================
// B. CONTROLE DINÂMICO DE SLIDESHOW (3 IMAGENS)
// ==========================================================================
let slideAtual = 1;
mostrarGaleriaSlides(slideAtual);

function mudarSlide(direcao) {
    mostrarGaleriaSlides(slideAtual += direcao);
}

function mostrarGaleriaSlides(posicao) {
    let colecaoSlides = document.getElementsByClassName("slide");
    
    if (posicao > colecaoSlides.length) { slideAtual = 1; }    
    if (posicao < 1) { slideAtual = colecaoSlides.length; }
    
    for (let i = 0; i < colecaoSlides.length; i++) {
        colecaoSlides[i].style.display = "none";  
    }
    
    if (colecaoSlides.length > 0) {
        colecaoSlides[slideAtual - 1].style.display = "block";  
    }
}

// Passagem automatizada nativa a cada 5 segundos
setInterval(() => { mudarSlide(1); }, 5000);

// ==========================================================================
// C. ENGINE DO QUIZ DINÂMICO (10 PERGUNTAS SOBRE O TEMA)
// ==========================================================================
const matrizPerguntas = [
    { p: "1. Qual o risco principal do acúmulo de lixo na órbita terrestre?", r: "Provocar colisões em cadeia, danificando infraestruturas ativas", o: ["Provocar variações climáticas extremas nas calotas polares", "Provocar colisões em cadeia, danificando infraestruturas ativas", "Bloquear totalmente a recepção de luz solar na Terra"] },
    { p: "2. Qual a tecnologia utilizada para guiar o satélite até os detritos?", r: "Câmera óptica de alta performance combinada com Inteligência Artificial", o: ["Sinais de rádio transmitidos pelas próprias sucatas", "Câmera óptica de alta performance combinada com Inteligência Artificial", "Sensores magnéticos baseados no núcleo terrestre"] },
    { p: "3. O que o satélite da Infinite Dreams lançará para conter satélites inativos?", r: "Uma rede mecânica de contenção estável", o: ["Um feixe de laser de fusão térmica", "Ganchos e cabos de aço perfurantes", "Uma rede mecânica de contenção estável"] },
    { p: "4. Qual a destinação final dada aos destroços capturados?", r: "Reentrada induzida na atmosfera terrestre para liquefação/queima", o: ["Reentrada induzida na atmosfera terrestre para liquefação/queima", "Arremesso definitivo para fora do Sistema Solar", "Armazenamento em uma base compartilhada na superfície lunar"] },
    { p: "5. Quem constitui o público-alvo prioritário da proposta?", r: "Agências governamentais, seguradoras aeroespaciais e operadoras de constelações", o: ["Usuários finais de smartphones e telefonia móvel comum", "Agências governamentais, seguradoras aeroespaciais e operadoras de constelações", "ONGs focadas exclusivamente na conservação marinha"] },
    { p: "6. Qual serviço cotidiano fundamental correria sério perigo sem a remoção do lixo espacial?", r: "Sistemas de posicionamento global (GPS), conexões de internet e meteorologia", o: ["Sistemas de distribuição de energia elétrica residencial via cabo", "Sistemas de posicionamento global (GPS), conexões de internet e meteorologia", "Transmissões de rádio locais de ondas curtas (AM)"] },
    { p: "7. Como o satélite coletor se mantém energeticamente autossuficiente?", r: "Por meio de painéis e placas solares fotovoltaicas integradas", o: ["Por meio de painéis e placas solares fotovoltaicas integradas", "Através de reatores térmicos movidos a combustíveis fósseis", "Dependendo apenas de cargas prévias de baterias de lítio descartáveis"] },
    { p: "8. Que estrutura tripulada internacional está sob constante ameaça de fragmentos?", r: "Estação Espacial Internacional (ISS)", o: ["Telescópio Espacial Hubble", "Estação Espacial Internacional (ISS)", "Constelação de Satélites de Monitoramento Geoestacionário"] },
    { p: "9. O que significa o termo técnico 'desorbitar' um artefato?", r: "Forçar a perda de altitude do objeto visando sua desintegração atmosférica", o: ["Direcionar o objeto para órbitas estáveis acima da exosfera", "Forçar a perda de altitude do objeto visando sua desintegração atmosférica", "Alterar a inclinação orbital para alinhar com o equador do planeta"] },
    { p: "10. Qual instituição acadêmica avalia e sela a criação deste portal global?", r: "FIAP", o: ["NASA", "ESA", "FIAP"] }
];

function construirQuizEstrutura() {
    const renderizador = document.getElementById('quiz-dinamico');
    if (!renderizador) return;
    renderizador.innerHTML = '';

    matrizPerguntas.forEach((elemento, idQuestao) => {
        let blocoQuestao = `
            <div class="cartao-quiz-pergunta">
                <p class="titulo-pergunta-quiz">${elemento.p}</p>
        `;
        
        elemento.o.forEach(alternativa => {
            blocoQuestao += `
                <label class="rotulo-opcao-quiz">
                    <input type="radio" name="pergunta-id-${idQuestao}" value="${alternativa}">
                    ${alternativa}
                </label>
            `;
        });
        
        blocoQuestao += `</div>`;
        renderizador.innerHTML += blocoQuestao;
    });
}

function validarResultadoQuiz() {
    let questoesRespondidas = 0;
    let totalAcertos = 0;

    matrizPerguntas.forEach((elemento, id) => {
        const seletoresOpcao = document.getElementsByName(`pergunta-id-${id}`);
        let opcaoChecada = "";

        for (const inputRadio of seletoresOpcao) {
            if (inputRadio.checked) {
                opcaoChecada = inputRadio.value;
                questoesRespondidas++;
                break;
            }
        }

        if (opcaoChecada === elemento.r) {
            totalAcertos++;
        }
    });

    if (questoesRespondidas < 10) {
        alert("O quiz requer atenção total! Por favor, responda a todas as 10 perguntas antes de submeter.");
        return;
    }

    const painelResultado = document.getElementById('caixa-resultado-quiz');
    painelResultado.innerHTML = `Resultado Final: Você pontuou ${totalAcertos} de 10 acertos possíveis! Aproveitamento de ${totalAcertos * 10}% da meta.`;
    painelResultado.className = "caixa-resultado-visivel";
}

// ==========================================
// D. VALIDAÇÃO DE CAMPOS DE FORMULÁRIO (IMPEDIR VAZIOS)
// ==========================================
const formularioContato = document.getElementById('form-contato-fale');
if (formularioContato) {
    formularioContato.addEventListener('submit', function(evento) {
        evento.preventDefault(); // Retém o envio nativo do navegador
        
        const inputNome = document.getElementById('txt-nome');
        const inputEmail = document.getElementById('txt-email');
        const inputMensagem = document.getElementById('txt-mensagem');
        
        let validacaoGeralStatus = true;

        // Validação - Campo Nome Vazio
        if (inputNome.value.trim() === "") {
            document.getElementById('erro-txt-nome').style.display = "block";
            validacaoGeralStatus = false;
        } else {
            document.getElementById('erro-txt-nome').style.display = "none";
        }

        // Validação - Campo Email Vazio
        if (inputEmail.value.trim() === "") {
            document.getElementById('erro-txt-email').style.display = "block";
            validacaoGeralStatus = false;
        } else {
            document.getElementById('erro-txt-email').style.display = "none";
        }

        // Validação - Campo Mensagem Vazio
        if (inputMensagem.value.trim() === "") {
            document.getElementById('erro-txt-mensagem').style.display = "block";
            validacaoGeralStatus = false;
        } else {
            document.getElementById('erro-txt-mensagem').style.display = "none";
        }

        // Caso todos os campos estejam preenchidos com sucesso
        if (validacaoGeralStatus) {
            const alertaSucesso = document.getElementById('painel-sucesso-form');
            alertaSucesso.className = "painel-sucesso-visivel";
            this.reset(); // Limpa as caixas de texto
            
            setTimeout(() => {
                alertaSucesso.className = "escondido";
            }, 5000);
        }
    });
}





          