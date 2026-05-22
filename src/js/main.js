// --- TUS PRÁCTICAS AQUÍ ABAJO ---
console.log("DOM Playground listo para practicar 🚀")
//PESCAS DEL DIA    
const decremento = document.getElementById("decrement")
const incremento = document.getElementById("increment")
const resetear = document.getElementById("reset")
const variableCambio = document.getElementById("counter-display")
let numeroVariable = 0 

/* esta parte lo e echo con textContent */

/* // incrmentar el numero 
incremento.addEventListener("click" ,() => {
numeroVariable++
variableCambio.textContent = numeroVariable
if(numeroVariable >= 0 ){
    variableCambio.style.color = "var(--text-main)"
}
}) 


//decremetar el numero 
decremento.addEventListener("click", () => {
numeroVariable--
variableCambio.textContent = numeroVariable
if (numeroVariable < 0 ){
    variableCambio.style.color = "red"
}
})

//resetear 
resetear.addEventListener("click", () => {
numeroVariable = 0
if(numeroVariable === 0 ){
    variableCambio.style.color = "var(--text-main)"
}
variableCambio.textContent = numeroVariable

}) */


function actualizarPantalla() {
    variableCambio.textContent = numeroVariable;
    // Usamos un operador ternario para decidir el color en una sola línea
    variableCambio.style.color = numeroVariable < 0 ? "red" : (numeroVariable === 5 ? "yellow" : "var(--text-main)");
}

// Eventos simplificados al máximo
incremento.addEventListener("click", () => {
    numeroVariable++;
    actualizarPantalla();
});

decremento.addEventListener("click", () => {
    numeroVariable--;
    actualizarPantalla();
});

resetear.addEventListener("click", () => {
    numeroVariable = 0;
    actualizarPantalla();
});








