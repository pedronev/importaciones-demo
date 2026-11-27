// Ajustes: pestañas, importes editables y honorarios
const $ = (s) => document.getElementById(s);
const tabs = [...document.querySelectorAll('.tab')];
const tarifas = $('panel-tarifas');

// Paneles de Honorarios y Conexiones (siguen el estilo de las tarjetas del diseño)
tarifas.insertAdjacentHTML('afterend', `
<div id="panel-honorarios" class="panel hidden mt-10 max-w-[640px]">
  <div class="flex items-end justify-between">
    <div><h2 class="text-[15px] font-semibold">Honorarios</h2><p class="mt-1 text-[12.5px] text-muted">Cómo se suman tus honorarios al precio final de cada coche.</p></div>
    <button data-save class="hidden sm:inline-flex rounded-md bg-forest px-4 py-2 text-[13px] font-medium text-white hover:bg-forest-dark">Guardar cambios</button>
  </div>
  <div class="mt-6 rounded-lg border border-line bg-white p-6 text-[13.5px]">
    <label data-mode="fijo" class="mode flex cursor-pointer items-start gap-3">
      <span class="dot mt-0.5 grid h-4 w-4 place-items-center rounded-full border-2 border-forest"><span class="h-1.5 w-1.5 rounded-full bg-forest"></span></span>
      <span class="flex-1"><span class="font-medium">Fijo por coche</span><span class="block text-[12px] text-muted">Importe único por vehículo</span></span>
      <input data-fee value="3.500 €" class="w-24 rounded bg-transparent px-1.5 py-0.5 text-right font-medium tabular-nums hover:bg-soft focus:bg-white focus:outline-none focus:ring-1 focus:ring-forest">
    </label>
    <div class="my-5 h-px bg-line"></div>
    <label data-mode="pct" class="mode flex cursor-pointer items-start gap-3 text-muted">
      <span class="dot mt-0.5 grid h-4 w-4 place-items-center rounded-full border border-line"></span>
      <span class="flex-1"><span class="font-medium text-ink/80">% sobre el precio</span><span class="block text-[12px]">Por tramos de precio en Alemania</span></span>
    </label>
    <dl class="mt-4 ml-7 space-y-2 text-[13px] text-muted">
      <div class="flex items-center justify-between"><dt>Hasta 60.000 €</dt><dd><input value="5 %" class="w-16 rounded bg-transparent px-1.5 py-0.5 text-right tabular-nums hover:bg-soft focus:bg-white focus:outline-none focus:ring-1 focus:ring-forest"></dd></div>
      <div class="flex items-center justify-between"><dt>60.000 – 120.000 €</dt><dd><input value="4 %" class="w-16 rounded bg-transparent px-1.5 py-0.5 text-right tabular-nums hover:bg-soft focus:bg-white focus:outline-none focus:ring-1 focus:ring-forest"></dd></div>
      <div class="flex items-center justify-between"><dt>Más de 120.000 €</dt><dd><input value="3 %" class="w-16 rounded bg-transparent px-1.5 py-0.5 text-right tabular-nums hover:bg-soft focus:bg-white focus:outline-none focus:ring-1 focus:ring-forest"></dd></div>
    </dl>
  </div>
</div>
<div id="panel-conexiones" class="panel hidden mt-10 max-w-[640px]">
  <h2 class="text-[15px] font-semibold">Conexiones</h2>
  <p class="mt-1 text-[12.5px] text-muted">Servicios de los que la herramienta lee y a los que envía información.</p>
  <ul class="mt-6 divide-y divide-line border-y border-line text-[13.5px]">
    <li class="flex items-center justify-between gap-4 py-4"><div><p>Zoho CRM</p><p class="text-[12px] text-muted">Leads de Meta Ads · última sincronización hace 2 min</p></div><span class="flex items-center gap-2 text-[12.5px] text-muted"><span class="h-1.5 w-1.5 rounded-full bg-forest"></span>Conectado</span></li>
    <li class="flex items-center justify-between gap-4 py-4"><div><p>Mobile.de</p><p class="text-[12px] text-muted">Búsqueda de anuncios en Alemania</p></div><span class="flex items-center gap-2 text-[12.5px] text-muted"><span class="h-1.5 w-1.5 rounded-full bg-forest"></span>Conectado</span></li>
    <li class="flex items-center justify-between gap-4 py-4"><div><p>AutoScout24</p><p class="text-[12px] text-muted">Requiere confirmar la clave de API</p></div><button data-soon="Aquí se introduciría la clave de AutoScout24" class="rounded-md border border-line bg-white px-3 py-1.5 text-[12.5px] hover:bg-soft">Conectar</button></li>
  </ul>
</div>`);

function show(tab) {
  tabs.forEach((t) => {
    const on = t.dataset.tab === tab;
    t.classList.toggle('border-ink', on); t.classList.toggle('font-medium', on);
    t.classList.toggle('border-transparent', !on); t.classList.toggle('text-muted', !on);
  });
  document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'panel-' + tab));
}
tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.tab)));
document.querySelectorAll('[data-goto]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); show(a.dataset.goto); }));

// Importes editables: formato al salir y fecha de edición
const today = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
document.addEventListener('focusout', (e) => {
  const i = e.target;
  if (!i.matches || !i.matches('[data-fee]')) return;
  if (i.value !== i.defaultValue) {
    i.value = APP.eur(APP.parse(i.value));
    const row = i.closest('.group');
    const edited = row && row.querySelector('[data-edited]');
    if (edited) edited.textContent = today;
  }
});
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-save]')) APP.toast('<i class="fa-solid fa-check mr-2 text-[11px]"></i>Cambios guardados · se aplicarán a presupuestos nuevos');
  const mode = e.target.closest('.mode');
  if (mode && !e.target.matches('input')) {
    document.querySelectorAll('.mode').forEach((m) => {
      const on = m === mode;
      m.classList.toggle('text-muted', !on);
      m.querySelector('.dot').className = 'dot mt-0.5 grid h-4 w-4 place-items-center rounded-full ' + (on ? 'border-2 border-forest' : 'border border-line');
      m.querySelector('.dot').innerHTML = on ? '<span class="h-1.5 w-1.5 rounded-full bg-forest"></span>' : '';
    });
  }
});
