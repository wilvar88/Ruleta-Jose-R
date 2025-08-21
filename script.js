
let canvas = document.getElementById("ruleta");
let ctx = canvas.getContext("2d");
let nombres = [];
let colores = [];
let anguloActual = 0;
let girando = false;

function dibujarRuleta() {
    let num = nombres.length;
    let angulo = 2 * Math.PI / num;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < num; i++) {
        ctx.beginPath();
        ctx.moveTo(250, 250);
        ctx.fillStyle = colores[i % colores.length];
        ctx.arc(250, 250, 250, angulo * i, angulo * (i + 1));
        ctx.fill();
        ctx.save();

        ctx.translate(250, 250);
        ctx.rotate(angulo * (i + 0.5));
        ctx.fillStyle = "white";
        ctx.font = "16px Arial";
        ctx.fillText(nombres[i], 120, 5);
        ctx.restore();
    }
}

function agregarNombresMasivo() {
    let textarea = document.getElementById("nombresTextarea");
    let lineas = textarea.value.split("\n");
    nombres = [];
    colores = [];

    for (let i = 0; i < lineas.length; i++) {
        let nombre = lineas[i].trim();
        if (nombre !== "") {
            nombres.push(nombre);
            const color1 = "#7194cd";
            const color2 = "#064E99";
            colores.push(i % 2 === 0 ? color1 : color2);
        }
    }

    actualizarLista();
    dibujarRuleta();
}

function actualizarLista() {
    let lista = document.getElementById("listaNombres");
    lista.innerHTML = "";
    nombres.forEach(n => {
        let li = document.createElement("li");
        li.textContent = n;
        lista.appendChild(li);
    });
}

function girarRuleta() {
    if (girando || nombres.length === 0) return;
    girando = true;

    const audio = document.getElementById("sonidoGiro");
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio error:", e));
    }

    let vueltas = Math.floor(Math.random() * 10 + 5);
    let destino = Math.random() * 2 * Math.PI;
    let total = 2 * Math.PI * vueltas + destino;
    let duracion = 7000;
    let start = null;

    function animar(timestamp) {
        if (!start) start = timestamp;
        let progreso = timestamp - start;
        let porcentaje = progreso / duracion;
        let easeOut = 1 - Math.pow(1 - porcentaje, 3);
        anguloActual = (total * easeOut) % (2 * Math.PI);

        ctx.save();
        ctx.translate(250, 250);
        ctx.rotate(anguloActual);
        ctx.translate(-250, -250);
        dibujarRuleta();
        ctx.restore();

        if (progreso < duracion) {
            requestAnimationFrame(animar);
        } else {
            girando = false;
            if (audio) {
                audio.pause();
                audio.currentTime = 0;
            }
            mostrarGanador(anguloActual);
        }
    }

    requestAnimationFrame(animar);
}

function mostrarGanador(angulo) {
    let num = nombres.length;
    let anguloPorSector = 2 * Math.PI / num;
    let indice = Math.floor(((Math.PI * 3 / 2 - angulo + 2 * Math.PI) % (2 * Math.PI)) / anguloPorSector);
    const resultado = document.getElementById("resultado");
    resultado.innerText = `🎉 Le corresponde a: ${nombres[indice]} 🎉`;
}
