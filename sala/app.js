const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const cuantos = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const HOY = iso(new Date()), CLAVE = 'socalcos-sala-1', DIAS = proximosDias(HOY, 3);
const lee = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

/* ---------- Datos ---------- */
const datosIniciales = () => ({
  dia: HOY, sig: 100, sin: 12, pedido: {}, pedidos: {},
  reservas: RESERVAS.map(([d, h, nombre, personas, hace, estado, extra], i) => { const hs = horasDe(DIAS[d]); return { id: 'r' + i, dia: DIAS[d], hora: hs[Math.min(h, hs.length - 1)], nombre, personas, hace, estado, ...extra }; }),
  espera: ESPERA.map(([d, nombre, personas], i) => ({ id: 'e' + i, dia: DIAS[d], nombre, personas })),
  stock: Object.fromEntries(PRODUCTOS.map(p => [p.id, p.stock])),
  resenas: RESENAS.map(([hace, nombre, estrellas, txt], i) => ({ id: i + 1, fecha: masDias(HOY, -hace), nombre, estrellas, txt, estado: 'nueva' }))
});
let S = lee(CLAVE);
if (!S || S.dia !== HOY) S = datosIniciales();
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch { /* la demo sigue en memoria */ } };
// La reserva hecha en la carta de este mismo navegador aparece aquí
function traerDeLaCarta() {
  const c = lee('carta-reserva'), ya = S.reservas.find(r => r.id === 'carta');
  if (!c || !/^\d{4}-\d\d-\d\d$/.test(c.dia) || !/^\d\d:\d\d$/.test(c.hora) || c.dia < HOY) { S.reservas = S.reservas.filter(r => r !== ya); return; }
  const n = { id: 'carta', dia: c.dia, hora: c.hora, nombre: String(c.nombre || '').slice(0, 60), personas: Math.min(20, Math.max(1, +c.personas || 1)), notas: String(c.notas || '').slice(0, 200), hace: 0, carta: true };
  if (ya && ya.dia === n.dia && ya.hora === n.hora && ya.nombre === n.nombre && ya.personas === n.personas) return;
  S.reservas = [...S.reservas.filter(r => r !== ya), { ...n, estado: 'pendiente' }];
}
const reserva = id => S.reservas.find(r => r.id === id), resena = id => S.resenas.find(r => r.id === +id);
let vista = 'reservas', diaVisto = DIAS[0], cola = [];

