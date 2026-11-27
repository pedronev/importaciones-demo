# Propuesta: herramienta interna de importación de coches (Martín Peñalver)

> Documento de trabajo. Lo vamos ajustando antes de mandarle la propuesta formal a Martín.
> Marca con `[x]` lo que confirmemos y anota las decisiones al final.

Última actualización: 27/11/2026

---

## 1. Contexto del cliente

- **Negocio:** importa coches de Alemania a España, sobre todo **premium** (Porsche, BMW M, Mercedes-AMG, Audi RS…).
- **Cómo trabaja hoy:**
  1. Pone anuncios en Meta Ads. Los formularios ya entran solos en **Zoho CRM**.
  2. Revisa a mano **Mobile.de** y **AutoScout24** para buscar las mejores opciones de cada cliente.
  3. Calcula a mano el precio final en España (impuestos, transporte, trámites y sus honorarios).
  4. Prepara y envía la propuesta.
- **Volumen:** unos **800 mensajes/mes** y unas **40 ventas/mes**.
- **Usuarios:** Martín y hasta 2 personas más. **Sin roles ni permisos.**
- **Revisión del presupuesto:** la hace el propio Martín (el "especialista externo" es él).
- **Preocupación principal:** el coste mensual de infraestructura.
- **Referencia del tarificador:** https://matricularcoche.es/calculadoras/coste-de-importar-un-coche/

## 2. Objetivo

Reducir el tiempo que pasa Martín entre que entra un lead y el cliente recibe una propuesta con coches reales y precio final cerrado. Hoy es búsqueda + cálculo manual; con la herramienta debería quedar en revisar, ajustar y enviar.

---

## 3. Alcance propuesto

### Incluido en la fase 1 (MVP)

- [ ] **Acceso**: login simple con email y contraseña para hasta 3 personas. Sin roles.
- [ ] **Bandeja de solicitudes**: leads leídos de Zoho CRM, con estados (Nueva → Buscando → Presupuestando → Enviada → Cerrada), búsqueda y pestañas.
- [ ] **Ficha del cliente**: datos de Zoho, mensaje original y **criterios de búsqueda interpretados por IA** (marca/modelo, año, km, cambio, colores, extras, presupuesto final). Todo editable.
- [ ] **Búsqueda en Mobile.de**: resultados con fotos, datos y **precio final estimado en España**, encaje con lo que pide el cliente, filtros y orden.
- [ ] **Tarificador**: desglose línea a línea (precio en Alemania, IVA/REBU, IEDMT por tramo de CO₂ con tablas de Hacienda, transporte por zona, ITV, ficha técnica/COC, DGT y placas, gestoría, IVTM, honorarios). Cada línea editable a mano. Aviso si se pasa del presupuesto del cliente.
- [ ] **Aprobación**: Martín marca el presupuesto como aprobado.
- [ ] **Dossier PDF**: portada, una página por coche (fotos, datos, equipamiento, precio final), desglose opcional, "Cómo funciona" y validez. Coches reordenables y mensaje de introducción editable.
- [ ] **Ajustes**: tarifas fijas, transporte por zona y honorarios (fijo por coche o % por tramos).
- [ ] **Vuelta a Zoho**: actualizar el estado del lead y adjuntar el PDF.

### Opcional (fase 2 o según presupuesto)

- [ ] **AutoScout24** (no tiene API pública de búsqueda: proveedor de datos o acuerdo con el portal).
- [ ] **Alertas** cuando aparezca un anuncio nuevo que encaje con un cliente abierto.
- [ ] **Avisos de cambio de precio o coche vendido** en las unidades ya presupuestadas.
- [ ] **Conversiones a Meta Ads** (enviar ventas cerradas para que Meta optimice las campañas).
- [ ] Envío del dossier por email o WhatsApp desde la herramienta.
- [ ] Panel de métricas (leads, presupuestos, ventas, ticket medio).

### Fuera de alcance

- Roles, permisos o portal para terceros.
- App móvil nativa (la web se podrá usar desde el móvil).
- Asesoría fiscal: **Martín valida las reglas e importes fiscales**; nosotros respondemos del software.

---

## 4. Qué necesitamos de Martín

