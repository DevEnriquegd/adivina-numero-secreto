let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;  
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('numeroUsuario').value);
    if (numeroDeUsuario == numeroSecreto) {
        asignarTextoElemento('p', `Has acertado el número secreto y lo adivinaste en ${intentos} ${intentos == 1 ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
       if( numeroDeUsuario > numeroSecreto){
        asignarTextoElemento('p', 'El número secreto es menor');
       }else{
        asignarTextoElemento('p', 'El número secreto es mayor');
       }
       intentos++;
       limpiarInput();
    }
    return;
}

function reiniciarJuego(){
    limpiarInput();
    condicionesIniciales();
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del numero secreto 2025');
    asignarTextoElemento('p', `Adivina el numero entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroAleatorio();
    intentos = 1;
}

function limpiarInput(){
    document.querySelector('#numeroUsuario').value = '';
}

function generarNumeroAleatorio(){
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    //Si ya se han generado todos los números posibles
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Se han sorteados todos los números posibles');
    } else{
        //Si el número generado ya se encuentra en la lista, se vuelve a generar
        if(listaNumerosSorteados.includes(numeroGenerado)){
            generarNumeroAleatorio();
        } else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

condicionesIniciales();
