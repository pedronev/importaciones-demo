// Detalle del coche + tarificador (datos de ejemplo según ?id=)
const ids = DEMO.CARS.map((c) => c.id);
const id = new URLSearchParams(location.search).get('id') || APP.selection()[0] || ids[0];
const c = APP.car(id);
const { eur, eur2, num, parse, esc } = APP;
const MAX = DEMO.CLIENT.budget;
const $ = (s) => document.getElementById(s);

document.title = c.short + ' · LOGO';

// ---------- cabecera ----------
const chev = '<i class="fa-solid fa-chevron-right text-[9px]"></i>';
$('crumbs').innerHTML = '<a href="solicitudes.html" class="hover:text-ink">Solicitudes</a>' + chev
  + '<a href="cliente.html" class="hover:text-ink">Javier Martínez</a>' + chev
  + '<a href="resultados.html" class="hover:text-ink">Resultados</a>' + chev
  + '<span class="text-ink">' + esc(c.short) + '</span>';
$('car-title').textContent = c.name;
const matchCls = c.match >= 85 ? 'text-forest' : 'text-ink/70';
$('car-sub').innerHTML = c.year + ' · ' + num(c.km) + ' km · ' + esc(c.city) + ', DE · ' + c.portal
  + ' <span class="mx-2 text-line">|</span>Encaje <span class="font-semibold ' + matchCls + '">' + c.match + '%</span> con la solicitud de Javier Martínez';
const pos = ids.indexOf(c.id);
$('prev').addEventListener('click', () => { location.href = 'coche.html?id=' + ids[(pos - 1 + ids.length) % ids.length]; });
$('next').addEventListener('click', () => { location.href = 'coche.html?id=' + ids[(pos + 1) % ids.length]; });

// ---------- galería ----------
const main = $('main-photo');
main.src = c.gallery[0];
main.alt = c.short;
const thumbOn = ['ring-2', 'ring-forest', 'ring-offset-2', 'ring-offset-paper'];
$('thumbs').innerHTML = c.gallery.map((src, i) =>
  '<button class="thumb aspect-[4/3] overflow-hidden rounded-md ' + (i === 0 ? thumbOn.join(' ') : 'opacity-80 hover:opacity-100') + '"><img src="' + src + '" alt="" class="h-full w-full object-cover"></button>').join('');
const count = (i) => { $('photo-count').innerHTML = '<i class="fa-solid fa-camera mr-1.5 text-[10px]"></i>' + (i + 1) + ' / ' + c.photos; };
count(0);
document.querySelectorAll('.thumb').forEach((b, i) => b.addEventListener('click', () => {
  main.src = b.querySelector('img').src;
  document.querySelectorAll('.thumb').forEach((x) => { thumbOn.forEach((k) => x.classList.remove(k)); x.classList.add('opacity-80'); });
  thumbOn.forEach((k) => b.classList.add(k));
  b.classList.remove('opacity-80');
  count(i);
}));

// ---------- datos y equipamiento ----------
const spec = (dt, dd) => '<div class="border-b border-r border-line p-4"><dt class="text-[11.5px] text-muted">' + dt + '</dt><dd class="mt-1 font-medium">' + dd + '</dd></div>';
$('specs-grid').innerHTML = [
  spec('Primera matriculación', '<span class="tabular-nums">' + c.reg + '</span>'),
  spec('Kilómetros', '<span class="tabular-nums">' + num(c.km) + ' km</span>'),
  spec('Potencia', '<span class="tabular-nums">' + c.cv + ' CV · ' + c.kw + ' kW</span>'),
  spec('Cambio', esc(c.gearbox)),
  spec('Combustible', esc(c.fuel)),
  spec('Emisiones CO₂', '<span class="tabular-nums">' + c.co2 + ' g/km</span> <span class="font-normal text-muted">(WLTP)</span>'),
  spec('Color', '<span class="flex items-center gap-2"><span class="h-3 w-3 rounded-full ring-1 ring-black/10" style="background:' + c.colorHex + '"></span>' + esc(c.color) + '</span>'),
  spec('Vendedor', esc(c.seller)),
].join('');
$('original-link').innerHTML = 'Ver anuncio original en ' + c.portal + '<i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>';
$('original-link').dataset.soon = 'Abriría el anuncio original en ' + c.portal;

