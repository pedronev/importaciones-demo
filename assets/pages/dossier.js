// Constructor del dossier: coches incluidos (reordenables), opciones y vista previa por páginas
const $ = (s) => document.getElementById(s);
const { eur, num, esc } = APP;
const settings = APP.dossierSettings();
let page = 0;
let zoom = 75;

function persist(extra) {
  const s = APP.dossierSettings();
  APP.store.set('dossier', Object.assign(s, extra));
  const d = new Date();
  $('saved-at').innerHTML = '<i class="fa-solid fa-circle-check mr-1 text-forest"></i>Guardado automáticamente · '
    + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  renderPreview();
}

// ---------- coches incluidos ----------
function renderList() {
  const cars = APP.dossierCars();
  $('car-count').textContent = cars.length + (cars.length === 1 ? ' aprobado' : ' aprobados');
  $('car-list').innerHTML = cars.length ? cars.map((c) => `
    <li draggable="true" data-id="${c.id}" class="flex items-center gap-3 rounded-md border border-line bg-white p-2.5 hover:border-ink/20">
      <i class="fa-solid fa-grip-vertical cursor-grab text-[12px] text-muted/60"></i>
      <img src="${c.img}" alt="" class="h-11 w-16 rounded object-cover">
      <div class="min-w-0 flex-1"><p class="text-[13px] font-medium leading-snug">${esc(c.short)}</p><p class="text-[11.5px] text-muted">${c.year} · ${num(c.km)} km</p></div>
      <p class="text-[13px] font-medium tabular-nums">${eur(c.final)}</p>
    </li>`).join('')
    : '<li class="rounded-md border border-dashed border-line p-4 text-center text-[12.5px] text-muted">Ningún coche seleccionado. <a href="resultados.html" class="font-medium text-forest hover:underline">Ir a resultados</a></li>';
}

let dragged = null;
$('car-list').addEventListener('dragstart', (e) => { dragged = e.target.closest('li'); dragged.classList.add('dragging'); });
$('car-list').addEventListener('dragend', () => { if (dragged) dragged.classList.remove('dragging'); document.querySelectorAll('.drop-target').forEach((x) => x.classList.remove('drop-target')); });
$('car-list').addEventListener('dragover', (e) => {
  e.preventDefault();
  const over = e.target.closest('li');
  document.querySelectorAll('.drop-target').forEach((x) => x.classList.remove('drop-target'));
  if (over && over !== dragged) over.classList.add('drop-target');
});
$('car-list').addEventListener('drop', (e) => {
  e.preventDefault();
  const over = e.target.closest('li');
  if (!over || !dragged || over === dragged) return;
  const items = [...$('car-list').children];
  items.indexOf(dragged) < items.indexOf(over) ? over.after(dragged) : over.before(dragged);
  persist({ order: [...$('car-list').children].map((li) => li.dataset.id) });
});

// ---------- opciones ----------
$('opt-breakdown').checked = settings.breakdown;
$('opt-equipment').checked = settings.equipment;
$('opt-breakdown').addEventListener('change', (e) => persist({ breakdown: e.target.checked }));
$('opt-equipment').addEventListener('change', (e) => persist({ equipment: e.target.checked }));

$('intro').value = settings.intro;
const countIntro = () => { $('intro-count').textContent = $('intro').value.length + ' / 400'; };
countIntro();
$('intro').addEventListener('input', countIntro);
$('intro').addEventListener('change', () => persist({ intro: $('intro').value }));

$('validity').value = String(settings.validity);
const paintValidity = () => { $('valid-until').textContent = 'Válido hasta el ' + APP.longDate(APP.addDays(new Date(), Number($('validity').value))); };
paintValidity();
$('validity').addEventListener('change', () => { paintValidity(); persist({ validity: Number($('validity').value) }); });

// ---------- vista previa ----------
$('cover-date').textContent = APP.longDate(new Date());

function renderPreview() {
  const pages = APP.dossierPages();
  page = Math.min(page, pages.length - 1);
  $('pg-label').textContent = 'Página ' + (page + 1) + ' de ' + pages.length;
  $('page-1').classList.toggle('hidden', page !== 0);
  $('page-n').classList.toggle('hidden', page === 0);
  if (page > 0) $('page-n').innerHTML = pages[page];
  $('page-2-hint').classList.toggle('hidden', page === pages.length - 1);
  $('dots').innerHTML = pages.map((_, i) => '<span class="' + (i === page ? 'h-1.5 w-5 rounded-full bg-ink' : 'h-1.5 w-1.5 rounded-full bg-ink/25') + '"></span>').join('');
}

$('pg-prev').addEventListener('click', () => { if (page > 0) { page--; renderPreview(); } });
$('pg-next').addEventListener('click', () => { if (page < APP.dossierPages().length - 1) { page++; renderPreview(); } });
function setZoom(z) {
  zoom = Math.max(50, Math.min(100, z));
  $('zoom-label').textContent = zoom + '%';
  $('pages').style.maxWidth = Math.round(520 * zoom / 75) + 'px';
}
$('zoom-out').addEventListener('click', () => setZoom(zoom - 25));
$('zoom-in').addEventListener('click', () => setZoom(zoom + 25));
$('pages').addEventListener('click', () => { location.href = 'dossier-pdf.html#p' + (page + 1); });

$('zoho').addEventListener('click', () => {
  APP.toast('<i class="fa-solid fa-check mr-2 text-[11px]"></i>Dossier adjuntado al lead de Javier en Zoho CRM (demo)');
});

renderList();
renderPreview();
