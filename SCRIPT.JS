function generarColorHex() {
    const caracteres = "0123456789abcdef";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        color += caracteres[indiceAleatorio];
    }

    return color;
}

function hslAHex(h, s, l) {
    s /= 100;
    l /= 100;

    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) =>
        l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

    const toHex = (x) =>
        Math.round(x * 255)
            .toString(16)
            .padStart(2, "0");

    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function generarColorHSL() {
    const h = Math.floor(Math.random() * 360);
    const s = Math.floor(Math.random() * 61) + 25;
    const l = Math.floor(Math.random() * 51) + 25;

    const css = `hsl(${h}, ${s}%, ${l}%)`;
    const hex = hslAHex(h, s, l);

    return {
        fondo: css,
        texto: `${css} · ${hex}`,
        copiar: hex
    };
}

const contenedorPaleta = document.querySelector(".paleta");
const botonGenerar = document.getElementById("generar-btn");
const tamanoSelect = document.getElementById("tamano-select");
const formatoSelect = document.getElementById("formato-select");

function obtenerColorAleatorio(formato) {
    if (formato === "hsl") {
        return generarColorHSL();
    }
  const hex = generarColorHex();
    return {
        fondo: hex,
        texto: hex,
        copiar: hex
    };
}

function obtenerColorTextoContraste(colorCss) {
    const temp = document.createElement("div");
    temp.style.color = colorCss;
    document.body.appendChild(temp);
    const rgb = getComputedStyle(temp).color;
    document.body.removeChild(temp);

    const match = rgb.match(/\d+/g);
    if (!match || match.length < 3) return "#ffffff";

    const r = Number(match[0]) / 255;
    const g = Number(match[1]) / 255;
    const b = Number(match[2]) / 255;
    const luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    return luminancia > 0.45 ? "#111111" : "#ffffff";
}

function actualizarPaleta() {
    const cantidad = Number(tamanoSelect.value); // 6, 8 o 9
    const formato = formatoSelect.value; // "hex" o "hsl"

    // Guardamos los colores y estados bloqueados actuales antes de limpiar
    const tarjetasAnteriores = Array.from(contenedorPaleta.querySelectorAll(".color"));
    const estadoAnterior = tarjetasAnteriores.map((tarjeta) => ({
        bloqueada: tarjeta.dataset.bloqueado === "true",
        fondo: tarjeta.style.backgroundColor,
        texto: tarjeta.querySelector(".codigo-hex")?.textContent || "",
        copiar: tarjeta.dataset.color || ""
    }));

    contenedorPaleta.innerHTML = ""; // Limpia las tarjetas anteriores

    for (let i = 0; i < cantidad; i++) {
        const previa = estadoAnterior[i];
        const estaBloqueada = previa ? previa.bloqueada : false;

        const colorData = estaBloqueada
            ? {
                fondo: previa.fondo,
                texto: previa.texto,
                copiar: previa.copiar
            }
            : obtenerColorAleatorio(formato);

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("color");
        tarjeta.style.backgroundColor = colorData.fondo;
        tarjeta.dataset.color = colorData.copiar;
        tarjeta.dataset.bloqueado = estaBloqueada ? "true" : "false";
        if (estaBloqueada) {
            tarjeta.classList.add("bloqueado");
        }

        const colorContraste = obtenerColorTextoContraste(colorData.fondo);

        const botonBloquear = document.createElement("button");
        botonBloquear.type = "button";
        botonBloquear.classList.add("btn-bloquear");
        botonBloquear.textContent = estaBloqueada ? "🔒" : "🔓";
        botonBloquear.title = estaBloqueada ? "Desbloquear color" : "Bloquear color";
        botonBloquear.style.color = colorContraste;

        botonBloquear.addEventListener("click", (evento) => {
            evento.stopPropagation(); // Evita que al bloquear se copie el color
            const bloqueadoAhora = tarjeta.dataset.bloqueado === "true";
            const nuevoEstado = !bloqueadoAhora;

            tarjeta.dataset.bloqueado = nuevoEstado ? "true" : "false";
            tarjeta.classList.toggle("bloqueado", nuevoEstado);
            botonBloquear.textContent = nuevoEstado ? "🔒" : "🔓";
            botonBloquear.title = nuevoEstado ? "Desbloquear color" : "Bloquear color";
        });

        const etiqueta = document.createElement("span");
        etiqueta.classList.add("codigo-hex");
        etiqueta.textContent = colorData.texto;
        etiqueta.style.color = colorContraste;

        tarjeta.appendChild(botonBloquear);
        tarjeta.appendChild(etiqueta);

        tarjeta.addEventListener("click", () => {
            navigator.clipboard.writeText(colorData.copiar);
            mostrarToast(`¡Copiado: ${colorData.copiar}!`);
        });

        contenedorPaleta.appendChild(tarjeta);
    }
}

let temporizadorToast;

function mostrarToast(mensaje) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = mensaje;
    toast.classList.add("visible");

    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(() => {
        toast.classList.remove("visible");
    }, 2000);
}

botonGenerar.addEventListener("click", actualizarPaleta);
actualizarPaleta();

const botonGuardarFavorita = document.getElementById("guardar-favorita-btn");
const listaFavoritas = document.getElementById("lista-favoritas");
const CLAVE_FAVORITAS = "paletasFavoritasUsuario";

