// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.

// Se declara el arreglo de la lista de amigos.
let listaAmigos = [];

// Función Agregar amigo
function agregarAmigo() {
    let nombreAmigo = document.getElementById('amigo').value;

    if (nombreAmigo === "") {
        alert("Nombre no valido, agrega un nombre valido.");
        limpiar();
        return;
    }else{
        if (listaAmigos.includes(nombreAmigo)) {
            alert("El nombre ya está en la lista, agrega una diferente.");
            limpiar();
        }else{
            listaAmigos.push(nombreAmigo);
            let numeroListaAmigos = listaAmigos.length;
            asignarTextoElemento('#listaAmigos',listaAmigos);
            console.log(nombreAmigo);
            console.log(numeroListaAmigos);
            limpiar();
        }
    }

    //console.log(listaAmigos);
}

// Función Sortear Amigo
function sortearAmigo() {
    let numeroSorteo = Math.floor(Math.random()*listaAmigos.length);
    asignarTextoElemento('#resultado',"Tu amigo secreto es " + listaAmigos[numeroSorteo]);
}

// Función Limpiar Input del nombre.
function limpiar() {
    document.querySelector('#amigo').value = "";
}

// Función que asigna texto a un elemento HTML
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

// Función Nuevo Sorteo
function nuevoSorteo() {
    listaAmigos = [];
    asignarTextoElemento('#listaAmigos',listaAmigos);
    asignarTextoElemento('#resultado',"");
    limpiar();
}