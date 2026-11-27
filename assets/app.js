// Lógica compartida del cascarón: menú lateral, avisos, formato y almacenamiento local.
(function () {
  const D = window.DEMO;

  // ---------- almacenamiento (todo con try/catch: puede no estar disponible) ----------
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('nordimport:' + key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('nordimport:' + key, JSON.stringify(value)); } catch (e) { /* sin almacenamiento */ }
    },
  };

  // ---------- formato ----------
  const group = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const eur = (n) => group(String(Math.round(n))) + ' €';
  const eur2 = (n) => { const p = (Math.round(n * 100) / 100).toFixed(2).split('.'); return group(p[0]) + ',' + p[1] + ' €'; };
  const num = (n) => group(String(Math.round(n)));
  const parse = (s) => parseFloat(String(s).replace(/[^\d,-]/g, '').replace(',', '.')) || 0;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const longDate = (d) => d.getDate() + ' de ' + MONTHS[d.getMonth()] + ' de ' + d.getFullYear();
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

  // ---------- datos ----------
  const car = (id) => D.CARS.find((c) => c.id === id) || D.CARS[0];
  const selection = () => {
    const s = store.get('selection', D.DEFAULT_SELECTION);
    return Array.isArray(s) ? s.filter((id) => D.CARS.some((c) => c.id === id)) : D.DEFAULT_SELECTION.slice();
  };
  const setSelection = (ids) => store.set('selection', ids);
  const transport = (c) => D.TRANSPORT[c.zone];
  const lines = (c) => [
    { key: 'price', label: 'Precio del coche en Alemania', value: c.priceDE },
    { key: 'vat', label: 'IVA / régimen fiscal', value: 0 },
    { key: 'iedmt', label: 'Impuesto de matriculación (IEDMT)', value: c.iedmt },
    { key: 'transport', label: 'Transporte Alemania → ' + D.CLIENT.city, value: transport(c).value },
    { key: 'itv', label: 'ITV de importación', value: D.FIXED.itv },
    { key: 'coc', label: 'Ficha técnica / COC', value: D.FIXED.coc },
    { key: 'dgt', label: 'Tasa DGT y placas', value: D.FIXED.dgt },
    { key: 'gestoria', label: 'Gestoría', value: D.FIXED.gestoria },
    { key: 'ivtm', label: 'Impuesto de circulación (IVTM) · ' + D.CLIENT.city, value: D.FIXED.ivtm },
    { key: 'fee', label: 'Honorarios', value: D.FIXED.honorarios },
  ];

  // ---------- aviso flotante ----------
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'no-print rounded-md bg-ink px-4 py-2.5 text-[13px] text-white shadow-lg';
      document.body.appendChild(t);
    }
    t.innerHTML = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2600);
  }
  const soon = () => toast('<i class="fa-solid fa-circle-info mr-2 text-[11px] text-white/70"></i>Disponible en la versión final');

  // ---------- menú lateral y cabecera móvil ----------
  const NAV = [
    { section: 'Operación' },
    { id: 'solicitudes', label: 'Solicitudes', icon: 'fa-inbox', href: 'solicitudes.html', count: 18 },
    { id: 'busquedas', label: 'Búsquedas', icon: 'fa-magnifying-glass', href: 'resultados.html' },
    { id: 'presupuestos', label: 'Presupuestos', icon: 'fa-calculator', href: 'coche.html' },
    { id: 'dossiers', label: 'Dossiers', icon: 'fa-file-lines', href: 'dossier.html' },
    { section: 'Configuración', top: true },
    { id: 'ajustes', label: 'Ajustes', icon: 'fa-sliders', href: 'ajustes.html' },
  ];

  function navHtml(active) {
    return NAV.map((n) => {
      if (n.section) return `<p class="px-3 ${n.top ? 'pt-6' : ''} pb-2 text-[10.5px] uppercase tracking-[0.16em] text-muted/80">${n.section}</p>`;
      const on = n.id === active;
      const cls = on ? 'bg-white text-ink font-medium ring-1 ring-line' : 'text-muted hover:text-ink hover:bg-soft';
      const count = n.count ? `<span class="ml-auto text-[11px] tabular-nums text-muted">${n.count}</span>` : '';
      return `<a href="${n.href}" class="flex items-center gap-3 rounded-md px-3 py-2 ${cls}"><i class="fa-solid ${n.icon} w-4 text-[13px] ${on ? 'text-forest' : ''}"></i>${n.label}${count}</a>`;
    }).join('');
  }

  const userBlock = `
    <div class="relative border-t border-line p-4">
      <button data-user-menu class="flex w-full items-center gap-3 text-left">
        <span class="grid h-8 w-8 place-items-center rounded-full bg-forest-tint text-[12px] font-semibold text-forest">MP</span>
        <span class="min-w-0"><span class="block text-[13px] font-medium truncate">Martín Peñalver</span><span class="block text-[11.5px] text-muted">Cuenta principal</span></span>
        <i class="fa-solid fa-ellipsis ml-auto text-muted text-sm"></i>
      </button>
      <div data-user-pop class="hidden absolute bottom-16 left-4 right-4 rounded-md border border-line bg-white py-1 text-[13px] shadow-lg">
        <a href="ajustes.html" class="flex items-center gap-2.5 px-3 py-2 hover:bg-soft"><i class="fa-solid fa-sliders w-4 text-[12px] text-muted"></i>Ajustes</a>
        <a href="index.html" class="flex items-center gap-2.5 px-3 py-2 hover:bg-soft"><i class="fa-solid fa-arrow-right-from-bracket w-4 text-[12px] text-muted"></i>Cerrar sesión</a>
      </div>
    </div>`;

  function renderShell() {
    const aside = document.getElementById('sidebar');
    if (!aside) return;
    const active = aside.dataset.active;
    aside.className = 'hidden lg:flex fixed inset-y-0 left-0 z-30 w-60 flex-col border-r border-line bg-paper';
    aside.innerHTML = `
      <div class="h-16 flex items-center px-6 border-b border-line"><a href="solicitudes.html" class="text-[15px] font-semibold tracking-[0.35em] text-ink">LOGO</a></div>
      <nav class="flex-1 px-3 py-5 space-y-0.5 text-[13.5px]">${navHtml(active)}</nav>
      ${userBlock}`;

    const header = document.createElement('header');
    header.id = 'mobile-header';
    header.className = 'no-print lg:hidden sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-paper/95 backdrop-blur px-4';
    header.innerHTML = `<a href="solicitudes.html" class="text-[14px] font-semibold tracking-[0.35em]">LOGO</a>
      <button data-drawer-open class="w-9 h-9 grid place-items-center rounded-md ring-1 ring-line"><i class="fa-solid fa-bars text-sm"></i></button>`;
    aside.after(header);

    const drawer = document.createElement('div');
    drawer.className = 'no-print fixed inset-0 z-40 hidden lg:hidden';
    drawer.innerHTML = `<div data-drawer-close class="absolute inset-0 bg-ink/30"></div>
      <div class="absolute inset-y-0 left-0 w-64 flex flex-col border-r border-line bg-paper">
        <div class="h-14 flex items-center justify-between px-6 border-b border-line"><span class="text-[14px] font-semibold tracking-[0.35em]">LOGO</span><button data-drawer-close class="text-muted"><i class="fa-solid fa-xmark"></i></button></div>
        <nav class="flex-1 px-3 py-5 space-y-0.5 text-[13.5px]">${navHtml(active)}</nav>
      </div>`;
    document.body.appendChild(drawer);

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-drawer-open]')) drawer.classList.remove('hidden');
      if (e.target.closest('[data-drawer-close]')) drawer.classList.add('hidden');
      const pop = aside.querySelector('[data-user-pop]');
      if (e.target.closest('[data-user-menu]')) pop.classList.toggle('hidden');
      else if (!e.target.closest('[data-user-pop]')) pop.classList.add('hidden');
    });
  }

  // Botones sin función en el cascarón: data-soon="mensaje opcional"
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-soon]');
    if (!el) return;
    e.preventDefault();
    el.dataset.soon ? toast(el.dataset.soon) : soon();
  });

  // ---------- páginas del dossier en PDF (compartido por el constructor y la vista PDF) ----------
  function dossierSettings() {
    const s = store.get('dossier', {});
    return {
      order: Array.isArray(s.order) ? s.order.filter((id) => D.CARS.some((c) => c.id === id)) : null,
      breakdown: s.breakdown !== false,
      equipment: s.equipment !== false,
      validity: s.validity || 7,
      intro: typeof s.intro === 'string' ? s.intro : 'Hola Javier, gracias por confiar en nosotros. Hemos seleccionado tres opciones en Alemania que encajan con lo que buscas. Todos los precios son finales, con el coche matriculado en España.',
    };
  }

  function dossierCars() {
    const s = dossierSettings();
    const sel = selection();
    const order = (s.order || []).filter((id) => sel.includes(id));
    sel.forEach((id) => { if (!order.includes(id)) order.push(id); });
    return order.map(car);
  }

  const pageShell = 'relative flex aspect-[210/297] w-full flex-col overflow-hidden bg-sheet shadow-[0_18px_50px_rgba(0,0,0,0.12)]';
  const pageHead = (right) => `<div class="flex items-center justify-between text-[8.5px] uppercase tracking-[0.25em] text-muted"><span class="font-semibold tracking-[0.42em] text-ink">LOGO</span><span>${right}</span></div>`;
  const pageFoot = (n, total) => `<div class="mt-auto flex justify-between border-t border-line pt-2 text-[8px] text-muted"><span>Propuesta para ${esc(D.CLIENT.name)}</span><span class="tabular-nums">${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span></div>`;

  function dossierPages() {
    const s = dossierSettings();
    const cars = dossierCars();
    const today = new Date();
    const total = 1 + cars.length + (s.breakdown && cars.length ? 1 : 0) + 1;
    const pages = [];
    const pad = (n) => String(n).padStart(2, '0');

    pages.push(`
    <article class="relative aspect-[210/297] w-full overflow-hidden bg-sheet shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
      <img src="${D.IMG.cover}" alt="Porsche 911 gris" class="absolute inset-0 h-full w-full object-cover">
      <div class="absolute left-[8%] top-[6%] text-[13px] font-semibold tracking-[0.42em] text-white">LOGO</div>
      <div class="absolute right-[8%] top-[6%] text-[9px] uppercase tracking-[0.22em] text-white/85">Nº 2026-1126</div>
      <div class="absolute bottom-[6%] left-[6%] right-[22%] bg-sheet px-[7%] py-[7%]">
        <p class="text-[9px] uppercase tracking-[0.28em] text-forest">Importación desde Alemania</p>
        <h2 class="mt-3 font-serif text-[30px] lg:text-[40px] leading-[1.02]">Propuesta de importación</h2>
        ${s.intro ? `<p class="mt-4 text-[10px] leading-relaxed text-muted">${esc(s.intro)}</p>` : ''}
        <div class="mt-6 border-t border-line pt-4 text-[10.5px] space-y-2">
          <p><span class="text-muted">Preparada para</span> <span class="ml-1 font-medium">${esc(D.CLIENT.name)}</span></p>
          <p class="text-muted">${longDate(today)}</p>
        </div>
      </div>
    </article>`);

    cars.forEach((c, i) => {
      pages.push(`
    <article class="${pageShell} px-[7%] pt-[6%] pb-[5%]">
      ${pageHead('Opción ' + pad(i + 1) + ' de ' + pad(cars.length))}
      <img src="${c.img}" alt="${esc(c.short)}" class="mt-[5%] aspect-[2/1] w-full object-cover">
      <div class="mt-1.5 grid grid-cols-2 gap-1.5">
        <img src="${c.extra[0]}" alt="Interior" class="aspect-[16/9] w-full object-cover">
        <img src="${c.extra[1]}" alt="Detalle" class="aspect-[16/9] w-full object-cover">
      </div>
      <div class="mt-[5%]">
        <p class="text-[8.5px] uppercase tracking-[0.28em] text-forest">Opción ${pad(i + 1)}</p>
        <h3 class="mt-1 font-serif text-[24px] lg:text-[30px] leading-none">${esc(c.short)}</h3>
        <p class="mt-1.5 text-[10px] text-muted">${esc(c.gen)} · ${esc(c.seller)}</p>
      </div>
      <dl class="mt-[4%] grid grid-cols-5 border-y border-line py-2.5 text-[9.5px]">
        <div><dt class="text-muted">Año</dt><dd class="mt-0.5 font-medium">${c.year}</dd></div>
        <div><dt class="text-muted">Kilómetros</dt><dd class="mt-0.5 font-medium tabular-nums">${num(c.km)} km</dd></div>
        <div><dt class="text-muted">Potencia</dt><dd class="mt-0.5 font-medium">${c.cv} CV</dd></div>
        <div><dt class="text-muted">Cambio</dt><dd class="mt-0.5 font-medium">${esc(c.gear)}</dd></div>
        <div><dt class="text-muted">Color</dt><dd class="mt-0.5 font-medium">${esc(c.colorShort)}</dd></div>
      </dl>
      <div class="mt-[4%] grid flex-1 grid-cols-2 gap-[5%]">
        <div>${s.equipment ? `
          <p class="text-[8.5px] uppercase tracking-[0.22em] text-muted">Equipamiento</p>
          <ul class="mt-2 space-y-1 text-[9.5px] leading-snug">${c.equipment.slice(0, 5).map((e) => `<li>— ${esc(e)}</li>`).join('')}</ul>` : ''}
        </div>
        <div class="self-start bg-forest p-[8%] text-white">
          <p class="text-[9px] leading-snug text-white/75">Precio final matriculado en España</p>
          <p class="mt-1.5 font-serif text-[26px] lg:text-[30px] leading-none tabular-nums">${eur(c.final)}</p>
          <p class="mt-2 text-[8px] leading-snug text-white/70">Incluye impuestos, transporte, trámites y matriculación</p>
        </div>
      </div>
      ${pageFoot(i + 2, total)}
    </article>`);
    });

    if (s.breakdown && cars.length) {
      const rows = lines(cars[0]).filter((l) => l.key !== 'vat');
      const head = cars.map((c, i) => `<th class="whitespace-nowrap py-2 pl-2 text-right font-medium">Opción ${pad(i + 1)}</th>`).join('');
      const body = rows.map((l, r) => `<tr class="border-b border-line">
          <td class="py-2 pr-2">${esc(l.label)}</td>
          ${cars.map((c) => `<td class="whitespace-nowrap py-2 pl-2 text-right tabular-nums">${eur(lines(c)[r + (r >= 1 ? 1 : 0)].value)}</td>`).join('')}
        </tr>`).join('');
      pages.push(`
    <article class="${pageShell} px-[8%] pt-[6%] pb-[5%]">
      ${pageHead('Desglose')}
      <h3 class="mt-[10%] font-serif text-[34px] lg:text-[44px] leading-none">Desglose de costes</h3>
      <p class="mt-3 max-w-[80%] text-[10.5px] leading-relaxed text-muted">Todo lo que incluye el precio final de cada opción, del precio en Alemania a la matrícula española.</p>
      <table class="mt-[7%] w-full text-[9.5px]">
        <thead><tr class="border-b border-ink/70 text-[8.5px] uppercase tracking-[0.18em] text-muted"><th class="py-2 pr-2 text-left font-medium">Concepto</th>${head}</tr></thead>
        <tbody>${body}</tbody>
        <tfoot><tr><td class="pt-3 pr-2 font-medium">Precio final en España</td>${cars.map((c) => `<td class="whitespace-nowrap pt-3 pl-2 text-right font-serif text-[14px] tabular-nums">${eur(c.final)}</td>`).join('')}</tr></tfoot>
      </table>
      ${pageFoot(total - 1, total)}
    </article>`);
    }

    const until = addDays(today, s.validity);
    pages.push(`
    <article class="${pageShell} px-[8%] pt-[6%] pb-[5%]">
      ${pageHead('El proceso')}
      <h3 class="mt-[10%] font-serif text-[34px] lg:text-[44px] leading-none">Cómo funciona</h3>
      <p class="mt-3 max-w-[80%] text-[10.5px] leading-relaxed text-muted">Nos ocupamos de todo, desde la compra en Alemania hasta que recibes el coche con matrícula española. Sin sorpresas: el precio que ves es el precio final.</p>
      <ol class="mt-[7%] divide-y divide-line border-y border-line">
        <li class="grid grid-cols-[48px_1fr] gap-3 py-[4%]"><span class="font-serif text-[26px] leading-none text-forest">01</span><div><p class="text-[12px] font-medium">Reserva</p><p class="mt-1 text-[9.5px] leading-relaxed text-muted">Confirmas el coche elegido con una señal de 3.000 €, reembolsable si la inspección no es satisfactoria.</p></div></li>
        <li class="grid grid-cols-[48px_1fr] gap-3 py-[4%]"><span class="font-serif text-[26px] leading-none text-forest">02</span><div><p class="text-[12px] font-medium">Compra en Alemania</p><p class="mt-1 text-[9.5px] leading-relaxed text-muted">Inspeccionamos el vehículo, verificamos su historial y formalizamos la compra con el vendedor.</p></div></li>
        <li class="grid grid-cols-[48px_1fr] gap-3 py-[4%]"><span class="font-serif text-[26px] leading-none text-forest">03</span><div><p class="text-[12px] font-medium">Transporte y trámites</p><p class="mt-1 text-[9.5px] leading-relaxed text-muted">Traslado en camión cerrado, ITV de importación, impuestos y gestión completa ante la DGT.</p></div></li>
        <li class="grid grid-cols-[48px_1fr] gap-3 py-[4%]"><span class="font-serif text-[26px] leading-none text-forest">04</span><div><p class="text-[12px] font-medium">Entrega con matrícula española</p><p class="mt-1 text-[9.5px] leading-relaxed text-muted">Recibes tu coche listo para circular, con toda la documentación en regla, en un plazo de 3 a 4 semanas.</p></div></li>
      </ol>
      <div class="mt-[6%] bg-soft px-[5%] py-[4%] text-[9.5px] leading-relaxed">
        <p class="font-medium">Validez de la propuesta</p>
        <p class="mt-0.5 text-muted">Esta propuesta es válida durante ${s.validity} días, hasta el ${longDate(until)}. Los precios están sujetos a la disponibilidad del vehículo.</p>
      </div>
      <div class="mt-auto grid grid-cols-2 gap-4 border-t border-ink/70 pt-[4%] text-[9.5px]">
        <div><p class="text-[8.5px] uppercase tracking-[0.22em] text-muted">Tu asesor</p><p class="mt-1.5 font-medium">Nombre del asesor</p><p class="text-muted">+34 000 000 000</p><p class="text-muted">asesor@empresa.com</p></div>
        <div><p class="text-[8.5px] uppercase tracking-[0.22em] text-muted">Oficina</p><p class="mt-1.5">Dirección de la empresa</p><p class="text-muted">Código postal, Ciudad</p><p class="text-muted">www.empresa.com</p></div>
      </div>
      <div class="mt-[4%] flex justify-between text-[8px] text-muted"><span>Propuesta para ${esc(D.CLIENT.name)}</span><span class="tabular-nums">${pad(total)} / ${pad(total)}</span></div>
    </article>`);

    return pages;
  }

  window.APP = { store, eur, eur2, num, parse, esc, longDate, addDays, car, selection, setSelection, transport, lines, toast, soon, renderShell, dossierSettings, dossierCars, dossierPages };
  document.addEventListener('DOMContentLoaded', renderShell);
})();
