const formatoLargo = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const formatoDiaSemana = new Intl.DateTimeFormat("es-CL", { weekday: "long" });

export function aFecha(fechaIso) {
  const [anio, mes, dia] = fechaIso.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

export function fechaLarga(fechaIso) {
  return formatoLargo.format(aFecha(fechaIso));
}

export function diaSemana(fechaIso) {
  return formatoDiaSemana.format(aFecha(fechaIso));
}

export function esFechaValida(fechaIso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaIso ?? "")) return false;
  const fecha = aFecha(fechaIso);
  return fecha.getDate() === Number(fechaIso.slice(8));
}
