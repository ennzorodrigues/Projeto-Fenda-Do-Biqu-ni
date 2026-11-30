// 1. Controle de Tamanho do Texto (A-, A, A+)
let tamanhoAtual = 16;
const htmlEl = document.documentElement;

document.getElementById('btn-aumentar-fonte').addEventListener('click', () => {
    if (tamanhoAtual < 24) {
        tamanhoAtual += 2;
        htmlEl.style.setProperty('--tamanho-base', `${tamanhoAtual}px`);
    }
});

document.getElementById('btn-diminuir-fonte').addEventListener('click', () => {
    if (tamanhoAtual > 12) {
        tamanhoAtual -= 2;
        htmlEl.style.setProperty('--tamanho-base', `${tamanhoAtual}px`);
    }
});

document.getElementById('btn-resetar-fonte').addEventListener('click', () => {
    tamanhoAtual = 16;
    htmlEl.style.setProperty('--tamanho-base', '16px');
});

// 2. Modo Alto Contraste
document.getElementById('btn-contraste').addEventListener('click', () => {
    document.body.classList.toggle('alto-contraste');
});

// 3. Leitor de Voz da Pesquisa Científica (Para pessoas cegas / baixa visão)
const btnLer = document.getElementById('btn-ler-pagina');
const btnParar = document.getElementById('btn-parar-leitura');
const sinteseVoz = window.speechSynthesis;

btnLer.addEventListener('click', () => {
    sinteseVoz.cancel();

    const intro = document.getElementById('introducao').innerText;
    const pesquisa = document.getElementById('conteudo-cientifico').innerText;
    const fala = new SpeechSynthesisUtterance(`${intro}. ${pesquisa}`);
    
    fala.lang = 'pt-BR';
    fala.rate = 1.05;

    fala.onstart = () => {
        btnLer.classList.add('oculto');
        btnParar.classList.remove('oculto');
    };

    fala.onend = () => {
        btnLer.classList.remove('oculto');
        btnParar.classList.add('oculto');
    };

    sinteseVoz.speak(fala);
});

btnParar.addEventListener('click', () => {
    sinteseVoz.cancel();
    btnLer.classList.remove('oculto');
    btnParar.classList.add('oculto');
});