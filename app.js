// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

let inputAmigo = document.getElementById("amigo");
let listaAmigos = document.getElementById("listaAmigos");
let listaResultado = document.getElementById("resultado");


function agregarAmigo() {
    let amigo = inputAmigo.value;
    if (amigo !== "") {
        amigos.push(amigo);
        inputAmigo.value = "";
        listaResultado.innerHTML = "";
        actualizarAmigos();
    } else {
        alert("Por favor, inserte un nombre");
    }
}

function actualizarAmigos() {

    listaAmigos.innerHTML = "";

    amigos.forEach(amigo => {
        listaAmigos.innerHTML += `
        <li>${amigo}</li>
        `;
    })
}

function sortearAmigo() {
    let cantidadAmigos = amigos.length;
    if (cantidadAmigos !== 0) {
        let indiceAleatorio = Math.floor(Math.random() * cantidadAmigos);

        let obtenerAmigo = amigos[indiceAleatorio];

        listaAmigos.innerHTML = "";

        listaResultado.innerHTML = `
        <li>${obtenerAmigo}</li>`;
    } else {
        alert("No hay amigos agregados");
    }
}