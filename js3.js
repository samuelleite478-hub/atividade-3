function calcularTempo() {

  let valor = Number(document.getElementById("inValor").value)
  let resposta = document.getElementById("outResposta")
  let trocoTexto = document.getElementById("outTroco")

  if (valor < 1.00) {
    resposta.innerText = "Valor Insuficiente"
    trocoTexto.innerText = ""
    return;
  }

  let tempo;
  let troco;

  if (valor >= 3.00) {
    tempo = 120;
    troco = valor - 3.00
  } else if (valor >= 1.75) {
    tempo = 60;
    troco = valor - 1.75
  } else {
    tempo = 30
    troco = valor - 1.00
  }

  resposta.innerText = "Tempo: " + tempo + " minutos"
  trocoTexto.innerText = troco > 0 ? "Troco: R$ " + troco.toFixed(2) : ""
}
let btConfirmar = document.getElementById("btConfirmar")
btConfirmar.addEventListener("click", calcularTempo)