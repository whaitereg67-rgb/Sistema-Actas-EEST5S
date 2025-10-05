
// agregar_actas.js
async function initAgregarActa(){
  const alumnos = JSON.parse(localStorage.getItem("alumnos")) || (await fetch('../data/alumnos.json').then(r=>r.json()).then(d=>d.alumnos));
  const select = document.getElementById("alumno");
  alumnos.forEach(a=>{ const opt=document.createElement("option"); opt.value=a.id; opt.textContent=`${a.nombre} ${a.apellido} - ${a.curso}${a.division}`; select.appendChild(opt); });
  document.getElementById("formActa").addEventListener("submit", async function(e){
    e.preventDefault();
    const sesion = JSON.parse(localStorage.getItem("sesionActiva")) || {};
    const alumnoId = select.value;
    const tipo = document.getElementById("tipo").value;
    const fecha = document.getElementById("fecha").value;
    const descripcion = document.getElementById("descripcion").value.trim();
    if(!fecha){ alert("Ingrese fecha válida."); return; }
    const fotoFile = document.getElementById("foto").files[0];
    let fotoBase64 = null;
    if(fotoFile){ fotoBase64 = await toBase64(fotoFile); }
    // jsPDF part
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text(`Profesor responsable: ${sesion.nombreCompleto||sesion.usuario||''}`, 20, 20);
    doc.setFontSize(12);
    doc.text(`Tipo: ${tipo}`, 20, 34);
    doc.text(`Fecha: ${fecha}`, 20, 44);
    doc.text("Descripción:", 20, 60);
    doc.text(doc.splitTextToSize(descripcion,170), 20, 70);
    if(fotoBase64) doc.addImage(fotoBase64, "JPEG", 140, 20, 40, 40);
    const pdfName = `Acta_${tipo.replace(/\s+/g,'')}_${Date.now()}.pdf`;
    const pdfBase64 = doc.output("datauristring");
    // save to localStorage
    const acta = { id: Date.now(), alumno_id: alumnoId, tipo, fecha, descripcion, archivo: pdfBase64, profesor: sesion.nombreCompleto||sesion.usuario };
    let actas = JSON.parse(localStorage.getItem("actas"))||[];
    actas.push(acta);
    localStorage.setItem("actas", JSON.stringify(actas));
    doc.save(pdfName);
    alert("Acta creada y guardada localmente.");
    this.reset();
  });
}
function toBase64(file){ return new Promise((res,rej)=>{ const r=new FileReader(); r.readAsDataURL(file); r.onload=()=>res(r.result); r.onerror=err=>rej(err); }); }
document.addEventListener("DOMContentLoaded", initAgregarActa);
