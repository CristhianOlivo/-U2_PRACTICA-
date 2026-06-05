
const boton = document.getElementById("botonColor");


const colores = [
    "#d6eaf8", 
    "#f9e79f", 
    "#fadbd8", 
    "#d5f5e3", 
    "#e8daef"  
];


let indice = 0;


boton.addEventListener("click", function () {

    
    document.body.style.backgroundColor = colores[indice];

    
    indice++;

    
    if (indice >= colores.length) {
        indice = 0;
    }

});