// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaDeNombres = [];
let lista = document.querySelector('#listaAmigos');
let resultado = document.querySelector('#resultado');


function agregarAmigo(){
    let nombre = document.querySelector('#amigo').value;
    if(nombre != ""){
        listaDeNombres.push(nombre);
        document.querySelector('#amigo').value = "";
        let nuevoNombre = document.createElement("li");
        nuevoNombre.textContent = nombre;
        lista.appendChild(nuevoNombre);
        resultado.innerHTML = "";
    }
    else {
        alert("Porfavor ingrese un nombre");
    }

}

function actualizarLista(){
    
    lista.innerHTML = "";
    resultado.innerHTML = "";
}

function sortearAmigo(){

    if(listaDeNombres != ""){
        actualizarLista();
        let amigoSecreto = listaDeNombres[Math.floor(Math.random()*listaDeNombres.length)];
        let nuevoResultado = document.createElement("li");
        nuevoResultado.textContent = String(amigoSecreto);
        resultado.appendChild(nuevoResultado);
    }
    else {
        alert("No hay amigos para sortear");
    }

}