const wanted = DEMO.CLIENT.desired;
const hits = c.equipment.filter((e) => wanted.includes(e)).length;
$('eq-match').textContent = 'Coincide con ' + hits + ' de ' + wanted.length + ' extras deseados';
$('eq-list').innerHTML = c.equipment.map((e) => {
  const want = wanted.includes(e);
  return '<li class="flex items-center gap-3 border-b border-line py-2.5"><i class="fa-solid fa-check text-[11px] ' + (want ? 'text-forest' : 'text-muted') + '"></i>' + esc(e)
    + (want ? '<span class="ml-auto rounded bg-forest-tint px-1.5 py-0.5 text-[10.5px] text-forest">Deseado</span>' : '') + '</li>';
}).join('');

// ---------- tarificador ----------
const amts = [...document.querySelectorAll('.amt')];
APP.lines(c).forEach((l, i) => { if (amts[i]) amts[i].value = eur2(l.value); });
const tramo = c.co2 <= 120 ? ['0 – 120 g/km', '0 %'] : c.co2 < 160 ? ['121 – 159 g/km', '4,75 %'] : c.co2 < 200 ? ['160 – 199 g/km', '9,75 %'] : ['≥ 200 g/km', '14,75 %'];
$('iedmt-tramo').textContent = 'Tramo ' + tramo[0] + ' · ' + tramo[1];
$('transport-sub').textContent = APP.transport(c).label + ' · camión cerrado';

function recalc() {
  const t = amts.reduce((a, i) => a + parse(i.value), 0);
  $('total-value').textContent = eur2(t);
  const d = MAX - t;
  const el = $('budget-delta');
  const abs = num(Math.abs(d));
  if (d >= 0) { el.className = 'pb-1 text-[12px] text-forest'; el.innerHTML = '<i class="fa-solid fa-circle-check mr-1"></i>' + abs + ' € por debajo del máx.'; }
  else { el.className = 'pb-1 text-[12px] text-[#9A5B2E]'; el.innerHTML = '<i class="fa-solid fa-triangle-exclamation mr-1"></i>' + abs + ' € por encima del máx.'; }
}
amts.forEach((i) => {
  i.addEventListener('input', recalc);
  i.addEventListener('blur', () => { i.value = eur2(parse(i.value)); recalc(); });
});
$('regime').value = 'rebu';
$('regime').addEventListener('change', (e) => {
  $('vat').value = e.target.value === 'iva' ? eur2(parse($('price').value) * 0.21) : eur2(0);
  recalc();
});
recalc();

// ---------- borrador / aprobación ----------
const notesKey = 'notes:' + c.id;
const savedNotes = APP.store.get(notesKey, null);
if (savedNotes !== null) $('notes').value = savedNotes;
else if (c.id !== '911s') $('notes').value = '';

function paintApproved() {
  const approved = APP.store.get('approved', []).includes(c.id);
  const tag = $('status-tag');
  const btn = $('approve');
  if (approved) {
    tag.className = 'inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-forest-tint px-2.5 py-0.5 text-[11.5px] text-forest';
    tag.innerHTML = '<span class="h-1.5 w-1.5 rounded-full bg-forest"></span>Aprobado';
    btn.innerHTML = 'Ir al dossier<i class="fa-solid fa-arrow-right ml-1.5 text-[11px]"></i>';
  }
  return approved;
}
paintApproved();

$('save').addEventListener('click', () => {
  APP.store.set(notesKey, $('notes').value);
  APP.toast('<i class="fa-solid fa-check mr-2 text-[11px]"></i>Borrador guardado');
});
$('approve').addEventListener('click', () => {
  const list = APP.store.get('approved', []);
  if (list.includes(c.id)) { location.href = 'dossier.html'; return; }
  APP.store.set('approved', list.concat(c.id));
  APP.store.set(notesKey, $('notes').value);
  const sel = APP.selection();
  if (!sel.includes(c.id)) APP.setSelection(sel.concat(c.id));
  paintApproved();
  APP.toast('<i class="fa-solid fa-check mr-2 text-[11px]"></i>Presupuesto aprobado · añadido al dossier');
});
