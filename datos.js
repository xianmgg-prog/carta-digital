// Toda la carta está aquí. Para cambiar un precio o un plato, edita solo este archivo.
// Los textos van en [castellano, gallego, inglés].
window.CARTA = {
  restaurante: 'Sete Socalcos',

  reservas: {
    // Con un número (prefijo y sin espacios, p. ej. '34600111222'), la reserva se envía por WhatsApp.
    // Vacío: modo demo, no se envía nada.
    whatsapp: '',
    zona: 'Europe/Madrid',
    diasVista: 21,
    maxPersonas: 10,
    comida: ['13:30', '14:00', '14:30', '15:00'],
    cena: ['20:45', '21:15', '21:45', '22:15'],
    // De domingo (0) a sábado (6)
    diasComida: [0, 2, 3, 4, 5, 6],
    diasCena: [5, 6],
  },

  menus: [
    { id: 'menu-ladera', precio: 70, nombre: ['Menú Ladera', 'Menú Ladeira', 'Hillside menu'],
      pases: [['Bienvenida', 'Benvida', 'Welcome bite'], ['Aperitivo', 'Aperitivo', 'Appetiser'], ['Dos entrantes', 'Dous entrantes', 'Two starters'], ['Pescado', 'Peixe', 'Fish'], ['Carne', 'Carne', 'Meat'], ['Prepostre', 'Presobremesa', 'Pre-dessert'], ['Postre', 'Sobremesa', 'Dessert'], ['Petit fours', 'Petit fours', 'Petits fours']],
      maridajes: [{ id: 'ladera-vino', precio: 36, nombre: ['Maridaje con 7 vinos', 'Maridaxe con 7 viños', 'Pairing with 7 wines'] }, { id: 'ladera-sin', precio: 30, nombre: ['Maridaje sin alcohol, 6 bebidas', 'Maridaxe sen alcohol, 6 bebidas', 'Alcohol-free pairing, 6 drinks'] }] },
    { id: 'menu-cumbre', precio: 85, nombre: ['Menú Cumbre', 'Menú Cume', 'Summit menu'],
      pases: [['Bienvenida', 'Benvida', 'Welcome bite'], ['Aperitivo', 'Aperitivo', 'Appetiser'], ['Snacks', 'Petiscos', 'Snacks'], ['Tres entrantes', 'Tres entrantes', 'Three starters'], ['Pescado', 'Peixe', 'Fish'], ['Carne', 'Carne', 'Meat'], ['Prepostre', 'Presobremesa', 'Pre-dessert'], ['Postre', 'Sobremesa', 'Dessert'], ['Petit fours', 'Petit fours', 'Petits fours']],
      maridajes: [{ id: 'cumbre-vino', precio: 42, nombre: ['Maridaje con 9 vinos', 'Maridaxe con 9 viños', 'Pairing with 9 wines'] }, { id: 'cumbre-sin', precio: 36, nombre: ['Maridaje sin alcohol, 8 bebidas', 'Maridaxe sen alcohol, 8 bebidas', 'Alcohol-free pairing, 8 drinks'] }] },
  ],

  // gusto: 'mar' o 'tierra' (lo usa «¿Qué pedimos?»). uds: piezas por ración. para: personas.
  platos: {
    empezar: [
      { id: 'caballa', precio: 18, gusto: 'mar', vino: 'cupos-b', nombre: ['Caballa a la llama', 'Xarda á chama', 'Flame-seared mackerel'], detalle: ['Cebolla caramelizada y crema de zanahoria escabechada', 'Cebola caramelizada e crema de cenoria en escabeche', 'Caramelised onion and pickled carrot cream'] },
      { id: 'empanadillas', precio: 16, uds: 6, gusto: 'tierra', vino: 'cupos-t', nombre: ['Empanadillas de costilla de vaca', 'Empanadiñas de costela de vaca', 'Beef rib turnovers'], detalle: ['Salsa de tamarindo y pipas', 'Salsa de tamarindo e pebidas', 'Tamarind sauce and sunflower seeds'] },
      { id: 'croquetas', precio: 15, uds: 12, gusto: 'tierra', vino: 'casal-b', nombre: ['Croquetas de cecina', 'Croquetas de cecina', 'Cured beef croquettes'], detalle: ['Vaca gallega y chips vegetales', 'Vaca galega e chips vexetais', 'Galician beef and vegetable crisps'] },
      { id: 'tosta', precio: 20, uds: 2, gusto: 'mar', vino: 'misenhora', nombre: ['Tosta de vieira', 'Tosta de vieira', 'Scallop toast'], detalle: ['Focaccia, vieira gallega marinada y sofrito', 'Focaccia, vieira galega mariñada e rustrido', 'Focaccia, marinated Galician scallop and sofrito'] },
      { id: 'brioche', precio: 17, uds: 4, gusto: 'tierra', vino: 'cupos-t', nombre: ['Brioche de ternera pibil', 'Brioche de tenreira pibil', 'Pibil beef brioche'], detalle: ['Relleno de ternera gallega', 'Recheo de tenreira galega', 'Filled with Galician beef'] },
      { id: 'alubias', precio: 19, gusto: 'mar', vino: 'pepe', nombre: ['Alubias de Lourenzá', 'Fabas de Lourenzá', 'Lourenzá beans'], detalle: ['Caldo de pescados de roca y salmonete', 'Caldo de peixes de rocha e salmonete', 'Rockfish broth and red mullet'] },
      { id: 'tortilla', precio: 39, gusto: 'mar', vino: 'misenhora', nombre: ['Tortilla abierta de bogavante', 'Tortilla aberta de lumbrigante', 'Open lobster omelette'], detalle: ['Salsa de su cabeza y setas de temporada', 'Salsa da súa cabeza e cogomelos de tempada', 'Lobster head sauce and seasonal mushrooms'] },
      { id: 'ravioli', precio: 17, gusto: 'tierra', vino: 'casal-t', nombre: ['Ravioli de gallo de corral', 'Ravioli de galo de curral', 'Free-range rooster ravioli'], detalle: ['Con su propio jugo', 'Co seu propio zume', 'In its own jus'] },
      { id: 'bonito', precio: 17, gusto: 'mar', vino: 'clodio', nombre: ['Bonito atlántico', 'Bonito atlántico', 'Atlantic bonito'], detalle: ['Caldo tostado, mahonesa de kimchi, algas y cherry semiseco', 'Caldo torrado, maionesa de kimchi, algas e cherry semiseco', 'Toasted broth, kimchi mayonnaise, seaweed and semi-dried cherry tomato'] },
      { id: 'albondigas', precio: 18, gusto: 'tierra', vino: 'casal-t', nombre: ['Albóndigas de ciervo', 'Albóndegas de cervo', 'Venison meatballs'], detalle: ['Crema de queso do Cebreiro y picada de lechuga', 'Crema de queixo do Cebreiro e picada de leituga', 'Cebreiro cheese cream and chopped lettuce'] },
    ],
    agua: [
      { id: 'rape', precio: 35, gusto: 'mar', vino: 'loureiros', nombre: ['Rape asado', 'Peixe sapo asado', 'Roast monkfish'], detalle: ['Jugo de nécoras, milhojas de patata y puerro confitado con curry', 'Zume de nécoras, milfollas de pataca e porro confitado con curry', 'Velvet crab jus, potato mille-feuille and confit leek with curry'] },
      { id: 'bacalao', precio: 36, gusto: 'mar', vino: 'pepe', nombre: ['Bacalao confitado', 'Bacallau confitado', 'Confit cod'], detalle: ['Jugo de cebolla tostada, zanahoria y crema de chirivía', 'Zume de cebola torrada, cenoria e crema de chirivía', 'Toasted onion jus, carrot and parsnip cream'] },
      { id: 'arrozgamba', precio: 56, para: 2, gusto: 'mar', vino: 'loureiros', nombre: ['Arroz de gamba roja', 'Arroz de gamba vermella', 'Red prawn rice'], detalle: ['Carpaccio de gamba y emulsión de sus cabezas', 'Carpaccio de gamba e emulsión das súas cabezas', 'Prawn carpaccio and an emulsion of the heads'] },
      { id: 'pescado', precio: null, gusto: 'mar', vino: 'casal-b', nombre: ['Pescado del día', 'Peixe do día', 'Catch of the day'], detalle: ['Lo que haya entrado hoy. Pregunta en sala', 'O que entrase hoxe. Pregunta en sala', 'Whatever came in today. Ask your waiter'] },
    ],
    tierra: [
      { id: 'pichon', precio: 35, gusto: 'tierra', vino: 'isabel', nombre: ['Pichón en dos cocciones', 'Pombiño en dúas coccións', 'Pigeon cooked two ways'], detalle: ['Setas de temporada y trufa', 'Cogomelos de tempada e trufa', 'Seasonal mushrooms and truffle'] },
      { id: 'lomo', precio: 34, gusto: 'tierra', vino: 'isabel', nombre: ['Lomo bajo de vaca', 'Lombo baixo de vaca', 'Beef striploin'], detalle: ['Crema de castañas y verduras de temporada', 'Crema de castañas e verduras de tempada', 'Chestnut cream and seasonal vegetables'] },
      { id: 'costilla', precio: 27, gusto: 'tierra', vino: 'casal-t', nombre: ['Costilla de vaca a la brasa', 'Costela de vaca á brasa', 'Chargrilled beef rib'], detalle: ['Crema de manzana ácida e hinojo', 'Crema de mazá ácida e fiúncho', 'Tart apple cream and fennel'] },
      { id: 'jabali', precio: 24, gusto: 'tierra', vino: 'boas', nombre: ['Lomo de jabalí', 'Lombo de xabaril', 'Wild boar loin'], detalle: ['Crema de batata, escarola y vinagreta de frutos rojos', 'Crema de batata, escarola e vinagreta de froitos vermellos', 'Sweet potato cream, endive and red berry vinaigrette'] },
      { id: 'cerdo', precio: 24, gusto: 'tierra', vino: 'cupos-t', nombre: ['Cerdo celta glaseado', 'Porco celta glaseado', 'Glazed Celta pork'], detalle: ['Cogollo a la parrilla y compota de piña', 'Cogolo á grella e compota de piña', 'Grilled baby lettuce and pineapple compote'] },
      { id: 'arrozgallo', precio: 44, para: 2, gusto: 'tierra', vino: 'casal-t', nombre: ['Arroz de gallo celta', 'Arroz de galo celta', 'Celta rooster rice'], detalle: ['Con su muslo guisado', 'Co seu zanco guisado', 'With its braised leg'] },
    ],
    postres: [
      { id: 'flan', precio: 9, vino: 'tawny', nombre: ['Flan de castañas', 'Flan de castañas', 'Chestnut crème caramel'], detalle: ['Gel de café, pera confitada y helado de cítricos', 'Xel de café, pera confitada e xeado de cítricos', 'Coffee gel, confit pear and citrus ice cream'] },
      { id: 'esponjoso', precio: 9, vino: 'doce', nombre: ['Esponjoso de cítricos', 'Esponxoso de cítricos', 'Citrus sponge'], detalle: ['Caramelizado, con crema de hierbaluisa y tartar de frutas', 'Caramelizado, con crema de herba luísa e tártaro de froitas', 'Caramelised, with lemon verbena cream and fruit tartare'] },
      { id: 'chocolate', precio: 9, vino: 'lbv', nombre: ['Cremoso de chocolate con leche', 'Cremoso de chocolate con leite', 'Milk chocolate crémeux'], detalle: ['Frambuesa, chocolate blanco y sopa fría de chocolate negro con pimienta de Sichuan', 'Framboesa, chocolate branco e sopa fría de chocolate negro con pementa de Sichuan', 'Raspberry, white chocolate and cold dark chocolate soup with Sichuan pepper'] },
      { id: 'gelee', precio: 9, vino: 'reboreda', nombre: ['Gelée de mosto de treixadura', 'Xelea de mosto de treixadura', 'Treixadura grape must gelée'], detalle: ['Manzana Granny Smith, sopa de sidra y helado de caramelo con maracuyá', 'Mazá Granny Smith, sopa de sidra e xeado de caramelo con maracuxá', 'Granny Smith apple, cider soup and caramel passion fruit ice cream'] },
      { id: 'torrija', precio: 9, vino: 'doce', nombre: ['Torrija de brioche', 'Torrada de brioche', 'Brioche torrija'], detalle: ['Toffee de fruta de la pasión y helado de vino tinto', 'Toffee de froita da paixón e xeado de viño tinto', 'Passion fruit toffee and red wine ice cream'] },
      { id: 'quesos', precio: 15, vino: 'reboreda', nombre: ['Quesos artesanos gallegos', 'Queixos artesáns galegos', 'Galician artisan cheeses'], detalle: ['Degustación de seis variedades', 'Degustación de seis variedades', 'A tasting of six varieties'] },
    ],
  },

  vinos: [
    { titulo: ['Blancos del Ribeiro', 'Brancos do Ribeiro', 'Ribeiro whites'], tipo: 'blanco', lista: [
      { id: 'cupos-b', precio: 19, nombre: '7 Cupos 2024', uva: 'Treixadura, godello, albariño' },
      { id: 'casal-b', precio: 23, nombre: 'Casal de Armán 2025', uva: 'Treixadura, godello, albariño' },
      { id: 'clodio', precio: 29, nombre: 'San Clodio 2024', uva: '' },
      { id: 'vilerma', precio: 30, nombre: 'A Vilerma 2024', uva: '' },
      { id: 'pepe', precio: 33, nombre: 'Pepe Carrasca 2024', uva: 'Treixadura' },
      { id: 'tino', precio: 39, nombre: 'Tino 2024', uva: 'Treixadura' },
      { id: 'loureiros', precio: 42, nombre: 'Finca Os Loureiros 2023', uva: 'Treixadura' },
      { id: 'misenhora', precio: 42, nombre: 'Finca Misenhora 2024', uva: 'Treixadura, godello, albariño' } ] },
    { titulo: ['Tintos del Ribeiro', 'Tintos do Ribeiro', 'Ribeiro reds'], tipo: 'tinto', lista: [
      { id: 'cupos-t', precio: 19, nombre: '7 Cupos tinto 2024', uva: 'Brancellao, sousón, caíño' },
      { id: 'casal-t', precio: 23, nombre: 'Casal de Armán tinto 2025', uva: 'Brancellao, sousón, caíño' },
      { id: 'isabel', precio: 42, nombre: 'Finca Isabel Millán 2022', uva: 'Brancellao, caíño, ferrol' },
      { id: 'boas', precio: 43, nombre: 'Boas Vides 2022', uva: '' },
      { id: 'pasas', precio: 60, nombre: 'A Torna dos Pasás Escolma 2021', uva: '' } ] },
    { titulo: ['Dulces, por copa', 'Doces, por copa', 'Sweet wines, by the glass'], tipo: 'dulce', copa: true, lista: [
      { id: 'tawny', precio: 6, nombre: 'Kopke Tawny 10 años', uva: 'Porto' },
      { id: 'lbv', precio: 6, nombre: 'Niepoort LBV 2021', uva: 'Porto' },
      { id: 'sauternes', precio: 6, nombre: 'Sauternes 2014', uva: 'Sémillon, sauvignon' },
      { id: 'doce', precio: 7, nombre: 'Armán Doce', uva: 'Moscatel' },
      { id: 'tokaji', precio: 10, nombre: 'Tokaji Aszú 5 puttonyos 2017', uva: 'Furmint' },
      { id: 'reboreda', precio: 15, nombre: 'Alma de Reboreda 2011', uva: 'Treixadura' } ] },
  ],
};
