function verificarParImpar() {

  let numero = Number(document.getElementById("inNumero").value)
  let resposta = document.getElementById("outResposta")

  if (numero % 2 === 0) {
    resposta.innerText = "Resultado: " +numero+ " é Par"
  } else {
    resposta.innerText = "Resultado: "+numero+" é Ímpar"
  }
}

let btVerificar = document.getElementById("btVerificar");
btVerificar.addEventListener("click", verificarParImpar);