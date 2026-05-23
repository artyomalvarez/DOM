// PESCA DEL DIA 
const nuevaTarea  = document.getElementById("item-input");
const listasDeTareas = document.getElementById("dynamic-list")
const subirAñadir = document.getElementById("add-item")

// _____ GESTION DE LISTAS______//

subirAñadir.addEventListener("click", () => {
    const textoTarea = nuevaTarea.value
    if(textoTarea === "") return
    const liCreator = document.createElement("li")
    liCreator.textContent = textoTarea
    const botonElminar = document.createElement("button")
    botonElminar.textContent = "Eliminar"
    liCreator.appendChild(botonElminar)
    botonElminar.addEventListener("click", () => {
        liCreator.remove()
        setTimeout(() => {
            alert("tarea eliminada")
        }, 1000);
        
    })

    listasDeTareas.appendChild(liCreator)
    nuevaTarea.value = ""
})



//PESCAS DEL DIA    
const decremento = document.getElementById("decrement")
const incremento = document.getElementById("increment")
const resetear = document.getElementById("reset")
const variableCambio = document.getElementById("counter-display")
let numeroVariable = 0 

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


 // Pesca del dia 
const togle = document.getElementById("toggle-dark");


togle.addEventListener("click", () => {
const check = document.body.classList.toggle("dark-mode")

togle.textContent = check ? "Modo Claro": "Modo Oscuro"


})  

const key = document.getElementById("name-input")
const keybord = document.getElementById("user-name")
key.addEventListener("input", (e) => {
keybord.textContent = e.target.value
})


