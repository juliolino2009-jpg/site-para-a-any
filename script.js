function atualizarContador(){

let dataInicio = new Date("2024-12-19 22:30:47")
let agora = new Date()

let diferenca = agora - dataInicio

let dias = Math.floor(diferenca / (1000 * 60 * 60 * 24))
let horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24)
let minutos = Math.floor((diferenca / (1000 * 60)) % 60)
let segundos = Math.floor((diferenca / 1000) % 60)

document.getElementById("contador").innerHTML =
dias + " dias " +
horas + " horas " +
minutos + " minutos " +
segundos + " segundos ❤️"

}

setInterval(atualizarContador,1000)
const texto = "Você é a melhor coisa que aconteceu na minha vida. Cada momento com você é especial ❤️"

let i = 0

function escreverMensagem(){

if(i < texto.length){
document.getElementById("mensagem").innerHTML += texto.charAt(i)
i++
setTimeout(escreverMensagem, 80)
}

}

escreverMensagem()
function mostrarFotos(){
document.getElementById("galeria").style.display = "flex"
}
const musica = document.getElementById("musica")
const play = document.getElementById("play")
const progresso = document.getElementById("progresso")
const tempo = document.getElementById("tempo")

play.onclick = function(){

if(musica.paused){
musica.play()
play.innerHTML = "⏸"
}else{
musica.pause()
play.innerHTML = "▶"
}

}

musica.addEventListener("timeupdate", function(){

let porcentagem = (musica.currentTime / musica.duration) * 100
progresso.value = porcentagem

let minutos = Math.floor(musica.currentTime / 60)
let segundos = Math.floor(musica.currentTime % 60)

if(segundos < 10){
segundos = "0" + segundos
}

tempo.innerHTML = minutos + ":" + segundos

})

progresso.oninput = function(){

musica.currentTime = (progresso.value / 100) * musica.duration

}