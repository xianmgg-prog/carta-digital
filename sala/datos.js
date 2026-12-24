// Todo es inventado: reservas, proveedores, precios y reseñas.
// día (0 a 2: próximos días con servicio), turno (posición en las horas de ese día), nombre, personas, días desde que reservó, estado, extra
const RESERVAS = [
  [0, 0, 'Familia Outón', 4, 3, 'confirmada'], [0, 1, 'Martiño Rial', 2, 1, 'confirmada'], [0, 1, 'Sabela Couto', 8, 16, 'pendiente', { notas: 'Cumpleaños' }], [0, 2, 'Diego Lamas', 4, 5, 'pendiente', { falto: true }],
  [0, 2, 'Emma Clarke', 2, 21, 'pendiente', { idioma: 'en', notas: 'Una persona celíaca' }], [0, 3, 'Uxía Fraga', 3, 2, 'pendiente', { idioma: 'gl' }],
  [1, 0, 'Peña Os Socalcos', 10, 18, 'pendiente'], [1, 1, 'Rubén Paz', 2, 4, 'pendiente'], [1, 1, 'Noelia Seijas', 5, 2, 'confirmada'], [1, 3, 'Antía Lois', 2, 1, 'pendiente', { idioma: 'gl' }],
  [2, 1, 'Comida Bodegas Fonte', 6, 9, 'pendiente'], [2, 2, 'Gael Prada', 4, 3, 'pendiente']
];
const ESPERA = [[0, 'Paula Ríos', 4], [0, 'Hugo Mera', 2], [1, 'Carla Vidal', 6]];

const PROVEEDORES = { lonja: { nombre: 'Pescados A Dorna', contacto: 'Fina', hora: '20:00' }, carne: { nombre: 'Carnes Monte Alén', contacto: 'Suso', hora: '18:00' }, huerta: { nombre: 'Huerta de Arnoia', contacto: 'Pilar', hora: '19:00' } };
const KG = ['kg', 'kg'], UD = ['unidad', 'unidades'], L = ['litro', 'litros'];
// por10: lo que se gasta por cada 10 cubiertos. caja: de cuánto en cuánto se compra.
const PRODUCTOS = [
  { id: 'rape', prov: 'lonja', nombre: 'Rape limpio', u: KG, por10: 0.6, stock: 1, minimo: 1, caja: 1 }, { id: 'bacalao', prov: 'lonja', nombre: 'Bacalao desalado', u: KG, por10: 0.5, stock: 3.5, minimo: 1, caja: 1 },
  { id: 'vieira', prov: 'lonja', nombre: 'Vieira gallega', u: UD, por10: 4, stock: 10, minimo: 6, caja: 12 }, { id: 'caballa', prov: 'lonja', nombre: 'Caballa', u: KG, por10: 0.5, stock: 0, minimo: 0.5, caja: 1 },
  { id: 'costilla', prov: 'carne', nombre: 'Costilla de vaca', u: KG, por10: 1.2, stock: 4, minimo: 2, caja: 2 }, { id: 'lomo', prov: 'carne', nombre: 'Lomo bajo de vaca', u: KG, por10: 0.7, stock: 6, minimo: 1, caja: 1 },
  { id: 'cecina', prov: 'carne', nombre: 'Cecina', u: KG, por10: 0.2, stock: 0.5, minimo: 0.5, caja: 0.5 }, { id: 'pichon', prov: 'carne', nombre: 'Pichón', u: UD, por10: 1, stock: 2, minimo: 2, caja: 4 },
  { id: 'patata', prov: 'huerta', nombre: 'Patata', u: KG, por10: 2, stock: 8, minimo: 5, caja: 5 }, { id: 'huevos', prov: 'huerta', nombre: 'Huevos', u: UD, por10: 9, stock: 40, minimo: 30, caja: 30 },
  { id: 'castana', prov: 'huerta', nombre: 'Castaña pelada', u: KG, por10: 0.4, stock: 3, minimo: 1, caja: 1 }, { id: 'nata', prov: 'huerta', nombre: 'Nata', u: L, por10: 0.8, stock: 2, minimo: 2, caja: 1 }
];

