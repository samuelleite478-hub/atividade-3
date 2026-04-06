function verificarTriangulo() {

  let a = Number(document.getElementById("inLadoA").value)
  let b = Number(document.getElementById("inLadoB").value)
  let c = Number(document.getElementById("inLadoC").value)

  let resposta = document.getElementById("outResposta")
  let tipo = document.getElementById("outTipo")

  if (a < b + c && b < a + c && c < a + b) {

    resposta.innerText = "Formam um Triângulo"

    if (a === b && b === c) {
      tipo.innerText = "Tipo: Equilátero"
    } else if (a === b || a === c || b === c) {
      tipo.innerText = "Tipo: Isósceles"
    } else {
      tipo.innerText = "Tipo: Escaleno"
    }

  } else {
    resposta.innerText = "Não formam um Triângulo"
    tipo.innerText = ""
  }
}

let btVerificar = document.getElementById("btVerificar")
btVerificar.addEventListener("click", verificarTriangulo)