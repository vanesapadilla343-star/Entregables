document.getElementById("formContacto").addEventListener("submit", function(e) {
  e.preventDefault(); // Evita el envío real del formulario

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const motivo = document.getElementById("motivo").value.trim();
  const mensaje = document.getElementById("mensaje");

  if (!nombre || !correo || !motivo) {
    mensaje.textContent = "Por favor, completa todos los campos.";
    mensaje.style.color = "red";
  } else if (!correo.includes("@")) {
    mensaje.textContent = "El correo ingresado no es válido.";
    mensaje.style.color = "red";
  } else {
    mensaje.textContent = "¡Formulario enviado correctamente!";
    mensaje.style.color = "green";
    this.reset();
  }
});
