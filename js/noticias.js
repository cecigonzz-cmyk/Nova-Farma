document.addEventListener("DOMContentLoaded", () => {

    const botones = document.querySelectorAll(".abrir-modal");
    const modal = document.getElementById("modalNoticia");
    const titulo = document.getElementById("modalTitulo");
    const fecha = document.getElementById("modalFecha");
    const texto = document.getElementById("modalTexto");
    const imagen = document.getElementById("modalImagen");
    const cerrar = document.querySelector(".cerrar-modal");
    console.log(botones);

    botones.forEach(boton => {

        boton.addEventListener("click", function (e) {

            e.preventDefault();

            titulo.textContent = this.dataset.titulo;
            fecha.textContent = this.dataset.fecha;
            texto.textContent = this.dataset.texto;
            imagen.src = this.dataset.imagen;

            modal.style.display = "flex";

        });

    });

    cerrar.addEventListener("click", () => {

        modal.style.display = "none";

    });

    window.addEventListener("click", e => {

        if (e.target === modal) {

            modal.style.display = "none";

        }

    });

});