- [ ] **Modelo fiscal**: ¿compra y revende (REBU / IVA) o intermedia? ¿Sus clientes son particulares, empresas o ambos?
- [ ] **Cuenta de concesionario en Mobile.de** (para usar la API oficial de búsqueda). ¿Tiene cuenta en AutoScout24?
- [ ] **Cómo calcula hoy** (Excel o 3–4 presupuestos reales de ejemplo).
- [ ] **Tarifas de transporte** (proveedor y precio por zona o ciudad de origen).
- [ ] **Honorarios**: fijo, % o por tramos.
- [ ] **Gestoría, ITV, COC**: importes que usa.
- [ ] **Acceso a Zoho CRM** (API) y campos que usa en los leads.
- [ ] **Marca**: logo, colores, datos de contacto y un dossier actual si lo tiene.

## 5. Riesgos

| Riesgo | Impacto | Cómo lo manejamos |
|---|---|---|
| Acceso a datos de los portales | Alto | Fase 1 solo con Mobile.de (API oficial). AutoScout24 cuando haya un acceso fiable. No depender de scraping. |
| Reglas fiscales | Alto | Motor de reglas fijas y editable, no IA. Martín valida los cálculos con casos reales antes de usarlo. |
| Tablas de Hacienda | Medio | Se actualizan cada año (Orden HFP). Incluido en el mantenimiento. |
| Fotos de los anuncios en el PDF | Bajo | Solo para propuestas a clientes concretos; enlazar al anuncio original. |
| Datos personales (RGPD) | Medio | Base de datos en región europea y acceso solo con login. |

---

## 6. Infraestructura y coste mensual

Con 3 usuarios y unas 800 solicitudes al mes, el volumen es muy bajo, así que se puede montar con planes gratuitos.

### Opción A: gratis (recomendada para empezar)

| Servicio | Plan | Coste |
|---|---|---|
| Web / servidor: **Cloudflare Pages + Workers** | Gratis (permite uso comercial) | 0 € |
| Base de datos y archivos: **Supabase** | Free (región UE) | 0 € |
| IA para interpretar solicitudes | Pago por uso | ~5–10 €/mes |
| Dominio propio (opcional) | — | ~10–15 €/año |
| **Total** | | **~5–10 €/mes** |

**Cosas a tener en cuenta:**
- **Vercel gratis no sirve:** su plan Hobby no permite uso comercial, y esto es para un negocio. Por eso usamos Cloudflare, cuyo plan gratuito sí lo permite.
- **Supabase Free** pausa el proyecto tras ~1 semana sin actividad. Con uso diario no pasa, y si pasa se reactiva desde el panel.
- **Supabase Free no tiene copias de seguridad automáticas.** Añadimos una copia semanal gratuita (GitHub Actions).
- El plan gratuito de Supabase tiene límites (~500 MB de base de datos, ~1 GB de archivos). Sobra si no guardamos todas las fotos, solo las de los coches del dossier.

### Opción B: tranquila

Igual que la A, pero con **Supabase Pro (~25 $/mes)**: sin pausas, copias diarias y más espacio. Total de **~30–35 €/mes**.

### Aparte: datos de coches

- API de Mobile.de: depende de su cuenta de concesionario (pendiente de confirmar las condiciones).
- AutoScout24 o proveedor de datos (si entra): ~50–200 €/mes, pendiente de cotizar.

---

## 7. Fases, plazos y precio (tarifa freelance)

### Estimación de horas de la fase 1

| Bloque | Horas |
|---|---|
| Base del proyecto, login y pantallas (partiendo del cascarón) | 15 |
| Integración con Zoho CRM (leer leads, actualizar estado, adjuntar PDF) | 20 |
| IA: mensaje del cliente → criterios de búsqueda | 10 |
| Búsqueda en Mobile.de, resultados, filtros y precio final estimado | 30 |
| Tarificador: reglas, tablas de Hacienda, ajustes de tarifas y honorarios | 30 |
| Aprobación y estados | 8 |
| Dossier PDF | 20 |
| Pruebas con casos reales, despliegue, ajustes y reuniones | 27 |
| **Total** | **~160 h** |

160 h × ~35 €/h ≈ **5.600 €**. Se redondea a 5.500 €.

### Precio a proponer

| Fase | Qué incluye | Plazo | Precio |
|---|---|---|---|
| 1. MVP | Todo lo de "Incluido en la fase 1" | 6 semanas | **5.500 €** |
| 2. Ampliación (opcional) | AutoScout24, alertas, conversiones a Meta, métricas | 3–4 semanas | **2.500 €** |
| Mantenimiento (opcional) | Hasta 5 h/mes de soporte y cambios menores, actualización anual de tablas de Hacienda, vigilar las integraciones | Mensual | **250 €/mes** |
| Cambios fuera de alcance | Lo que no esté en la lista | Por hora | **35 €/h** |

