
// datos_alumno.js
async function initDatos(){
  const alumnos = JSON.parse(localStorage.getItem("alumnos")) || (await fetch('../data/alumnos.json').then(r=>r.json()).then(d=>d.alumnos));
  const tbody = document.querySelector("#tablaAlumnos tbody");
  const nombre = document.getElementById("buscarNombre");
  const apellido = document.getElementById("buscarApellido");
  const curso = document.getElementById("buscarCurso");
  function mostrar(lista){
    tbody.innerHTML = "";
    if(lista.length===0){ tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:red">No hay resultados</td></tr>`; return;}
    lista.forEach(a=>{
      tbody.innerHTML += `<tr><td>${a.nombre}</td><td>${a.apellido}</td><td>${a.dni}</td><td>${a.curso} ${a.division}</td><td>${a.email}</td><td>${a.telefono}</td></tr>`;
    });
  }
  function buscar(){
    const fn = nombre.value.trim().toLowerCase();
    const fa = apellido.value.trim().toLowerCase();
    const fc = curso.value.trim().toLowerCase();
    const filtrados = alumnos.filter(a=> a.nombre.toLowerCase().includes(fn) && a.apellido.toLowerCase().includes(fa) && (`${a.curso} ${a.division}`).toLowerCase().includes(fc));
    mostrar(filtrados);
  }
  document.getElementById("btnBuscar").addEventListener("click", buscar);
  document.getElementById("btnReset").addEventListener("click", ()=>{ nombre.value=''; apellido.value=''; curso.value=''; mostrar(alumnos); });
  mostrar(alumnos);
}
document.addEventListener("DOMContentLoaded", initDatos);
