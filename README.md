# Cascarón: herramienta de importación (demo para Martín)

Demo navegable, sin backend, hecha a partir de los diseños de UX Pilot (`Downloads/uxpilot-export-1795766437502`). Sirve solo para enseñar la aplicación; los datos son de ejemplo.

## Cómo abrirla

- **Lo más fácil:** doble clic en `index.html`. Necesita internet, porque Tailwind, las fuentes, los iconos y las fotos se cargan desde la web.
- O con un servidor local desde esta carpeta:

```bash
python3 -m http.server 5179
```

y abrir http://localhost:5179

Cualquier email y contraseña sirven para entrar. **Cada vez que entras, la demo se reinicia**: se borran la selección, las aprobaciones y el dossier guardados.

## Recorrido para la demo

1. **Acceso** → Entrar.
2. **Solicitudes** → pestañas por estado, buscador (⌘K) → abrir **Javier Martínez**.
3. **Ficha** → quitar o añadir criterios → "Buscar en Mobile.de y AutoScout24".
4. **Resultados** → filtros, orden, seleccionar coches (icono arriba a la derecha) → clic en un coche o "Preparar presupuesto".
5. **Detalle + tarificador** → editar importes, cambiar REBU/IVA, "Aprobar presupuesto" → "Ir al dossier".
6. **Dossier** → arrastrar para reordenar, opciones, mensaje, validez, paginar la vista previa → "Descargar PDF".
7. **PDF** → "Descargar" abre imprimir → Guardar como PDF.
8. **Ajustes** → pestañas Tarifas / Honorarios / Conexiones.

## Publicarla gratis (para mandarle un enlace a Martín)

Cloudflare Pages → *Create* → *Upload assets* → arrastrar esta carpeta. No necesita compilarse. También funciona en Netlify Drop.

## Estructura

```
index.html            Acceso
solicitudes.html      Bandeja
cliente.html          Ficha del cliente + criterios
resultados.html       Resultados de búsqueda
coche.html            Detalle del coche + tarificador (?id=911s|gts|911s-ffm|4s|911s-cgn|m4)
dossier.html          Constructor del dossier
dossier-pdf.html      PDF del dossier (imprimible en A4)
ajustes.html          Ajustes
assets/data.js        Datos de ejemplo (coches, cliente, tarifas)
assets/app.js         Menú lateral, avisos, formato y páginas del PDF
assets/pages/*.js     Lógica de cada pantalla
```

## Cambios respecto a los diseños

- Usuario del menú: "Martín Peñalver" con iniciales en lugar del avatar inventado ("Lucía Ferrer").
- "Interpretado del mensaje": se quitó el icono de varita mágica (rasgo de IA) y se usa un icono de mensaje.
- El PDF genera una página por cada coche seleccionado (el diseño tenía 2 fijas) y, si "Incluir desglose de costes" está activo, añade una página de desglose. El mensaje de introducción aparece en la portada.
- Ajustes: las pestañas Honorarios y Conexiones tienen su propio panel, con el estilo de las tarjetas del diseño.
- El PDF tiene un botón para volver al constructor.

## Notas

- Las fotos están alojadas en el almacenamiento de UX Pilot (`storage.googleapis.com/uxpilot-auth…`). Si algún día dejan de cargar, hay que descargarlas a `assets/img/`.
- Tailwind se carga por CDN (verás un aviso en la consola). Es suficiente para una demo; en la versión real se compila.
# importaciones-demo