function obtenerFavoritas() {
    const guardadas = localStorage.getItem(CLAVE_FAVORITAS);
    return guardadas ? JSON.parse(guardadas) : [];
}

function guardarFavoritasEnStorage(paletas) {
    localStorage.setItem(CLAVE_FAVORITAS, JSON.stringify(paletas));
}

function obtenerColoresActuales() {
    const tarjetas = contenedorPaleta.querySelectorAll(".color");
    return Array.from(tarjetas)
        .map((tarjeta) => tarjeta.dataset.color)
        .filter(Boolean);
}

function renderizarFavoritas() {
    if (!listaFavoritas) return;
    const favoritas = obtenerFavoritas();
    listaFavoritas.innerHTML = "";

    if (favoritas.length === 0) {
        listaFavoritas.innerHTML = "<p>Aún no tienes paletas guardadas.</p>";
        return;
    }

    favoritas.forEach((colores, indice) => {
        const tarjetaFav = document.createElement("article");
        tarjetaFav.classList.add("favorita-item");

        const filaMuestras = document.createElement("div");
        filaMuestras.classList.add("favorita-muestras");

        colores.forEach((codigoColor) => {
            const muestra = document.createElement("span");
            muestra.classList.add("favorita-color");
            muestra.style.backgroundColor = codigoColor;
            muestra.title = `Copiar ${codigoColor}`;
            muestra.addEventListener("click", () => {
                navigator.clipboard.writeText(codigoColor);
                mostrarToast(`¡Copiado: ${codigoColor}!`);
            });
            filaMuestras.appendChild(muestra);
        });

        const acciones = document.createElement("div");
        acciones.classList.add("favorita-acciones");

        const btnCargar = document.createElement("button");
        btnCargar.type = "button";
        btnCargar.textContent = "Cargar";
        btnCargar.addEventListener("click", () => {
            cargarPaletaEnPantalla(colores);
        });

        const btnEliminar = document.createElement("button");
        btnEliminar.type = "button";
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", () => {
            const actualizadas = obtenerFavoritas().filter((_, i) => i !== indice);
            guardarFavoritasEnStorage(actualizadas);
            renderizarFavoritas();
            mostrarToast("Paleta eliminada de favoritos");
        });

        acciones.appendChild(btnCargar);
        acciones.appendChild(btnEliminar);

        tarjetaFav.appendChild(filaMuestras);
        tarjetaFav.appendChild(acciones);
        listaFavoritas.appendChild(tarjetaFav);
    });
}

function cargarPaletaEnPantalla(colores) {
    contenedorPaleta.innerHTML = "";

    colores.forEach((codigoColor) => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("color");
        tarjeta.style.backgroundColor = codigoColor;
        tarjeta.dataset.color = codigoColor;
        tarjeta.tabIndex = 0;
        tarjeta.setAttribute("role", "button");
        tarjeta.setAttribute("aria-label", `Copiar color ${codigoColor}`);

        const etiqueta = document.createElement("span");
        etiqueta.classList.add("codigo-hex");
        etiqueta.textContent = codigoColor;

        tarjeta.appendChild(etiqueta);

        tarjeta.addEventListener("click", () => {
            navigator.clipboard.writeText(codigoColor);
            mostrarToast(`¡Copiado: ${codigoColor}!`);
        });

        tarjeta.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                navigator.clipboard.writeText(codigoColor);
                mostrarToast(`¡Copiado: ${codigoColor}!`);
            }
        });

        contenedorPaleta.appendChild(tarjeta);
    });
}

if (botonGuardarFavorita) {
    botonGuardarFavorita.addEventListener("click", () => {
        const coloresActuales = obtenerColoresActuales();
        if (coloresActuales.length === 0) {
            mostrarToast("Primero genera una paleta con colores");
            return;
        }

        const favoritas = obtenerFavoritas();
        favoritas.unshift(coloresActuales);
        guardarFavoritasEnStorage(favoritas);
        renderizarFavoritas();
        mostrarToast("¡Paleta guardada en favoritos!");
    });
}

renderizarFavoritas();

function aplicarTemaDeTemporada() {
    const hoy = new Date();
    const mes = hoy.getMonth() + 1; // Enero = 1, Diciembre = 12

    document.body.classList.remove(
        "tema-navidad",
        "tema-reyes",
        "tema-febrero-lluvia",
        "tema-marzo-lluvia-sol",
        "tema-sol-viento",
        "tema-mayo-flores",
        "tema-junio-agua",
        "tema-verano-playa",
        "tema-otono-hojas"
    );

    if (mes === 12) {
        document.body.classList.add("tema-navidad");
    } else if (mes === 1) {
        document.body.classList.add("tema-reyes");
    } else if (mes === 2) {
        document.body.classList.add("tema-febrero-lluvia");
    } else if (mes === 3) {
        document.body.classList.add("tema-marzo-lluvia-sol");
    } else if (mes === 4 || mes === 9) {
        document.body.classList.add("tema-sol-viento");
    } else if (mes === 5) {
        document.body.classList.add("tema-mayo-flores");
    } else if (mes === 6) {
        document.body.classList.add("tema-junio-agua");
    } else if (mes === 7 || mes === 8) {
        document.body.classList.add("tema-verano-playa");
    } else if (mes === 10 || mes === 11) {
        document.body.classList.add("tema-otono-hojas");
    }
}

aplicarTemaDeTemporada();

console.log(generarColorHex());