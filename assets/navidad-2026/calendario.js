const daysData = [{"fecha": "2026-12-01", "arbolId": "nadal26_01", "nombre": "Pino de la Escarcha", "hora": "20:00", "nivel": 1}, {"fecha": "2026-12-02", "arbolId": "nadal26_02", "nombre": "Abeto de la Campanilla", "hora": "20:00", "nivel": 1}, {"fecha": "2026-12-03", "arbolId": "nadal26_03", "nombre": "Pino de la Bufanda", "hora": "20:00", "nivel": 1}, {"fecha": "2026-12-04", "arbolId": "nadal26_04", "nombre": "Acebo de las Bayas", "hora": "20:00", "nivel": 1}, {"fecha": "2026-12-05", "arbolId": "nadal26_05", "nombre": "Abeto del Muérdago", "hora": "20:00", "nivel": 1}, {"fecha": "2026-12-06", "arbolId": "nadal26_06", "nombre": "Pino de los Copos", "hora": "20:00", "nivel": 2}, {"fecha": "2026-12-07", "arbolId": "nadal26_07", "nombre": "Abeto de las Velas", "hora": "20:00", "nivel": 2}, {"fecha": "2026-12-08", "arbolId": "nadal26_08", "nombre": "Pino de las Naranjas", "hora": "20:00", "nivel": 2}, {"fecha": "2026-12-09", "arbolId": "nadal26_09", "nombre": "Abeto de las Galletas", "hora": "20:00", "nivel": 2}, {"fecha": "2026-12-10", "arbolId": "nadal26_10", "nombre": "Pino de los Patines", "hora": "20:00", "nivel": 2}, {"fecha": "2026-12-11", "arbolId": "nadal26_11", "nombre": "Abeto del Molino Nevado", "hora": "20:00", "nivel": 3}, {"fecha": "2026-12-12", "arbolId": "nadal26_12", "nombre": "Pino de los Farolillos", "hora": "20:00", "nivel": 3}, {"fecha": "2026-12-13", "arbolId": "nadal26_13", "nombre": "Abeto de la Aldea Blanca", "hora": "20:00", "nivel": 3}, {"fecha": "2026-12-14", "arbolId": "nadal26_14", "nombre": "Pino del Tren de Navidad", "hora": "20:00", "nivel": 3}, {"fecha": "2026-12-15", "arbolId": "nadal26_15", "nombre": "Abeto del Coro", "hora": "20:00", "nivel": 3}, {"fecha": "2026-12-16", "arbolId": "nadal26_16", "nombre": "Pino de las Cartas", "hora": "20:00", "nivel": 4}, {"fecha": "2026-12-17", "arbolId": "nadal26_17", "nombre": "Abeto de los Renos", "hora": "20:00", "nivel": 4}, {"fecha": "2026-12-18", "arbolId": "nadal26_18", "nombre": "Pino del Taller", "hora": "20:00", "nivel": 4}, {"fecha": "2026-12-19", "arbolId": "nadal26_19", "nombre": "Abeto de las Estrellas", "hora": "20:00", "nivel": 4}, {"fecha": "2026-12-20", "arbolId": "nadal26_20", "nombre": "Pino de la Aurora", "hora": "20:00", "nivel": 4}, {"fecha": "2026-12-21", "arbolId": "nadal26_21", "nombre": "Abeto de las Cien Luces", "hora": "20:00", "nivel": 5}, {"fecha": "2026-12-22", "arbolId": "nadal26_22", "nombre": "Pino del Gordo", "hora": "20:00", "nivel": 5}, {"fecha": "2026-12-23", "arbolId": "nadal26_23", "nombre": "Abeto del Bosque Encantado", "hora": "20:00", "nivel": 5}, {"fecha": "2026-12-24", "arbolId": "nadal26_24", "nombre": "Pino de Nochebuena", "hora": "20:00", "nivel": 5}, {"fecha": "2026-12-25", "arbolId": "nadal26_25", "nombre": "El Gran Árbol de Navidad", "hora": "20:00", "nivel": 5}];
(() => {
  const script = document.currentScript;
  const section = document.createElement('section');
  section.className = 'navidad-2026';
  section.id = 'calendario-adviento-2026';
  section.setAttribute('aria-labelledby', 'navidad-2026-title');
  section.innerHTML = '<header><p>Navidad en el Bosque</p><h2 id="navidad-2026-title">Calendario de Adviento 2026</h2></header><ol class="navidad-grid"></ol>';
  const grid = section.querySelector('ol');
  const intro = document.querySelector('.subtitle') || document.querySelector('h1');
  if (intro) intro.after(section);
  else script.parentElement.insertBefore(section, script);
  const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone:'Europe/Madrid', year:'numeric', month:'2-digit', day:'2-digit' });
  let rendered;
  function refresh() {
    const today = dateFormat.format(new Date());
    if (rendered === today) return;
    rendered = today;
    const days = daysData.map((day, i) => {
      const tile = document.createElement('li');
      const open = today >= day.fecha;
      tile.className = 'navidad-dia nivel-' + day.nivel + (open ? ' abierta' : '');
      if (today === day.fecha) tile.setAttribute('aria-current', 'date');
      const number = document.createElement('strong');
      number.textContent = i + 1;
      const name = document.createElement('span');
      name.textContent = open ? day.nombre : 'Cerrada';
      if (open) {
        const image = new Image();
        image.alt = '';
        image.loading = 'lazy';
        image.src = new URL(day.arbolId + '.png', script.src);
        image.addEventListener('error', () => image.remove(), { once:true });
        tile.append(image);
      }
      tile.append(number, name);
      return tile;
    });
    grid.replaceChildren(...days);
  }
  refresh();
  setInterval(refresh, 60_000);
})();

