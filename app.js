function sortear() {
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    console.log(`Quantidade: ${quantidade}`);
    console.log(`De: ${de}`);
    console.log(`Até: ${ate}`);

    if (de >= ate) {
        alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
        return;
    }

    if (quantidade > (ate - de + 1)) {
        alert('Campo "Quantidade" deve ser menor ou igual ao intervalo informado no campo "Do número" até o campo "Até o número". Verifique!');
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
    console.log(listaDeSorteados);

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${listaDeSorteados}</label>`;

    alterarStatusBotao();
}

function pegarNumeroAleatorio(numMin, numMax) {
    return Math.floor(Math.random() * (numMax - numMin + 1)) + numMin;
}

function alterarStatusBotao() {
    let botaoReiniciar = document.getElementById("btn-reiniciar");

    if (botaoReiniciar.classList.contains("container__botao-desabilitado")) {
        botaoReiniciar.classList.remove("container__botao-desabilitado");
        botaoReiniciar.classList.add("container__botao");
    } else {
        botaoReiniciar.classList.remove("container__botao");
        botaoReiniciar.classList.add("container__botao-desabilitado");
    }
}

function reiniciar() {
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    document.getElementById("resultado").innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';

    alterarStatusBotao();
}