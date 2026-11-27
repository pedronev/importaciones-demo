// Pestañas por estado, búsqueda y filas que abren la ficha del cliente
const tabs = document.querySelectorAll('.tab');
const rows = [...document.querySelectorAll('#rows tr')];
const search = document.getElementById('search');
let current = 'all';

function apply() {
  const q = search.value.trim().toLowerCase();
  let n = 0;
  rows.forEach((r) => {
    const show = (current === 'all' || r.dataset.status === current) && (!q || r.textContent.toLowerCase().includes(q));
    r.classList.toggle('hidden', !show);
    if (show) n++;
  });
  document.getElementById('showing').textContent = current === 'all' && !q ? 'Mostrando 1–10 de 124' : 'Mostrando ' + n + ' resultados';
}

tabs.forEach((t) => t.addEventListener('click', () => {
  tabs.forEach((x) => { x.classList.remove('border-ink', 'text-ink', 'font-medium'); x.classList.add('border-transparent', 'text-muted'); });
  t.classList.add('border-ink', 'text-ink', 'font-medium');
  t.classList.remove('border-transparent', 'text-muted');
  current = t.dataset.tab;
  apply();
}));
search.addEventListener('input', apply);
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.focus(); }
});
rows.forEach((r) => r.addEventListener('click', (e) => {
  if (!e.target.closest('a')) location.href = r.dataset.href;
}));
