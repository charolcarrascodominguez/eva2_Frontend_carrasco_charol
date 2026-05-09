// ========================================
// CICLO DE VIDA
// ========================================

window.addEventListener("load", function () {

    console.log("Sitio cargado correctamente");

});


// ========================================
// EVENTO CLICK
// ========================================

const btnMensaje =
    document.getElementById("btnMensaje");

const mensajeBienvenida =
    document.getElementById("mensajeBienvenida");

const contadorClicks =
    document.getElementById("contadorClicks");

let contador = 0;

btnMensaje.addEventListener("click", function () {

    mensajeBienvenida.textContent =
        "Bienvenido al portal oficial de la Municipalidad de Cholchol.";

    contador++;

    contadorClicks.textContent =
        `Botón presionado ${contador} veces`;

});


// ========================================
// EVENTO MOUSEOVER
// ========================================

const cards =
    document.querySelectorAll(".noticia-card");

cards.forEach(function (card) {

    card.addEventListener("mouseover", function () {

        card.style.boxShadow =
            "0 10px 20px rgba(0,0,0,0.3)";

    });

    card.addEventListener("mouseout", function () {

        card.style.boxShadow = "none";

    });

});


// ========================================
// MODIFICACION DINAMICA DEL DOM
// ========================================

const btnAgregar =
    document.getElementById("btnAgregar");

const contenedorNoticias =
    document.getElementById("contenedorNoticias");

btnAgregar.addEventListener("click", function () {

    const nuevaNoticia =
        document.createElement("div");

    nuevaNoticia.classList.add(
        "alert",
        "alert-success",
        "mt-3"
    );

    nuevaNoticia.innerHTML = `
        Nueva actividad municipal agregada dinámicamente.

        <button class="btn btn-danger btn-sm ms-3 eliminar">
            Eliminar
        </button>
    `;

    contenedorNoticias.appendChild(nuevaNoticia);

});


// ELIMINAR ELEMENTOS

contenedorNoticias.addEventListener("click", function (e) {

    if (e.target.classList.contains("eliminar")) {

        e.target.parentElement.remove();

    }

});


// ========================================
// FORMULARIO
// ========================================

const formulario =
    document.getElementById("formulario");

const nombre =
    document.getElementById("nombre");

const correo =
    document.getElementById("correo");

const telefono =
    document.getElementById("telefono");

const mensaje =
    document.getElementById("mensaje");


// VALIDAR NOMBRE

nombre.addEventListener("input", function () {

    const errorNombre =
        document.getElementById("errorNombre");

    if (nombre.value.trim() === "") {

        errorNombre.textContent =
            "El nombre es obligatorio.";

    } else {

        errorNombre.textContent = "";

    }

});


// VALIDAR CORREO

correo.addEventListener("input", function () {

    const errorCorreo =
        document.getElementById("errorCorreo");

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(correo.value)) {

        errorCorreo.textContent =
            "Ingrese un correo válido.";

    } else {

        errorCorreo.textContent = "";

    }

});


// VALIDAR TELEFONO

telefono.addEventListener("input", function () {

    const errorTelefono =
        document.getElementById("errorTelefono");

    const regexTelefono =
        /^[0-9+\s]+$/;

    if (
        telefono.value !== "" &&
        !regexTelefono.test(telefono.value)
    ) {

        errorTelefono.textContent =
            "Ingrese un teléfono válido.";

    } else {

        errorTelefono.textContent = "";

    }

});


// VALIDAR MENSAJE

mensaje.addEventListener("input", function () {

    const errorMensaje =
        document.getElementById("errorMensaje");

    if (mensaje.value.trim() === "") {

        errorMensaje.textContent =
            "El mensaje es obligatorio.";

    } else {

        errorMensaje.textContent = "";

    }

});


// ENVIAR FORMULARIO

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        nombre.value.trim() === "" ||
        correo.value.trim() === "" ||
        mensaje.value.trim() === ""
    ) {

        alert(
            "Todos los campos obligatorios deben completarse."
        );

        return;
    }

    if (!regex.test(correo.value)) {

        alert(
            "Ingrese un correo electrónico válido."
        );

        return;
    }

    alert(
        "Formulario enviado correctamente."
    );

    formulario.reset();

});
