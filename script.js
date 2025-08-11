// Validación del formulario de contacto

document.getElementById("formulario-contacto").addEventListener("submit", function(e) {
    e.preventDefault(); // prevenir envío inicial
    let formValido = true;
    let mensajesError = [];

    // Validar campos requeridos
    this.querySelectorAll("[required]").forEach(input => {
        if (!input.value.trim()) {
            mensajesError.push(`El campo "${input.placeholder || input.name}" es obligatorio.`);
            formValido = false;
        } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            mensajesError.push("Ingrese un correo electrónico válido.");
            formValido = false;
        } else if (input.type === "tel" && !/^[0-9]{7,15}$/.test(input.value)) {
            mensajesError.push("Ingrese un teléfono válido (solo números, 7-15 dígitos).");
            formValido = false;
        }
    });

    if (!formValido) {
        alert(mensajesError.join("\n")); // Mostrar todos los errores en un solo alert
    } else {
        alert("Formulario enviado correctamente.");
        // Aquí puede hacer el envío real con fetch() o this.submit()
        this.reset();
    }
});
