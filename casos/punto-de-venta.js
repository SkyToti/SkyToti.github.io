// El puesto de Mr. Beelector. Molde y claves: ../../MOLDE-CASO.md. Coordenadas = fracciones del mundo; p = avance 0 → 1.
(window.CASOS = window.CASOS || {})["punto-de-venta"] = {
    titulo: "Mr. Beelector", sub: { es: "La caja de mi puesto de libros, en Rust para el iPad", en: "The till of my book stall, rewritten in Rust for the iPad" },
    alto: 1400,                                                    // svh del recorrido fijo
    mundo: { ar: 1350 / 2400, foto: "img/puesto/k1.webp", borroso: "img/puesto/k1-borroso.webp" },
    noche: { foto: "img/puesto/k2.webp", fondo: "img/puesto/k2-borroso.webp", cortina: { rect: [0.26, 0.41, 0.74, 0.78], desde: 0.77, hasta: 0.815, cuadros: 6 }, resto: [0.81, 0.845] },
    objeto: "colmena",                                             // donde aterriza lo que cae de la repisa
    letrero: [0.5, 0.805],                                         // dónde se clava el título (frente del mostrador)
    // cámara [p, cx, cy, z]: horizontal deja la derecha libre para el papel; vertical lo deja arriba. «I» = la pantalla al 97 % del ancho
    camara: { cerca: 2.75,
      H: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1.02], [0.16, 0.5, 0.64, 1.6], [0.25, 0.63, 0.62, 2.75], [0.31, 0.63, 0.62, 2.75],
        [0.35, 0.56, 0.66, 1.8], [0.47, 0.56, 0.66, 1.8], [0.51, 0.63, 0.62, 2.75], [0.61, 0.63, 0.62, 2.75], [0.645, 0.58, 0.64, 1.9],
        [0.7, 0.58, 0.64, 1.9], [0.75, 0.55, 0.6, 1], [1, 0.55, 0.6, 1]],
      V: [[0, 0.5, 0.62, 1], [0.03, 0.5, 0.62, 1], [0.08, 0.17, 0.68, 1.05], [0.13, 0.17, 0.68, 1.05], [0.19, 0.4, 0.64, 1.08],
        [0.25, 0.585, 0.6, "I"], [0.31, 0.585, 0.6, "I"], [0.35, 0.45, 0.62, 1], [0.375, 0.45, 0.62, 1], [0.39, 0.566, 0.6, 1.06], [0.435, 0.566, 0.6, 1.06],
        [0.45, 0.44, 0.62, 1], [0.5, 0.44, 0.62, 1], [0.52, 0.585, 0.6, "I"], [0.61, 0.585, 0.6, "I"], [0.635, 0.45, 0.62, 1], [0.675, 0.45, 0.62, 1],
        [0.7, 0.585, 0.6, "I"], [0.72, 0.585, 0.6, "I"], [0.76, 0.5, 0.44, 1.15], [1, 0.5, 0.44, 1.15]] },
    // la prueba real: va dentro del cristal de una pieza (esquinas medidas en el marco), completa y sin estirar
    pantalla: { pieza: "ipad", cristal: [[0.1197, 0.086], [0.9011, 0.0537], [0.9547, 0.72], [0.1667, 0.7901]],
      video: { src: "img/caso/pdv/venta.mp4", poster: "img/caso/pdv/venta.jpg", aria: { es: "Una venta completa en la caja: buscar, agregar, cobrar y el recibo", en: "A full sale at the till: search, add, charge and the receipt" } },
      estados: [[0, 0.49, "video"],
        [0.49, 0.615, "img/caso/pdv/3-por-revisar.webp", { es: "La pantalla «Por revisar»: el libro leído por la IA espera la aprobación de una persona", en: "The “To review” screen: the book read by the AI waits for a person to approve it" }],
        [0.615, 1, "img/caso/pdv/4-en-venta.webp", { es: "La pantalla Vender con el libro ya aprobado", en: "The Sell screen with the book already approved" }]],
      marca: { src: "img/puesto/marca.webp", ve: [0.555 + 0.035 * 2 / 6, 0.615] } },
    // piezas, de atrás hacia adelante. ve: rangos en que se ve (sin ve, siempre)
    piezas: [
      { id: "haku", pz: [0.085, 0.86, 0.14, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.07, despiertaV: 0.075, duerme: 0.74 } },
      { id: "caja-tapa", src: "img/puesto/caja-tapa.webp", pz: [0.1020833, 0.9703704, 0.1458333, 262 / 350] },   // el frente de la caja tapa la orilla de abajo del gato
      { id: "caja", src: "img/puesto/caja.webp", pz: [0.8, 0.935, 0.085, 723 / 1000] },
      { id: "colmena", src: "img/puesto/colmena.webp", pz: [0.333, 0.772, 0.112, 885 / 900], ve: [[0, 0.765]] },
      { id: "ipad", src: "img/puesto/ipad.webp", pz: [0.585, 0.772, 0.215, 1180 / 1400], ve: [[0, 0.38], [0.44, 0.755]] },
      { id: "libro", src: "img/puesto/libro.webp", pz: [0.433, 0.776, 0.045, 911 / 600], ve: [[0.34, 0.38], [0.44, 0.46], [0.505, 0.745]],
        viajes: [{ desde: 0.34, hasta: 0.375, cuadros: 8, de: [0.8, 0.86], arco: 0.3, giro: 270 },                     // de la caja al mostrador
                 { desde: 0.635, hasta: 0.685, cuadros: 8, a: [0.462, 0.648], arco: 0.06, balanceo: -24, escala: 0.5 }] }, // al estante
      { id: "foto", src: "img/puesto/foto.webp", tarde: true, pz: [0.566, 0.792, 0.22, 1185 / 1102], ve: [[0.38, 0.44]],
        destellos: { centro: [0.5, 0.44], ancho: 0.18, en: [0.4, 0.42] } },                                           // dos fotos
      { id: "lee", src: "img/puesto/abeja-lee.webp", tarde: true, pz: [0.432, 0.784, 0.075, 793 / 900], ve: [[0.46, 0.505]] },
      { id: "sello", src: "img/puesto/sello-solo.webp", tarde: true, oculta: true, pz: [0.642, 0.578, 0.06, 660 / 545],
        golpe: { desde: 0.555, hasta: 0.59, cuadros: [[-60, 1], [-30, 1], [0, 0.95], [0, 0.95], [-25, 1], [-70, 1]] } },
    ],
    // el que vuela: sale de la colmena, despierta a Haku, se posa en el iPad, va al libro, lo lee y vuelve a casa
    volador: { src: "img/abeja.webp", ancho: 0.05, oculto: [[0.46, 0.505], [0.535, 1]],
      ruta: [[0, 0.36, 0.5], [0.09, 0.15, 0.6], [0.13, 0.2, 0.5], [0.2, 0.45, 0.42], [0.26, 0.696, 0.5], [0.44, 0.696, 0.5],
        [0.46, 0.45, 0.62], [0.505, 0.45, 0.62], [0.53, 0.33, 0.56], [1, 0.33, 0.56]] },
    // cada papel: [desde, hasta, título, texto, cifras]
    tickets: [
      [0.2, 0.31, { es: "Una venta, completa", en: "One sale, start to finish" }, { es: "Busco el libro, lo agrego, cobro y sale el recibo. Así se ve en el iPad del puesto.", en: "I look up the book, add it, charge and the receipt comes out. This is how it looks on the stall’s iPad." }, [[{ es: "De abrir a buscar", en: "From open to search" }, "61 ms"], [{ es: "Pesa la app, comprimida", en: "App size, compressed" }, "272 KB"]]],
      [0.35, 0.44, { es: "1 · Dos fotos", en: "1 · Two photos" }, { es: "Llega un libro y le tomo dos fotos con el iPad. Si no hay internet, esperan en una cola y se suben solas después.", en: "A book arrives and I take two photos with the iPad. With no internet they wait in a queue and upload on their own later." }],
      [0.44, 0.52, { es: "2 · La IA lo lee", en: "2 · The AI reads it" }, { es: "Claude Haiku lee título, autores, editorial, ISBN y categoría. Si duda de algo importante, Claude Sonnet lo vuelve a leer.", en: "Claude Haiku reads the title, authors, publisher, ISBN and category. If it doubts something important, Claude Sonnet reads it again." }],
      [0.52, 0.615, { es: "3 · Yo decido", en: "3 · I decide" }, { es: "El libro espera en «Por revisar» hasta que una persona lo aprueba. La IA propone; nada entra al inventario sin que alguien lo vea.", en: "The book waits in “To review” until a person approves it. The AI proposes; nothing enters the inventory unseen." }],
      [0.615, 0.72, { es: "4 · A la venta", en: "4 · On sale" }, { es: "Aprobado, sale en Vender con la foto de su portada y se cobra como cualquier otro.", en: "Once approved it shows up in Sell with its cover photo and is charged like any other book." }],
      [0.78, 0.93, { es: "La prueba", en: "The proof" }, { es: "Antes de confiarle mi puesto pedí que lo atacaran: desde fuera y desde dentro. El precio y el total de cada venta los decide el servidor, no el iPad.", en: "Before trusting it with my stall I had it attacked, from outside and from inside. The server sets the price and total of every sale, not the iPad." }, [[{ es: "Ataques rechazados", en: "Attacks rejected" }, "+80"], [{ es: "Pruebas automáticas", en: "Automated tests" }, "92"]]],
    ],
    notas: [
      [{ es: "Qué es", en: "What it is" }, { es: "La caja de Mr. Beelector, mi puesto de libros en el Callejón del Libro, en el centro de Cuernavaca. Cobra, lleva el inventario y saca los reportes. Está reescrita en Rust para el iPad desde el que vendo.", en: "The till of Mr. Beelector, my book stall in the Callejón del Libro, in downtown Cuernavaca. It takes payments, keeps the inventory and produces the reports. It is rewritten in Rust for the iPad I sell from." }],
      [{ es: "Para quién", en: "Who it is for" }, { es: "Para mí: yo atiendo el puesto y yo lo administro. En la calle la regla es una sola, no hacer esperar a nadie. Si se va el internet sigue vendiendo, y sube las ventas después sin duplicarlas.", en: "For me: I run the stall and I manage it. On the street there is one rule, never keep anyone waiting. If the internet drops it keeps selling, and uploads the sales later without duplicating them." }],
      [{ es: "Mi papel", en: "My role" }, { es: "Fui el cliente, el usuario y quien lo dirigió. Decidí las pantallas y las reglas, dirigí a los agentes de IA que escribieron el código y aprobé el diseño viéndolo funcionar, no en maquetas.", en: "I was the client, the user and the one who directed it. I decided the screens and the rules, directed the AI agents that wrote the code and approved the design by watching it work, not from mock-ups." }],
      [{ es: "Tecnología", en: "Technology" }, { es: "Rust, Leptos y WebAssembly para la app; Supabase (PostgreSQL) para los datos y las reglas de acceso; Claude Haiku y Claude Sonnet para leer los libros. Se instala como app en el iPad.", en: "Rust, Leptos and WebAssembly for the app; Supabase (PostgreSQL) for the data and the access rules; Claude Haiku and Claude Sonnet to read the books. It installs as an app on the iPad." }],
    ],
  };
