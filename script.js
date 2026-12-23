
const fila6 = document.getElementById("fila6");
const fila7 = document.getElementById("fila7");
const mensaje = document.getElementById("mensaje");

const notas = [
    "Re", "Mi", "Fa#", "Sol", "La", "Si",
    "Do", "Re", "Mi", "Fa#", "Sol", "La", "Si"
];

const alturas = [
    190, 175, 160, 145, 130, 115,
    190, 175, 160, 145, 130, 115, 100
];

// Cargar los sonidos originales
const sonidos = notas.map((nota, indice) => {
    const audio = new Audio(
        `sonidos/nota${indice + 1}.wav`
    );
    audio.preload = "auto";
    return audio;
});

// Reproducir sonido
function reproducirNota(numero) {
    const audio = sonidos[numero - 1];

    audio.pause();
    audio.currentTime = 0;

    audio.play().catch(error => {
        console.error("Error de audio:", error);
    });
}

// Detener sonido al soltar
function detenerNota(numero) {
    const audio = sonidos[numero - 1];

    audio.pause();
    audio.currentTime = 0;
}

// Crear cada tubo
function crearTubo(numero) {
    const tubo = document.createElement("button");

    tubo.className = "tubo";
    tubo.textContent = notas[numero - 1];
    tubo.style.touchAction = "none";

    tubo.setAttribute(
        "aria-label",
        "Nota " + notas[numero - 1]
    );

    // Al presionar el tubo
    tubo.addEventListener("pointerdown", (evento) => {
        evento.preventDefault();

        tubo.setPointerCapture(evento.pointerId);

        reproducirNota(numero);

        mensaje.textContent =
            "Tocando tubo " + numero +
            " - Nota " + notas[numero - 1];
    });

    // Al soltar el tubo
    tubo.addEventListener("pointerup", () => {
        detenerNota(numero);
        mensaje.textContent = "Listo para tocar";
    });

    // Si se cancela el contacto
    tubo.addEventListener("pointercancel", () => {
        detenerNota(numero);
    });

    // Si se pierde la captura del puntero
    tubo.addEventListener("lostpointercapture", () => {
        detenerNota(numero);
    });

    return tubo;
}

// Detener sonidos si se cambia de ventana
window.addEventListener("blur", () => {
    sonidos.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
});

// FILA SUPERIOR: 7 tubos
for (let numero = 13; numero >= 1; numero -= 2) {
    fila6.appendChild(crearTubo(numero));
}

// FILA INFERIOR: 6 tubos
for (let numero = 12; numero >= 2; numero -= 2) {
    fila7.appendChild(crearTubo(numero));
}
