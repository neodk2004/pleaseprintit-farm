// Werkstatt-Liste: Auftrag mit der Maus auf einen Drucker im Dock ziehen. Welche passen, steht in data-fits
// (der Server prüft erneut). Finger scrollen weiter; zuweisen geht dort auf der Auftragsseite.
const dock = document.getElementById('drop');
const zones = [...dock.querySelectorAll('.zone')];
const list = document.querySelector('.orders');
let dragged = false;
let active = null;   // pointerId des laufenden Zugs

// Dock bleibt stehen, solange etwas auf einem Drucker liegt oder gerade verarbeitet wird
const keep = () => dock.classList.toggle('keep',
  zones.some((z) => (z.dataset.id && +z.querySelector('.count').textContent > 0) || z.matches('.busy,.done,.failed')));
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const count = (id, step) => {
  const n = zones.find((z) => z.dataset.id === id)?.querySelector('.count');
  if (n) n.textContent = Math.max(0, +n.textContent + step);
};

async function assign(row, zone) {
  const label = zone.querySelector('.proc b');
  const state = (cls, text) => { zone.classList.remove('busy', 'done', 'failed'); if (cls) zone.classList.add(cls); label.textContent = text; };
  clearTimeout(zone.timer);
  state('busy', dock.dataset.busy);
  row.classList.add('wait');
  keep();
  const data = new FormData(dock);
  data.set('printer_id', zone.dataset.id);
  const url = dock.dataset.url.replace('/0/', `/${row.dataset.id}/`);
  // 204 = gespeichert; alles andere (abgemeldet, passt nicht, kein Netz) ist ein Fehler
  const [ok] = await Promise.all([
    fetch(url, { method: 'POST', body: data, headers: { 'X-Fetch': '1', 'X-CSRF': document.querySelector('meta[name=csrf]')?.content || '' }, redirect: 'manual' })
      .then((r) => r.status === 204, () => false),
    wait(1400),
  ]);
  row.classList.remove('wait');
  if (ok) {
    count(row.dataset.on, -1);
    count(zone.dataset.id, 1);
    row.dataset.on = zone.dataset.id;
    row.querySelector('.printer-chip')?.remove();
    if (zone.dataset.id) {
      const chip = Object.assign(document.createElement('span'), { className: 'chip printer-chip', textContent: zone.dataset.name });
      row.querySelector('.order-head').append(chip);
    }
  }
  state(ok ? 'done' : 'failed', ok ? dock.dataset.done : dock.dataset.failed);
  zone.timer = setTimeout(() => { state('', ''); keep(); }, ok ? 900 : 2500);
}

list.addEventListener('dragstart', (ev) => ev.preventDefault());   // sonst zieht der Browser Bild oder Link selbst
list.addEventListener('click', (ev) => { if (dragged) { ev.preventDefault(); dragged = false; } }, true);

list.addEventListener('pointerdown', (down) => {
  const id = down.pointerId;
  if (active !== null && active !== id) return;   // zweiter Zeiger während eines Zugs
  dragged = false;
  const row = down.target.closest('li[data-id]');
  if (!row || down.button || down.pointerType === 'touch' || down.target.closest('input') || row.classList.contains('wait')) return;
  let ghost, over, x = down.clientX, tilt = 0;
  active = id;

  const start = () => {
    dragged = true;
    getSelection().removeAllRanges();
    ghost = document.createElement('div');
    ghost.className = 'ghost';
    ghost.append(row.querySelector('.thumb').cloneNode(true),
      Object.assign(document.createElement('span'), { textContent: row.querySelector('.order-title').textContent }));
    document.body.append(ghost);
    row.classList.add('gone');
    dock.classList.add('dragging');
    const fits = row.dataset.fits.split(' ');
    zones.forEach((z) => z.classList.add(!z.dataset.id || fits.includes(z.dataset.id) ? 'ok' : 'no'));
  };
  const move = (e) => {
    if (e.pointerId !== id) return;
    if (!ghost) {
      if (Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) < 6) return;   // Klick ist kein Ziehen
      start();
    }
    tilt = Math.max(-9, Math.min(9, tilt * 0.8 + (e.clientX - x) * 0.4));
    x = e.clientX;
    ghost.style.transform = `translate(${e.clientX + 6}px,${e.clientY + 14}px) rotate(${tilt}deg)`;
    over?.classList.remove('over');
    over = document.elementFromPoint(e.clientX, e.clientY)?.closest('.zone.ok:not(.busy)');
    over?.classList.add('over');
  };
  const end = (e) => {
    if (e.type === 'keydown' ? e.key !== 'Escape' : e.pointerId !== id) return;
    active = null;
    ['pointermove', 'pointerup', 'pointercancel', 'keydown'].forEach((t, i) => removeEventListener(t, i ? end : move));
    if (!ghost) return;
    const target = e.type === 'pointerup' && over && over.dataset.id !== row.dataset.on ? over : null;
    const r = (target || row).getBoundingClientRect(), g = ghost;
    g.classList.add('fly');   // in den Drucker hinein oder zurück an den alten Platz
    g.style.transform = target
      ? `translate(${r.left + r.width / 2 - g.offsetWidth / 2}px,${r.top + r.height / 2 - g.offsetHeight / 2}px) scale(.15)`
      : `translate(${r.left + 36}px,${r.top + 10}px)`;
    if (target) { g.style.opacity = 0; assign(row, target); }
    dock.classList.remove('dragging');
    zones.forEach((z) => z.classList.remove('ok', 'no', 'over'));
    setTimeout(() => { g.remove(); row.classList.remove('gone'); }, 330);
  };
  addEventListener('pointermove', move);
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
  addEventListener('keydown', end);
});
