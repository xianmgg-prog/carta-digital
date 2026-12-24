// Ilustraciones de los platos, dibujadas con formas recortadas (SVG).
// Para usar fotos reales, añade `foto: 'fotos/plato.jpg'` al plato en datos.js.
(() => {
  const azar = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const n = (v) => Math.round(v * 10) / 10;
  const C = (x, y, r, f, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" opacity="${o}"/>`;
  const E = (x, y, rx, ry, f, rot = 0) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}" transform="rotate(${n(rot)} ${n(x)} ${n(y)})"/>`;
  const P = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const T = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const R = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  // Coloca una pieza y le da sombra de papel recortado
  const pon = (x, y, rot, s, d) => `<g filter="url(#sombra)"><g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})">${d}</g></g>`;

  const mancha = (semilla, r, f, irregular = 0.22, puntos = 9) => {
    const a = azar(semilla);
    const pts = Array.from({ length: puntos }, (_, i) => {
      const ang = (i / puntos) * Math.PI * 2;
      const q = r * (1 - irregular + a() * irregular * 2);
      return [Math.cos(ang) * q, Math.sin(ang) * q];
    });
    const medio = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    let d = 'M' + medio(pts[puntos - 1], pts[0]).map(n).join(' ');
    pts.forEach((p, i) => { d += `Q${p.map(n).join(' ')} ${medio(p, pts[(i + 1) % puntos]).map(n).join(' ')}`; });
    return P(d + 'Z', f);
  };
  const esparce = (semilla, cuantos, radio, pieza, cx = 100, cy = 100) => {
    const a = azar(semilla);
    let s = '';
    for (let i = 0; i < cuantos; i++) {
      const ang = a() * 6.283, q = Math.sqrt(a()) * radio;
      s += pieza(cx + Math.cos(ang) * q, cy + Math.sin(ang) * q, a() * 360, a);
    }
    return s;
  };
  const corona = (cuantos, radio, pieza, giro = 0) => Array.from({ length: cuantos }, (_, i) => {
    const g = giro + (i * 360) / cuantos, r = (g * Math.PI) / 180;
    return pieza(100 + Math.cos(r) * radio, 100 + Math.sin(r) * radio, g, i);
  }).join('');

  // Vajilla
  const plato = (base = '#F7F5EF', borde = '#E3E0D6', fondo = '#FFFFFF') =>
    C(104, 108, 90, '#000', 0.2) + C(100, 100, 92, borde) + C(100, 100, 89, base) + C(100, 100, 62, fondo);
  const pizarra = () => plato('#3C474E', '#2C353B', '#46525A');
  const barro = () => plato('#C98B4B', '#A86E35', '#D79C5C');
  const azul = () => plato('#5E93AD', '#437993', '#73A6BE');
  const cuenco = (caldo, borde = '#F7F5EF') =>
    C(104, 108, 90, '#000', 0.2) + C(100, 100, 92, '#D9D5C8') + C(100, 100, 89, borde) + C(100, 100, 73, 'rgba(0,0,0,.16)') + C(100, 102, 71, caldo);
  const paella = (arroz) =>
    R(2, 86, 24, 28, 9, '#1E2427') + R(174, 86, 24, 28, 9, '#1E2427') + C(104, 108, 84, '#000', 0.2) + C(100, 100, 85, '#2A3236') + C(100, 100, 78, '#495459') + C(100, 100, 74, arroz);

  // Ingredientes, centrados en 0,0
  const hoja = (c = '#4F8A3C', v = '#2F6328') => P('M0-15C9-7 9 6 0 15C-9 6-9-7 0-15Z', c) + T('M0-11V13', v, 1.4);
  const ramita = (c = '#5C9A45') => T('M0 14Q2 0 0-14', '#3E7431', 1.8) + [[-10, -5], [-3, 5], [5, -5], [12, 5]].map(([y, x]) => E(x, y, 5.5, 3.2, c, x > 0 ? -30 : 30)).join('');
  const lechuga = (s, c1 = '#7FB04A', c2 = '#B7D66F') => mancha(s, 24, c1, 0.3, 13) + mancha(s + 3, 15, c2, 0.32, 11) + T('M-13 6Q0 2 13-7M0 2Q-2-8-7-12', '#EEF5CF', 1.8);
  const lomo = (piel, carne, veta) => P('M-34-9C-24-19 20-20 33-9C39 0 35 12 25 15C6 20-20 19-31 13C-38 7-39-3-34-9Z', piel) + P('M-32-1C-15-8 17-9 34-2C36 6 32 12 24 14C5 18-20 17-30 12C-34 8-34 3-32-1Z', carne) + T('M-20-1Q-14 6-19 14M-6-3Q0 6-5 16M9-3Q15 6 10 15M23-1Q27 5 23 12', veta, 1.8);
  const seta = (c = '#B98552') => P('M-15 2C-17-15 17-15 15 2C10 6 5 4 4 5L6 17Q0 21-6 17L-4 5C-5 4-10 6-15 2Z', c) + P('M-10 0C-10-9 10-9 10 0C4 2-4 2-10 0Z', '#E9CFA6') + R(-3, 2, 6, 13, 3, '#F0DFC0');
  const gamba = (c = '#E2553B') => T('M14-15C-12-22-24 2-6 14', c, 13) + T('M14-15C-10-21-21 1-5 13', '#F28A6B', 5) + T('M4-22L6-10M-9-18L-3-8M-19-6L-8-2M-18 9L-8 5', '#B83A26', 1.8) + P('M-7 9L10 10L6 17L12 24L-6 21Z', '#C9432C') + T('M17-15Q32-24 30-34M17-15Q34-18 38-26', '#B83A26', 1.4) + C(14, -17, 1.8, '#20151a');
  const cebolla = (c = '#F3E3C9', b = '#B7718A') => `<circle r="12" fill="none" stroke="${b}" stroke-width="3"/><circle r="8.5" fill="none" stroke="${c}" stroke-width="4"/>`;
  const trufa = () => C(0, 0, 9, '#1E1814') + C(0, 0, 7, '#40342B') + T('M-4-3Q0 0-2 4M2-5Q5 0 3 4', '#8E7A66', 1.1);
  const zanahoria = (c = '#EE8A2D') => R(-5, -16, 10, 32, 5, c) + T('M-2-8H2M-1 0H3M-3 8H1', '#C76515', 1.4);
  const quenelle = (c, luz) => E(0, 0, 19, 11.5, c) + E(-3, -3.5, 11, 3.6, luz, -4);
  const castana = () => P('M0-14C12-10 17 5 9 12C4 15-4 15-9 12C-17 5-12-10 0-14Z', '#6E3A1E') + P('M-10 8C-4 5 4 5 10 8C5 15-5 15-10 8Z', '#D8AE79') + T('M-6-3Q-5-7-2-9', '#A9683F', 2);
  const loncha = (corteza, centro) => E(0, 0, 18, 23, corteza) + E(1, 0, 14, 19, centro) + T('M-5-9Q0-3-3 6M5-6Q8 0 4 9', 'rgba(255,255,255,.35)', 1.6);
  const cubo = (c, luz) => R(-7, -7, 14, 14, 2.5, c) + R(-5, -5, 7, 7, 1.5, luz);
  const patata = () => [0, 1, 2, 3, 4].map((i) => R(-24, -13 + i * 5.6, 48, 5, 1.6, i % 2 ? '#F6DC8E' : '#D9A441')).join('');
  const vieira = () => C(0, 0, 13, '#E3B983') + C(0, 0, 11, '#FBEBD3') + T('M-6-3Q0-7 6-3M-6 3Q0-1 6 3', '#E0BC8D', 1.6);
  const puntos = (semilla, k, radio, r, f) => esparce(semilla, k, radio, (x, y, _g, a) => C(x, y, r * (0.6 + a() * 0.7), f));
  const granos = (semilla, k, radio, cs) => esparce(semilla, k, radio, (x, y, g, a) => E(x, y, 3.6, 1.5, cs[Math.floor(a() * cs.length)], g));
  const frambuesa = () => [[0, -6], [-6, -1], [6, -1], [-3, 5], [3, 5], [0, 0]].map(([x, y]) => C(x, y, 4.3, '#C22A4E') + C(x - 1, y - 1.2, 1.4, '#EE7C95')).join('');
  const manzana = () => P('M-15-5C-8-14 8-14 15-5C10 9-10 9-15-5Z', '#6FA644') + P('M-13-5C-7-11 7-11 13-5C8 6-8 6-13-5Z', '#F6F4D3') + E(0, -4, 1.3, 2.6, '#5B3B22');

  const D = {
    caballa: () => azul() + pon(100, 104, 0, 1, mancha(7, 48, '#F2A03D', 0.18)) +
      pon(100, 82, -14, 1.28, lomo('#2F4B5E', '#E9C4AE', '#C98F78') + T('M-26-10L-20-5L-14-12L-8-6L-2-13L4-7L10-13L16-7L22-12', '#9FC0CC', 2.2)) +
      pon(103, 121, 8, 1.1, lomo('#2F4B5E', '#E9C4AE', '#C98F78') + T('M-26-10L-20-5L-14-12L-8-6L-2-13L4-7L10-13L16-7L22-12', '#9FC0CC', 2.2)) +
      pon(62, 122, 0, 0.85, cebolla()) + pon(142, 96, 0, 0.7, cebolla()) + pon(92, 148, 60, 0.7, ramita()),
    empanadillas: () => pizarra() + corona(6, 45, (x, y, g) => pon(x, y, g + 90, 1.1, P('M-22 7C-22-19 22-19 22 7Q0 14-22 7Z', '#E2A448') + T('M-21 6L-16 11L-10 6L-5 12L0 7L5 12L10 6L16 11L21 6', '#B87826', 3) + T('M-10-5Q0-11 10-5', '#F6CD84', 2.4))) +
      pon(100, 100, 0, 1, C(0, 0, 20, '#F7F5EF') + C(0, 0, 16, '#6B2A17') + C(-4, -4, 5, '#9A4A2C')) + puntos(5, 9, 11, 1.8, '#F0D9A4'),
    croquetas: () => plato() + corona(9, 47, (x, y, g) => pon(x, y, g + 20, 1, E(0, 0, 19, 11.5, '#BF7A29') + E(-1, -2, 16, 8, '#DB9A41') + puntos(Math.round(g) + 3, 9, 9, 1.4, '#F3C778').replace(/cx="([\d.]+)" cy="([\d.]+)"/g, (_, a, b) => `cx="${n(a - 100)}" cy="${n(b - 101)}"`))) +
      pon(88, 92, 20, 1, E(0, 0, 17, 14, '#B22C4B') + E(0, 0, 10, 8, '#D85A75')) + pon(113, 100, 0, 1, E(0, 0, 14, 15, '#E98C2C') + E(0, 0, 8, 9, '#F7B45E')) + pon(95, 115, 0, 1, E(0, 0, 15, 11, '#5E8E3E') + E(0, 0, 8, 6, '#8DB862')),
    tosta: () => barro() + [[76, 78, -12], [124, 124, -12]].map(([x, y, g], k) => pon(x, y, g, 1.15, R(-34, -20, 68, 40, 12, '#B87431') + R(-31, -17, 62, 34, 10, '#F0C987') + mancha(9 + k, 15, '#D9482E', 0.2) + [-19, 0, 19].map((v) => `<g transform="translate(${v} 0)">${vieira()}</g>`).join('') + `<g transform="translate(9 -11) rotate(50) scale(.55)">${ramita()}</g>`)).join(''),
    brioche: () => plato('#EDE3CF', '#D6C7A8', '#F8F1E2') + [[70, 72], [130, 74], [70, 130], [130, 130]].map(([x, y], k) => pon(x, y, k * 14 - 20, 1.08, C(0, 4, 26, '#8E3B1C') + mancha(k + 21, 26, '#C7552B', 0.12) + C(0, -2, 22, '#C9802F') + C(-2, -5, 18, '#E3A34E') + E(-7, -11, 8, 4, '#F6CB86', -28) + `<g transform="translate(6 2) scale(.45)">${cebolla('#F6D9E4', '#D44C86')}</g>`)).join(''),
    alubias: () => cuenco('#C9602F') + esparce(31, 34, 58, (x, y, g) => pon(x, y, g, 1, P('M-10-2C-9-9 9-9 10-2C11 6 4 7 0 3C-4 7-11 6-10-2Z', '#F6EAD2') + E(-3, -3, 4, 1.7, '#FFFBF0'))) + pon(102, 98, -24, 1.02, lomo('#C8392B', '#F3BBA2', '#DB8B70')) + pon(132, 128, 30, 0.8, ramita()),
    tortilla: () => plato('#33414A', '#26323A', '#3E4E58') + pon(100, 100, 0, 1, mancha(17, 66, '#F0B429', 0.07, 14) + mancha(18, 56, '#F9CF55', 0.12, 12) + mancha(19, 34, '#E8743A', 0.3)) +
      pon(82, 84, -30, 1.25, P('M-26 4C-24-14 0-20 12-10L28-17L20-3L30 6C16 16-20 18-26 4Z', '#D23B26') + T('M-14-4Q-10 4-14 9M-3-9Q2 0-3 9', '#F59B7E', 2.4)) + pon(122, 112, 70, 1.1, E(0, 0, 21, 12, '#F6D3C4') + T('M-10-9Q-6 0-10 9M0-11Q4 0 0 11M10-9Q14 0 10 9', '#DE4F37', 3)) +
      pon(80, 128, -20, 0.9, seta()) + pon(134, 74, 30, 0.8, seta('#8F6240')) + pon(108, 142, 80, 0.7, ramita()),
    ravioli: () => cuenco('#8A4A1E', '#EFE8D8') + [[76, 78, 10], [126, 82, -14], [100, 126, 4]].map(([x, y, g]) => pon(x, y, g, 1.2, P('M-21-21l5 3 5-3 6 3 5-3 5 3 5-3 6 3 5-3-3 6 3 5-3 5 3 6-3 5 3 5-3 5 3 6-5-3-6 3-5-3-5 3-5-3-6 3-5-3-5 3 3-6-3-5 3-5-3-5 3-6-3-5 3-5Z', '#EFCB7C') + C(0, 0, 13, '#F8E2A8') + E(-4, -5, 5, 3, '#FFF3CF', -30))).join('') + puntos(44, 12, 60, 2.2, '#F2C14B') + pon(103, 98, 30, 0.75, hoja()) + pon(148, 118, 80, 0.6, hoja('#6EA34C')),
    bonito: () => cuenco('#B3702C', '#4F7F95') + [[74, 88, -20], [101, 78, 0], [129, 90, 22], [88, 122, -8], [118, 124, 12]].map(([x, y, g]) => pon(x, y, g, 1, R(-14, -17, 28, 34, 6, '#8E2B3A') + R(-10, -13, 20, 26, 4, '#D4586A') + T('M-6-8L6 8M-6 2L0 10', '#EFA1A9', 1.8))).join('') + [[100, 102], [142, 116], [62, 112]].map(([x, y]) => pon(x, y, 0, 1, C(0, 0, 7.5, '#E1331F') + C(-2, -2, 2.4, '#FF9379'))).join('') + puntos(77, 9, 60, 3.4, '#F6A763') + pon(114, 62, 70, 0.9, T('M-14 0Q-6-9 0 0T14 0M-12 6Q-4-2 2 6T14 6', '#2C5A3C', 3.6)),
    albondigas: () => plato('#F7F5EF', '#DCD6C8', '#FFF') + pon(100, 100, 0, 1, mancha(51, 58, '#F8E3A6', 0.14, 11)) + corona(5, 32, (x, y, g) => pon(x, y, g, 1, C(0, 0, 17.5, '#5D2C1B') + C(-2, -3, 13, '#7F432A') + E(-6, -8, 5, 2.6, '#B47655', -35)), -90) + pon(100, 100, 0, 1, C(0, 0, 15, '#5D2C1B') + C(-2, -3, 11, '#7F432A')) + esparce(52, 24, 50, (x, y, g) => pon(x, y, g, 0.38, hoja('#8CC152', '#5F9436'))),
    rape: () => plato() + pon(98, 108, 0, 1, mancha(61, 52, '#B7401F', 0.2)) + pon(82, 90, -28, 1.2, lomo('#D9A15E', '#FFF6E6', '#E5CDA8')) + pon(126, 116, 62, 1.1, patata()) + pon(84, 134, 10, 1.1, R(-22, -7, 44, 14, 6, '#A9C76A') + R(-22, -7, 16, 14, 6, '#EDF2CE') + T('M-4-3H18M-4 3H18', '#7FA244', 1.6)) + puntos(62, 8, 58, 2.4, '#E9B824') + pon(120, 72, 40, 0.8, ramita()),
    bacalao: () => plato('#D8E3E4', '#B9CACD', '#EDF3F3') + pon(98, 112, 0, 1, mancha(71, 47, '#F6EFD8', 0.16)) + pon(134, 118, 0, 0.7, mancha(72, 30, '#7A3F1C', 0.2)) + pon(94, 90, -8, 1.45, lomo('#6D7F86', '#FFFDF7', '#D9DAD0')) + pon(78, 132, 70, 0.95, zanahoria()) + pon(102, 137, 96, 0.95, zanahoria('#F2B33D')) + pon(133, 86, 0, 0.6, cebolla('#C58A4E', '#7A3F1C')) + pon(132, 132, -30, 0.7, hoja()),
    arrozgamba: () => paella('#D9682B') + granos(81, 260, 70, ['#F0A052', '#F6BC72', '#C4531F', '#EFA95F']) + corona(5, 42, (x, y, g) => pon(x, y, g + 40, 1.12, gamba())) + pon(100, 100, 0, 1, mancha(82, 13, '#F7C9A8', 0.15)) + puntos(83, 9, 66, 3, '#F9DDB8'),
    pescado: () => azul() + pon(100, 100, -24, 1.35, P('M-46 0C-30-24 14-24 34-3L54-17Q48 0 54 17L34 3C14 24-30 24-46 0Z', '#C6D3D6') + P('M-46 0C-30-24 14-24 34-3C10-10-20-10-46 0Z', '#5C7E8D') + C(-32, -3, 4, '#FFF') + C(-32, -3, 2.2, '#15222A') + T('M-20-13Q-13 0-20 12M-8-6q4 5 0 10M3-6q4 5 0 10M14-5q4 5 0 9', '#8FA7AE', 2)) + pon(134, 136, 0, 1, C(0, 0, 14, '#F2C531') + C(0, 0, 11.5, '#FBE58B') + T('M0-10V10M-9-5L9 5M-9 5L9-5', '#F2C531', 1.8)) + pon(66, 62, 30, 0.9, ramita()),
    pichon: () => pizarra() + pon(104, 104, 0, 1, mancha(91, 48, '#6F1F28', 0.22)) + pon(78, 88, -22, 1.05, loncha('#6A3018', '#C4474D')) + pon(104, 84, -6, 1.05, loncha('#6A3018', '#C4474D')) + pon(118, 124, 38, 1.1, P('M-25 1C-25-15 2-20 12-8L30-5Q36-9 38-3Q42 3 35 5L31 3L12 8C2 19-25 15-25 1Z', '#8C4720') + T('M-14-6Q-4-12 6-6', '#C98144', 3)) + pon(72, 128, -18, 0.95, seta()) + pon(142, 84, 24, 0.85, seta('#8F6240')) + [[96, 110], [130, 102], [92, 138]].map(([x, y]) => pon(x, y, 0, 0.9, trufa())).join(''),
    lomo: () => plato() + pon(96, 110, 0, 1, mancha(101, 48, '#CFA16B', 0.18)) + [70, 92, 114].map((x, i) => pon(x, 88 + i * 6, -12, 1.2, loncha('#4A2418', '#C24A4E'))).join('') + pon(140, 128, 14, 0.95, castana()) + pon(118, 142, -40, 0.85, castana()) + pon(142, 88, 24, 0.9, zanahoria()) + pon(76, 136, 60, 0.8, zanahoria('#8A3B62')) + pon(98, 142, 90, 0.7, hoja()),
    costilla: () => barro() + pon(120, 118, 0, 1, mancha(111, 38, '#DDE39A', 0.18)) + pon(96, 90, -20, 1.18, R(-54, -9, 34, 18, 8, '#F4EAD6') + C(-52, -7, 7, '#F4EAD6') + C(-52, 7, 7, '#F4EAD6') + P('M-32-20C-10-28 36-26 44-10C48 6 42 22 20 23C-4 26-30 22-35 10C-37 0-37-12-32-20Z', '#5A2517') + P('M-26-16C-6-22 30-20 37-8C22-14-10-12-28-4Z', '#8F4427') + T('M-16-20L-10 21M2-23L8 22M20-21L26 18', '#34130B', 3)) + pon(116, 140, 10, 1, P('M-20 2C-20-14 0-18 6-8L26-14M6-8L28-4L6 4C4 16-18 16-20 2Z', '#EDF3D0') + T('M-14 0Q-4-8 6-6M-14 5Q-2 0 8 0M8-6L26-13M8-2L27-4', '#9CBC62', 2)) + pon(66, 132, 40, 0.8, ramita('#8DBB55')),
    jabali: () => plato('#EFE9DD', '#D5CBB8', '#FAF7F0') + pon(94, 108, 0, 1, mancha(121, 48, '#E87C2A', 0.17)) + [[72, 94, -30], [94, 86, -12], [116, 90, 8]].map(([x, y, g]) => pon(x, y, g, 1.1, loncha('#3E1C16', '#A03F44'))).join('') + pon(124, 130, 0, 0.95, lechuga(122, '#A8C84E', '#E6EFA0')) + [[92, 134], [142, 104], [104, 146], [66, 126]].map(([x, y]) => pon(x, y, 0, 1, C(0, 0, 6, '#A3173B') + C(-1.6, -1.8, 1.8, '#F0899D'))).join(''),
    cerdo: () => pizarra() + pon(106, 112, 0, 1, mancha(131, 42, '#F1BC36', 0.2)) + pon(88, 90, -10, 1.2, R(-34, -23, 68, 46, 9, '#7A3115') + R(-34, -23, 68, 15, 8, '#D97A2B') + T('M-28-4H28M-28 6H28M-28 14H28', '#C98A72', 4) + T('M-22-17H8', '#FBC98A', 3)) + pon(132, 124, 20, 1, lechuga(132)) + [[78, 132, 10], [98, 140, 40], [92, 124, 70]].map(([x, y, g]) => pon(x, y, g, 0.95, cubo('#E8A317', '#FCDD6B'))).join(''),
    arrozgallo: () => paella('#A8672A') + granos(141, 260, 70, ['#DBA353', '#E9BD74', '#8A4D1C', '#D0924A']) + pon(94, 98, -28, 1.35, P('M-28 0C-30-20 4-26 16-10L36-6Q42-12 45-5Q50 2 42 7L36 5L15 9C4 24-26 20-28 0Z', '#7C3717') + P('M-22-4C-20-17 2-20 11-9C0-12-14-10-22-4Z', '#B9652C')) + pon(134, 128, 0, 0.8, seta()) + pon(66, 136, 30, 0.8, ramita()) + pon(130, 66, -40, 0.8, ramita()) + [[108, 142], [60, 78]].map(([x, y]) => pon(x, y, 0, 1, C(0, 0, 6, '#D9482E'))).join(''),
    flan: () => plato('#F7F5EF', '#E3E0D6', '#FFF') + pon(98, 106, 0, 1, mancha(151, 50, '#8B4A1B', 0.13)) + pon(90, 96, 0, 1, C(0, 0, 33, '#E3A74B') + C(0, 0, 25, '#5E2E12') + E(-8, -9, 9, 4.5, '#A7662F', -30)) + pon(136, 120, -20, 1, quenelle('#FCE9A2', '#FFF8DC')) + [[70, 142], [90, 148], [142, 88]].map(([x, y]) => pon(x, y, 0, 1, C(0, 0, 6.5, '#C9D77C') + C(-2, -2, 2, '#EFF5C4'))).join('') + pon(118, 74, 20, 0.7, castana()),
    esponjoso: () => azul() + pon(98, 108, 0, 1, mancha(161, 50, '#E8F0B0', 0.14)) + pon(92, 92, -14, 1.2, R(-29, -21, 58, 42, 9, '#B56A17') + R(-26, -19, 52, 36, 7, '#F6BE3B') + puntos(162, 16, 18, 2.2, '#FBE08F').replace(/cx="([\d.]+)" cy="([\d.]+)"/g, (_, a, b) => `cx="${n((a - 100) * 1.2)}" cy="${n((b - 102) * 0.8)}"`)) + [['#EF6A3A', '#FF9A6F', 126, 128], ['#8CBF4D', '#C2E389', 110, 138], ['#D93A5E', '#F47F97', 136, 112], ['#F4C22B', '#FCE489', 92, 142], ['#EF6A3A', '#FF9A6F', 118, 114]].map(([c, l, x, y], i) => pon(x, y, i * 25, 0.85, cubo(c, l))).join('') + pon(82, 66, 60, 0.8, hoja('#7DB04C')),
    chocolate: () => cuenco('#2E1610', '#F1DDE0') + pon(94, 96, 0, 1, mancha(171, 34, '#A8693F', 0.1, 10) + mancha(172, 24, '#C48A5C', 0.16) + T('M-14 2Q-6-14 6-8T10 8T-4 8', '#E6BE97', 3)) + [[134, 92], [124, 126], [74, 134]].map(([x, y]) => pon(x, y, 0, 1.1, frambuesa())).join('') + [[104, 140, 20], [140, 112, 70], [66, 78, -30]].map(([x, y, g]) => pon(x, y, g, 1, P('M-10 7L0-12L11 8Z', '#FFF6E2'))).join('') + puntos(173, 10, 62, 1.7, '#D88A9A'),
    gelee: () => cuenco('#E9D36A', '#F7F5EF') + esparce(181, 13, 46, (x, y, g) => pon(x, y, g, 1.05, cubo('#C9B02E', '#F6EB9F'))) + pon(76, 118, -20, 1.1, manzana()) + pon(126, 124, 30, 1.1, manzana()) + pon(102, 86, -14, 1.2, quenelle('#D88A35', '#F5C07C')) + pon(136, 82, 40, 0.7, ramita()),
    torrija: () => plato('#5A3158', '#44223F', '#6B3D68') + pon(104, 114, 0, 1, mancha(191, 44, '#F0A21E', 0.2)) + pon(88, 94, -12, 1.2, R(-32, -21, 64, 42, 8, '#8A4513') + R(-29, -18, 58, 36, 6, '#D98A32') + R(-24, -13, 48, 26, 5, '#EDB057') + T('M-16-5H10M-12 4H16', '#FBD592', 2.4)) + pon(126, 118, -24, 1.15, quenelle('#8A2146', '#C5587C')) + puntos(192, 10, 58, 2.2, '#241013'),
    quesos: () => barro() + corona(6, 42, (x, y, g, i) => pon(x, y, g + 90, 1.1, P('M-17 16Q0 23 17 16L0-22Z', ['#D79A2E', '#E8E1CC', '#B8742A', '#9FA69A', '#D9B24C', '#CFC6B0'][i]) + P('M-13 12Q0 18 13 12L0-16Z', ['#F8D777', '#FFFCF1', '#F0C46A', '#F2F1E4', '#FBEBA6', '#FFF7DD'][i]) + (i % 2 ? C(-3, 4, 2, '#8FA3A0') + C(4, 9, 1.8, '#8FA3A0') + C(1, -4, 1.4, '#8FA3A0') : C(-2, 3, 2.6, '#DDB04A') + C(4, 9, 2, '#DDB04A')))) + pon(100, 100, 0, 1, C(0, 0, 13, '#F7F5EF') + C(0, 0, 10, '#A33A1E') + C(-3, -3, 3, '#D97B52')),
  };

  window.dibujaPlato = (plato) => {
    if (plato.foto) return `<img class="foto" src="${plato.foto}" alt="" loading="lazy">`;
    return `<svg viewBox="0 0 204 204" aria-hidden="true" focusable="false">${D[plato.id]()}</svg>`;
  };
})();
