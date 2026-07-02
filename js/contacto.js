document.addEventListener("DOMContentLoaded", () => {

    emailjs.init("OCT2qdMJCVeKuqMww");

    const formulario = document.getElementById("contactForm");

    if(!formulario) return;

    formulario.addEventListener("submit", function(e){

        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();

        const apellido = document.getElementById("apellido").value.trim();

        const correo = document.getElementById("correo").value.trim();

        const telefono = document.getElementById("telefono").value.trim();

        const asunto = document.getElementById("asunto").value.trim();

        const tipo = document.getElementById("tipo").value;

        const mensaje = document.getElementById("mensaje").value.trim();

        if(nombre===""){

            alert("Ingrese su nombre.");

            return;

        }

        if(apellido===""){

            alert("Ingrese su apellido.");

            return;

        }

        if(!validarCorreo(correo)){

            alert("Ingrese un correo electrónico válido.");

            return;

        }

        if(!/^[0-9+\-\s()]+$/.test(telefono)){

            alert("Ingrese un teléfono válido.");

            return;

        }

        if(asunto===""){

            alert("Ingrese el asunto.");

            return;

        }

        if(tipo===""){

            alert("Seleccione un tipo de consulta.");

            return;

        }

        if(mensaje.length<20){

            alert("El mensaje debe contener al menos 20 caracteres.");

            return;

        }

        enviarFormulario();

    });

});

function validarCorreo(correo){

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

}
function enviarFormulario() {

    const boton = document.getElementById("btnEnviar");

    boton.disabled = true;

    boton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

    const parametros = {

        nombre: document.getElementById("nombre").value,

        apellido: document.getElementById("apellido").value,

        correo: document.getElementById("correo").value,

        telefono: document.getElementById("telefono").value,

        asunto: document.getElementById("asunto").value,

        tipo: document.getElementById("tipo").value,

        mensaje: document.getElementById("mensaje").value

    };

    emailjs.send(
        "service_0jxxs1a",
        "template_g44ay6f",
        parametros
    )

    .then(function () {

        boton.innerHTML = '<i class="fa-solid fa-circle-check"></i> Consulta enviada';

        boton.style.background = "#28a745";

        document.getElementById("contactForm").reset();

        setTimeout(() => {

            boton.disabled = false;

            boton.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar consulta';

            boton.style.background = "";

        }, 3000);

    })

    .catch(function (error) {

        console.error(error);

        alert("No fue posible enviar la consulta.");

        boton.disabled = false;

        boton.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar consulta';

    });

}