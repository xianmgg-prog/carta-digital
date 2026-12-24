(() => {
  const { platos, menus, vinos, restaurante, reservas } = window.CARTA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const TXT = {
    pedimos: ['¿Qué pedimos?', 'Que pedimos?', 'What shall we order?'],
    menus: ['Menús degustación', 'Menús degustación', 'Tasting menus'],
    empezar: ['Para empezar', 'Para comezar', 'To start'],
    agua: ['Del agua', 'Da auga', 'From the water'],
    tierra: ['De la tierra', 'Da terra', 'From the land'],
    postres: ['Postres', 'Sobremesas', 'Desserts'],
    vinos: ['Vinos', 'Viños', 'Wines'],
    demo: ['Demo de carta digital. Restaurante ficticio.', 'Demo de carta dixital. Restaurante ficticio.', 'Digital menu demo. Fictional restaurant.'],
    notaPedimos: ['Dinos cuántos sois y qué os apetece, y te proponemos una comida completa.', 'Dinos cantos sodes e que vos apetece, e propoñémosche unha comida completa.', 'Tell us how many you are and what you fancy, and we will suggest a full meal.'],
    notaMenus: ['Se sirven a mesa completa, hasta las 15:15 y las 22:30.', 'Sérvense a mesa completa, ata as 15:15 e as 22:30.', 'Served to the whole table, until 15:15 and 22:30.'],
    personas: ['Personas', 'Persoas', 'People'],
    apetece: ['¿Qué os apetece?', 'Que vos apetece?', 'What do you fancy?'],
    todo: ['De todo', 'De todo', 'A bit of both'], mar: ['Mar', 'Mar', 'Sea'], tierraG: ['Tierra', 'Terra', 'Land'],
    tope: ['Máximo por persona, sin bebida', 'Máximo por persoa, sen bebida', 'Maximum per person, without drinks'],
    propon: ['Proponer una comida', 'Propoñer unha comida', 'Suggest a meal'],
    otra: ['Otra idea', 'Outra idea', 'Another idea'],
    ponTodo: ['Añadir todo a la mesa', 'Engadir todo á mesa', 'Add all to the table'],
    porPersona: ['por persona', 'por persoa', 'per person'],
    pasado: ['Con ese máximo no llega. Esto es lo que más se acerca.', 'Con ese máximo non chega. Isto é o que máis se achega.', 'That maximum is not enough. This is the closest option.'],
    uds: ['uds.', 'uds.', 'pcs'], para: ['para', 'para', 'serves'],
    consultar: ['Consultar', 'Consultar', 'Ask us'],
    conVino: ['Va bien con', 'Vai ben con', 'Goes well with'],
    copa: ['copa', 'copa', 'glass'], botella: ['botella', 'botella', 'bottle'],
    anadir: ['Añadir a la mesa', 'Engadir á mesa', 'Add to the table'],
    quitar: ['Quitar', 'Quitar', 'Remove'],
    mesa: ['Nuestra mesa', 'A nosa mesa', 'Our table'],
    vacia: ['Todavía no hay nada. Toca + en los platos que os apetezcan.', 'Aínda non hai nada. Toca + nos pratos que vos apetezan.', 'Nothing here yet. Tap + on the dishes you fancy.'],
    total: ['Total', 'Total', 'Total'],
    entre: ['A repartir entre', 'A repartir entre', 'Split between'],
    ensena: ['Enseña esta lista al camarero. La carta no envía el pedido.', 'Ensina esta lista ao camareiro. A carta non envía o pedido.', 'Show this list to your waiter. The menu does not send the order.'],
    vaciar: ['Vaciar la mesa', 'Baleirar a mesa', 'Clear the table'],
    aparte: ['Más el pescado del día, a consultar', 'Máis o peixe do día, a consultar', 'Plus the catch of the day, ask for its price'],
    alergias: ['¿Alergias o intolerancias? Avisa al personal de sala antes de pedir.', 'Alerxias ou intolerancias? Avisa ao persoal de sala antes de pedir.', 'Allergies or intolerances? Tell your waiter before ordering.'],
    cerrar: ['Cerrar', 'Pechar', 'Close'], enMesa: ['en la mesa', 'na mesa', 'on the table'],
    pie: ['Restaurante y marca inventados para esta demostración. Las ilustraciones pueden cambiarse por fotos reales de cada plato.', 'Restaurante e marca inventados para esta demostración. As ilustracións poden cambiarse por fotos reais de cada prato.', 'Restaurant and brand invented for this demonstration. Illustrations can be replaced with real photos of each dish.'],
    reservar: ['Reservar mesa', 'Reservar mesa', 'Book a table'], reservarCorto: ['Reservar', 'Reservar', 'Book'],
    tuReserva: ['Vuestra reserva', 'A vosa reserva', 'Your booking'],
    dia: ['Día', 'Día', 'Day'], hora: ['Hora', 'Hora', 'Time'],
    comida: ['Comida', 'Xantar', 'Lunch'], cena: ['Cena', 'Cea', 'Dinner'], hoy: ['hoy', 'hoxe', 'today'],
    aNombre: ['A nombre de', 'A nome de', 'Name'],
    faltaNombre: ['Escribe un nombre para la reserva.', 'Escribe un nome para a reserva.', 'Enter a name for the booking.'],
    faltaHora: ['Elige una hora.', 'Elixe unha hora.', 'Choose a time.'],
    notas: ['Alergias, trona, celebración… (opcional)', 'Alerxias, trona, celebración… (opcional)', 'Allergies, high chair, celebration… (optional)'],
    confirmar: ['Reservar', 'Reservar', 'Book'], porWhatsapp: ['Pedir mesa por WhatsApp', 'Pedir mesa por WhatsApp', 'Request by WhatsApp'],
    reservaDemo: ['Es una demostración: la reserva se guarda solo en este móvil y no llega a ningún restaurante.', 'É unha demostración: a reserva gárdase só neste móbil e non chega a ningún restaurante.', 'This is a demo: the booking is saved only on this phone and does not reach any restaurant.'],
    reservaPedida: ['Envía el mensaje en WhatsApp. La mesa queda reservada cuando el restaurante os responda.', 'Envía a mensaxe en WhatsApp. A mesa queda reservada cando o restaurante vos responda.', 'Send the message in WhatsApp. Your table is booked once the restaurant replies.'],
    calendario: ['Añadir al calendario', 'Engadir ao calendario', 'Add to calendar'],
    cancelar: ['Cancelar la reserva', 'Cancelar a reserva', 'Cancel booking'],
    cancelada: ['Reserva cancelada', 'Reserva cancelada', 'Booking cancelled'],
    persona1: ['persona', 'persoa', 'person'], personasN: ['personas', 'persoas', 'people'],
    pideMesa: ['Hola, quería reservar mesa.', 'Ola, quería reservar mesa.', 'Hello, I would like to book a table.'],
    anulaMesa: ['Hola, quería cancelar esta reserva.', 'Ola, quería cancelar esta reserva.', 'Hello, I would like to cancel this booking.'],
    idioma: ['Idioma', 'Idioma', 'Language'], secciones: ['Secciones de la carta', 'Seccións da carta', 'Menu sections'],
  };
  const SECCIONES = ['pedimos', 'menus', 'empezar', 'agua', 'tierra', 'postres', 'vinos'];
  const IDIOMAS = ['es', 'gl', 'en'];

  // Catálogo único por id, para la mesa y los maridajes
  const cosas = {};
  Object.entries(platos).forEach(([sec, l]) => l.forEach((p) => { cosas[p.id] = { ...p, sec, dibujo: true }; }));
  menus.forEach((m) => { cosas[m.id] = m; m.maridajes.forEach((x) => { cosas[x.id] = x; }); });
  vinos.forEach((g) => g.lista.forEach((v) => { cosas[v.id] = { ...v, nombre: [v.nombre, v.nombre, v.nombre], sec: 'vinos', copa: g.copa, esVino: true }; }));

  // Lo guardado puede ser de una carta anterior: se descarta lo que ya no existe
  const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento, la mesa dura lo que la visita */ } };
  let idioma = Math.max(0, IDIOMAS.indexOf(lee('carta-idioma', 'es')));
  let mesa = Object.fromEntries(Object.entries(lee('carta-mesa', {})).filter(([id, q]) => cosas[id] && q > 0));
  let comensales = 2;
  let idea = null;
  const quiere = { personas: 2, gusto: 'todo', tope: 55 };

  const t = (k) => TXT[k][idioma];
  const L = (v) => v[idioma];
  const eur = (v) => {
    const n = v.toLocaleString(idioma === 2 ? 'en-GB' : 'es-ES', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 });
    return idioma === 2 ? '€' + n : n + '\u00a0€';
  };
  const MAS = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2v14M2 9h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const EQUIS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const copa = (c) => `<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M4 2h16c2 11-1 18-8 18S2 13 4 2Z" fill="#fff" opacity=".28"/><path d="M3.6 9h16.8c.2 7-2.9 11-8.4 11S3.4 16 3.600 9Z" fill="${c}"/><path d="M12 20v11M6 32h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`;

  // Curva de cada bancal y sus vides
  const loma = (i) => {
    const y = (x) => 5 + 3.2 * Math.sin(x / 17 + i * 2.1) + 1.6 * Math.sin(x / 7.5 + i * 4);
    let d = 'M0 10';
    for (let x = 0; x <= 100; x += 2) d += `L${x} ${y(x).toFixed(2)}`;
    const vides = Array.from({ length: 13 }, (_, k) => { const x = 3 + k * 7.8; return `<i style="left:${x}%;top:${(y(x) * 10).toFixed(1)}%"></i>`; }).join('');
    return `<span class="loma" aria-hidden="true"><svg viewBox="0 0 100 10" preserveAspectRatio="none"><path d="${d}L100 10Z" fill="var(--fondo)"/></svg>${vides}</span>`;
  };

  const extra = (p) => (p.uds ? `<small>${p.uds} ${t('uds')}</small>` : p.para ? `<small>${t('para')} ${p.para}</small>` : '');
  const precio = (p) => (p.precio == null ? t('consultar') : eur(p.precio)) + extra(p);
  const botonMas = (id) => `<button class="mas" data-mas="${id}"></button>`;

  const tarjeta = (p) => `<li class="plato"><div class="dibujo">${dibujaPlato(p)}</div><div>
    <h3><button data-ver="${p.id}">${L(p.nombre)}</button></h3><p>${L(p.detalle)}</p>
    <div class="pie"><span class="precio">${precio(p)}</span>${botonMas(p.id)}</div></div></li>`;
  const linea = (x, sub = '') => `<li class="linea"><span>${typeof x.nombre === 'string' ? x.nombre : L(x.nombre)}${sub && `<small>${sub}</small>`}</span><span class="precio">${eur(x.precio)}</span>${botonMas(x.id)}</li>`;
  const radio = (grupo, valor, texto) => `<label><input type="radio" name="${grupo}" value="${valor}" ${String(quiere[grupo]) === String(valor) ? 'checked' : ''}><span>${texto}</span></label>`;

  const contenido = {
    pedimos: () => `<p class="nota">${t('notaPedimos')}</p><form class="pide">
      <fieldset><legend>${t('personas')}</legend><div class="pasos"><button type="button" data-gente="-1" aria-label="−1">−</button><output id="gente">${quiere.personas}</output><button type="button" data-gente="1" aria-label="+1">+</button></div></fieldset>
      <fieldset><legend>${t('apetece')}</legend><div class="opciones">${radio('gusto', 'todo', t('todo'))}${radio('gusto', 'mar', t('mar'))}${radio('gusto', 'tierra', t('tierraG'))}</div></fieldset>
      <fieldset><legend>${t('tope')}</legend><div class="opciones">${[45, 55, 70].map((v) => radio('tope', v, eur(v))).join('')}</div></fieldset>
      <button class="boton">${t('propon')}</button></form><div class="idea" id="idea" aria-live="polite"></div>`,
    menus: () => `<p class="nota">${t('notaMenus')}</p><div class="menus">${menus.map((m) => `<div class="menu"><h3>${L(m.nombre)}</h3>
      <ol class="pases">${m.pases.map((p) => `<li>${L(p)}</li>`).join('')}</ol>
      <ul>${linea({ ...m, nombre: m.nombre })}${m.maridajes.map((x) => linea(x)).join('')}</ul></div>`).join('')}</div>`,
    vinos: () => `<div class="bodega">${vinos.map((g) => `<div><h3>${copa({ blanco: '#F2D65C', tinto: '#C22A4E', dulce: '#E8912D' }[g.tipo])}${L(g.titulo)}</h3><ul>${g.lista.map((v) => linea(v, v.uva)).join('')}</ul></div>`).join('')}</div>`,
  };
  const listaPlatos = (sec) => `<ul class="platos">${platos[sec].map(tarjeta).join('')}</ul>`;

  function pinta(primera) {
    document.documentElement.lang = IDIOMAS[idioma];
    $('#app').innerHTML = `
      <header class="portada ${primera ? 'entrada' : ''}" id="arriba"><div class="cielo"><button class="sol" data-reservar></button>
        <div class="idiomas" role="group" aria-label="${t('idioma')}">${['Castellano', 'Galego', 'English'].map((n, i) => `<button data-idioma="${i}" lang="${IDIOMAS[i]}" aria-pressed="${i === idioma}">${n}</button>`).join('')}</div>
        <h1>${restaurante.replace(' ', '<br>')}</h1><p class="demo">${t('demo')}</p></div>
        <nav aria-label="${t('secciones')}">${SECCIONES.map((s, i) => `<a class="bancal c-${s}" style="--i:${i}" href="#${s}">${loma(i)}<span>${t(s)}</span></a>`).join('')}</nav></header>
      <nav class="indice c-pedimos" aria-label="${t('secciones')}"><div class="tira">${SECCIONES.map((s) => `<a href="#${s}">${t(s)}</a>`).join('')}</div><button class="reservar" data-reservar>${t('reservarCorto')}</button></nav>
      <main>${SECCIONES.map((s, i) => `<section class="seccion c-${s}" id="${s}" aria-labelledby="t-${s}">${i ? loma(i) : ''}<div class="dentro"><h2 id="t-${s}">${t(s)}</h2>${(contenido[s] || (() => listaPlatos(s)))()}</div></section>`).join('')}</main>
      <footer class="final"><div class="dentro"><p><strong>${t('alergias')}</strong></p><p>${t('pie')}</p></div></footer>
      <button class="ver-mesa" data-mesa><span></span><span></span></button>`;
    pintaIdea();
    pintaSol();
    actualiza();
    vigila();
  }

  // --- Mesa ---
  const suma = () => Object.entries(mesa).reduce((a, [id, q]) => a + (cosas[id].precio || 0) * q, 0);
  function actualiza() {
    $$('[data-mas]').forEach((b) => {
      const q = mesa[b.dataset.mas] || 0;
      b.classList.toggle('puesto', q > 0);
      b.innerHTML = q || MAS;
      b.setAttribute('aria-label', `${t('anadir')}: ${L(cosas[b.dataset.mas].nombre)}${q ? `, ${q} ${t('enMesa')}` : ''}`);
    });
    const cuantos = Object.values(mesa).reduce((a, b) => a + b, 0);
    const v = $('.ver-mesa');
    v.classList.toggle('hay', cuantos > 0);
    v.children[0].textContent = `${t('mesa')} (${cuantos})`;
    v.children[1].textContent = eur(suma());
    guarda('carta-mesa', mesa);
  }
  function cambia(id, d) {
    mesa[id] = Math.min(99, (mesa[id] || 0) + d);
    if (mesa[id] <= 0) delete mesa[id];
    actualiza();
    $('#aviso').textContent = `${L(cosas[id].nombre)}: ${mesa[id] || 0} ${t('enMesa')}`;
  }

  // --- Hoja inferior ---
  const hoja = $('#hoja');
  const cierre = () => `<button class="cerrar" data-cerrar aria-label="${t('cerrar')}">${EQUIS}</button>`;
  function abre(clase, html) {
    hoja.className = clase;
    hoja.innerHTML = cierre() + html;
    if (!hoja.open) hoja.showModal();
    hoja.scrollTop = 0;
  }
  function verPlato(id) {
    const p = cosas[id], v = cosas[p.vino];
    abre(`ficha c-${p.sec}`, `<div class="cuerpo"><div class="grande dibujo">${dibujaPlato(p)}</div><h2 id="hoja-titulo">${L(p.nombre)}</h2><p>${L(p.detalle)}</p>
      <p class="precio">${precio(p)}</p>
      <div class="con"><span class="ayuda">${t('conVino')}</span><div class="linea"><span><strong>${L(v.nombre)}</strong><br>${eur(v.precio)} ${t(v.copa ? 'copa' : 'botella')}</span>${botonMas(v.id)}</div></div>
      <button class="boton" data-pon="${id}">${t('anadir')}</button><p class="ayuda">${t('alergias')}</p></div>`);
    actualiza();
  }
  function verMesa() {
    const orden = Object.keys(cosas).filter((id) => mesa[id]);
    const cuerpo = orden.length ? `<ul>${orden.map((id) => {
      const c = cosas[id];
      return `<li>${c.dibujo ? `<div class="dibujo">${dibujaPlato(c)}</div>` : ''}<span>${L(c.nombre)}<small>${c.precio == null ? t('consultar') : eur(c.precio * mesa[id])}</small></span>
        <div class="pasos"><button data-menos="${id}" aria-label="${t('quitar')}: ${L(c.nombre)}">−</button><b>${mesa[id]}</b><button data-suma="${id}" aria-label="${t('anadir')}: ${L(c.nombre)}">+</button></div></li>`;
    }).join('')}</ul>
      <div class="total"><span>${t('total')}</span><span>${eur(suma())}</span></div>${mesa.pescado ? `<p class="ayuda">${t('aparte')}</p>` : ''}
      <div class="reparto"><span>${t('entre')}</span><div class="pasos"><button data-comen="-1" aria-label="−1">−</button><b>${comensales}</b><button data-comen="1" aria-label="+1">+</button></div></div>
      <p><strong>${eur(Math.ceil((suma() / comensales) * 100) / 100)}</strong> ${t('porPersona')}</p>
      <p class="ayuda" style="margin-top:14px">${t('ensena')} ${t('alergias')}</p><div class="botones"><button class="boton claro" data-vaciar>${t('vaciar')}</button></div>` : `<p>${t('vacia')}</p>`;
    const y = hoja.open ? hoja.scrollTop : 0;
    abre('mesa', `<div class="cuerpo"><h2 id="hoja-titulo">${t('mesa')}</h2>${cuerpo}</div>`);
    hoja.scrollTop = y;
  }

  // --- ¿Qué pedimos? Prueba combinaciones y se queda con la que mejor aprovecha el presupuesto ---
  const baraja = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  function combina({ personas, gusto }, conEntrantes, conPostres) {
    const vale = (p) => p.precio != null && (gusto === 'todo' || p.gusto === gusto);
    const lleva = {};
    const mete = (p) => { lleva[p.id] = (lleva[p.id] || 0) + 1; };
    const fuertes = [...platos.agua, ...platos.tierra].filter(vale);
    let faltan = personas, cola = baraja(fuertes);
    while (faltan > 0) {
      const i = cola.findIndex((p) => (p.para || 1) <= faltan);
      if (i < 0) { cola = baraja(fuertes); continue; }
      const [p] = cola.splice(i, 1);
      mete(p);
      faltan -= p.para || 1;
    }
    baraja(platos.empezar.filter(vale)).slice(0, conEntrantes).forEach(mete);
    baraja(platos.postres).slice(0, conPostres).forEach(mete);
    return { lleva, total: Object.entries(lleva).reduce((a, [id, q]) => a + cosas[id].precio * q, 0) };
  }
  function propon() {
    const max = quiere.tope * quiere.personas;
    const anterior = idea && JSON.stringify(idea.lleva);
    let mejor = null, barata = null;
    for (let i = 0; i < 500; i++) {
      const c = combina(quiere, Math.floor(Math.random() * (Math.ceil(quiere.personas * 0.75) + 1)), Math.floor(Math.random() * (Math.ceil(quiere.personas / 2) + 1)));
      if (JSON.stringify(c.lleva) === anterior) continue;
      if (!barata || c.total < barata.total) barata = c;
      const n = Object.keys(c.lleva);
      // Una comida completa (entrante y postre) vale más que apurar el presupuesto
      c.nota = c.total / max + (n.some((id) => cosas[id].sec === 'empezar') ? 1 : 0) + (n.some((id) => cosas[id].sec === 'postres') ? 0.6 : 0) + Math.random() * 0.3;
      if (c.total <= max && (!mejor || c.nota > mejor.nota)) mejor = c;
    }
    idea = { ...(mejor || barata), personas: quiere.personas, pasado: !mejor };
    pintaIdea();
  }
  function pintaIdea() {
    if (!idea) return;
    const orden = Object.keys(cosas).filter((id) => idea.lleva[id]);
    $('#idea').innerHTML = `<h3>${eur(Math.ceil((idea.total / idea.personas) * 100) / 100)} ${t('porPersona')}</h3>${idea.pasado ? `<p>${t('pasado')}</p>` : ''}
      <ul>${orden.map((id) => `<li><div class="dibujo">${dibujaPlato(cosas[id])}</div><span>${idea.lleva[id] > 1 ? idea.lleva[id] + ' × ' : ''}${L(cosas[id].nombre)}</span><b>${eur(cosas[id].precio * idea.lleva[id])}</b></li>`).join('')}</ul>
      <div class="botones"><button class="boton" data-todo>${t('ponTodo')}</button><button class="boton claro" data-otra>${t('otra')}</button></div>`;
  }

  // --- Reservas. Los días son 'AAAA-MM-DD' y las horas, las del restaurante, esté donde esté el móvil ---
  const enZona = (ms) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: reservas.zona, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(ms).map((x) => [x.type, x.value]));
    return { dia: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` };
  };
  const instante = (dia, hora) => {
    const supuesto = Date.parse(`${dia}T${hora}Z`), z = enZona(supuesto);
    return supuesto - (Date.parse(`${z.dia}T${z.hora}Z`) - supuesto);
  };
  const fecha = (dia, forma) => new Intl.DateTimeFormat(['es-ES', 'gl-ES', 'en-GB'][idioma], { timeZone: 'UTC', ...forma }).format(Date.parse(dia));
  const horas = (dia) => {
    const semana = new Date(dia).getUTCDay(), ahora = enZona(Date.now());
    const libres = (l, dias) => (dias.includes(semana) ? l.filter((h) => dia > ahora.dia || h > ahora.hora) : []);
    return { comida: libres(reservas.comida, reservas.diasComida), cena: libres(reservas.cena, reservas.diasCena) };
  };
  const diasLibres = () => {
    const hoy = Date.parse(enZona(Date.now()).dia);
    return Array.from({ length: reservas.diasVista }, (_, i) => new Date(hoy + i * 864e5).toISOString().slice(0, 10))
      .filter((d) => { const h = horas(d); return h.comida.length + h.cena.length; });
  };
  const DURACION = 2 * 36e5;
  let reserva = lee('carta-reserva', null);
  if (reserva && !(instante(reserva.dia, reserva.hora) + DURACION > Date.now())) reserva = null;
  const pide = { personas: 2, dia: null, hora: null };
  const limpio = (v) => { const d = document.createElement('div'); d.textContent = v; return d.innerHTML; };
  const gente = (n) => `${n} ${t(n === 1 ? 'persona1' : 'personasN')}`;

  function pintaSol() {
    $('.sol').innerHTML = reserva ? `${t('tuReserva')}<small>${fecha(reserva.dia, { day: 'numeric', month: 'short' })}, ${reserva.hora}</small>` : t('reservar');
  }
  const pintaHoras = () => {
    const h = horas(pide.dia);
    if (![...h.comida, ...h.cena].includes(pide.hora)) pide.hora = null;
    $('#horas').innerHTML = ['comida', 'cena'].filter((k) => h[k].length).map((k) => `<p class="ayuda">${t(k)}</p><div class="opciones horas">${h[k].map((x) => `<label><input type="radio" name="hora" value="${x}" ${x === pide.hora ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div>`).join('');
  };
  function verReserva() {
    if (reserva) {
      const r = reserva;
      return abre('reserva', `<div class="cuerpo"><h2 id="hoja-titulo">${t('tuReserva')}</h2>
        <p class="cuando">${fecha(r.dia, { weekday: 'long', day: 'numeric', month: 'long' })}, ${r.hora}</p>
        <p>${gente(r.personas)}, ${t('aNombre').toLowerCase()} ${limpio(r.nombre)}</p>${r.notas ? `<p>${limpio(r.notas)}</p>` : ''}
        <p class="ayuda aviso-demo">${t(reservas.whatsapp ? 'reservaPedida' : 'reservaDemo')}</p>
        <div class="botones"><button class="boton" data-calendario>${t('calendario')}</button><button class="boton claro" data-anular>${t('cancelar')}</button></div></div>`);
    }
    const dias = diasLibres();
    if (!dias.includes(pide.dia)) pide.dia = dias[0];
    abre('reserva', `<div class="cuerpo"><h2 id="hoja-titulo">${t('reservar')}</h2><form class="pide" id="reservar" novalidate>
      <fieldset><legend>${t('personas')}</legend><div class="pasos"><button type="button" data-cubiertos="-1" aria-label="−1">−</button><output id="cubiertos">${pide.personas}</output><button type="button" data-cubiertos="1" aria-label="+1">+</button></div></fieldset>
      <fieldset><legend>${t('dia')}</legend><div class="opciones dias">${dias.map((d) => `<label><input type="radio" name="dia" value="${d}" ${d === pide.dia ? 'checked' : ''}><span><small>${d === enZona(Date.now()).dia ? t('hoy') : fecha(d, { weekday: 'short' })}</small>${fecha(d, { day: 'numeric' })}<small>${fecha(d, { month: 'short' })}</small></span></label>`).join('')}</div></fieldset>
      <fieldset><legend>${t('hora')}</legend><div id="horas"></div></fieldset>
      <label class="campo">${t('aNombre')}<input name="nombre" autocomplete="name" maxlength="60"></label>
      <label class="campo">${t('notas')}<input name="notas" maxlength="200" autocomplete="off"></label>
      <p class="error" id="falta" role="alert"></p>
      <button class="boton">${t(reservas.whatsapp ? 'porWhatsapp' : 'confirmar')}</button>
      ${reservas.whatsapp ? '' : `<p class="ayuda">${t('reservaDemo')}</p>`}</form></div>`);
    pintaHoras();
  }
  const whatsapp = (saludo, r) => {
    const texto = [t(saludo), `${fecha(r.dia, { weekday: 'long', day: 'numeric', month: 'long' })}, ${r.hora}`, gente(r.personas), `${t('aNombre')} ${r.nombre}`, r.notas].filter(Boolean).join('\n');
    window.open(`https://wa.me/${reservas.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  };
  function reservaYa(form) {
    const nombre = form.elements.nombre.value.trim();
    // La hora elegida puede haber pasado con el formulario abierto
    const h = horas(pide.dia), falta = ![...h.comida, ...h.cena].includes(pide.hora) ? 'faltaHora' : !nombre ? 'faltaNombre' : null;
    $('#falta').textContent = falta ? t(falta) : '';
    if (falta) { if (falta === 'faltaHora') pintaHoras(); (falta === 'faltaHora' ? $('[name=hora]') || $('[name=dia]:checked') : form.elements.nombre).focus(); return; }
    reserva = { ...pide, nombre, notas: form.elements.notas.value.trim() };
    guarda('carta-reserva', reserva);
    if (reservas.whatsapp) whatsapp('pideMesa', reserva);
    pintaSol();
    verReserva();
  }
  function calendario() {
    const sello = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, '');
    const ini = instante(reserva.dia, reserva.hora);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Carta digital//ES', 'BEGIN:VEVENT', `UID:${ini}@carta-digital`, `DTSTAMP:${sello(Date.now())}`, `DTSTART:${sello(ini)}`, `DTEND:${sello(ini + DURACION)}`,
      `SUMMARY:${restaurante}\\, ${gente(reserva.personas)}${reservas.whatsapp ? '' : ' (demo)'}`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'reserva.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
  }

  // --- Índice: marca la sección visible ---
  let pendiente = false;
  function vigila() {
    pendiente = false;
    const nav = $('.indice');
    const actual = [...SECCIONES].reverse().find((s) => $('#' + s).getBoundingClientRect().top <= innerHeight * 0.35) || SECCIONES[0];
    if (nav.dataset.actual === actual) return;
    nav.dataset.actual = actual;
    nav.className = `indice c-${actual}`;
    $$('a', nav).forEach((a) => {
      if (a.hash === '#' + actual) {
        a.setAttribute('aria-current', 'true');
        const tira = $('.tira');
        tira.scrollTo({ left: a.offsetLeft - (tira.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
      } else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(vigila); } }, { passive: true });

  // --- Eventos ---
  document.addEventListener('click', (e) => {
    if (e.target === hoja) return hoja.close();
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.mas) cambia(d.mas, 1);
    else if (d.ver) verPlato(d.ver);
    else if (d.pon) { cambia(d.pon, 1); hoja.close(); }
    else if (d.suma) { cambia(d.suma, 1); verMesa(); $(`[data-suma="${d.suma}"]`).focus(); }
    else if (d.menos) { cambia(d.menos, -1); verMesa(); ($(`[data-menos="${d.menos}"]`) || $('.cerrar')).focus(); }
    else if (d.comen) { comensales = Math.min(20, Math.max(1, comensales + +d.comen)); verMesa(); $(`[data-comen="${d.comen}"]`).focus(); }
    else if ('mesa' in d) verMesa();
    else if ('cerrar' in d) hoja.close();
    else if ('vaciar' in d) { mesa = {}; actualiza(); hoja.close(); }
    else if (d.gente) { quiere.personas = Math.min(8, Math.max(1, quiere.personas + +d.gente)); $('#gente').textContent = quiere.personas; }
    else if ('reservar' in d) verReserva();
    else if (d.cubiertos) { pide.personas = Math.min(reservas.maxPersonas, Math.max(1, pide.personas + +d.cubiertos)); $('#cubiertos').textContent = pide.personas; }
    else if ('calendario' in d) calendario();
    else if ('anular' in d) {
      if (reservas.whatsapp) whatsapp('anulaMesa', reserva);
      reserva = null; guarda('carta-reserva', null); pintaSol(); hoja.close();
      $('#aviso').textContent = t('cancelada');
    }
    else if ('otra' in d) propon();
    else if ('todo' in d) { Object.entries(idea.lleva).forEach(([id, q]) => cambia(id, q)); comensales = idea.personas; verMesa(); }
    else if (d.idioma) { idioma = +d.idioma; guarda('carta-idioma', IDIOMAS[idioma]); pinta(false); $(`[data-idioma="${idioma}"]`).focus(); }
  });
  document.addEventListener('change', (e) => {
    if (e.target.name === 'dia') { pide.dia = e.target.value; pintaHoras(); }
    if (e.target.name === 'hora') { pide.hora = e.target.value; $('#falta').textContent = ''; }
    if (e.target.name === 'gusto') quiere.gusto = e.target.value;
    if (e.target.name === 'tope') quiere.tope = +e.target.value;
  });
  document.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.id === 'reservar') return reservaYa(e.target); propon(); $('#idea').scrollIntoView({ block: 'nearest' }); });

  pinta(true);
  if (location.hash) $(location.hash)?.scrollIntoView();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
})();