// días atrás, nombre, estrellas, texto
const RESENAS = [
  [1, 'Marta', 5, 'Comida espectacular y el personal muy amable. Las vistas a los viñedos son preciosas.'],
  [2, 'Jorge', 2, 'La comida estaba rica, pero esperamos casi una hora por el segundo plato y nadie nos dijo nada.'],
  [3, 'Emily', 4, 'The food was delicious and the staff were friendly. A bit noisy in the main room.'],
  [4, 'Brais', 5, 'Moi rico todo e moi bo trato. Volveremos!'],
  [5, 'Lorena', 1, 'Avisé de mi alergia a los frutos secos y aun así me sirvieron un postre con nueces.'],
  [7, '', 3, 'Está bien, aunque me pareció un poco caro para la cantidad.']
];
const EJEMPLO_RESENA = 'Todo muy rico, pero había mucho ruido y no pudimos hablar.';
const HUECO = ['[Cuenta aquí qué pasó o qué vais a cambiar.]', '[Conta aquí que pasou ou que ides cambiar.]', '[Say here what happened or what you will change.]'];
// Cada frase en castellano, gallego e inglés
const TEMAS = [
  { bien: /\bric[oa]s?\b|riquisim|delicios|exquisit|espectacular|buenisim|excelente|boisim|delicious|amazing|great food|tasty/, mal: /\bfri[oa]s?\b|\bcrud[oa]|\bsos[oa]|salad[oa]|insipid|\bcold\b|undercooked|bland/,
    siBien: ['Se lo contamos a cocina, que se alegrará mucho.', 'Contámosllo á cociña, que se alegrará moito.', 'We will pass this on to the kitchen, they will be delighted.'], siMal: ['Sentimos que el plato no saliera como debía.', 'Sentimos que o prato non saíse como debía.', 'We are sorry the dish was not as it should have been.'] },
  { bien: /rapid[oa]|sin esperas|quick/, mal: /esperamos|esperando|tardaron|tardo|\blent[oa]|una hora|media hora|unha hora|waited|\bslow\b|long wait/,
    siBien: ['Nos alegra que el servicio fuera ágil.', 'Alégranos que o servizo fose áxil.', 'We are glad the service was quick.'], siMal: ['Sentimos la espera, y también que nadie os explicara el motivo.', 'Sentimos a espera, e tamén que ninguén vos explicase o motivo.', 'We are sorry about the wait, and that nobody explained the reason.'] },
  { bien: /amable|atent[oa]|simpatic|buen trato|bo trato|encantador|friendly|kind|attentive/, mal: /\bborde|maleducad|mala cara|antipatic|\brude\b|unfriendly/,
    siBien: ['El equipo de sala leerá tus palabras.', 'O equipo de sala lerá as túas palabras.', 'Our front of house team will read your kind words.'], siMal: ['Sentimos que el trato no fuera el que esperabas.', 'Sentimos que o trato non fose o que agardabas.', 'We are sorry the service was not what you expected.'] },
  { bien: /buen precio|calidad.precio|bo prezo|good value/, mal: /\bcar[oa]s?\b|precio alto|expensive|overpriced|cantidad|racion.*pequen/,
    siBien: ['Nos alegra que te pareciera bien de precio.', 'Alégranos que che parecese ben de prezo.', 'We are glad you found it good value.'], siMal: ['Entendemos lo que dices del precio y la cantidad.', 'Entendemos o que dis do prezo e da cantidade.', 'We understand your point about the price and portions.'] },
  { mal: /ruido|barullo|\bnois[ey]|\bloud\b/, siMal: ['Tomamos nota de lo del ruido en la sala.', 'Tomamos nota do ruído na sala.', 'We have noted your comment about the noise.'] },
  { bien: /vistas|terraza|paisaj|paisax|\bviews?\b/, siBien: ['Nos alegra que disfrutaras de las vistas.', 'Alégranos que gozases das vistas.', 'We are glad you enjoyed the views.'] }
];
