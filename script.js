function ejemplo(elemento) {
    console.log("elemento clickeado", elemento);
}

function longout(element) {
    element.innerText = "logout";
}

function hide(element){
    element.remove();
}

let mibutton = document.getElementById("mibutton");
let contador = document.getElementById("contador");

var clicks = 0;

mibutton.addEventListener("click",function(){

    clicks++;

    contador.textContent = clicks + "clicks";
});


let miboton = document.getElementById("miboton");
let contar = document.getElementById("contar");

var clicks2 = 0;

miboton.addEventListener("click",function(){

    clicks2++;

    contar.textContent = clicks2 + "clicks";
});