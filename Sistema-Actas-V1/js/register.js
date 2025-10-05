
// register.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const mensaje = document.getElementById("mensaje");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = form.usuario.value.trim();
    const nombreCompleto = form.nombreCompleto.value.trim();
    const password = form.password.value.trim();
    const password2 = form.password2.value.trim();
    const rol = form.rol.value;
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if(usuarios.some(u=>u.usuario===usuario)){ mensaje.textContent="⚠️ Usuario ya existe."; mensaje.style.color="red"; return; }
    if(password !== password2){ mensaje.textContent="❌ Contraseñas no coinciden."; mensaje.style.color="red"; return; }
    const nuevo = { usuario, nombreCompleto, password, rol };
    usuarios.push(nuevo);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mensaje.textContent="✅ Registrado correctamente.";
    mensaje.style.color="green";
    form.reset();
    setTimeout(()=> window.location.href = "index.html", 1200);
  });
});
