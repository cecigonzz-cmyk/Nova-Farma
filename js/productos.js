document.addEventListener("DOMContentLoaded", () => {

    /* ── Buscador de productos ── */
    const buscador = document.getElementById("buscar-producto");
    const productos = document.querySelectorAll(".service-card");

    if (buscador) {
        buscador.addEventListener("input", () => {

            const texto = buscador.value.toLowerCase().trim();

            productos.forEach(producto => {

                const tituloEl = producto.querySelector(".sc-title");
                const descEl = producto.querySelector(".sc-desc");

                if (!tituloEl) return;

                const nombre = tituloEl.textContent.toLowerCase();
                const descripcion = descEl ? descEl.textContent.toLowerCase() : "";

                if (nombre.includes(texto) || descripcion.includes(texto)) {

                    producto.style.display = "";

                } else {

                    producto.style.display = "none";

                }

            });

        });
    }

    /* ── Modal de producto (Ver producto / Ver más) ── */
    const numeroWhatsapp = "595981000000"; // TODO: reemplazar por el número real de NovaFarma

    const botonesProducto = document.querySelectorAll(".abrir-modal-producto");
    const modalProducto = document.getElementById("modalProducto");
    const modalNombre = document.getElementById("modalProductoNombre");
    const modalDescripcion = document.getElementById("modalProductoDescripcion");
    const modalImagen = document.getElementById("modalProductoImagen");
    const modalWhatsapp = document.getElementById("modalProductoWhatsapp");
    const cerrarModalProducto = document.getElementById("cerrarModalProducto");

    if (modalProducto && botonesProducto.length) {

        botonesProducto.forEach(boton => {

            boton.addEventListener("click", function (e) {

                e.preventDefault();

                const nombre = this.dataset.nombre || "";
                const descripcion = this.dataset.descripcion || "";
                const imagen = this.dataset.imagen || "";

                modalNombre.textContent = nombre;
                modalDescripcion.textContent = descripcion;
                modalImagen.src = imagen;
                modalImagen.alt = nombre;

                const mensaje = `Hola, quisiera consultar disponibilidad y precio de: ${nombre}`;
                modalWhatsapp.href = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensaje)}`;

                modalProducto.style.display = "flex";
                document.body.style.overflow = "hidden";

            });

        });

        function cerrarModal() {
            modalProducto.style.display = "none";
            document.body.style.overflow = "";
        }

        if (cerrarModalProducto) {
            cerrarModalProducto.addEventListener("click", cerrarModal);
        }

        window.addEventListener("click", e => {
            if (e.target === modalProducto) {
                cerrarModal();
            }
        });

        document.addEventListener("keydown", e => {
            if (e.key === "Escape" && modalProducto.style.display === "flex") {
                cerrarModal();
            }
        });

    }

});