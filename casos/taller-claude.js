// El taller: uno planea y seis ejecutan. Molde y claves: ../../MOLDE-CASO.md. Coordenadas = fracciones del mundo; p = avance 0 → 1.
// Historia: cae la caja del equipo; llega un encargo volando (despierta a Haku) y cae en la caja; la caja se abre de golpe y
// salen el planificador y seis ayudantes; el planificador parte el encargo (cada nota del corcho = un agente) y le da una
// tarjeta a cada uno; el monitor enseña el reparto real; las lámparas (chica, mediana, grande) son los tres modelos por
// costo; los informes vuelven más chicos y se apilan junto al planificador; los controles revisan (la regla del tablero)
// y queda clavada la bitácora en la pared. Al final la mesa tiene al equipo, los informes y la bitácora.
(() => {
  // los seis ayudantes, de izquierda a derecha (atrás / adelante en zigzag): [id, imagen, x, base, ancho, alto/ancho]
  const AY = [
    ["ay-1", "robot-b", 0.215, 0.668, 0.0391, 519 / 516],
    ["ay-2", "robot-a", 0.257, 0.694, 0.0422, 524 / 504],
    ["ay-3", "robot-c", 0.300, 0.668, 0.0336, 514 / 438],
    ["ay-4", "robot-b", 0.342, 0.694, 0.0436, 519 / 516],
    ["ay-5", "robot-a", 0.386, 0.668, 0.0379, 524 / 504],
    ["ay-6", "robot-c", 0.428, 0.694, 0.0374, 514 / 438],
  ];
  // las seis notas del corcho (una por agente)
  const NOTA = [[0.164, 0.333], [0.225, 0.333], [0.287, 0.333], [0.165, 0.455], [0.228, 0.455], [0.287, 0.455]];
  const sale = (k) => 0.165 + 0.016 * k, llega = (k) => sale(k) + 0.02;      // el planificador reparte
  const vuelve = (k) => 0.6 + 0.014 * k, apila = (k) => vuelve(k) + 0.02;     // los informes regresan
  const CAJA = [0.33, 0.62];                                                  // de dónde salta el equipo
  const ayudantes = AY.map(([id, img, x, y, w, ar], k) => ({
    id, src: `img/taller-claude/${img}.webp`, pz: [x, y, w, ar], ve: [[0.1, 1]],
    viajes: [{ desde: 0.1 + 0.004 * k, hasta: 0.125 + 0.004 * k, cuadros: 6, de: CAJA, arco: 0.07 + 0.012 * (k % 3), balanceo: k % 2 ? -14 : 14 }],
    destellos: { centro: [x, y - w * ar * 1.7778 * 0.5], ancho: 0.06, en: [llega(k), vuelve(k)] } }));
  // cada tarjeta: del portapapeles del planificador a las manos de su ayudante; luego vuelve, más chica, a la pila
  const tarjetas = AY.map(([, , x, y], k) => ({
    id: "tarea-" + (k + 1), src: "img/taller-claude/tarjeta.webp", tarde: true, origen: "50% 100%",
    pz: [0.064 + 0.0052 * k, 0.697 - 0.0008 * k, 0.016, 584 / 540], ve: [[sale(k), 1]],
    viajes: [{ desde: sale(k), hasta: llega(k), cuadros: 5, de: [0.142, 0.64], a: [x, y - 0.008], arco: 0.07, balanceo: 18 },
             { desde: vuelve(k), hasta: apila(k), cuadros: 5, arco: 0.06, balanceo: -16, escala: 0.75 }],
    destellos: { centro: NOTA[k], ancho: 0.07, en: [sale(k) + 0.004, apila(k)] } }));

  (window.CASOS = window.CASOS || {})["taller-claude"] = {
    titulo: { es: "Taller de agentes", en: "Agent workshop" },
    sub: { es: "Un equipo de agentes de IA donde uno planea y seis ejecutan, cada uno con el modelo que cuesta menos", en: "A team of AI agents where one plans and six carry out the work, each on the cheapest model that fits" },
    alto: 1350,
    mundo: { ar: 1350 / 2400, foto: "img/taller-claude/k1.webp", borroso: "img/taller-claude/k1-borroso.webp" },
    objeto: "caja",
    letrero: [0.5, 0.8],
    // «I» = el monitor llenando la ventana. Horizontal: el papel va arriba a la derecha; vertical: arriba
    camara: { cerca: 3.4,
      H: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1], [0.095, 0.5, 0.6, 1.02], [0.135, 0.36, 0.5, 1.55], [0.28, 0.36, 0.5, 1.55],
        [0.32, 0.635, 0.52, "I"], [0.475, 0.635, 0.52, "I"], [0.5, 0.735, 0.4, 1.7], [0.575, 0.735, 0.4, 1.7],
        [0.6, 0.29, 0.52, 1.6], [0.7, 0.29, 0.52, 1.6], [0.725, 0.3, 0.5, 1.6], [0.795, 0.3, 0.5, 1.6],
        [0.815, 0.635, 0.52, "I"], [0.925, 0.635, 0.52, "I"], [0.97, 0.47, 0.53, 1.06], [1, 0.47, 0.53, 1.06]],
      V: [[0, 0.33, 0.6, 1], [0.03, 0.33, 0.6, 1], [0.045, 0.82, 0.6, 1], [0.072, 0.8, 0.6, 1], [0.098, 0.33, 0.6, 1],
        [0.13, 0.22, 0.55, 1.1], [0.2, 0.22, 0.55, 1.1], [0.25, 0.36, 0.55, 1.1], [0.28, 0.36, 0.55, 1.1],
        [0.32, 0.615, 0.45, "I"], [0.475, 0.615, 0.45, "I"], [0.5, 0.79, 0.5, 1], [0.58, 0.79, 0.5, 1],
        [0.6, 0.34, 0.55, 1.1], [0.635, 0.34, 0.55, 1.1], [0.69, 0.16, 0.55, 1.1], [0.71, 0.16, 0.55, 1.1],
        [0.725, 0.45, 0.52, 1.08], [0.765, 0.45, 0.52, 1.08], [0.785, 0.3, 0.52, 1.08], [0.8, 0.3, 0.52, 1.08],
        [0.83, 0.615, 0.41, "I"], [0.925, 0.615, 0.41, "I"], [0.97, 0.21, 0.6, 1], [1, 0.21, 0.6, 1]] },
    // la prueba real: el reparto de los seis agentes y su modelo, leído del repositorio público
    pantalla: { pieza: "monitor", tam: [1280, 788], cristal: [[0.0809, 0.0889], [0.9159, 0.0903], [0.9176, 0.647], [0.0832, 0.6432]],
      estados: [[0, 1.01, "img/caso/taller-claude/reparto.webp", { es: "El reparto real: seis agentes, cada uno con su modelo fijo (Haiku, Sonnet u Opus), su esfuerzo, sus turnos y lo que hace", en: "The real roster: six agents, each with its fixed model (Haiku, Sonnet or Opus), effort, turns and job" }]] },
    piezas: [
      // Haku en la manta doblada; la tapa (el frente de la manta) le cubre la orilla de abajo. La tapa enciende la lámpara grande
      { id: "haku", pz: [0.81, 0.66, 0.12, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.068, despiertaV: 0.062, duerme: 0.955 } },
      { id: "tapa-haku", src: "img/taller-claude/tapa-haku.webp", pz: [0.8150, 0.6950, 0.1800, 94 / 432],
        destellos: { centro: [0.849, 0.268], ancho: 0.11, en: [0.545] } },
      { id: "monitor", src: "img/comun/monitor.webp", pz: [0.615, 0.692, 0.18, 0.925] },
      // la caja que cae de la repisa: se abre de golpe (destello) y el equipo salta fuera
      { id: "caja", src: "img/cuarto/P06.webp", pz: [0.33, 0.693, 0.1, 632 / 720], ve: [[0, 0.1]],
        destellos: { centro: [0.33, 0.6], ancho: 0.2, en: [0.097] } },
      // el planificador (enciende la lámpara mediana)
      { id: "planificador", src: "img/taller-claude/planificador.webp", pz: [0.125, 0.692, 0.058, 860 / 641], ve: [[0.1, 1]],
        viajes: [{ desde: 0.1, hasta: 0.126, cuadros: 6, de: CAJA, arco: 0.1, balanceo: -10 }],
        destellos: { centro: [0.772, 0.31], ancho: 0.09, en: [0.525] } },
      ...ayudantes,
      // el encargo: entra por la derecha, pasa sobre Haku, cae en la caja y acaba frente al planificador (enciende la lámpara chica)
      { id: "encargo", src: "img/taller-claude/tarjeta.webp", origen: "50% 100%", pz: [0.172, 0.697, 0.03, 584 / 540], ve: [[0.035, 1]],
        viajes: [{ desde: 0.035, hasta: 0.07, cuadros: 7, de: [1.03, 0.32], a: [0.8, 0.49], arco: 0.04, balanceo: 25 },
                 { desde: 0.07, hasta: 0.097, cuadros: 6, a: [0.33, 0.585], arco: 0.1, balanceo: -20 },
                 { desde: 0.1, hasta: 0.122, cuadros: 5, arco: 0.06, balanceo: 15 }],
        destellos: { centro: [0.708, 0.336], ancho: 0.08, en: [0.505] } },
      ...tarjetas,
      // la bitácora: la regla del tablero revisa (luz) y de la pila sale la bitácora, que se clava en la pared y se queda
      { id: "bitacora", src: "img/taller-claude/tarjeta.webp", tarde: true, origen: "50% 100%", pz: [0.355, 0.47, 0.026, 584 / 540], ve: [[0.7, 1]],
        viajes: [{ desde: 0.765, hasta: 0.79, cuadros: 6, de: [0.085, 0.695], arco: 0.12, giro: 360 }],
        destellos: { centro: [0.507, 0.41], ancho: 0.07, durante: [[0.735, 0.765]] } },
    ],
    tickets: [
      [0.035, 0.125, { es: "Llega un encargo", en: "A request comes in" }, { es: "No va a un solo asistente que hace de todo. Llega a un taller con su equipo.", en: "It doesn’t go to one assistant that does everything. It goes to a workshop with a team." }],
      [0.135, 0.29, { es: "Uno planea, seis ejecutan", en: "One plans, six do the work" }, { es: "El planificador parte el encargo y le da cada tarea al agente que le toca: explorar, trazar el mapa, investigar, redactar, programar o verificar.", en: "The planner breaks the request down and hands each task to the right agent: explore, map the project, research, write, code or verify." }, null, "abajo"],
      [0.32, 0.475, { es: "Cada quien, su modelo", en: "Each one, its model" }, { es: "Yo decidí quién hace qué y con qué modelo. Este es el reparto real, leído del repositorio público.", en: "I decided who does what and on which model. This is the real roster, read from the public repository." }],
      [0.495, 0.585, { es: "El que cuesta menos", en: "The cheapest that fits" }, { es: "Haiku para buscar, Sonnet para investigar, redactar y verificar. Opus solo para programar.", en: "Haiku to search; Sonnet to research, write and verify. Opus only to code." }, null, "izq"],
      [0.598, 0.705, { es: "Informes cortos", en: "Short reports" }, { es: "Cada agente devuelve un informe corto, siempre con el mismo formato. El que planea lee lo esencial.", en: "Each agent returns a short report, always in the same format. The planner reads what matters." }],
      [0.725, 0.8, { es: "Controles automáticos", en: "Automatic controls" }, { es: "Revisan el formato de cada informe, limitan qué archivos puede tocar cada agente y anotan cada ejecución.", en: "They check each report’s format, limit which files each agent can touch and log every run." }, null, "izq"],
      [0.815, 0.93, { es: "La prueba", en: "The proof" }, { es: "Tres evaluaciones comprueban que cada tipo de encargo llegue al agente correcto.", en: "Three evaluations check that each type of request reaches the right agent." },
        [[{ es: "Agentes especializados", en: "Specialized agents" }, "6"], [{ es: "Evaluaciones de enrutamiento", en: "Routing evaluations" }, "3"]]],
    ],
    notas: [
      [{ es: "Qué es", en: "What it is" }, { es: "Un plugin para Claude Code que reparte el trabajo entre agentes de IA. Uno planea y los demás ejecutan, cada uno con el modelo que cuesta menos.", en: "A plugin for Claude Code that splits work among AI agents. One plans and the rest carry it out, each on the cheapest model that fits." }],
      [{ es: "Para quién", en: "Who it is for" }, { es: "Para quien trabaja con agentes de IA y quiere control sobre el costo y la calidad de lo que entregan.", en: "Anyone who works with AI agents and wants control over the cost and quality of what they deliver." }],
      [{ es: "Mi papel", en: "My role" }, { es: "Diseñé el sistema completo: quién hace qué, con qué modelo, qué puede escribir y cómo se informa. Dirigí a la IA que lo construyó. Este mismo equipo de agentes sirve para trabajar mis otros proyectos.", en: "I designed the whole system: who does what, with which model, what each agent can write and how they report. I directed the AI that built it. This same team of agents works on my other projects." }],
      [{ es: "Tecnología", en: "Technology" }, { es: "Plugin de Claude Code con subagentes, skills y hooks (controles automáticos), en Bash y jq. Los controles dejan una bitácora con la fecha, el agente, el modelo y la duración de cada llamada.", en: "A Claude Code plugin with subagents, skills and hooks (automatic controls), written in Bash and jq. The controls keep a log with the date, agent, model and duration of every call." }],
    ],
    enlaces: [[{ es: "El código en GitHub", en: "The code on GitHub" }, "https://github.com/SkyToti/taller-claude"]],
  };
})();