- **Margen de negociación:** no bajar de **4.800 €** por la fase 1. Si pide descuento, mejor quitar alcance (por ejemplo, la vuelta a Zoho o los ajustes) que bajar la tarifa.
- **Forma de pago:** 40 % al firmar (2.200 €), 30 % al entregar el MVP en pruebas (1.650 €) y 30 % al pasar a producción (1.650 €).
- **Garantía:** 30 días de corrección de errores sin coste tras la entrega.
- **Propiedad:** el código pasa a ser de Martín cuando se completa el pago.
- **Costes mensuales:** las cuentas (Cloudflare, Supabase, IA, dominio) se abren **a nombre de Martín** y las paga él directamente. Nosotros no adelantamos gastos.

## 7b. Moneda, cobro y factura

- **Moneda: EUR.** Martín piensa y paga en euros, y así no carga él con el tipo de cambio.
- **Cobro:** cuenta en euros con IBAN europeo (Wise, Payoneer o similar). Martín paga por transferencia SEPA como a un proveedor español. Evitar PayPal (comisiones altas) y SWIFT a un banco mexicano (comisiones y retenciones).
- **Factura (pendiente de confirmar con el contador):**
  - En México: CFDI al extranjero con RFC genérico `XEXX010101000`. Al ser un servicio que se aprovecha en el extranjero, normalmente lleva **IVA al 0 %**.
  - No se cobra IVA español. Si Martín es empresario, él aplica la inversión del sujeto pasivo en España.
  - En la factura: concepto, importe en EUR, sus datos fiscales (nombre o empresa, NIF/CIF, dirección) y referencia al contrato.
- **Contrato corto** antes de empezar: alcance (este documento), plazos, pagos, cambios fuera de alcance a 35 €/h, garantía, propiedad del código, y que **Martín valida las reglas fiscales**.

## 8. Stack técnico (interno)

- Frontend y servidor: Next.js + TypeScript, desplegado en Cloudflare (o Vercel Pro si Martín prefiere).
- Base de datos, login y archivos: Supabase (región UE).
- IA: solo para convertir el mensaje del cliente en criterios de búsqueda. **Los importes no los calcula la IA.**
- Tarificador: reglas fijas en el servidor, con las tablas de Hacienda cargadas en la base de datos.
- PDF: generado en el servidor a partir de la misma plantilla del dossier.
- Zoho CRM: API (lectura de leads, actualización de estado y adjunto del PDF).

---

## 9. El cascarón (demo para Martín)

Carpeta: `Documents/Projects/importaciones-martin-demo` (ver `README.md`).

**Qué hace:**
- Navegación entre todas las pantallas: login → solicitudes → ficha → resultados → detalle + tarificador → dossier → PDF, y ajustes.
- Filtros de la bandeja y búsqueda, y edición de criterios (quitar y añadir chips).
- Selección de coches, filtros por portal, vendedor, color, precio e IVA, y orden.
- El tarificador recalcula el total al editar líneas y al cambiar REBU/IVA. Aprobar marca el presupuesto.
- Dossier: reordenar coches, opciones, mensaje y validez. La vista previa por páginas y el PDF se actualizan.
- "Descargar" abre la impresión del navegador para guardar el PDF.

**Qué NO hace (es una demo):** no se conecta a Zoho, Mobile.de ni AutoScout24, no tiene usuarios reales y los datos son de ejemplo (el recorrido está armado con el cliente "Javier Martínez").

---

## 10. Decisiones abiertas

- [ ] ¿Fase 0 de validación o directamente fase 1?
- [ ] ¿Infraestructura opción A (gratis) u opción B (Supabase Pro)?
- [ ] ¿AutoScout24 entra en la fase 1 o en la 2?
- [ ] ¿Precio final por fase o un precio cerrado total?
- [ ] ¿El dossier se envía desde la herramienta o solo se descarga?

## 11. Bitácora

- **25/11/2026**: primera reunión con Martín por Meet. Explica el proceso y comparte la calculadora de referencia.
- **26/11/2026**: definimos el alcance reducido (uso interno, sin roles, el especialista es Martín) y hacemos los diseños en UX Pilot.
- **27/11/2026**: cascarón navegable listo para enseñar. Se plantea infraestructura gratuita.
