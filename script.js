// Mensaje de bienvenida
window.addEventListener("load", () => {
    console.log("Portafolio cargado correctamente");
});

// Cambiar texto del hero
const changeTextBtn = document.getElementById("changeTextBtn");
const welcomeText = document.getElementById("welcome-text");

changeTextBtn.addEventListener("click", () => {
    welcomeText.textContent = "Gracias por visitar mi portafolio 💜";
});

// Mostrar / ocultar contenido
const toggleBtn = document.getElementById("toggleBtn");
const toggleText = document.getElementById("toggleText");

toggleBtn.addEventListener("click", () => {
    toggleText.style.display =
        toggleText.style.display === "none" ? "block" : "none";
});
