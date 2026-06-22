function sortear() {
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    if (de >= ate) {
        alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
        return;
    }

    if (quantidade > (ate - de + 1)) {
        alert('Campo "Quantidade" deve ser menor ou igual ao intervalo informado. Verifique!');
        return;
    }

    let listaDeSorteados = [];
    let num;

    for (let i = 0; i < quantidade; i++) {
        num = pegarNumeroAleatorio(de, ate);

        while (listaDeSorteados.includes(num)) {
            num = pegarNumeroAleatorio(de, ate);
        }

        listaDeSorteados.push(num);
    }

    listaDeSorteados.sort((a, b) => a - b);

    let numerosHTML = listaDeSorteados
        .map(numero => `<span class="numero-sorteado">${numero}</span>`)
        .join(', ');

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${numerosHTML}</label>`;

    let imagemReacao = document.getElementById("imagem-reacao");
    imagemReacao.src = "./img/wojak-pointing.png";
    imagemReacao.classList.add(".modo-efeito-para-wojak");

    alterarStatusBotao(true);
}

function pegarNumeroAleatorio(numMin, numMax) {
    return Math.floor(Math.random() * (numMax - numMin + 1)) + numMin;
}

/**
 * Controla o estado do botão de reiniciar de forma explícita
 * @param {boolean} ativar - true para ativar o botão, false para desativar
 */

function alterarStatusBotao(ativar) {
    let botaoReiniciar = document.getElementById("btn-reiniciar");

    if (ativar) {
        botaoReiniciar.classList.remove("container__botao-desabilitado");
        botaoReiniciar.classList.add("container__botao");
        botaoReiniciar.removeAttribute("disabled");
    } else {
        botaoReiniciar.classList.remove("container__botao");
        botaoReiniciar.classList.add("container__botao-desabilitado");
    }
}

function reiniciar() {
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    document.getElementById("resultado").innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';

    let imagemReacao = document.getElementById("imagem-reacao");
    imagemReacao.src = "./img/monkey-pondering.png";
    imagemReacao.classList.remove(".modo-efeito-para-wojak");

    alterarStatusBotao(false);
}