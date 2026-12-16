// El laboratorio: separar la suerte de la ventaja real. Molde y claves: ../../MOLDE-CASO.md. Coordenadas = fracciones del mundo; p = avance 0 → 1.
(() => {
  const D = "img/laboratorio-de-mercados/";
  // ── el tablero de Galton (medido en arte/casos/laboratorio-de-mercados/k1-rejilla.jpg)
  const RANURA = [0.211, 0.2265, 0.2425, 0.258, 0.274, 0.29, 0.3058, 0.3215, 0.336];   // centro de cada ranura
  const PISO = 0.612, ALTO_BOLA = 0.0188, SALIDA = 0.2735;                              // fondo de las ranuras; boca del embudo
  // las bolas esperan en el embudo, de abajo hacia arriba (así salen); la ámbar va hasta arriba y sale al último
  const MONTON = [[0.262, 0.25], [0.2735, 0.25], [0.285, 0.25],
    [0.2505, 0.232], [0.262, 0.232], [0.2735, 0.232], [0.285, 0.232], [0.2965, 0.232],
    [0.239, 0.214], [0.2505, 0.214], [0.262, 0.214], [0.2735, 0.214], [0.285, 0.214], [0.2965, 0.214], [0.308, 0.214],
    [0.262, 0.196], [0.2795, 0.196]];
  // a qué ranura cae cada bola navy: al final se apilan en campana (0·1·2·3·4·3·2·1·0); la ámbar cae sola en la orilla
  const CAE = [4, 3, 5, 4, 2, 6, 3, 4, 5, 1, 7, 3, 2, 6, 4, 5, 8];
  const pila = RANURA.map(() => 0);
  const bolas = CAE.map((s, i) => {
    const ambar = i === CAE.length - 1, sx = RANURA[s], k = pila[s]++, t = 0.128 + i * 0.0082, alt = i % 2 ? 1 : -1;
    const x1 = SALIDA + (sx - SALIDA) * 0.25 + alt * 0.007, x2 = SALIDA + (sx - SALIDA) * 0.62 - alt * 0.007;
    return { id: (ambar ? "bola-ambar" : "bola-" + i), src: D + (ambar ? "bola-ambar.webp" : "bola-navy.webp"),
      pz: [sx, PISO - k * ALTO_BOLA, 0.0115, ambar ? 124 / 128 : 122 / 128],
      viajes: [                                                                    // rebota de clavo en clavo, a saltos
        { desde: t, hasta: t + 0.003, cuadros: 1, de: MONTON[i], a: [SALIDA, 0.298] },
        { desde: t + 0.003, hasta: t + 0.008, cuadros: 2, a: [x1, 0.362], arco: 0.014, giro: 140 },
        { desde: t + 0.008, hasta: t + 0.013, cuadros: 2, a: [x2, 0.432], arco: 0.014, giro: -140 },
        { desde: t + 0.013, hasta: t + 0.018, cuadros: 2, a: [sx + alt * 0.003, 0.505], arco: 0.01, giro: 120 },
        { desde: t + 0.018, hasta: t + 0.022, cuadros: 2 },
        ...(ambar ? [{ desde: 0.536, hasta: 0.546, cuadros: 3, escala: 1.8 }] : [])],   // bajo la lupa se ve grande
      ...(ambar ? { destellos: { centro: [sx, PISO - 0.0095], ancho: 0.045, en: [0.284, 0.54, 0.572] } } : {}) };
  });

  (window.CASOS = window.CASOS || {})["laboratorio-de-mercados"] = {
    titulo: { es: "Laboratorio de mercados", en: "Market lab" },
    sub: { es: "¿Ventaja real o pura suerte? 14,580 estrategias puestas a prueba con tres años de datos", en: "A real edge or plain luck? 14,580 strategies put to the test on three years of data" },
    alto: 1400,
    mundo: { ar: 1350 / 2400, foto: D + "k1.webp", borroso: D + "k1-borroso.webp" },
    objeto: "gradilla",
    letrero: [0.5, 0.83],
    // horizontal: el papel va arriba a la derecha (izq: a la izquierda). «I» = el monitor llenando la ventana
    camara: { cerca: 3.45,
      H: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1.02], [0.06, 0.66, 0.56, 1.3], [0.11, 0.66, 0.56, 1.3],
        [0.14, 0.36, 0.42, 1.75], [0.29, 0.36, 0.42, 1.75], [0.335, 0.65, 0.55, "I"], [0.48, 0.65, 0.55, "I"],
        [0.52, 0.34, 0.5, 2.0], [0.635, 0.34, 0.5, 2.0], [0.68, 0.65, 0.55, "I"], [0.82, 0.65, 0.55, "I"],
        [0.87, 0.52, 0.5, 1.12], [1, 0.52, 0.5, 1.12]],
      V: [[0, 0.26, 0.6, 1], [0.025, 0.26, 0.6, 1], [0.045, 0.82, 0.55, 1.05], [0.078, 0.82, 0.55, 1.05], [0.11, 0.6, 0.58, 1.05],
        [0.14, 0.275, 0.42, 1.25], [0.29, 0.275, 0.42, 1.25], [0.335, 0.62, 0.43, "I"], [0.48, 0.62, 0.43, "I"],
        [0.52, 0.37, 0.55, 1.15], [0.635, 0.37, 0.55, 1.15], [0.68, 0.62, 0.43, "I"], [0.82, 0.62, 0.43, "I"],
        [0.87, 0.33, 0.52, 1.12], [1, 0.33, 0.52, 1.12]] },
    // la prueba real: el Radar dentro del cristal del monitor (1440 × 900 → 1280 × 800)
    pantalla: { pieza: "monitor", tam: [1280, 800], cristal: [[0.0809, 0.0889], [0.9159, 0.0903], [0.9176, 0.647], [0.0832, 0.6432]],
      estados: [
        [0, 0.6, "img/caso/laboratorio-de-mercados/radar.mp4", { es: "Recorrido de arriba abajo por el Radar con los relojes de México y Tokio corriendo", en: "Top-to-bottom scroll through the Radar with the Mexico and Tokyo clocks running" }],
        [0.6, 0.75, "img/caso/laboratorio-de-mercados/radar-reglas.webp", { es: "Parte superior del Radar: reglas que se califican solas con número de señales, acierto y resultado con $1, y las operaciones recientes", en: "Top of the Radar: rules that grade themselves, with signal count, hit rate and result per $1, plus the recent trades" }],
        [0.75, 1, "img/caso/laboratorio-de-mercados/radar-historial.webp", { es: "Señales calificadas solas: acierto global, resultado por activo, desglose por vencimiento y las últimas con ganó o perdió", en: "Signals graded automatically: overall hit rate, result per asset, breakdown by expiry and the latest ones marked won or lost" }]] },
    piezas: [
      { id: "haku", pz: [0.843, 0.648, 0.13, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.055, despiertaV: 0.06, duerme: 0.9 } },
      { id: "tapa-haku", src: D + "tapa-haku.webp", pz: [0.8425, 0.668, 0.145, 62 / 348] },
      { id: "monitor", src: "img/comun/monitor.webp", pz: [0.62, 0.69, 0.17, 0.925] },
      // la gradilla con la gráfica que sube: la promesa de los videos; cae de la repisa
      { id: "gradilla", src: "img/cuarto/P04.webp", pz: [0.405, 0.695, 0.075, 720 / 680], destellos: { centro: [0.405, 0.6], ancho: 0.1, en: [0.03] } },
      ...bolas.slice(0, -1),
      // el dado: lo tiran desde la repisa de los frascos, pasa junto a Haku (lo despierta) y rueda por el banco
      { id: "dado", src: D + "dado.webp", pz: [0.52, 0.708, 0.02, 192 / 180],
        viajes: [{ desde: 0.045, hasta: 0.062, cuadros: 4, de: [0.884, 0.373], a: [0.745, 0.706], arco: 0.07, giro: 200 },
                 { desde: 0.062, hasta: 0.1, cuadros: 8, arco: 0.004, giro: -450 }] },
      // la lupa: va del banco al pie del tablero y deja la bola ámbar dentro del cristal
      { id: "lupa", src: D + "lupa.webp", pz: [0.35, 0.661, 0.07, 186 / 300],
        viajes: [{ desde: 0.505, hasta: 0.535, cuadros: 7, de: [0.47, 0.706], arco: 0.12, balanceo: -22 }] },
      bolas[bolas.length - 1],                                                     // la ámbar va delante del cristal de la lupa
    ],
    tickets: [
      [0.035, 0.12, { es: "Empezó con una pregunta", en: "It started with a question" }, { es: "¿Se le puede ganar con matemáticas a una plataforma de opciones binarias? En internet sobran videos que dicen que sí. En lugar de creerles, armé un laboratorio para medirlo.", en: "Can math beat a binary options platform? The internet is full of videos saying yes. Instead of believing them, I built a lab to measure it." }, null, "izq"],
      [0.135, 0.205, { es: "Miles de estrategias, en segundos", en: "Thousands of strategies, in seconds" }, { es: "Un simulador en Rust combina indicadores, horarios y vencimientos sobre tres años de precios minuto a minuto.", en: "A Rust simulator combines indicators, sessions and expiries over three years of minute-by-minute prices." },
        [[{ es: "Estrategias", en: "Strategies" }, "14,580"], [{ es: "Operaciones en 2.9 s", en: "Trades in 2.9 s" }, { es: "87 millones", en: "87 million" }]], "abajo"],
      [0.21, 0.29, { es: "Contra el azar", en: "Against chance" }, { es: "Elige con 2024 y 2025 y examina con 2026, un año que no vio. Cada resultado se compara con datos revueltos al azar y con el punto de equilibrio del pago real.", en: "It picks with 2024 and 2025 and tests on 2026, a year it never saw. Every result is compared against shuffled data and the break-even point of the real payout." }, null, "abajo"],
      [0.345, 0.48, { es: "El radar, en vivo", en: "The radar, live" }, { es: "Lo que sobrevive pasa a un tablero en Rust que lee los precios en vivo, avisa 15 segundos antes de cada oportunidad y califica solo cada aviso cuando vence.", en: "Whatever survives goes to a Rust dashboard that reads live prices, alerts 15 seconds before each opportunity and grades every alert on its own when it expires." }],
      [0.53, 0.635, { es: "Desconfiar del acierto alto", en: "Distrust a high hit rate" }, { es: "Un modelo de LightGBM marcó 61–67 % de aciertos. Desglosado por hora, era un hueco de precios al cambio de día, en un horario en que la plataforma ni siquiera opera.", en: "A LightGBM model showed 61–67 % accuracy. Broken down by hour, it was a price gap at the daily rollover, at a time when the platform does not even trade." }],
      [0.685, 0.82, { es: "La prueba", en: "The proof" }, { es: "De 14,580 estrategias, solo 6 superaron el equilibrio en los tres años, y ninguna por un margen que no pudiera ser suerte.", en: "Out of 14,580 strategies, only 6 beat break-even in all three years, and none by a margin that could not be luck." },
        [[{ es: "Acierto del radar en vivo", en: "Radar hit rate, live" }, "47 %"], [{ es: "Lo que pide el pago", en: "What the payout demands" }, "52 %"]]],
      [0.87, 0.97, { es: "No hay atajo", en: "There is no shortcut" }, { es: "Hasta una red neuronal entrenada en la GPU terminó igual que adivinar al azar. Lo valioso es el método: sirve para medir cualquier idea antes de arriesgar dinero en ella.", en: "Even a neural network trained on the GPU ended up no better than a random guess. What is valuable is the method: it can measure any idea before risking money on it." },
        [[{ es: "Pérdida de la red", en: "Network loss" }, "0.693"], [{ es: "La de adivinar al azar", en: "A random guess" }, "0.693"]]],
    ],
    notas: [
      [{ es: "Qué es", en: "What it is" }, { es: "Un laboratorio para responder una pregunta: ¿se le puede ganar con matemáticas a una plataforma de opciones binarias? Tiene un simulador en Rust que prueba miles de estrategias en segundos, herramientas de análisis en Python y un radar en vivo que califica solo cada señal.", en: "A lab built to answer one question: can math beat a binary options platform? It has a Rust simulator that tests thousands of strategies in seconds, analysis tools in Python and a live radar that grades every signal on its own." }],
      [{ es: "Para quién", en: "Who it is for" }, { es: "Para mí, como cliente y como científico. El objetivo no era encontrar una estrategia que se viera bien, sino saber con números si alguna gana de verdad y no solo por suerte.", en: "For me, as both client and scientist. The goal was never a strategy that looks good. It was to know, with numbers, whether any of them truly wins and not just by luck." }],
      [{ es: "Mi papel", en: "My role" }, { es: "Fijé las reglas para no engañarme: separar los años de elegir y de examinar, comparar siempre con datos revueltos al azar, usar el pago real y no el de la cuenta de práctica, y desconfiar de cualquier acierto alto. Dirigí a Claude Code para escribir el simulador, el radar y las herramientas, y revisé cada resultado antes de creerlo.", en: "I set the rules that keep me honest: separate the years used to pick from the year used to test, always compare against shuffled data, use the real payout instead of the practice account’s, and distrust any high hit rate. I directed Claude Code to write the simulator, the radar and the tools, and I reviewed every result before believing it." }],
      [{ es: "Tecnología", en: "Technology" }, { es: "Rust para el simulador y el radar (axum y Tokio para el servidor web, Burn para la red neuronal en la GPU con Vulkan), Python con Pandas y LightGBM para el análisis, y WebSocket para leer los precios en vivo.", en: "Rust for the simulator and the radar (axum and Tokio for the web server, Burn for the GPU neural network on Vulkan), Python with Pandas and LightGBM for analysis, and WebSocket to read live prices." }],
    ],
  };
})();
