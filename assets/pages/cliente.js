// Criterios editables: quitar/añadir chips y lanzar la búsqueda
document.addEventListener('click', (e) => {
  const x = e.target.closest('#criteria span > button');
  if (x) { x.parentElement.remove(); return; }

  const add = e.target.closest('#field-colors > div > button, #field-extras > div > button');
  if (add && !add.querySelector('input')) {
    const isColor = !!add.closest('#field-colors');
    const input = document.createElement('input');
    input.placeholder = isColor ? 'Color…' : 'Extra…';
    input.className = 'w-28 rounded-full border border-forest px-3 py-1 text-[13px] focus:outline-none';
    add.replaceWith(input);
    input.focus();
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      const v = input.value.trim();
      if (v) {
        const chip = document.createElement('span');
        chip.className = isColor
          ? 'inline-flex items-center gap-2 rounded-full border border-forest/30 bg-forest-tint px-3 py-1 text-[13px] text-forest'
          : 'inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-[13px]';
        chip.innerHTML = (isColor ? '<span class="h-3 w-3 rounded-full bg-[#C9CBCC] ring-1 ring-black/10"></span>' : '')
          + APP.esc(v) + '<button class="' + (isColor ? '' : 'text-muted') + '"><i class="fa-solid fa-xmark text-[10px]"></i></button>';
        input.before(chip);
      }
      input.replaceWith(add);
    };
    input.addEventListener('keydown', (k) => { if (k.key === 'Enter') { k.preventDefault(); done(); } if (k.key === 'Escape') { input.value = ''; done(); } });
    input.addEventListener('blur', done, { once: true });
  }
});

const modelInput = document.getElementById('model-input');
modelInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || !modelInput.value.trim()) return;
  e.preventDefault();
  const chip = document.createElement('span');
  chip.className = 'inline-flex items-center gap-2 rounded-md bg-soft px-2.5 py-1 text-[13px]';
  chip.innerHTML = APP.esc(modelInput.value.trim()) + '<button class="text-muted hover:text-ink"><i class="fa-solid fa-xmark text-[10px]"></i></button>';
  modelInput.before(chip);
  modelInput.value = '';
});

document.getElementById('search-btn').addEventListener('click', (e) => {
  const b = e.currentTarget;
  b.disabled = true;
  b.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin text-[12px]"></i>Buscando en Mobile.de y AutoScout24…';
  setTimeout(() => { location.href = 'resultados.html'; }, 1300);
});
