// ==========================
// PRERREQUISITOS
// ==========================

const prerequisitos = {
    refe: ['algebra'],
    anyp: ['AM1', 'algebra'],
    AM2: ['AM1', 'algebra'],
    fisica1: ['AM1'],
    mates1: ['AM2'],
    fisica2: ['fisica1'],
    geoest: ['fundamentos', 'geogral'],
    mates2: ['mates1'],
    fisica3: ['AM2', 'fisica2'],
    estadistica: ['AM2'],
    geodesia: ['geogral', 'refe', 'fisica2', 'mates2', 'estadistica'],
    mecanica: ['anyp', 'AM2', 'fisica2'],
    analisisseñales: ['anyp', 'mates2', 'estadistica'],
    sismo: ['refe', 'geoest', 'mecanica', 'analisisseñales'],
    geomag: ['fisica3', 'mecanica'],
    gravi: ['geodesia', 'analisisseñales'],
    FAM: ['geogral', 'mates2', 'mecanica'],
    FIT: ['geogral', 'refe', 'geoest', 'mates2', 'mecanica'],
    geoarg: ['geogral', 'geoest'],
    MSisP: ['sismo', 'geoarg'],
    MPotP: ['geomag', 'gravi', 'geoarg'],
    MElecP: ['analisisseñales', 'geoarg'],
    instgeof: ['geogral', 'fisica3'],
    seminario: ['MSisP', 'MPotP', 'MElecP', 'instgeof'],
    tesis: ['MSisP', 'MPotP', 'MElecP', 'instgeof']
};

// ==========================
// LOCAL STORAGE
// ==========================

function obtenerAprobados() {
    return JSON.parse(localStorage.getItem("mallaAprobados")) || [];
}

function guardarAprobados(aprobados) {
    localStorage.setItem("mallaAprobados", JSON.stringify(aprobados));
}

// ==========================
// PROGRESO
// ==========================

function actualizarProgreso() {

    const aprobados = obtenerAprobados();

    const total = document.querySelectorAll(".ramo").length;

    const porcentaje = (aprobados.length / total) * 100;

    document.getElementById("barra-progreso").style.width = porcentaje + "%";

    document.getElementById("texto-progreso").textContent =
        `${aprobados.length} / ${total} materias aprobadas`;

}

// ==========================
// DESBLOQUEOS
// ==========================

function actualizarDesbloqueos() {

    const aprobados = obtenerAprobados();

    for (const [materia, requisitos] of Object.entries(prerequisitos)) {

        const elemento = document.getElementById(materia);

        if (!elemento) continue;

        const desbloqueada = requisitos.every(r => aprobados.includes(r));

        if (!elemento.classList.contains("aprobado")) {

            elemento.classList.toggle("bloqueado", !desbloqueada);

        } else {

            elemento.classList.remove("bloqueado");

        }

    }

    actualizarProgreso();

}

// ==========================
// CLICK
// ==========================

function aprobar(evento) {

    const ramo = evento.currentTarget;

    if (ramo.classList.contains("bloqueado")) return;

    ramo.classList.toggle("aprobado");

    const aprobados = obtenerAprobados();

    if (ramo.classList.contains("aprobado")) {

        if (!aprobados.includes(ramo.id)) {

            aprobados.push(ramo.id);

        }

    } else {

        const indice = aprobados.indexOf(ramo.id);

        if (indice !== -1) {

            aprobados.splice(indice, 1);

        }

    }

    guardarAprobados(aprobados);

    actualizarDesbloqueos();

}

// ==========================
// INICIO
// ==========================

window.addEventListener("DOMContentLoaded", () => {

    const aprobados = obtenerAprobados();

    const ramos = document.querySelectorAll(".ramo");

    ramos.forEach(ramo => {

        if (aprobados.includes(ramo.id)) {

            ramo.classList.add("aprobado");

        }

        ramo.addEventListener("click", aprobar);

    });

    actualizarDesbloqueos();

});