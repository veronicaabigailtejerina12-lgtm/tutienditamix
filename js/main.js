document.addEventListener("DOMContentLoaded", () => {
    // Menú móvil responsive
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinks = document.getElementById("navLinks");

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }

    // 2. Filtro por rubro en catálogo
    const filterButtons = document.querySelectorAll(".filter-btn");
    const rubroSections = document.querySelectorAll(".rubro-section");

    if (filterButtons.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.getAttribute("data-filter");

                rubroSections.forEach((sec) => {
                    const rubro = sec.getAttribute("data-rubro");
                    if (filter === "todos" || rubro === filter) {
                        sec.classList.remove("hide");
                    } else {
                        sec.classList.add("hide");
                    }
                });
            });
        });
    }

    // 3. Validación y mensaje de confirmación del formulario
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            document.getElementById("errNombre").textContent = "";
            document.getElementById("errEmail").textContent = "";
            document.getElementById("errCategoria").textContent = "";
            document.getElementById("errMensaje").textContent = "";

            const confirmBox = document.getElementById("confirmBox");
            confirmBox.classList.add("hidden");

            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();
            const categoria = document.getElementById("categoria").value;
            const mensaje = document.getElementById("mensaje").value.trim();

            let valido = true;

            if (nombre.length < 2) {
                document.getElementById("errNombre").textContent = "Por favor, ingresá tu nombre.";
                valido = false;
            }

            if (!email.includes("@") || !email.includes(".")) {
                document.getElementById("errEmail").textContent = "Ingresá un correo electrónico válido.";
                valido = false;
            }

            if (!categoria) {
                document.getElementById("errCategoria").textContent = "Seleccioná una categoría de interés.";
                valido = false;
            }

            if (mensaje.length < 6) {
                document.getElementById("errMensaje").textContent = "Escribí un mensaje breve con tu consulta.";
                valido = false;
            }

            if (valido) {
                confirmBox.innerHTML = `
                    ✅ <strong>¡Gracias, ${nombre}!</strong> Recibimos tu consulta sobre <strong>${categoria}</strong> y te responderemos a <strong>${email}</strong> a la brevedad.
                `;
                confirmBox.classList.remove("hidden");
                contactForm.reset();
            }
        });
    }
});