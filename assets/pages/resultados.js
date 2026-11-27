// Selección de coches, filtros, orden y paso al presupuesto
const cards = [...document.querySelectorAll('[data-card]')];
const grid = document.getElementById('results');
const loadMore = document.getElementById('load-more');
const onBtn = 'sel absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-md bg-forest text-white shadow-sm';
const offBtn = 'sel absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-md bg-white/95 text-muted shadow-sm hover:text-ink';
const data = (c) => APP.car(c.dataset.id);
let selected = APP.selection();

function paint(c) {
  const on = selected.includes(c.dataset.id);
  const b = c.querySelector('.sel');
  b.className = on ? onBtn : offBtn;
  b.innerHTML = on ? '<i class="fa-solid fa-check text-[12px]"></i>' : '<i class="fa-regular fa-bookmark text-[12px]"></i>';
  c.classList.toggle('border-forest', on);
  c.classList.toggle('ring-1', on);
  c.classList.toggle('ring-forest', on);
  c.classList.toggle('border-line', !on);
}

function updateBar() {
  const sel = cards.filter((c) => selected.includes(c.dataset.id));
  document.getElementById('sel-count').textContent = sel.length + (sel.length === 1 ? ' coche seleccionado' : ' coches seleccionados');
  document.getElementById('sel-thumbs').innerHTML = sel.map((c) => '<img src="' + c.querySelector('img').src + '" class="h-10 w-14 rounded-md object-cover ring-2 ring-white">').join('');
  document.getElementById('prepare').disabled = sel.length === 0;
  document.getElementById('prepare').classList.toggle('opacity-50', sel.length === 0);
}

function save() { APP.setSelection(selected); updateBar(); }

cards.forEach((c) => {
  paint(c);
  c.querySelector('.sel').addEventListener('click', (e) => {
    e.stopPropagation();
    const id = c.dataset.id;
    selected = selected.includes(id) ? selected.filter((x) => x !== id) : selected.concat(id);
    paint(c);
    save();
  });
  c.addEventListener('click', () => { location.href = 'coche.html?id=' + c.dataset.id; });
});

document.getElementById('sel-clear').addEventListener('click', () => { selected = []; cards.forEach(paint); save(); });
document.getElementById('prepare').addEventListener('click', () => {
  if (selected.length) location.href = 'coche.html?id=' + selected[0];
});

// ---------- filtros ----------
const colorsOn = new Set(['gris', 'negro']);
// Como en el diseño: color y precio solo filtran cuando el usuario los toca
let colorTouched = false;
let priceTouched = false;
const ringOn = ['ring-2', 'ring-forest', 'ring-offset-2', 'ring-offset-paper'];
function paintSwatches() {
  document.querySelectorAll('.swatch').forEach((s) => {
    const on = colorsOn.has(s.dataset.color);
    ringOn.forEach((k) => s.classList.toggle(k, on));
    s.classList.toggle('ring-1', !on);
    s.classList.toggle('ring-line', !on);
  });
}

function filter() {
  const checked = (type) => [...document.querySelectorAll('[data-filter="' + type + '"]:checked')].map((i) => i.value);
  const portals = checked('portal');
  const sellers = checked('seller');
  const min = priceTouched ? APP.parse(document.getElementById('min').value) : 0;
  const max = priceTouched ? (APP.parse(document.getElementById('max').value) || Infinity) : Infinity;
  const ivaOnly = document.getElementById('iva').checked;
  let n = 0;
  cards.forEach((c) => {
    const d = data(c);
    const show = portals.includes(d.portal) && sellers.includes(d.sellerType)
      && (!colorTouched || colorsOn.size === 0 || colorsOn.has(d.colorKey))
      && d.final >= min && d.final <= max && (!ivaOnly || d.iva);
    c.classList.toggle('hidden', !show);
    if (show) n++;
  });
  document.getElementById('showing').textContent = 'Mostrando ' + n + ' de 24';
}

function sort() {
  const by = document.getElementById('sort').value;
  const key = { match: (d) => -d.match, final: (d) => d.final, km: (d) => d.km, year: (d) => -d.year }[by];
  cards.slice().sort((a, b) => key(data(a)) - key(data(b))).forEach((c) => grid.insertBefore(c, loadMore));
}

document.querySelectorAll('[data-filter], #iva').forEach((i) => i.addEventListener('change', filter));
['min', 'max'].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener('change', () => { priceTouched = true; el.value = APP.eur(APP.parse(el.value)); filter(); });
});
document.querySelectorAll('.swatch').forEach((s) => s.addEventListener('click', () => {
  colorTouched = true;
  colorsOn.has(s.dataset.color) ? colorsOn.delete(s.dataset.color) : colorsOn.add(s.dataset.color);
  paintSwatches();
  filter();
}));
document.getElementById('sort').addEventListener('change', sort);
document.getElementById('reset').addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach((i) => { i.checked = true; });
  document.getElementById('iva').checked = false;
  document.getElementById('min').value = '95.000 €';
  document.getElementById('max').value = '135.000 €';
  colorsOn.clear(); colorsOn.add('gris'); colorsOn.add('negro');
  colorTouched = false; priceTouched = false;
  paintSwatches();
  filter();
});

paintSwatches();
filter();
updateBar();