/* ---------- Piezas ---------- */
function avisar(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(avisar.t); avisar.t = setTimeout(() => a.classList.remove('ver'), 3200); }
function abrir(html) { const h = $('#hoja'); h.innerHTML = `<button class="cerrar" data-ir="cerrar" aria-label="Cerrar">✕</button>${html}`; if (!h.open) h.showModal(); h.scrollTop = 0; }
const cerrar = () => $('#hoja').close();
const envio = (ir, id, extra = '') => `<div class="fila"><button class="principal" data-ir="${ir}" data-id="${id}" data-v="wa"${extra}>Abrir WhatsApp</button><button class="segundo" data-ir="${ir}" data-id="${id}" data-v="copiar"${extra}>Copiar</button></div><p class="pie">Eliges tú el destinatario y pulsas enviar. La demo no envía nada sola.</p>`;
async function mandar(como, texto) {
  if (como === 'wa') { open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank', 'noopener'); return true; }
  try { await navigator.clipboard.writeText(texto); return true; } catch { $('#texto')?.select(); avisar('No se ha podido copiar. El texto está seleccionado, cópialo tú.'); return false; }
}

/* ---------- Reservas ---------- */
const ESTADOS = { pendiente: 'Sin confirmar', avisada: 'Preguntada, sin respuesta', confirmada: 'Confirmada', anulada: 'Anulada' };
function verReservas() {
  const dias = [...new Set([...DIAS, ...S.reservas.map(r => r.dia)])].filter(d => d >= HOY).sort(); if (!dias.includes(diaVisto)) diaVisto = dias[0];
  const l = S.reservas.filter(r => r.dia === diaVisto), vivas = l.filter(viva), duda = vivas.filter(r => r.estado !== 'confirmada'), pedir = vivas.filter(r => r.estado === 'pendiente'), hs = [...new Set([...horasDe(diaVisto), ...l.map(r => r.hora)])].sort(), espera = S.espera.filter(e => e.dia === diaVisto && !e.cogida);
  return `<div class="dias" role="group" aria-label="Día">${dias.map(d => `<button data-ir="dia" data-v="${d}" aria-pressed="${d === diaVisto}">${dia(d, { weekday: 'short' })}<b>${+d.slice(8)}</b></button>`).join('')}</div>
    <h1>${duda.length ? `${cubiertos(duda)} de ${cubiertos(l)} cubiertos sin confirmar` : vivas.length ? `Los ${cubiertos(l)} cubiertos, confirmados` : 'Sin reservas este día'}</h1>
    <p class="guia">${dia(diaVisto).replace(/^./, c => c.toUpperCase())}. Cada círculo es una mesa. Las de línea discontinua aún no han dicho que vienen.</p>
    <div class="sala">${hs.map(h => `<div><b>${h}</b><p>${vivas.filter(r => r.hora === h).map(r => `<button class="mesa ${r.estado}" style="--t:${44 + Math.min(r.personas, 10) * 3}px" data-ir="ficha" data-id="${r.id}" aria-label="${esc(r.nombre)}, ${cuantos(r.personas, 'persona', 'personas')}, ${ESTADOS[r.estado].toLowerCase()}">${r.personas}</button>`).join('') || '<span>Libre</span>'}</p></div>`).join('')}</div>
    ${pedir.length ? `<button class="principal" data-ir="preguntar-todas">Pedir confirmación a ${cuantos(pedir.length, 'mesa', 'mesas')}</button>` : ''}
    <ul class="lista">${l.slice().sort((a, b) => (a.estado === 'anulada') - (b.estado === 'anulada') || (a.estado === 'confirmada') - (b.estado === 'confirmada') || riesgo(b) - riesgo(a) || (a.hora < b.hora ? -1 : 1)).map(r => `<li class="${r.estado}"><div class="crece"><button class="nombre" data-ir="ficha" data-id="${r.id}">${esc(r.nombre)}</button><span>${r.hora}, ${cuantos(r.personas, 'persona', 'personas')}${r.carta ? ', desde la carta' : ''}</span>${viva(r) && r.estado !== 'confirmada' && motivo(r) ? `<em>${motivo(r)}</em>` : ''}${r.notas ? `<span>${esc(r.notas)}</span>` : ''}</div><span class="estado">${ESTADOS[r.estado]}</span>
      ${r.estado === 'avisada' ? `<div class="fila"><button class="segundo" data-ir="estado" data-id="${r.id}" data-v="confirmada">Ha dicho que sí</button><button class="segundo" data-ir="anular" data-id="${r.id}">No viene</button></div>` : ''}</li>`).join('')}</ul>
    ${espera.length ? `<h2>Lista de espera</h2><ul class="lista">${espera.map(e => `<li><div class="crece"><strong>${esc(e.nombre)}</strong><span>${cuantos(e.personas, 'persona', 'personas')}</span></div></li>`).join('')}</ul>` : ''}
    <p class="pie">Si reservas mesa en la <a href="../">carta digital</a> desde este mismo navegador, la verás aquí.</p><button class="enlace" data-ir="reiniciar">Volver a empezar la demo</button>`;
}
function verFicha(id) {
  const r = reserva(id);
  if (r.estado === 'anulada') return abrir(`<h2 id="hoja-titulo">${esc(r.nombre)}</h2><p>Mesa anulada.</p><div class="fila"><button class="segundo" data-ir="estado" data-id="${id}" data-v="pendiente">Recuperar la reserva</button></div>`);
  abrir(`<h2 id="hoja-titulo">${esc(r.nombre)}</h2><p>El ${dia(r.dia)} a las ${r.hora}. ${cuantos(r.personas, 'persona', 'personas')}.${r.notas ? ' ' + esc(r.notas) + '.' : ''}</p>
    ${r.estado === 'confirmada' ? '<p class="nota">Ya ha confirmado.</p>' : `<label>Mensaje<textarea id="texto" rows="7">${esc(pedirConfirmacion(r))}</textarea></label>${envio('preguntada', id)}`}
    <div class="fila">${r.estado === 'confirmada' ? '' : `<button class="segundo" data-ir="estado" data-id="${id}" data-v="confirmada">Ha dicho que sí</button>`}<button class="segundo" data-ir="anular" data-id="${id}">No viene</button></div>
    ${cola.length ? `<button class="enlace" data-ir="saltar">Saltar y ver la siguiente, ${cuantos(cola.length, 'queda', 'quedan')}</button>` : ''}`);
}
function siguiente() { const id = cola.shift(); if (id) verFicha(id); else { cerrar(); pintar(); } }
function anular(id) {
  const r = reserva(id), e = enEspera(S.espera, r); r.estado = 'anulada'; cola = []; pintar();
  if (!e.length) { cerrar(); return avisar(`Mesa de ${r.personas} libre a las ${r.hora}.`); }
  abrir(`<h2 id="hoja-titulo">Queda libre una mesa de ${r.personas}</h2><p>${esc(e[0].nombre)} está en la lista de espera para ${cuantos(e[0].personas, 'persona', 'personas')} ese día.</p><label>Mensaje<textarea id="texto" rows="5">${esc(ofrecerMesa(e[0], r))}</textarea></label>${envio('ofrecida', e[0].id, ` data-r="${id}"`)}`);
}

/* ---------- Pedidos ---------- */
const previstos = () => cubiertos(S.reservas.filter(r => DIAS.includes(r.dia))) + S.sin * DIAS.length;
const cuanto = p => S.pedido[p.id] ?? aPedir(p, previstos(), S.stock[p.id]);
const lineas = k => PRODUCTOS.filter(p => p.prov === k && cuanto(p) > 0);
const textoPedido = k => `Hola, ${PROVEEDORES[k].contacto}. Pedido de ${window.CARTA.restaurante} para mañana:\n${lineas(k).map(p => `• ${p.nombre}: ${cantidad(cuanto(p), p.u)}`).join('\n')}\n¿Nos confirmas que lo tienes todo? Gracias.`;
function verPedidos() {
  const enReserva = cubiertos(S.reservas.filter(r => DIAS.includes(r.dia)));
  return `<h1>Pedidos para ${previstos()} cubiertos</h1><p class="guia">Del ${dia(DIAS[0], { weekday: 'long', day: 'numeric' })} al ${dia(DIAS[2], { weekday: 'long', day: 'numeric' })}: ${enReserva} con reserva y ${S.sin * DIAS.length} sin ella. Si se anula una mesa, el pedido baja solo.</p>
    <label class="corto">Sin reserva, cada día<input id="sin" type="number" min="0" max="200" inputmode="numeric" value="${S.sin}"></label>
    ${Object.entries(PROVEEDORES).map(([k, v]) => `<section><div class="cab"><h2>${v.nombre}</h2><span>Pedir antes de las ${v.hora}</span></div>
      <table><thead><tr><th>Producto</th><th>Hay</th><th>Pedir</th></tr></thead><tbody>${PRODUCTOS.filter(p => p.prov === k).map(p => `<tr class="${cuanto(p) ? '' : 'nada'}"><th scope="row">${p.nombre}<span>${p.u[1]}, de ${p.caja.toLocaleString('es-ES')} en ${p.caja.toLocaleString('es-ES')}</span></th><td><input type="number" min="0" step="any" inputmode="decimal" data-stock="${p.id}" value="${S.stock[p.id]}" aria-label="Hay de ${p.nombre}"></td><td><input type="number" min="0" step="any" inputmode="decimal" data-pide="${p.id}" value="${cuanto(p)}" aria-label="Pedir de ${p.nombre}"${p.id in S.pedido ? ' class="mano"' : ''}></td></tr>`).join('')}</tbody></table>
      <div class="fila">${lineas(k).length ? `<button class="principal" data-ir="pedido" data-id="${k}">Ver el pedido</button>` : '<span>No hace falta pedir nada.</span>'}${S.pedidos[k] ? `<span class="estado">Preparado a las ${S.pedidos[k]}</span>` : ''}</div></section>`).join('')}
    ${Object.keys(S.pedido).length ? '<button class="enlace" data-ir="calcular">Volver a las cantidades calculadas</button>' : ''}
    <p class="pie">Se calcula con lo que se gasta por cada 10 cubiertos, el mínimo que quieres tener y las cajas de cada proveedor. Los consumos de la demo son supuestos.</p>`;
}

/* ---------- Reseñas ---------- */
const estrellas = n => `<span class="estrellas" role="img" aria-label="${n} de 5">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
const EST_R = { nueva: 'Por contestar', aprobada: 'Aprobada, falta publicarla', publicada: 'Contestada' };
function verResenas() {
  const l = S.resenas.slice().sort((a, b) => (a.estado === 'publicada') - (b.estado === 'publicada') || a.estrellas - b.estrellas || (a.fecha < b.fecha ? 1 : -1)), n = l.filter(r => r.estado !== 'publicada').length;
  return `<h1>${n ? `${cuantos(n, 'reseña', 'reseñas')} por contestar` : 'Todas las reseñas contestadas'}</h1><p class="guia">El borrador sale en el idioma del cliente. No se puede copiar hasta que una persona lo lee y lo aprueba.</p>
    <ul class="resenas">${l.map(r => { const b = borrador(r); return `<li>${estrellas(r.estrellas)}<blockquote>${esc(r.txt)}</blockquote><p>${esc(r.nombre || 'Sin nombre')}, ${dia(r.fecha, { day: 'numeric', month: 'long' })}</p><div class="fila"><button class="${r.estado === 'publicada' || b.grave ? 'segundo' : 'principal'}" data-ir="resena" data-id="${r.id}">${r.estado === 'publicada' ? 'Ver respuesta' : b.grave ? 'Leer y contestar' : 'Revisar borrador'}</button><span class="${b.grave && r.estado === 'nueva' ? 'ojo' : ''}">${b.grave && r.estado === 'nueva' ? 'Delicada, sin borrador' : EST_R[r.estado]}${r.quien ? `, revisada por ${esc(r.quien)}` : ''}</span></div></li>`; }).join('')}</ul>
    <form id="nueva"><h2>Probar con otra reseña</h2><div class="campos"><label>Nombre<input name="nombre" maxlength="40" autocomplete="off"></label><label>Estrellas<select name="estrellas">${[5, 4, 3, 2, 1].map(x => `<option${x === 3 ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div><label>Reseña<textarea name="txt" rows="3" required>${EJEMPLO_RESENA}</textarea></label><div class="fila"><button class="segundo">Preparar borrador</button></div></form>`;
}
function verResena(id) {
  const r = resena(id), b = borrador(r), t = r.respuesta ?? b.texto, ok = r.estado !== 'nueva';
  abrir(`<h2 id="hoja-titulo">Respuesta a ${esc(r.nombre || 'la reseña')}</h2>${estrellas(r.estrellas)}<blockquote>${esc(r.txt)}</blockquote>
    ${b.grave ? '<p class="nota">Habla de salud o seguridad. Antes de responder en público, avisa a la persona responsable, averigua qué pasó y llama al cliente si puedes.</p>' : ''}
    <form id="aprobar" data-id="${r.id}"><label>Respuesta${{ es: '', gl: ' en gallego', en: ' en inglés' }[b.idioma]}<textarea id="texto" name="texto" rows="8" required>${esc(t)}</textarea></label>
    <p class="nota" id="hueco"${conHueco(t) ? '' : ' hidden'}>Falta completar lo que está entre corchetes. Eso solo lo sabes tú.</p>
    <label>La ha leído y revisado<input name="quien" required maxlength="40" autocomplete="off" placeholder="Tu nombre" value="${esc(r.quien || '')}"></label>
    <div class="fila"><button class="${ok ? 'segundo' : 'principal'}" id="btn-aprobar"${ok ? ' hidden' : ''}>Aprobar respuesta</button><button type="button" class="principal" data-ir="publicar" data-id="${r.id}" id="btn-copiar"${ok ? '' : ' hidden'}>Copiar para publicarla</button></div>
    <p class="pie">Si cambias el texto después de aprobarlo, hay que aprobarlo otra vez.</p></form>`);
}

/* ---------- Pantalla ---------- */
const VISTAS = { reservas: ['Reservas', verReservas], pedidos: ['Pedidos', verPedidos], resenas: ['Reseñas', verResenas] };
function pintar(arriba) {
  traerDeLaCarta(); guardar(); document.body.dataset.vista = vista;
  $('#pestanas').innerHTML = Object.entries(VISTAS).map(([k, [n]]) => `<button data-ir="vista" data-v="${k}"${k === vista ? ' aria-current="page"' : ''}>${n}</button>`).join('');
  $('#app').innerHTML = VISTAS[vista][1]();
  if (arriba) { scrollTo(0, 0); $('#app').focus({ preventScroll: true }); }
}
const HACER = {
  cerrar, saltar: siguiente,
  vista: b => { history.replaceState(null, '', '#' + b.dataset.v); vista = b.dataset.v; $('#aviso').classList.remove('ver'); pintar(true); },
  dia: b => { diaVisto = b.dataset.v; pintar(); $('.dias [aria-pressed=true]').focus(); },
  ficha: b => { cola = []; verFicha(b.dataset.id); },
  'preguntar-todas': () => { cola = S.reservas.filter(r => r.dia === diaVisto && r.estado === 'pendiente').sort((a, b) => riesgo(b) - riesgo(a)).map(r => r.id); siguiente(); },
  preguntada: async b => { if (!await mandar(b.dataset.v, $('#texto').value)) return; reserva(b.dataset.id).estado = 'avisada'; pintar(); siguiente(); avisar('Apuntada como preguntada.'); },
  estado: b => { reserva(b.dataset.id).estado = b.dataset.v; pintar(); if ($('#hoja').open) siguiente(); avisar(b.dataset.v === 'confirmada' ? 'Mesa confirmada.' : 'Reserva recuperada.'); },
  anular: b => anular(b.dataset.id),
  ofrecida: async b => {
    if (!await mandar(b.dataset.v, $('#texto').value)) return;
    const e = S.espera.find(x => x.id === b.dataset.id), r = reserva(b.dataset.r); e.cogida = true;
    S.reservas.push({ id: 'r' + S.sig++, dia: r.dia, hora: r.hora, nombre: e.nombre, personas: e.personas, hace: 0, estado: 'avisada', notas: 'De la lista de espera' }); cerrar(); pintar(); avisar(`Mesa ofrecida a ${e.nombre}.`);
  },
  pedido: b => { const k = b.dataset.id; abrir(`<h2 id="hoja-titulo">Pedido a ${PROVEEDORES[k].nombre}</h2><label>Mensaje<textarea id="texto" rows="9">${esc(textoPedido(k))}</textarea></label>${envio('pedido-hecho', k)}`); },
  'pedido-hecho': async b => { if (!await mandar(b.dataset.v, $('#texto').value)) return; S.pedidos[b.dataset.id] = new Date().toTimeString().slice(0, 5); cerrar(); pintar(); avisar('Pedido preparado.'); },
  calcular: () => { S.pedido = {}; pintar(); avisar('Cantidades recalculadas.'); },
  resena: b => verResena(b.dataset.id),
  publicar: async b => { const r = resena(b.dataset.id); if (r.estado === 'nueva' || !await mandar('copiar', r.respuesta)) return; r.estado = 'publicada'; cerrar(); pintar(); avisar('Copiada. Pégala en la reseña de Google.'); },
  reiniciar: () => { S = datosIniciales(); diaVisto = DIAS[0]; pintar(true); avisar('Demo reiniciada.'); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) HACER[b.dataset.ir](b); else if (e.target === $('#hoja')) cerrar(); });
document.addEventListener('change', e => {
  const c = e.target, v = Math.max(0, +c.value || 0);
  if (c.id === 'sin') S.sin = Math.min(200, Math.round(v)); else if (c.dataset.stock) S.stock[c.dataset.stock] = v; else if (c.dataset.pide) S.pedido[c.dataset.pide] = v; else return;
  // Se repinta cuando el foco ya ha pasado al campo siguiente
  setTimeout(() => { const a = document.activeElement, s = a?.id === 'sin' ? '#sin' : a?.dataset?.stock ? `[data-stock="${a.dataset.stock}"]` : a?.dataset?.pide ? `[data-pide="${a.dataset.pide}"]` : a?.dataset?.ir ? null : ''; if (s === null) return guardar(); pintar(); if (s) $(s).focus(); });
});
document.addEventListener('input', e => {
  if (e.target.id !== 'texto' || !e.target.form) return;
  const r = resena(e.target.form.dataset.id); r.estado = 'nueva'; r.respuesta = e.target.value; guardar();
  $('#btn-aprobar').hidden = false; $('#btn-aprobar').className = 'principal'; $('#btn-copiar').hidden = true; $('#hueco').hidden = !conHueco(e.target.value);
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f));
  if (f.id === 'nueva') { if (!d.txt.trim()) return; const r = { id: S.sig++, fecha: HOY, nombre: d.nombre.trim(), estrellas: +d.estrellas, txt: d.txt.trim(), estado: 'nueva' }; S.resenas.push(r); pintar(); verResena(r.id); }
  else if (f.id === 'aprobar') {
    if (conHueco(d.texto)) { avisar('Completa o borra lo que está entre corchetes.'); return f.texto.focus(); }
    if (!d.texto.trim() || !d.quien.trim()) return avisar('Falta el texto o el nombre de quien revisa.');
    const r = resena(f.dataset.id); Object.assign(r, { respuesta: d.texto.trim(), quien: d.quien.trim(), estado: 'aprobada' }); pintar(); verResena(r.id); avisar('Aprobada. Ya se puede copiar.');
  }
});
$('#hoja').addEventListener('close', () => { cola = []; pintar(); });
addEventListener('storage', e => { if (e.key === 'carta-reserva' && !$('#hoja').open) pintar(); });
const deEnlace = () => { const v = location.hash.slice(1); if (VISTAS[v]) vista = v; };
addEventListener('hashchange', () => { deEnlace(); pintar(true); });
deEnlace(); pintar();
