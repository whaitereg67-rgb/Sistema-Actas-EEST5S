
// estadisticas.js
document.addEventListener("DOMContentLoaded", async () => {
  const actas = JSON.parse(localStorage.getItem("actas")) || [];
  const alumnos = JSON.parse(localStorage.getItem("alumnos")) || (await fetch('../data/alumnos.json').then(r=>r.json()).then(d=>d.alumnos));
  const selectCurso = document.getElementById("filtroCurso");
  const cursos = [...new Set(alumnos.map(a=>`${a.curso} ${a.division}`))];
  cursos.forEach(c=>{ const o=document.createElement("option"); o.value=c; o.textContent=c; selectCurso.appendChild(o); });
  function obtener(cursoFiltro=''){
    const meses = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
    const conteo = new Array(12).fill(0);
    let convivencia=0, amon=0, sanc=0;
    actas.forEach(a=>{
      const alumno = alumnos.find(x=>x.id==a.alumno_id);
      if(!alumno) return;
      const curso = `${alumno.curso} ${alumno.division}`;
      if(cursoFiltro && cursoFiltro !== curso) return;
      const fecha = new Date(a.fecha);
      if(!isNaN(fecha)) conteo[fecha.getMonth()]++;
      if(a.tipo==="Convivencia") convivencia++;
      if(a.tipo==="Amonestacion") amon++;
      if(a.tipo==="Sancion") sanc++;
    });
    return { meses: meses, conteo, convivencia, amon, sanc, total: conteo.reduce((s,v)=>s+v,0) };
  }
  // render chart (basic) - no external chart lib required for this demo, but placeholder canvas used
  function render(cursoFiltro=''){
    const stats = obtener(cursoFiltro);
    document.getElementById("total").textContent = stats.total;
    document.getElementById("convivencia").textContent = stats.convivencia;
    document.getElementById("amonestacion").textContent = stats.amon;
    document.getElementById("sancion").textContent = stats.sanc;
    // draw simple text summary into canvas
    const ctx = document.getElementById("graficoActas").getContext("2d");
    ctx.clearRect(0,0,600,300);
    ctx.font = "14px Arial";
    ctx.fillText("Gráfico simplificado (histograma por mes)",20,20);
    // draw bars
    const max = Math.max(...stats.conteo,1);
    stats.conteo.forEach((v,i)=>{
      const h = (v / max) * 120;
      ctx.fillRect(30 + i*40, 200 - h, 20, h);
      ctx.fillText(stats.meses[i].slice(0,3), 30 + i*40, 220);
    });
  }
  selectCurso.addEventListener("change", e=> render(e.target.value));
  document.getElementById("btnExportar").addEventListener("click", ()=> {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("Estadísticas de Actas",20,20);
    const total = document.getElementById("total").textContent;
    doc.text(`Total: ${total}`,20,34);
    const canvas = document.getElementById("graficoActas");
    const img = canvas.toDataURL("image/png");
    doc.addImage(img, "PNG", 20, 50, 160, 80);
    doc.save("estadisticas.pdf");
  });
  render();
  const sesion = JSON.parse(localStorage.getItem("sesionActiva")); if(!sesion) window.location.href='index.html'; else document.getElementById("rolUsuario").textContent = `Rol: ${sesion.rol}`;
});
