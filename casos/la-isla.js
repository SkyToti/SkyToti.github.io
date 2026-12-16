// La isla: mi escritorio de Linux como una isla de fieltro en un mar de papel. Molde y claves: ../../MOLDE-CASO.md.
// Coordenadas = fracciones del mundo; p = avance 0 → 1.
// Historia: el barco de papel rodea la isla y despierta a Haku; el monitor (la barra) enseña sus paneles; detrás brota y gira
// el engrane (el motor en Rust); la balanza pesa lo que entra; al final el barco atraca junto al frasco y el faro se enciende.
(window.CASOS = window.CASOS || {})["la-isla"] = {
  titulo: { es: "La Isla", en: "La Isla" },
  sub: { es: "La barra y los paneles de mi escritorio de Linux, rápidos, ligeros y con identidad propia", en: "The bar and panels of my Linux desktop: fast, light and with an identity of their own" },
  alto: 1300,
  mundo: { ar: 1350 / 2400, foto: "img/la-isla/k1.webp", borroso: "img/la-isla/k1-borroso.webp" },
  objeto: "frasco",
  letrero: [0.5, 0.92],
  // «I» = el monitor llenando la ventana (en horizontal, «cerca»; deja la derecha libre para el papel)
  camara: { cerca: 3.65,
    H: [[0, 0.5, 0.56, 1], [0.03, 0.5, 0.56, 1.02], [0.09, 0.36, 0.7, 1.4], [0.13, 0.36, 0.7, 1.4],
      [0.17, 0.4927, 0.6057, "I"], [0.35, 0.4927, 0.6057, "I"],
      [0.39, 0.447, 0.6, 2.2], [0.47, 0.447, 0.6, 2.2],
      [0.505, 0.69, 0.7, 2.5], [0.61, 0.69, 0.7, 2.5],
      [0.65, 0.4927, 0.6057, "I"], [0.8, 0.4927, 0.6057, "I"],
      [0.84, 0.5, 0.55, 1.12], [1, 0.5, 0.55, 1.12]],
    V: [[0, 0.48, 0.62, 1], [0.03, 0.48, 0.62, 1], [0.08, 0.29, 0.64, 1.05], [0.13, 0.29, 0.64, 1.05],
      [0.17, 0.47, 0.56, "I"], [0.35, 0.47, 0.56, "I"],
      [0.39, 0.34, 0.47, 1.25], [0.47, 0.34, 0.47, 1.25],
      [0.505, 0.655, 0.554, 1.25], [0.61, 0.655, 0.554, 1.25],
      [0.65, 0.47, 0.56, "I"], [0.8, 0.47, 0.56, "I"],
      [0.84, 0.77, 0.5, 1.05], [1, 0.77, 0.5, 1.05]] },
  // la prueba real: la barra y sus paneles grabados en mi escritorio, dentro del cristal del monitor
  pantalla: { pieza: "monitor", tam: [1280, 720], cristal: [[0.0809, 0.0889], [0.9159, 0.0903], [0.9176, 0.647], [0.0832, 0.6432]],
    estados: [
      [0, 0.5, "img/la-isla/paneles.mp4", { es: "La isla se transforma: de reposo al panel de Control, al de Hoy con su calendario y de vuelta", en: "The island transforms: from idle to the Control panel, to Today with its calendar, and back" }],
      [0.5, 0.72, "img/la-isla/menu.mp4", { es: "El menú de clic derecho del escritorio y la guía de atajos en uso", en: "The desktop right-click menu and the shortcut guide in use" }],
      [0.72, 1, "img/la-isla/control-cerca.webp", { es: "Acercamiento a la captura real del panel de Control: interruptores, sonido y las cifras del sistema que sirve el motor en Rust", en: "Close-up of the real Control panel capture: toggles, sound and the system figures served by the Rust engine" }]] },
  piezas: [
    // el motor: brota detrás del monitor y gira cada vez que se habla de él
    { id: "engrane", src: "img/la-isla/engrane.webp", tarde: true, pz: [0.385, 0.665, 0.07, 476 / 480], origen: "50% 50%",
      brota: { desde: 0.375, hasta: 0.395, cuadros: 5 },
      giros: [{ desde: 0.4, hasta: 0.48, cuadros: 12, de: 0, a: 144 }, { desde: 0.72, hasta: 0.8, cuadros: 12, a: 288 }, { desde: 0.86, hasta: 0.95, cuadros: 12, a: 432 }] },
    { id: "monitor", src: "img/comun/monitor.webp", pz: [0.47, 0.75, 0.16, 0.925] },
    { id: "haku", pz: [0.295, 0.762, 0.1, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.075, despiertaV: 0.08, duerme: 0.9 } },
    { id: "tapa-haku", src: "img/la-isla/tapa-haku.webp", pz: [0.2950, 0.7820, 0.1200, 68 / 288],
      destellos: { centro: [0.882, 0.348], ancho: 0.07, durante: [[0.82, 1]] } },                                   // el faro se enciende al final
    // lo ligero: la balanza brota junto al muelle y oscila con la pluma
    { id: "balanza", src: "img/la-isla/balanza.webp", tarde: true, pz: [0.6, 0.735, 0.07, 434 / 480],
      brota: { desde: 0.536, hasta: 0.552, cuadros: 4 },
      giros: [{ desde: 0.556, hasta: 0.568, cuadros: 3, de: 0, a: -5 }, { desde: 0.568, hasta: 0.58, cuadros: 3, a: 4 }, { desde: 0.58, hasta: 0.592, cuadros: 3, a: -2 }, { desde: 0.592, hasta: 0.6, cuadros: 2, a: 0 }] },
    // la pluma: baja meciéndose y, donde cae, la balanza se levanta a pesarla
    { id: "pluma", src: "img/la-isla/pluma.webp", tarde: true, pz: [0.578, 0.7, 0.027, 69 / 160], ve: [[0.5, 0.536]],
      viajes: [{ desde: 0.5, hasta: 0.518, cuadros: 5, de: [0.645, 0.53], a: [0.59, 0.615], arco: -0.01, balanceo: 24 }, { desde: 0.518, hasta: 0.536, cuadros: 5, a: [0.578, 0.7], arco: -0.01, balanceo: -18 }] },
    { id: "frasco", src: "img/cuarto/P07.webp", pz: [0.715, 0.735, 0.07, 481 / 720],
      destellos: { centro: [0.71, 0.69], ancho: 0.09, en: [0.865, 0.875] } },
  ],
  // el barco de papel: rodea la isla por delante, pasa junto a Haku (lo despierta) y al final atraca junto al muelle
  volador: { src: "img/la-isla/barco.webp", ancho: 0.06, ar: 336 / 420, aleteo: 0, bamboleo: 0.004,
    ruta: [[0, 0.05, 0.89], [0.08, 0.28, 0.835], [0.16, 0.5, 0.88], [0.3, 0.8, 0.9], [0.45, 0.93, 0.84], [0.6, 0.86, 0.8], [0.7, 0.9, 0.86], [0.86, 0.835, 0.8], [1, 0.835, 0.8]] },
  tickets: [
    [0.04, 0.14, { es: "Mi isla", en: "My island" }, { es: "La barra y los paneles del escritorio donde trabajo todos los días: transmisiones, servidores y webs.", en: "The bar and panels of the desktop I work on every day: streams, servers and websites." }],
    [0.17, 0.35, { es: "Se abre cuando lo pides", en: "There when you ask" }, { es: "Cada panel se crea al abrirse y se destruye al cerrarse. Así se ve en mi pantalla.", en: "Each panel is created when it opens and destroyed when it closes. This is how it looks on my screen." }],
    [0.39, 0.48, { es: "El motor, en Rust", en: "The engine, in Rust" }, { es: "Detrás corre un motor pequeño que vigila el procesador, la memoria y la red. La barra le pide lo que necesita por un canal local.", en: "Behind it runs a small engine that watches the processor, memory and network. The bar asks it for what it needs through a local channel." }, [[{ es: "Memoria del motor", en: "Engine memory" }, "1.8 MB"]]],
    [0.5, 0.62, { es: "Nada entra sin pesarse", en: "Nothing gets in unweighed" }, { es: "Escribí ocho principios con topes de memoria y reglas de animación. Una pieza queda terminada solo si cumple esos topes y yo confirmo que se siente bien.", en: "I wrote eight principles with memory limits and animation rules. A piece is only done once it meets those limits and I confirm it feels right." }],
    [0.65, 0.72, { es: "A un clic", en: "One click away" }, { es: "El clic derecho abre el menú del escritorio, y la guía de atajos se busca escribiendo.", en: "A right click opens the desktop menu, and you search the shortcut guide by typing." }],
    [0.72, 0.8, { es: "Las cifras, del motor", en: "Figures from the engine" }, { es: "El panel de Control enseña lo que el motor en Rust mide: procesador, temperatura, memoria y disco.", en: "The Control panel shows what the Rust engine measures: processor, temperature, memory and disk." }],
    [0.84, 0.97, { es: "La prueba", en: "The proof" }, { es: "Medido el 21 de noviembre de 2026: con todos los paneles usados se estaciona y no sigue creciendo con las horas. Si algo se traba, la barra regresa sola a la anterior.", en: "Measured on November 21, 2026: with every panel used it settles and does not keep growing over the hours. If something freezes, the bar goes back to the previous one on its own." },
      [[{ es: "Recién abierta", en: "Freshly opened" }, "~137 MB"], [{ es: "Con todos los paneles", en: "With every panel" }, "~173 MB"], [{ es: "Motor en Rust", en: "Rust engine" }, "1.8 MB"]], "abajo"],
  ],
  notas: [
    [{ es: "Qué es", en: "What it is" }, { es: "«La Isla» es la barra y el conjunto de paneles de mi escritorio de Linux. Detrás tiene un motor pequeño en Rust que vigila el sistema.", en: "“La Isla” is the bar and set of panels on my Linux desktop. Behind it is a small engine in Rust that watches the system." }],
    [{ es: "Para quién", en: "Who it is for" }, { es: "Para mí, como herramienta de trabajo diaria: transmisiones, servidores y webs. Es la prueba de que sé fijar reglas de rendimiento.", en: "For me, as a daily work tool: streams, servers and websites. It shows that I know how to set performance rules." }],
    [{ es: "Mi papel", en: "My role" }, { es: "Definí ocho principios por escrito, con topes de memoria y reglas de animación, y dirigí a la IA que programó las piezas. Una pieza solo se da por terminada si se mide contra esos topes y yo la uso y confirmo que se siente bien.", en: "I set out eight principles in writing, with memory limits and animation rules, and directed the AI that wrote the code for the pieces. A piece is only done once it is measured against those limits and I use it and confirm it feels right." }],
    [{ es: "Tecnología", en: "Technology" }, { es: "Quickshell con QML para lo que se ve, Rust para el motor, sobre Hyprland en Fedora 44.", en: "Quickshell with QML for what you see, Rust for the engine, on Hyprland in Fedora 44." }],
  ],
};
