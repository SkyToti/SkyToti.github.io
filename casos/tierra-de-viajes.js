// La agencia: del sitio de una agencia de viajes al itinerario privado de cada viajero. Molde y claves: ../../MOLDE-CASO.md.
// Coordenadas = fracciones del mundo; p = avance 0 → 1. Dos pruebas: «I» = el monitor, «I1» = el teléfono.
(window.CASOS = window.CASOS || {})["tierra-de-viajes"] = (() => {
  const IH = [0.486, 0.567, "I"], IV = [0.47, 0.46, "I"];          // el monitor llenando la ventana (horizontal / vertical)
  const TH = [0.683, 0.6485, "I1"], TV = [0.669, 0.616, "I1"];     // el teléfono llenando la ventana por alto
  const k = (p, v) => [p, ...v];
  const L = "img/tierra-de-viajes/";
  return {
  titulo: { es: "Tierra de Viajes", en: "Tierra de Viajes" },
  sub: { es: "El sitio de una agencia y la página privada del itinerario de cada viajero", en: "An agency’s website and each traveler’s private itinerary page" },
  alto: 1450,
  mundo: { ar: 1350 / 2400, foto: L + "k1.webp", borroso: L + "k1-borroso.webp" },
  objeto: "globo",
  letrero: [0.5, 0.8],
  camara: { cerca: 3.35,
    H: [[0, 0.5, 0.56, 1], [0.03, 0.5, 0.56, 1.02], [0.075, 0.33, 0.5, 1.4], [0.12, 0.45, 0.42, 1.5], k(0.16, IH), k(0.275, IH),
      [0.305, 0.7, 0.58, 1.8], [0.38, 0.7, 0.58, 1.8], k(0.41, IH), k(0.52, IH),
      [0.545, 0.71, 0.66, 2.6], [0.61, 0.71, 0.66, 2.6], k(0.635, TH), k(0.75, TH),
      [0.775, 0.45, 0.42, 1.9], [0.87, 0.45, 0.42, 1.9], [0.92, 0.45, 0.6, 1.12], [1, 0.45, 0.6, 1.12]],
    V: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1], [0.075, 0.16, 0.55, 1.05], [0.12, 0.4, 0.42, 1.05], k(0.16, IV), k(0.275, IV),
      [0.305, 0.75, 0.58, 1.2], [0.38, 0.75, 0.58, 1.2], k(0.41, IV), k(0.52, IV),
      [0.545, 0.72, 0.64, 1.15], [0.61, 0.72, 0.64, 1.15], k(0.635, TV), k(0.75, TV),
      [0.775, 0.43, 0.46, 1.08], [0.87, 0.43, 0.46, 1.08], [0.92, 0.705, 0.62, 1], [1, 0.705, 0.62, 1]] },
  pantallas: [
    { pieza: "monitor", tam: [1280, 788], cristal: [[0.0809, 0.0889], [0.9159, 0.0903], [0.9176, 0.647], [0.0832, 0.6432]],
      estados: [
        [0, 0.33, "img/caso/tierra-de-viajes/portada.webp", { es: "Portada del sitio de la agencia de viajes", en: "Home page of the travel agency site" }],
        [0.33, 1.01, "img/caso/tierra-de-viajes/itinerario.webp", { es: "Página privada de itinerario de un viajero, con datos de ejemplo", en: "A traveler’s private itinerary page, with sample data" }]] },
    { pieza: "telefono", tam: [540, 1168], cristal: [[0.2541, 0.036], [0.8586, 0.0343], [0.8617, 0.896], [0.255, 0.8984]],
      estados: [[0, 1.01, "img/caso/tierra-de-viajes/itinerario-celular.webp", { es: "La página de itinerario en un celular, con un viaje de ejemplo", en: "The itinerary page on a phone, with a sample trip" }]] },
  ],
  piezas: [
    { id: "haku", pz: [0.124, 0.622, 0.14, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.07, despiertaV: 0.07, duerme: 0.935 } },
    { id: "tapa-haku", src: L + "tapa-haku.webp", pz: [0.1240, 0.6350, 0.1880, 66 / 451] },
    // el alfiler: sale del globo y se clava en Italia (el viaje de ejemplo es Toscana y Roma)
    { id: "alfiler", src: L + "alfiler.webp", tarde: true, pz: [0.5219, 0.362, 0.022, 203 / 160], ve: [[0.775, 1]],
      viajes: [{ desde: 0.775, hasta: 0.81, cuadros: 8, de: [0.28, 0.6], arco: 0.16, giro: 360 }],
      destellos: { centro: [0.514, 0.352], ancho: 0.06, en: [0.815, 0.83] } },
    { id: "globo", src: "img/cuarto/P09.webp", pz: [0.27, 0.75, 0.095, 720 / 631] },
    { id: "monitor", src: "img/comun/monitor.webp", pz: [0.47, 0.745, 0.19, 0.925] },
    { id: "telefono", src: "img/comun/telefono.webp", pz: [0.665, 0.745, 0.068, 1.4982] },
    // el boleto sale del sobre (brota detrás de él) y viaja al pie del teléfono
    { id: "boleto", src: L + "boleto.webp", tarde: true, pz: [0.722, 0.768, 0.04, 390 / 545], ve: [[0.545, 1]],
      brota: { desde: 0.548, hasta: 0.565, cuadros: 4 },
      viajes: [{ desde: 0.568, hasta: 0.598, cuadros: 7, de: [0.79, 0.703], arco: 0.07, balanceo: -24 }],
      destellos: { centro: [0.669, 0.65], ancho: 0.1, en: [0.602] } },   // (la pieza de una pantalla no lleva destello propio)
    { id: "sobre", src: L + "sobre.webp", tarde: true, pz: [0.775, 0.757, 0.065, 383 / 628], ve: [[0.31, 1]],
      viajes: [{ desde: 0.31, hasta: 0.336, cuadros: 6, de: [0.78, 0.6], balanceo: 22 }] },
  ],
  // el avión de papel: entra por la izquierda, pasa junto a Haku, sigue el hilo del mapa, rodea el globo aerostático,
  // deja caer el sobre en el escritorio y sale por la ventana
  volador: { src: L + "avion.webp", ancho: 0.06, ar: 332 / 606, miraDerecha: true, aleteo: 3, bamboleo: 0.004, oculto: [[0, 0.03], [0.375, 1]],
    ruta: [[0, -0.06, 0.46], [0.03, -0.06, 0.46], [0.07, 0.17, 0.49], [0.11, 0.38, 0.38], [0.15, 0.5, 0.3], [0.2, 0.62, 0.17],
      [0.25, 0.78, 0.26], [0.295, 0.8, 0.42], [0.31, 0.78, 0.55], [0.34, 0.84, 0.48], [0.375, 0.93, 0.33], [1, 0.93, 0.33]] },
  tickets: [
    [0.035, 0.145, { es: "Todo empieza en un anuncio", en: "It starts with an ad" }, { es: "Alguien ve un anuncio en Facebook o Instagram y llega a la página de la agencia.", en: "Someone sees an ad on Facebook or Instagram and lands on the agency’s page." }],
    [0.16, 0.285, { es: "La puerta de la agencia", en: "The agency’s front door" }, { es: "Es la página a la que llevan los anuncios. Hice el sitio de principio a fin.", en: "This is the page the ads lead to. I built the site from start to finish." }],
    [0.3, 0.395, { es: "La dueña arma el viaje", en: "The owner builds the trip" }, { es: "Entra a su panel de administración y ahí arma el itinerario de cada viaje.", en: "She logs in to her admin panel and builds each trip’s itinerary there." }],
    [0.41, 0.53, { es: "Una página para cada viajero", en: "A page for each traveler" }, { es: "Cada viajero recibe un enlace a su página privada. Esta es la real, abierta con un viaje de ejemplo.", en: "Each traveler gets a link to their private page. This is the real one, opened with a sample trip." }],
    [0.545, 0.76, { es: "En el bolsillo", en: "In their pocket" }, { es: "El mismo enlace se abre en el celular: su viaje y sus fechas, en una dirección propia.", en: "The same link opens on the phone: their trip and dates, at an address of their own." }],
    [0.775, 0.9, { es: "La prueba", en: "The proof" }, { es: "El sitio está en línea y se publica solo cada vez que cambia.", en: "The site is live, and it publishes itself every time it changes." },
      [[{ es: "Commits (cambios guardados)", en: "Commits (saved changes)" }, "21"], [{ es: "Servidor propio", en: "Own server" }, { es: "ninguno", en: "none" }], [{ es: "Hecho en", en: "Built in" }, { es: "jul–ago 2026", en: "Jul–Aug 2026" }]], "abajo"],   // 21: contados el 2026-12-15 en el repositorio público
  ],
  notas: [
    [{ es: "Qué es", en: "What it is" }, { es: "El sitio de una agencia de viajes. Incluye una página para los anuncios, un panel de administración y una página privada de itinerario para cada viajero.", en: "A travel agency’s website. It includes a page for the ads, an admin panel and a private itinerary page for each traveler." }],
    [{ es: "Para quién", en: "Who it is for" }, { es: "Para la dueña de la agencia, que arma los viajes y los comparte. Para cada viajero, que ve su itinerario en una dirección propia.", en: "For the agency owner, who puts the trips together and shares them. And for each traveler, who sees their itinerary at their own address." }],
    [{ es: "Mi papel", en: "My role" }, { es: "Hice el sitio de principio a fin, entre julio y agosto de 2026. Lo entregué con un manual de mantenimiento para que la agencia no dependa de mí.", en: "I built the site from start to finish, in July and August 2026. I delivered it with a maintenance manual so the agency doesn’t depend on me." }],
    [{ es: "Tecnología", en: "Technology" }, { es: "HTML, CSS, JavaScript, Supabase y GitHub Pages. Funciona sin servidor propio: se publica solo cada vez que cambia.", en: "HTML, CSS, JavaScript, Supabase and GitHub Pages. It runs without a server of its own: it publishes itself every time it changes." }],
  ],
  enlaces: [[{ es: "Ver el sitio en vivo", en: "See the live site" }, "https://viajaconkarla.com.mx"],
    [{ es: "El código en GitHub", en: "The code on GitHub" }, "https://github.com/SkyToti/LandingAgenciaViajes"]],
  };
})();
