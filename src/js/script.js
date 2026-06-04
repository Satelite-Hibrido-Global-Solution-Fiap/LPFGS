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

          