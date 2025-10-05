
// navbar.js - add navbar info and logout
document.addEventListener("DOMContentLoaded", () => {
  const sesion = JSON.parse(localStorage.getItem("sesionActiva"));
  const userInfoEl = document.querySelector(".user-info");
  const logoutBtn = document.getElementById("logoutBtn");
  if(!sesion){ window.location.href = "../ventanas/index.html".replace("../ventanas/",""); return; }
  if(userInfoEl) userInfoEl.textContent = `${sesion.nombreCompleto} — ${sesion.rol.charAt(0).toUpperCase()+sesion.rol.slice(1)}`;
  if(logoutBtn) logoutBtn.addEventListener("click", () => {
    alert("Sesión finalizada correctamente.");
    localStorage.removeItem("sesionActiva");
    window.location.href = "../ventanas/index.html".replace("../ventanas/","index.html");
  });
});
