// ==========================================
// 1. ABERTURA CLÁSSICA DO SERIADO
// ==========================================
const falasAbertura = [
    { emoji: "🏴‍☠️", texto: "Capitão: Vocês estão prontas, crianças?" },
    { emoji: "👧👦", texto: "Crianças: Estamos prontos, Capitão!" },
    { emoji: "🏴‍☠️", texto: "Capitão: Eu não ouvi direito!" },
    { emoji: "📣", texto: "Crianças: ESTAMOS PRONTOS, CAPITÃO!!" },
    { emoji: "🍍", texto: "Capitão: Ohhhhhhh! Vive num abacaxi e mora no mar?" },
    { emoji: "🧽", texto: "Coro: BOB ESPONJA CALÇA QUADRADA!" },
    { emoji: "🟨", texto: "Capitão: Tem a cor amarela e espirra água?" },
    { emoji: "🧽", texto: "Coro: BOB ESPONJA CALÇA QUADRADA!" },
    { emoji: "🌊", texto: "Todos: Bob Esponja Calça Quadrada! Bob Esponja Calça Quadrada! (Flauta de nariz)" }
];

const btnAbertura = document.getElementById('btn-iniciar-abertura');
const legendaAbertura = document.getElementById('legenda-abertura');
const personagemAbertura = document.getElementById('personagem-abertura');
let aberturaRodando = false;

btnAbertura.addEventListener('click', () => {
    if (aberturaRodando) return;
    aberturaRodando = true;
    btnAbertura.disabled = true;

    let indice = 0;

    function proximaFala() {
        if (indice >= falasAbertura.length) {
            aberturaRodando = false;
            btnAbertura.disabled = false;
            return;
        }

        const atual = falasAbertura[indice];
        personagemAbertura.textContent = atual.emoji;
        legendaAbertura.textContent = atual.texto;

        // Fala a frase em voz alta se o navegador suportar
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const fala = new SpeechSynthesisUtterance(atual.texto.replace(/^[^:]+:\s*/, ''));
            fala.lang = 'pt-BR';
            window.speechSynthesis.speak(fala);
        }

        indice++;
        setTimeout(proximaFala, 3000);
    }

    proximaFala();
});

// ==========================================
// 2. JOGO 1: CAÇA ÀS ÁGUAS-VIVAS (FUNCIONAL)
// ==========================================
const btnStartJ1 = document.getElementById('btn-start-j1');
const arenaJ1 = document.getElementById('arena-j1');
const placarJ1El = document.getElementById('placar-j1');
const tempoJ1El = document.getElementById('tempo-j1');

let pontosJ1 = 0;
let tempoJ1 = 20;
let j1Ativo = false;
let timerJ1, spawnerJ1;

btnStartJ1.addEventListener('click', () => {
    if (j1Ativo) return;
    j1Ativo = true;
    pontosJ1 = 0;
    tempoJ1 = 20;
    placarJ1El.textContent = pontosJ1;
    tempoJ1El.textContent = tempoJ1;
    arenaJ1.innerHTML = '';
    btnStartJ1.disabled = true;

    timerJ1 = setInterval(() => {
        tempoJ1--;
        tempoJ1El.textContent = tempoJ1;
        if (tempoJ1 <= 0) encerrarJ1();
    }, 1000);

    spawnerJ1 = setInterval(criarAlvoJ1, 700);
});

function criarAlvoJ1() {
    if (!j1Ativo) return;

    const alvo = document.createElement('button');
    alvo.classList.add('alvo-jogo');
    
    // 75% chance de ser água-viva (+1 ponto), 25% chance de ser âncora (-1 ponto)
    const ehAguaViva = Math.random() < 0.75;
    alvo.textContent = ehAguaViva ? '🪼' : '⚓';
    alvo.setAttribute('aria-label', ehAguaViva ? 'Água-viva, clique para ganhar ponto' : 'Âncora, cuidado para não clicar');

    const maxX = Math.max(10, arenaJ1.clientWidth - 65);
    const maxY = Math.max(10, arenaJ1.clientHeight - 65);

    alvo.style.left = `${Math.random() * maxX}px`;
    alvo.style.top = `${Math.random() * maxY}px`;

    alvo.addEventListener('click', () => {
        if (!j1Ativo) return;
        if (ehAguaViva) {
            pontosJ1++;
            alvo.textContent = '✨';
        } else {
            pontosJ1 = Math.max(0, pontosJ1 - 1);
            alvo.textContent = '💥';
        }
        placarJ1El.textContent = pontosJ1;
        setTimeout(() => alvo.remove(), 150);
    });

    arenaJ1.appendChild(alvo);

    setTimeout(() => {
        if (alvo.parentElement) alvo.remove();
    }, 1400);
}

