// --- SISTEMA DO QUIZ ---
const dadosQuiz = [
    {
        pergunta: "Qual a porcentagem aproximada de água doce consumida pelo agronegócio no Brasil?",
        opcoes: ["Cerca de 30%", "Cerca de 50%", "Cerca de 70%", "Cerca de 90%"],
        correta: 2
    },
    {
        pergunta: "Qual modelo de agricultura produz cerca de 70% dos alimentos básicos consumidos no Brasil?",
        opcoes: ["Monocultura de exportação", "Agricultura familiar", "Pecuária extensiva", "Cultivo hidropônico industrial"],
        correta: 1
    },
    {
        pergunta: "O que caracteriza um sistema de Agrofloresta?",
        opcoes: ["Derrubar florestas para plantar capim", "Plantar apenas uma espécie de árvore exótica", "Integrar árvores nativas com lavouras e/ou animais", "Usar robôs e inteligência artificial sem plantas reais"],
        correta: 2
    }
];

let indicePerguntaAtual = 0;

function carregarPergunta() {
    const perguntaAtual = dadosQuiz[indicePerguntaAtual];
    document.getElementById("pergunta").innerText = perguntaAtual.pergunta;
    
    const containerAlternativas = document.getElementById("alternativas");
    containerAlternativas.innerHTML = "";
    document.getElementById("resultado-quiz").innerText = "";

    perguntaAtual.opcoes.forEach((opcao, index) => {
        const botao = document.createElement("button");
        botao.innerText = opcao;
        botao.classList.add("btn-opcao");
        botao.onclick = () => verificarResposta(index);
        containerAlternativas.appendChild(botao);
    });
}

function verificarResposta(opcaoSelecionada) {
    const correto = dadosQuiz[indicePerguntaAtual].correta;
    const campoResultado = document.getElementById("resultado-quiz");

    if(opcaoSelecionada === correto) {
        campoResultado.innerHTML = "<span style='color: green;'>Correto! Excelente.</span>";
    } else {
        campoResultado.innerHTML = `<span style='color: red;'>Incorreto. A resposta certa era: ${dadosQuiz[indicePerguntaAtual].opcoes[correto]}</span>`;
    }

    // Avança para a próxima pergunta após 2.5 segundos
    setTimeout(() => {
        indicePerguntaAtual = (indicePerguntaAtual + 1) % dadosQuiz.length;
        carregarPergunta();
    }, 2500);
}


// --- JOGO DA MEMÓRIA ---
// Pares de termos e conceitos equivalentes
const itensCard = [
    { id: 1, texto: "70% da Água" }, { id: 1, texto: "Consumo Agro" },
    { id: 2, texto: "Família" }, { id: 2, texto: "70% dos Alimentos" },
    { id: 3, texto: "Agrofloresta" }, { id: 3, texto: "Árvores + Lavouras" },
    { id: 4, texto: "Drones" }, { id: 4, texto: "Mapeamento de Pragas" },
    { id: 5, texto: "Bioinsumos" }, { id: 5, texto: "Defensivos Naturais" },
    { id: 6, texto: "Preservação" }, { id: 6, texto: "Futuro Sustentável" }
];

// Embaralha as cartas
itensCard.sort(() => Math.random() - 0.5);

const containerMemoria = document.getElementById("memory-game");
let cartasViradas = [];
let paresEncontrados = 0;

function criarTabuleiro() {
    itensCard.forEach((item, index) => {
        const card = document.createElement("div");
        card.classList.add("memory-card");
        card.dataset.id = item.id;
        card.dataset.index = index;
        card.innerText = item.texto;
        card.addEventListener("click", virarCarta);
        containerMemoria.appendChild(card);
    });
}

function virarCarta() {
    if (cartasViradas.length === 2 || this.classList.contains("flipped") || this.classList.contains("matched")) {
        return;
    }

    this.classList.add("flipped");
    cartasViradas.push(this);

    if (cartasViradas.length === 2) {
        checarPar();
    }
}

function checarPar() {
    const card1 = cartasViradas[0];
    const card2 = cartasViradas[1];

    if (card1.dataset.id === card2.dataset.id) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        paresEncontrados++;
        cartasViradas = [];

        if (paresEncontrados === itensCard.length / 2) {
            document.getElementById("vitoria-jogo").innerText = "Parabéns! Você combinou todas as práticas sustentáveis!";
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            cartasViradas = [];
        }, 1200);
    }
}

// Inicializar os componentes ao carregar a página
window.onload = () => {
    carregarPergunta();
    criarTabuleiro();
};