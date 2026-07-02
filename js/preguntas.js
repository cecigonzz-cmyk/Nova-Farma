

document.addEventListener("DOMContentLoaded", () => {

    const preguntas = document.querySelectorAll(".faq-item");

    preguntas.forEach((item) => {

        const boton = item.querySelector(".faq-question");

        boton.addEventListener("click", () => {

            const abierto = item.classList.contains("active");

            preguntas.forEach((pregunta) => {

                pregunta.classList.remove("active");

            });

            if (!abierto) {

                item.classList.add("active");

            }

        });

    });

});