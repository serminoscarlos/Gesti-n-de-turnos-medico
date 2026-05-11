let fila = JSON.parse(localStorage.getItem("turnos")) || [];

const input = document.getElementById("nombre");
const btnAnotar = document.getElementById("anotar");
const btnAtender = document.getElementById("atender");
const btnReiniciar = document.getElementById("reiniciar");
const btnPausa = document.getElementById("pausa");
const contador = document.getElementById("contador");
const visor = document.querySelector("#actual");
const lista = document.getElementById("lista");
const panel = document.getElementById("panel");

btnAnotar.addEventListener("click", () => {

    let nombre = input.value.trim();

    if (nombre !== "") {

        if (fila.includes(nombre)) {
            alert("Ese nombre ya está en la lista");
            return;
        }

        fila.push(nombre);

        input.value = "";

        actualizarLista();
    }

});

btnAtender.addEventListener("click", () => {
    if (fila.length > 0) {
        let atendido = fila.shift();
        visor.textContent = atendido;
        actualizarLista();
    }
});


btnPausa.addEventListener("click", () => {
    panel.classList.toggle("pausado");

    if (panel.classList.contains("pausado")) {
        btnPausa.textContent = "Reanudar Entrada";
    } else {
        btnPausa.textContent = "Pausar Entrada";
    }
});


function actualizarLista() {

    lista.innerHTML = "";

    fila.forEach(nombre => {

        let li = document.createElement("li");

        li.textContent = nombre;

        lista.appendChild(li);

    });

    contador.textContent = "Personas en espera: " + fila.length;

    localStorage.setItem("turnos", JSON.stringify(fila));
}


btnReiniciar.addEventListener("click", () => {

    let confirmar = confirm("¿Seguro que desea reiniciar el día?");

    if (confirmar) {

        localStorage.removeItem("turnos");

        location.reload();
    }

});
