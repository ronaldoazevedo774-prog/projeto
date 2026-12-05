const seletorCor = document.querySelector("#corPainel")
const cartao = document.querySelector("#cartao")
const botaoDestacar = document.querySelector("#destacar")
const botaoRestaurar = document.querySelector("#restaurar")


function mudarCor() {
    cartao.style.backgroundColor = seletorCor.value

    if (seletorCor.value === "#233252") {
        cartao.style.color = "#ffffff"
    } else {
        cartao.style.color = "#333333"
    }
}


function destacarTexto() {
    if (seletorCor.value === "#233252") {
        cartao.style.color = "#ffb900"
    } else {
        cartao.style.color = "#173d68"
    }

    cartao.style.fontSize = "23px"
}


function restaurarPainel() {
    cartao.style.backgroundColor = "#ffffff"
    cartao.style.color = "#333333"
    cartao.style.fontSize = "18px"

    seletorCor.value = "#ffffff"
}


seletorCor.addEventListener("change", mudarCor)
botaoDestacar.addEventListener("click", destacarTexto)
botaoRestaurar.addEventListener("click", restaurarPainel)