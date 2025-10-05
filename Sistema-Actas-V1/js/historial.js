
// historial.js
document.addEventListener("DOMContentLoaded", async () => {
  const alumnos = JSON.parse(localStorage.getItem("alumnos")) || (await fetch('../data/alumnos.json').then(r=>r.json()).then(d=>d.alumnos));
  let actas = JSON.parse(localStorage.getItem("actas")) || [];
  const tbody = document.querySelector("#tablaHistorial tbody");
  const buscarNombre = document.getElementById("buscarNombre");
  const buscarApellido = document.getElementById("buscarApellido");
  const buscarCurso = document.getElementById("buscarCurso");
  const fechaDesde = document.getElementById("fechaDesde");
  const fechaHasta = document.getElementById("fechaHasta");
  const tipoActa = document.getElementById("tipoActa");
  let paginaActual=1, filasPorPagina=10, resultados=[];
  function mapActas(){
    resultados = actas.map(a=>{
      const al = alumnos.find(x=>x.id==a.alumno_id) || {};
      return { ...a, nombre: al.nombre||'', apellido: al.apellido||'', dni: al.dni||'', curso: (al.curso||'') + ' ' + (al.division||'') };
    });
  }
  function filtrar(){
    const fn = buscarNombre.value.trim().toLowerCase();
    const fa = buscarApellido.value.trim().toLowerCase();
    const fc = buscarCurso.value.trim().toLowerCase();
    const fd = fechaDesde.value;
    const fh = fechaHasta.value;
    const tipo = tipoActa.value;
    const filtrados = resultados.filter(r=>{
      if(fn && !r.nombre.toLowerCase().includes(fn)) return false;
      if(fa && !r.apellido.toLowerCase().includes(fa)) return false;
      if(fc && !r.curso.toLowerCase().includes(fc)) return false;
      if(tipo && r.tipo !== tipo) return false;
      if(fd && r.fecha < fd) return false;
      if(fh && r.fecha > fh) return false;
      return true;
    });
    return filtrados;
  }
  function mostrarPagina(pagina=1){
    const list = filtrar();
    const inicio=(pagina-1)*filasPorPagina;
    const paginaItems = list.slice(inicio, inicio+filasPorPagina);
    tbody.innerHTML = "";
    if(paginaItems.length===0){ tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:gray">Sin resultados</td></tr>`; return;}
    paginaItems.forEach(r=>{
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${r.curso}</td><td>${r.dni}</td><td>${r.apellido}</td><td>${r.nombre}</td><td>${r.tipo}</td><td>${r.fecha}</td>`;
      tr.addEventListener("click", ()=>{ sessionStorage.setItem("alumnoIdSeleccionado", r.alumno_id); window.location.href = "alumno.html"; });
      tbody.appendChild(tr);
    });
    document.getElementById("paginaInfo").textContent = `Página ${pagina} de ${Math.max(1,Math.ceil(list.length/filasPorPagina))}`;
  }
  document.getElementById("btnBuscar").addEventListener("click", ()=>{ paginaActual=1; mostrarPagina(1); });
  document.getElementById("btnReset").addEventListener("click", ()=>{ buscarNombre.value='';buscarApellido.value='';buscarCurso.value='';fechaDesde.value='';fechaHasta.value='';tipoActa.value=''; paginaActual=1; mostrarPagina(1); });
  document.getElementById("prev").addEventListener("click", ()=>{ if(paginaActual>1){ paginaActual--; mostrarPagina(paginaActual); }});
  document.getElementById("next").addEventListener("click", ()=>{ paginaActual++; mostrarPagina(paginaActual); });
  // init
  mapActas();
  mostrarPagina(1);
  // role display
  const sesion = JSON.parse(localStorage.getItem("sesionActiva")); if(!sesion){ window.location.href='index.html'; } else { document.getElementById("rolUsuario").textContent = `Rol: ${sesion.rol}`; }
});