function encerrarJ1() {
    j1Ativo = false;
    clearInterval(timerJ1);
    clearInterval(spawnerJ1);
    btnStartJ1.disabled = false;
    arenaJ1.innerHTML = `<p style="font-size:1.3rem; font-weight:bold; text-align:center; padding:15px;">Fim de jogo! Você fez ${pontosJ1} pontos!</p>`;
}

// ==========================================
// 3. JOGO 2: CHAPEIRO DO SIRI CASCUDO (FUNCIONAL)
// ==========================================
const ingredientesDisponiveis = ['🍞 Pão', '🥩 Hambúrguer', '🧀 Queijo', '🥬 Alface', '🍅 Tomate'];
let pedidoAtual = [];
let pratoDoJogador = [];
let pedidosConcluidos = 0;

const btnNovoPedido = document.getElementById('btn-novo-pedido');
const textoPedidoEl = document.getElementById('texto-pedido');
const pratoAtualEl = document.getElementById('prato-atual');
const placarJ2El = document.getElementById('placar-j2');
const feedbackJ2El = document.getElementById('feedback-j2');
const botoesIng = document.querySelectorAll('.btn-ingrediente');

btnNovoPedido.addEventListener('click', gerarNovoPedido);

function gerarNovoPedido() {
    pedidoAtual = ['🍞 Pão'];
    // Adiciona 2 ou 3 recheios aleatórios
    const qtdRecheios = Math.floor(Math.random() * 2) + 2;
    const recheios = ['🥩 Hambúrguer', '🧀 Queijo', '🥬 Alface', '🍅 Tomate'];

    for (let i = 0; i < qtdRecheios; i++) {
        const sorteado = recheios[Math.floor(Math.random() * recheios.length)];
        pedidoAtual.push(sorteado);
    }
    pedidoAtual.push('🍞 Pão');

    pratoDoJogador = [];
    textoPedidoEl.textContent = pedidoAtual.join(' ➔ ');
    pratoAtualEl.textContent = 'Vazio (Clique nos ingredientes abaixo)';
    feedbackJ2El.textContent = '';
}

botoesIng.forEach(botao => {
    botao.addEventListener('click', () => {
        if (pedidoAtual.length === 0) {
            feedbackJ2El.textContent = '⚠️ Clique em "Novo Pedido" primeiro!';
            return;
        }

        const ingEscolhido = botao.getAttribute('data-ing');
        const indiceEsperado = pratoDoJogador.length;

        if (ingEscolhido === pedidoAtual[indiceEsperado]) {
            pratoDoJogador.push(ingEscolhido);
            pratoAtualEl.textContent = pratoDoJogador.join(' ➔ ');
            feedbackJ2El.textContent = '✅ Ingrediente certo!';

            // Verifica se completou o hambúrguer
            if (pratoDoJogador.length === pedidoAtual.length) {
                pedidosConcluidos++;
                placarJ2El.textContent = pedidosConcluidos;
                feedbackJ2El.textContent = '🎉 Hambúrguer de Siri perfeito! Clique em "Novo Pedido" para continuar.';
                pedidoAtual = [];
            }
        } else {
            // Errou a ordem, limpa o prato para tentar de novo
            pratoDoJogador = [];
            pratoAtualEl.textContent = 'Vazio (Tente novamente)';
            feedbackJ2El.textContent = `❌ Ops! O cliente pediu "${pedidoAtual[indiceEsperado]}" nessa camada. Comece o prato de novo!`;
        }
    });
});