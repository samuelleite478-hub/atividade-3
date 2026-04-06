function verificarVelocidade() {

  let permitida = Number(document.getElementById("inPermitida").value)
  let condutor = Number(document.getElementById("inCondutor").value)
  let resposta = document.getElementById("outResposta")

  if (condutor <= permitida) {
    resposta.innerText = "Situação: Sem Multa"
  } else if (condutor <= permitida * 1.2) {
    resposta.innerText = "Situação: Multa Leve"
  } else {
    resposta.innerText = "Situação: Multa Grave"
  }
}
let btVerificar = document.getElementById("btVerificar")
btVerificar.addEventListener("click", verificarVelocidade)