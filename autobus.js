'use strict';

const reloj = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: 'numeric', day: 'numeric',
  hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
});
const festivos = new Set(['1/1','6/1','1/5','9/6','15/8','12/10','1/11','6/12','8/12','25/12']);

// Lo que cambia cada año. Fuente 2027: BORM 171, 27/7/2026. Añadir 2028 cuando se publique (verano de 2027).
const festivosDelAnio = new Set(['19/3/2027']);
// Fiestas locales: no sabemos si ese día circula, así que se anuncia con aviso.
const fiestasLocales = {'7/1/2027': 'Totana', '26/8/2027': 'Aledo', '27/8/2027': 'Aledo', '10/12/2027': 'Totana'};

// Jueves y Viernes Santo cambian cada año: se calculan desde el Domingo de Resurrección.
function semanaSanta(dia) {
  const y = dia.getUTCFullYear(), a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  const faltan = (Date.UTC(y, Math.floor(n / 31) - 1, n % 31 + 1) - dia) / 864e5;
  return faltan === 3 || faltan === 2;
}

function proximosAutobuses(fecha) {
  const partes = {};
  for (const {type, value} of reloj.formatToParts(fecha)) partes[type] = Number(value);
  // Avanzamos por días de calendario sin depender del huso del aparato ni del cambio de hora.
  const dia = new Date(Date.UTC(partes.year, partes.month - 1, partes.day));
  const ahora = partes.hour * 60 + partes.minute;

  function siguiente(normal, extra) {
    const salida = new Date(dia);
    for (let i = 0; ; i++, salida.setUTCDate(salida.getUTCDate() + 1)) {
      const semana = salida.getUTCDay();
      const fechaCorta = salida.getUTCDate() + '/' + (salida.getUTCMonth() + 1);
      if (!semana || semana === 6 || festivos.has(fechaCorta) || festivosDelAnio.has(fechaCorta + '/' + salida.getUTCFullYear()) || semanaSanta(salida)) continue;
      const horas = semana === 3 ? [normal[0], extra, normal[1]] : normal;
      for (const hora of horas) {
        const [h, m] = hora.split(':').map(Number);
        if (i === 0 && h * 60 + m < ahora) continue;
        const cuando = i === 0 ? 'Hoy' : salida.toLocaleDateString('es-ES', {
          timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long'
        });
        return {fecha: salida.toISOString().slice(0, 10), cuando, hora, faltan: i === 0 ? h * 60 + m - ahora : null,
          fiesta: fiestasLocales[fechaCorta + '/' + salida.getUTCFullYear()] || ''};
      }
    }
  }
  return {
    aledo: siguiente(['7:35', '15:00'], '11:00'),
    totana: siguiente(['7:15', '14:30'], '10:30')
  };
}

if (typeof module !== 'undefined') module.exports = proximosAutobuses;
if (typeof document !== 'undefined') {
  function actualizar() {
    const horarios = proximosAutobuses(new Date());
    for (const [origen, salida] of Object.entries(horarios)) {
      const destino = document.getElementById(origen);
      const cuando = document.getElementById(origen + '-cuando');
      const texto = salida.faltan === 0 ? 'Sale ahora'
        : salida.faltan !== null && salida.faltan < 60 ? 'Hoy, sale en ' + salida.faltan + ' min'
        : salida.cuando;
      destino.textContent = salida.hora;
      cuando.textContent = texto.charAt(0).toUpperCase() + texto.slice(1) + (salida.fiesta ? '. Es fiesta en ' + salida.fiesta + ': llama antes' : '');
    }
    document.getElementById('salidas').hidden = false;
  }
  actualizar();
  function programar() {
    setTimeout(() => { actualizar(); programar(); }, 60000 - Date.now() % 60000);
  }
  programar();
  document.addEventListener('visibilitychange', actualizar);
}
