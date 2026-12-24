// Cálculos del panel, sin nada de pantalla.
const llano = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const masDias = (s, n) => { const [a, m, d] = s.split('-').map(Number); return new Date(Date.UTC(a, m - 1, d + n)).toISOString().slice(0, 10); };
const LENGUA = { es: 'es-ES', gl: 'gl-ES', en: 'en-GB' };
const dia = (s, forma = { weekday: 'long', day: 'numeric', month: 'long' }, l = 'es') => new Date(s + 'T12:00').toLocaleDateString(LENGUA[l], forma);
const I = { es: 0, gl: 1, en: 2 };

/* ---------- Reservas ---------- */
const R = window.CARTA.reservas;
const horasDe = d => { const n = new Date(d + 'T12:00').getDay(); return [...(R.diasComida.includes(n) ? R.comida : []), ...(R.diasCena.includes(n) ? R.cena : [])]; };
function proximosDias(hoy, n) { const l = []; for (let d = masDias(hoy, 1); l.length < n; d = masDias(d, 1)) if (horasDe(d).length) l.push(d); return l; }
const viva = r => r.estado !== 'anulada';
const cubiertos = l => l.filter(viva).reduce((t, r) => t + r.personas, 0);
// Primero las mesas que más duele perder: quien ya falló, grupos y reservas antiguas
const riesgo = r => (r.falto ? 4 : 0) + (r.personas >= 6 ? 3 : 0) + (r.hace >= 14 ? 2 : 0);
const motivo = r => [r.falto && 'No vino la última vez', r.personas >= 6 && 'Grupo grande', r.hace >= 14 && `Reservó hace ${r.hace} días`].filter(Boolean).join('. ');
function pedirConfirmacion(r) {
  const l = r.idioma || 'es', d = dia(r.dia, undefined, l), n = r.personas;
  return {
    es: `Hola, ${r.nombre}. Te esperamos el ${d} a las ${r.hora} con mesa para ${n}. ¿Nos confirmas que venís? Responde SÍ, o avísanos si cambia algo y la dejamos libre. Gracias. ${window.CARTA.restaurante}`,
    gl: `Ola, ${r.nombre}. Agardámoste o ${d} ás ${r.hora} con mesa para ${n}. Confírmasnos que vides? Responde SI, ou avísanos se cambia algo e deixámola libre. Grazas. ${window.CARTA.restaurante}`,
    en: `Hello ${r.nombre}. We look forward to seeing you on ${d} at ${r.hora}, table for ${n}. Could you confirm you are coming? Reply YES, or let us know if your plans change so we can free the table. Thank you. ${window.CARTA.restaurante}`
  }[l];
}
const ofrecerMesa = (e, r) => `Hola, ${e.nombre}. Se ha quedado libre una mesa para ${e.personas} el ${dia(r.dia)} a las ${r.hora}. ¿La quieres? Te la guardamos una hora. ${window.CARTA.restaurante}`;
const enEspera = (lista, r) => lista.filter(e => e.dia === r.dia && !e.cogida && e.personas <= r.personas).sort((a, b) => b.personas - a.personas);

/* ---------- Pedidos ---------- */
// Lo que se gastará con los cubiertos previstos, más el mínimo, menos lo que hay. Se redondea a cajas enteras.
function aPedir(p, personas, stock) {
  const falta = personas * p.por10 / 10 + p.minimo - stock;
  return falta > 1e-9 ? Math.ceil(falta / p.caja - 1e-9) * p.caja : 0;
}
const cantidad = (n, u) => `${n.toLocaleString('es-ES', { maximumFractionDigits: 1 })} ${n === 1 ? u[0] : u[1]}`;

/* ---------- Reseñas ---------- */
const idiomaDe = t => / (the|was|and|were|we) /i.test(` ${t} `) ? 'en' : /\b(moi|unha|xantar|ceamos|prezo|grazas|volveremos|estaba todo|non)\b/i.test(t) && /\b(moi|unha|non|prezo|xantar|grazas)\b/i.test(t) ? 'gl' : 'es';
const GRAVE = /intoxic|vomit|hospital|anafil|alergi|alerxi|allerg|cucaracha|insect|enferm|food poison|\bsick\b|denunci|sanidad/;
function borrador(r) {
  const t = llano(r.txt), l = r.idioma || idiomaDe(r.txt), k = I[l];
  if (GRAVE.test(t)) return { grave: true, idioma: l, texto: '' };
  const bien = TEMAS.filter(x => x.bien?.test(t)), mal = TEMAS.filter(x => x.mal?.test(t)), floja = r.estrellas <= 3, partes = [];
  partes.push([`Hola${r.nombre ? ', ' + r.nombre : ''}. `, `Ola${r.nombre ? ', ' + r.nombre : ''}. `, `Hello${r.nombre ? ' ' + r.nombre : ''}. `][k] + (floja ? ['Gracias por contarnos cómo fue.', 'Grazas por contarnos como foi.', 'Thank you for telling us how it went.'] : ['Gracias por la reseña y por venir.', 'Grazas pola recensión e por vir.', 'Thank you for your review and for coming.'])[k]);
  const buenos = bien.filter(x => !mal.includes(x)).slice(0, 2).map(x => x.siBien[k]), malos = mal.slice(0, 2).map(x => x.siMal[k]);
  if (floja) partes.push(...malos); else partes.push(...buenos);
  if (malos.length || floja) partes.push(HUECO[k]);
  if (floja) partes.push(...buenos.slice(0, 1)); else partes.push(...malos);
  partes.push(floja ? ['Si quieres contarnos más, llámanos o pregunta por la persona responsable de sala.', 'Se queres contarnos máis, chámanos ou pregunta pola persoa responsable de sala.', 'If you would like to tell us more, please call us and ask for the manager.'][k] : ['Esperamos verte pronto.', 'Agardamos verte pronto.', 'We hope to see you again soon.'][k]);
  // El hueco va siempre detrás de la queja
  if (!floja && malos.length) { partes.splice(partes.indexOf(HUECO[k]), 1); partes.splice(partes.length - 1, 0, HUECO[k]); }
  return { grave: false, idioma: l, texto: partes.join(' ') };
}
const conHueco = t => /\[[^\]]*\]/.test(t);
