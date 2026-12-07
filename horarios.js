// Horarios de servicio (mediodía / noche). Los fija el admin en Staff > Mesas y horarios (documento config/servicios).
// Formato: {mediodia:{ini:"12:30",fin:"16:30"}, noche:{ini:"20:00",fin:"00:00"}, gracia:30, ultimos:30}
// gracia = minutos de espera tras el cierre antes de cerrar las mesas solas; ultimos = minutos antes del cierre en que ya no se aceptan pedidos.
// "00:00" como cierre significa medianoche (24:00). Si el cierre es menor o igual que la apertura, termina al día siguiente.
export const SERV_DEF = {mediodia:{ini:"12:30",fin:"16:30"}, noche:{ini:"20:00",fin:"00:00"}, gracia:30, ultimos:30};
export const NOMBRES = {mediodia:"mediodía", noche:"noche"};
const CLAVES = ["mediodia","noche"];
const HM = /^([01]\d|2[0-3]):([0-5]\d)$/;
const mins = s => { const m = HM.exec(s || ""); return m ? +m[1]*60 + +m[2] : NaN };
const dur = s => (mins(s.fin) - mins(s.ini) + 1440) % 1440 || 1440;

export const verFin = s => s === "00:00" ? "24:00" : s;
export const rango = s => s.ini + "–" + verFin(s.fin);

// Mezcla lo guardado con los valores por defecto (por si el documento aún no existe o está incompleto)
export const normalizar = d => ({
  mediodia: {...SERV_DEF.mediodia, ...(d && d.mediodia)},
  noche: {...SERV_DEF.noche, ...(d && d.noche)},
  gracia: Number.isFinite(d && d.gracia) ? d.gracia : SERV_DEF.gracia,
  ultimos: Number.isFinite(d && d.ultimos) ? d.ultimos : SERV_DEF.ultimos
});

// Devuelve "" si la configuración es válida, o el texto del error
export function validar(c) {
  for (const k of CLAVES) {
    const s = c[k];
    if (isNaN(mins(s.ini)) || isNaN(mins(s.fin))) return "Pon horas válidas en los dos servicios.";
    if (s.ini === s.fin) return "La hora de apertura y la de cierre no pueden ser iguales.";
  }
  if (!Number.isInteger(c.gracia) || c.gracia < 0 || c.gracia > 30) return "El margen de cierre va de 0 a 30 minutos.";
  if (!Number.isInteger(c.ultimos) || c.ultimos < 0 || c.ultimos > 120) return "Los últimos pedidos van de 0 a 120 minutos antes del cierre.";
  if (c.ultimos >= Math.min(dur(c.mediodia), dur(c.noche))) return "Los últimos pedidos deben ser antes de la apertura de cada servicio.";
  const a = mins(c.mediodia.ini), ea = a + dur(c.mediodia), b = mins(c.noche.ini), eb = b + dur(c.noche);
  for (const k of [-1440, 0, 1440]) if (a < eb + k && b + k < ea) return "El servicio de mediodía y el de noche no pueden solaparse.";
  return "";
}

const fecha = (base, d, m) => new Date(base.getFullYear(), base.getMonth(), base.getDate() + d, Math.floor(m / 60), m % 60, 0, 0);
function ventanas(base, c, desde, hasta) {
  const o = [];
  for (let d = desde; d <= hasta; d++) for (const key of CLAVES) {
    const ini = fecha(base, d, mins(c[key].ini));
    o.push({key, ini, fin: new Date(ini.getTime() + dur(c[key]) * 60000)});
  }
  return o.sort((x, y) => x.ini - y.ini);
}
// Servicio en curso ahora (incluye el que empezó ayer y acaba pasada la medianoche), o null
export const servicioEn = (now, c) => ventanas(now, c, -1, 0).find(v => v.ini <= now && now < v.fin) || null;
// Próxima apertura, o null
export const siguiente = (now, c) => ventanas(now, c, 0, 1).find(v => v.ini > now) || null;

// Hora (ms) a partir de la cual ya no se aceptan pedidos de un servicio: su cierre menos "ultimos" minutos
export const pedidosHasta = (v, c) => v.fin.getTime() - c.ultimos * 60000;
