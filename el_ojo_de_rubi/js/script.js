 /* =====================================
   EL OJO DE RUBÍ
   Funciones generales del sitio
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // AÑO AUTOMÁTICO EN EL PIE DE PÁGINA

    const elementosAnio = document.querySelectorAll(".year");

    elementosAnio.forEach(function (elemento) {
        elemento.textContent = new Date().getFullYear();
    });


    // MENÚ PARA CELULARES

    const botonMenu = document.querySelector(".menu-toggle");
    const navegacion = document.querySelector(".main-nav");

    if (botonMenu && navegacion) {

        botonMenu.addEventListener("click", function () {

            const menuAbierto = navegacion.classList.toggle("open");

            botonMenu.setAttribute("aria-expanded", String(menuAbierto));

            botonMenu.setAttribute(
                "aria-label",
                menuAbierto ? "Cerrar menú" : "Abrir menú"
            );

            botonMenu.textContent = menuAbierto ? "×" : "☰";
        });

        navegacion.querySelectorAll("a").forEach(function (enlace) {

            enlace.addEventListener("click", function () {

                navegacion.classList.remove("open");

                botonMenu.setAttribute("aria-expanded", "false");
                botonMenu.setAttribute("aria-label", "Abrir menú");

                botonMenu.textContent = "☰";
            });

        });
    }


    // FILTROS DE LA COLECCIÓN

    const botonesFiltro = document.querySelectorAll(".filter-btn");

    const tarjetasProducto = document.querySelectorAll(
        ".catalog-grid .product-card"
    );

    if (botonesFiltro.length > 0 && tarjetasProducto.length > 0) {

        botonesFiltro.forEach(function (boton) {

            boton.addEventListener("click", function () {

                const categoriaSeleccionada = boton.dataset.filter;

                botonesFiltro.forEach(function (otroBoton) {
                    otroBoton.classList.remove("active");
                });

                boton.classList.add("active");

                tarjetasProducto.forEach(function (tarjeta) {

                    const categoria = tarjeta.dataset.category;

                    if (
                        categoriaSeleccionada === "todas" ||
                        categoria === categoriaSeleccionada
                    ) {
                        tarjeta.hidden = false;
                    } else {
                        tarjeta.hidden = true;
                    }

                });

            });

        });
    }


    // FORMULARIO DE CONTACTO

    const formulario = document.querySelector("#contactForm");
    const mensajeEstado = document.querySelector("#formStatus");

    if (formulario && mensajeEstado) {

        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();

            mensajeEstado.textContent =
                "El formulario está preparado visualmente. Para recibir mensajes reales, será necesario configurar un servicio de envío.";

        });

    }

});