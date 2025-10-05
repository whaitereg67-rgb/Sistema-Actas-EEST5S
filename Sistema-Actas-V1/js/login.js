
// login.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const mensaje = document.getElementById("mensaje");
  // seed default users if none
  if(!localStorage.getItem("usuarios")){
    const seed = [
      { usuario: "profesor", nombreCompleto: "Ambessa Medarda", password: "prof123", rol: "profesor" },
      { usuario: "directivo", nombreCompleto: "María Directiva", password: "dir123", rol: "directivo" }
    ];
    localStorage.setItem("usuarios", JSON.stringify(seed));
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = form.usuario.value.trim();
    const password = form.password.value.trim();
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const user = usuarios.find(u => u.usuario === usuario);
    if(!user){ mensaje.textContent = "⚠️ Usuario no registrado."; mensaje.style.color="red"; return; }
    if(user.password !== password){ mensaje.textContent = "❌ Contraseña incorrecta."; mensaje.style.color="red"; return; }
    localStorage.setItem("sesionActiva", JSON.stringify(user));
    if(user.rol === "profesor") window.location.href = "menu_profesor.html";
    else window.location.href = "menu_directivo.html";
  });
});
