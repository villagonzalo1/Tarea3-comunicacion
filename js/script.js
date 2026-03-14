const contador = document.getElementById("contador");

const fechaEvento = new Date("October 30, 2026 19:30:00").getTime();

setInterval(function () {

const ahora = new Date().getTime();

const diferencia = fechaEvento - ahora;

const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));

contador.innerHTML =
"Faltan " + dias + " días " +
horas + " horas " +
minutos + " minutos";

}, 1000);



const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function (e) {

e.preventDefault();

alert("🎃 ¡Tu reserva fue enviada!");

formulario.reset();

});



const musica = document.getElementById("musica");

const botonMusica = document.getElementById("btnMusica");

botonMusica.addEventListener("click", function () {

if (musica.paused) {

musica.play();
botonMusica.innerHTML = "🔊 Música ON";

} else {

musica.pause();
botonMusica.innerHTML = "🔇 Música OFF";

}

});