// Werkstatt-Liste: Auftrag auf einen Drucker ziehen. Welche Drucker passen, steht in data-fits (der Server prüft erneut).
const form = document.getElementById('drop');
const targets = [...form.querySelectorAll('.drop-target')];
let row = null;
const reset = () => { row = null; form.classList.remove('dragging'); targets.forEach((t) => { t.disabled = true; t.classList.remove('over'); }); };

document.addEventListener('dragstart', (ev) => {
  row = ev.target.closest?.('li[data-id]');
  if (!row) return;
  ev.dataTransfer.setData('text/plain', row.dataset.id);   // Firefox zieht sonst nicht
  ev.dataTransfer.effectAllowed = 'move';
  form.classList.add('dragging');
  const fits = row.dataset.fits.split(' ');
  targets.forEach((t) => { t.disabled = t.value !== '' && !fits.includes(t.value); });
});
document.addEventListener('dragend', reset);

targets.forEach((t) => {
  t.addEventListener('dragover', (ev) => { if (row && !t.disabled) { ev.preventDefault(); t.classList.add('over'); } });
  t.addEventListener('dragleave', () => t.classList.remove('over'));
  t.addEventListener('drop', (ev) => {
    ev.preventDefault();
    if (!row || t.disabled) return;
    form.action = form.dataset.url.replace('/0/', `/${row.dataset.id}/`);
    t.disabled = false;
    form.requestSubmit(t);
  });
});
