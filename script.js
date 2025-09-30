let calculoFinalizado = false;

function insert(num) {
    let resultado = document.getElementById('resultado');
    let valor = resultado.innerText;

    if (calculoFinalizado) {
        resultado.innerText = "";
        calculoFinalizado = false;
    }

    // Evita operadores consecutivos
    if ("+-*/".includes(num)) {
        if (valor === "" || "+-*/".includes(valor.slice(-1))) return;
    }

    // Evita mais de um ponto/virgula no mesmo número
    if (num === "." || num === ",") {
        let partes = valor.split(/([+\-*/])/);
        let ultimoNumero = partes[partes.length - 1];
        if (ultimoNumero.includes(",") || ultimoNumero.includes(".")) return;
        resultado.innerText += ",";
        return;
    }

    resultado.innerText += num;
    ajustarFonte();

}



function clean() {
    document.getElementById('resultado').innerHTML = "";
    calculoFinalizado = false;
}

function clearEntry() {
    let visor = document.getElementById('resultado');
    let valor = visor.innerText;

    if (!valor) return;

    // Divide a expressão em partes usando operadores como separador
    let partes = valor.split(/([+\-*/])/);

    // Remove espaços vazios resultantes do split
    partes = partes.filter(p => p.trim() !== "");

    if (partes.length === 0) return;

    // Remove a última parte se for um número
    let ultimaParte = partes[partes.length - 1];

    if (!["+", "-", "*", "/"].includes(ultimaParte)) {
        partes.pop(); // remove o último número
    }

    // Atualiza o visor com as partes restantes
    visor.innerText = partes.join("");
}

function apagarUltimo() {
  let visor = document.getElementById("resultado");
  visor.innerText = visor.innerText.slice(0, -1);
}


function inverterSinal() {
    let visor = document.getElementById("resultado");
    let valor = visor.innerText;

    if (!valor) return;

    let match = valor.match(/(-?\d+([.,]\d+)?)$/);

    if (match) {
        let ultimoNumero = match[0];
        let invertido = ultimoNumero.startsWith("-") ? ultimoNumero.substring(1) : "-" + ultimoNumero;
        visor.innerText = valor.slice(0, -ultimoNumero.length) + invertido;
    }
    ajustarFonte();
}

function calcular() {
  let resultadoDiv = document.getElementById('resultado');
  let expressaoDiv = document.getElementById('expressao');
  let expressao = resultadoDiv.innerText;
  let expressaoConvertida = expressao.replace(/,/g, ".");

  try {
    let resultado = Function('"use strict";return (' + expressaoConvertida + ')')();
    expressaoDiv.innerText = expressao;  // expressão em cima
    resultadoDiv.innerText = resultado.toString().replace(/\./g, ","); // resultado embaixo
    calculoFinalizado = true;
  } catch (e) {
    resultadoDiv.innerText = "Error";
    expressaoDiv.innerText = "";
    calculoFinalizado = true;
  }
}


function porcentagem() {
    let visor = document.getElementById("resultado");
    let valor = visor.innerText;

    if (!valor) return;

    let match = valor.match(/(-?\d+([.,]\d+)?)$/);

    if (match) {
        let ultimoNumero = match[0];
        let numero = parseFloat(ultimoNumero.replace(",", "."));
        let resultado = numero / 100;
        visor.innerText = valor.slice(0, -ultimoNumero.length) + resultado.toString().replace(".", ",");
    }
    ajustarFonte();
}

function ajustarFonte() {
    let visor = document.getElementById("resultado");
    let maxWidth = visor.clientWidth;
    let fontSize = 32; // tamanho base
    visor.style.fontSize = fontSize + "px";

    // enquanto o texto for maior que o visor, diminui
    while (visor.scrollWidth > maxWidth && fontSize > 12) {
        fontSize--;
        visor.style.fontSize = fontSize + "px";
    }
}


document.addEventListener("keydown", function (event) {
    let key = event.key;

    function apagarUltimoDigito() {
        let resultado = document.getElementById("resultado");
        resultado.innerText = resultado.innerText.slice(0, -1);
    }

    if (!isNaN(key)) insert(key);
    else if ("+-*/".includes(key)) insert(key);
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calcular();
    }
    else if (key === "." || key === ",") insert(".");
    else if (key === "Escape") clean(); // tecla ESC agora limpa tudo (C)
    else if (key === "Backspace") clearEntry(); // Backspace apaga o último número (CE)
    else if (key === "i") inverterSinal();
    else if (key === "%") porcentagem();
    else if (key === "Delete") apagarUltimoDigito();
});

