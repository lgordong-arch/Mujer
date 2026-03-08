const container = document.getElementById("flores-container");

/* lluvia de pétalos */

setInterval(() => {

let petalo = document.createElement("img");

petalo.src = "img/petalo.svg";

petalo.className = "petalo";

petalo.style.left = Math.random()*100 + "%";

petalo.style.animationDuration = (Math.random()*5 + 5)+"s";

container.appendChild(petalo);

setTimeout(()=>{
petalo.remove();
},10000);

},250);


/* transición a pantalla */

setTimeout(()=>{

document.getElementById("overlay").style.opacity="1";

document.getElementById("pantalla1").classList.add("visible");

},4000);

function abrirCarta() {
    const sobre = document.querySelector(".sobre");
    sobre.classList.add("abierto"); // abre la primera carta
    document.querySelector(".corazon-btn").style.display = "none"; // oculta el botón

    // Mostrar segunda pantalla después de 1s (cuando la carta se abre)
    setTimeout(() => {
        document.getElementById("pantalla2").classList.add("visible");
    }, 1000);
}

function escribirTextoAuto(elementId, texto, velocidad=50){
    const elemento = document.getElementById(elementId);
    elemento.textContent = ""; // limpiar texto antes
    let i = 0;
    const interval = setInterval(()=>{
        if(i < texto.length){
            elemento.textContent += texto[i];
            i++;
        } else {
            clearInterval(interval);
        }
    }, velocidad); // velocidad en ms por letra
}

/* dentro de la función abrirCarta, cuando aparezca la carta final */
function abrirCarta(){
    const sobre = document.querySelector("#pantalla1 .sobre");
    sobre.classList.add("abierto");
    document.querySelector("#pantalla1 .corazon-btn").style.display="none";

    // después de la animación de apertura
    setTimeout(()=>{
        document.getElementById("pantalla1").style.display="none";
        document.getElementById("pantalla2").classList.add("visible");

        // iniciar escritura automática
        const textoFinal = document.getElementById("contenido-carta").textContent;
        escribirTextoAuto("contenido-carta", textoFinal, 50); // 50ms por letra
    }, 1000);

    
    
}

