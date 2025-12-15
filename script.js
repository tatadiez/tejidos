function calcular() {
  const materiales = Number(document.getElementById("materiales").value) || 0;
  const horas = Number(document.getElementById("horas").value) || 0;
  const precioHora = Number(document.getElementById("precioHora").value) || 0;
  const extras = Number(document.getElementById("extras").value) || 0;
  const margen = Number(document.getElementById("ganancia").value) || 0;

  const costoTrabajo = horas * precioHora;
  const costoBase = materiales + costoTrabajo + extras;
  const ganancia = costoBase * (margen / 100);
  const precioFinal = costoBase + ganancia;

  document.getElementById("resultado").innerHTML = `
    <strong>Detalle de costos</strong><br><br>
    Materiales: $${materiales.toFixed(2)}<br>
    Mano de obra: $${costoTrabajo.toFixed(2)}<br>
    Costos extras: $${extras.toFixed(2)}<br>
    <hr>
    Costo base: $${costoBase.toFixed(2)}<br>
    Ganancia: $${ganancia.toFixed(2)}<br><br>
    <strong>Precio sugerido: $${precioFinal.toFixed(2)}</strong>
  `;
}

function limpiar() {
  document.getElementById("materiales").value = "";
  document.getElementById("horas").value = "";
  document.getElementById("precioHora").value = "";
  document.getElementById("extras").value = "";
  document.getElementById("ganancia").value = "";
  document.getElementById("resultado").innerHTML = "";
}
