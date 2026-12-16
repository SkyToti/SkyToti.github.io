// El retén: una IA opera un servidor real, pero lo peligroso lo aprueba una persona. Molde y claves: ../../MOLDE-CASO.md.
// Coordenadas = fracciones del mundo; p = avance 0 → 1.
// Historia: el robot (la IA) llega al retén con su papel; lo rutinario pasa (la pluma sube y el servidor responde);
// lo peligroso se queda abajo: sale un folio ámbar, una persona lo sella y solo entonces pasa; los intentos de
// saltarse la regla rebotan como bolas de papel; al final el monitor enseña las 1,092 pruebas.
(window.CASOS = window.CASOS || {})["minecraft-rcon-mcp"] = {
  titulo: { es: "IA con permisos", en: "AI with permissions" },
  sub: { es: "Una IA opera un servidor real, pero los comandos peligrosos los aprueba una persona", en: "An AI runs a real server, but a person approves the dangerous commands" },
  alto: 1400,
  mundo: { ar: 1350 / 2400, foto: "img/minecraft-rcon-mcp/k1.webp", borroso: "img/minecraft-rcon-mcp/k1-borroso.webp" },
  objeto: "caja-candado",
  letrero: [0.55, 0.9],
  // horizontal: el papel va arriba a la derecha (o a la izquierda con «izq»). «I» = el monitor llenando la ventana
  camara: { cerca: 2.44,
    H: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1.02], [0.1, 0.48, 0.75, 1.75], [0.13, 0.48, 0.75, 1.75],
      [0.16, 0.57, 0.62, 1.3], [0.24, 0.57, 0.62, 1.3],
      [0.28, 0.4, 0.66, 1.7], [0.35, 0.4, 0.66, 1.7], [0.39, 0.32, 0.64, 2.05], [0.44, 0.32, 0.64, 2.05],
      [0.47, 0.55, 0.68, 1.5], [0.52, 0.55, 0.68, 1.5],
      [0.55, 0.42, 0.6, 1.12], [0.62, 0.42, 0.6, 1.12], [0.65, 0.66, 0.72, 1.4],
      [0.69, 0.735, 0.79, "I"], [0.8, 0.735, 0.79, "I"], [0.84, 0.5, 0.6, 1.15], [0.86, 0.5, 0.6, 1.15],
      [0.89, 0.735, 0.79, "I"], [0.93, 0.735, 0.79, "I"], [0.97, 0.56, 0.64, 1.15], [1, 0.56, 0.64, 1.15]],
    V: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1], [0.1, 0.52, 0.7, 1.18], [0.13, 0.52, 0.7, 1.18],
      [0.16, 0.47, 0.7, 1.15], [0.24, 0.47, 0.7, 1.15],
      [0.28, 0.33, 0.62, 1.15], [0.35, 0.33, 0.62, 1.15], [0.39, 0.3, 0.68, 1.25], [0.44, 0.3, 0.68, 1.25],
      [0.47, 0.53, 0.68, 1.1], [0.52, 0.53, 0.68, 1.1],
      [0.55, 0.42, 0.6, 1], [0.58, 0.2, 0.6, 1], [0.62, 0.2, 0.6, 1], [0.65, 0.7, 0.75, 1],
      [0.69, 0.7, 0.8, "I"], [0.8, 0.7, 0.8, "I"], [0.84, 0.5, 0.6, 1], [0.86, 0.5, 0.6, 1],
      [0.89, 0.7, 0.8, "I"], [0.93, 0.7, 0.8, "I"], [0.97, 0.33, 0.6, 1.12], [1, 0.33, 0.6, 1.12]] },
  // la prueba real: la salida de las pruebas automáticas, dentro del cristal del monitor
  pantalla: { pieza: "monitor", tam: [1280, 788], cristal: [[0.0809, 0.0889], [0.9159, 0.0903], [0.9176, 0.647], [0.0832, 0.6432]],
    estados: [[0, 1, "img/caso/minecraft-rcon-mcp/pruebas.webp", { es: "Salida real de las pruebas automáticas del servidor: 1,092 aprobadas", en: "Real output of the server’s automated tests: 1,092 passing" }]] },
  piezas: [
    { id: "haku", pz: [0.072, 0.835, 0.125, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.575, despiertaV: 0.585, duerme: 0.9 } },
    { id: "tapa-haku", src: "img/minecraft-rcon-mcp/tapa-haku.webp", pz: [0.0730, 0.8600, 0.1460, 81 / 350] },
    // lo que cayó de la repisa: la caja con candado (lo que se protege), en el disco de cartón de la esquina
    { id: "caja-candado", src: "img/cuarto/P05.webp", pz: [0.915, 0.975, 0.1, 641 / 720],
      destellos: { centro: [0.866, 0.72], ancho: 0.06, en: [0.5] } },             // el candado de la puerta: el comando aprobado corre
    // el robot (la IA): llega por la calle hasta la pluma; con el folio sellado pasa al otro lado
    { id: "robot", src: "img/minecraft-rcon-mcp/robot.webp", pz: [0.55, 0.775, 0.085, 666 / 553], ve: [[0.04, 1]],
      viajes: [{ desde: 0.04, hasta: 0.11, cuadros: 10, de: [0.6, 1.12], a: [0.53, 0.875], balanceo: 6 },
               { desde: 0.465, hasta: 0.505, cuadros: 7, arco: 0.01, balanceo: -5, escala: 0.72 }],
      destellos: { centro: [0.745, 0.43], ancho: 0.05, en: [0.185, 0.195] } },  // lo rutinario: el servidor responde
    // la pluma, de poste a poste, gira sobre su eje (el disco de la izquierda)
    { id: "pluma", src: "img/minecraft-rcon-mcp/pluma-larga.webp", pz: [0.515, 0.69, 0.32, 145 / 1050], origen: "6.2% 52%",
      giros: [{ desde: 0.15, hasta: 0.17, cuadros: 4, de: 0, a: -80 }, { desde: 0.215, hasta: 0.23, cuadros: 3, a: 0 },
              { desde: 0.275, hasta: 0.282, cuadros: 1, a: -6 }, { desde: 0.282, hasta: 0.289, cuadros: 1, a: 0 },
              { desde: 0.293, hasta: 0.3, cuadros: 1, a: -4 }, { desde: 0.3, hasta: 0.307, cuadros: 1, a: 0 },
              { desde: 0.44, hasta: 0.46, cuadros: 4, a: -80 }, { desde: 0.505, hasta: 0.52, cuadros: 3, a: 0 }],
      destellos: { centro: [0.52, 0.66], ancho: 0.06, en: [0.555, 0.59, 0.62] } },   // los intentos chocan con ella
    // el folio ámbar: sale de la ventanilla y se queda en el mostrador; la persona lo sella
    { id: "folio", src: "img/minecraft-rcon-mcp/folio.webp", tarde: true, pz: [0.275, 0.648, 0.045, 248 / 403], ve: [[0.31, 0.413]],
      viajes: [{ desde: 0.31, hasta: 0.335, cuadros: 5, de: [0.3, 0.6], arco: 0.03, balanceo: 14 }] },
    // el mismo folio con la tinta del sello: entra mientras el sello lo tapa y se queda así hasta el final
    { id: "folio-sellado", src: "img/minecraft-rcon-mcp/folio-sellado.webp", tarde: true, pz: [0.275, 0.648, 0.045, 248 / 403], ve: [[0.413, 1]],
      destellos: { centro: [0.275, 0.625], ancho: 0.07, en: [0.415] } },
    { id: "sello-quieto", src: "img/minecraft-rcon-mcp/sello.webp", tarde: true, pz: [0.222, 0.647, 0.034, 484 / 363], ve: [[0.432, 1]] },
    { id: "sello", src: "img/minecraft-rcon-mcp/sello.webp", tarde: true, oculta: true, pz: [0.275, 0.652, 0.038, 484 / 363],
      golpe: { desde: 0.395, hasta: 0.432, cuadros: [[-70, 1], [-40, 1], [0, 0.94], [0, 0.94], [-30, 1], [-80, 1]] } },
    // los intentos de saltarse la regla: chocan con la pluma y rebotan fuera; uno se queda tirado en la calle
    { id: "bola-1", src: "img/minecraft-rcon-mcp/bola-vuela.webp", tarde: true, pz: [-0.06, 0.55, 0.03, 234 / 237], ve: [[0.53, 0.586]],
      viajes: [{ desde: 0.53, hasta: 0.555, cuadros: 5, de: [0.66, 1.1], a: [0.56, 0.7], arco: 0.05, giro: 200 },
               { desde: 0.555, hasta: 0.585, cuadros: 6, arco: 0.12, giro: -300 }] },
    { id: "bola-2", src: "img/minecraft-rcon-mcp/bola-vuela.webp", tarde: true, pz: [1.08, 0.35, 0.03, 234 / 237], ve: [[0.565, 0.616]],
      viajes: [{ desde: 0.565, hasta: 0.59, cuadros: 5, de: [0.4, 1.1], a: [0.47, 0.69], arco: 0.04, giro: 180 },
               { desde: 0.59, hasta: 0.615, cuadros: 5, arco: 0.1, giro: 280 }] },
    { id: "bola-3", src: "img/minecraft-rcon-mcp/bola-papel.webp", tarde: true, pz: [0.46, 0.905, 0.034, 251 / 305], ve: [[0.6, 1]],
      viajes: [{ desde: 0.6, hasta: 0.62, cuadros: 4, de: [0.58, 1.1], a: [0.52, 0.7], arco: 0.03, giro: 150 },
               { desde: 0.62, hasta: 0.64, cuadros: 4, arco: 0.05, giro: -120 }] },
    // el monitor brota en la acera de enfrente cuando llega la prueba (antes taparía el poste y la pluma)
    { id: "monitor", src: "img/comun/monitor.webp", tarde: true, pz: [0.7, 0.985, 0.24, 0.925], ve: [[0.635, 1]], brota: { desde: 0.635, hasta: 0.66, cuadros: 5 } },
  ],
  tickets: [
    [0.045, 0.135, { es: "Una IA pide pasar", en: "An AI asks to get through" }, { es: "Un agente de IA quiere operar un servidor real. Cada comando que pide pasa primero por este retén.", en: "An AI agent wants to run a real server. Every command it asks for goes through this checkpoint first." }],
    [0.145, 0.25, { es: "Lo de diario pasa solo", en: "Everyday work goes through" }, { es: "El servidor limpia cada comando y lo clasifica: leer, escribir, confirmar o negar. Lo seguro corre al momento.", en: "The server cleans up each command and sorts it: read, write, confirm or deny. Safe commands run right away." }, null, "izq"],
    [0.26, 0.36, { es: "Lo peligroso se queda", en: "The dangerous stays put" }, { es: "Apagar el servidor no corre solo. Regresa un folio de un solo uso, atado a ese comando exacto.", en: "Shutting the server down does not run on its own. It returns a single-use ticket, tied to that exact command." }],
    [0.37, 0.515, { es: "Lo aprueba una persona", en: "A person approves it" }, { es: "Alguien lo aprueba fuera del modelo, y solo entonces corre. La regla la decidí yo: la IA no se autoriza a sí misma.", en: "Someone approves it outside the model, and only then does it run. I set the rule: the AI does not authorize itself." }],
    [0.525, 0.645, { es: "Intentos de saltársela", en: "Attempts to get around it" }, { es: "Encargué ataques a propósito: mensajes del chat que intentan engañar a la IA, intentos de filtrar contraseñas. Cada falla se volvió una prueba permanente.", en: "I ordered deliberate attacks: chat messages that try to trick the AI, attempts to leak passwords. Every flaw became a permanent test." },
      [[{ es: "Ataques escritos como prueba", en: "Attacks written as tests" }, "227"], [{ es: "Fallas encontradas, todas corregidas", en: "Flaws found, all fixed" }, "11"]]],
    [0.675, 0.81, { es: "La prueba", en: "The proof" }, { es: "Es la salida real: todas las pruebas corren de una vez, los ataques incluidos.", en: "This is the real output: every test runs at once, the attacks included." },
      [[{ es: "Pruebas automáticas aprobadas", en: "Automated tests passing" }, "1,092"]]],
    [0.875, 0.95, { es: "Ayuda sin dar las llaves", en: "Help without handing over the keys" }, { es: "Para quien administra un servidor y quiere ayuda de una IA sin darle las llaves de todo. Es de código abierto, con licencia MIT.", en: "For anyone who runs a server and wants an AI’s help without handing over every key. It is open source, under the MIT license." }],
  ],
  notas: [
    [{ es: "Qué es", en: "What it is" }, { es: "Un puente entre un agente de IA y un servidor real, por su control remoto (RCON). El agente puede consultar y hacer tareas rutinarias. Lo peligroso, como apagar el servidor, no corre solo.", en: "A bridge between an AI agent and a real server, through its remote control (RCON). The agent can look things up and do routine tasks. Anything dangerous, like shutting the server down, does not run on its own." }],
    [{ es: "Para quién", en: "Who it is for" }, { es: "Para quien administra un servidor y quiere ayuda de una IA sin darle las llaves de todo. Es de código abierto, con licencia MIT.", en: "For anyone who runs a server and wants help from an AI without handing over every key. It is open source, under the MIT license." }],
    [{ es: "Mi papel", en: "My role" }, { es: "Decidí el modelo de seguridad: la IA no se autoriza a sí misma. Dirigí a Claude Code para escribirlo y encargué revisiones adversariales, que son intentos de romperlo. Cada falla encontrada se volvió una prueba permanente.", en: "I decided the security model: the AI does not authorize itself. I directed Claude Code to write it and ordered adversarial reviews, which are attempts to break it. Every flaw found became a permanent test." }],
    [{ es: "Tecnología", en: "Technology" }, { es: "Python, MCP (el estándar para que una IA use herramientas), RCON (el control remoto del servidor), pytest y GitHub Actions. 1,092 pruebas automáticas aprobadas.", en: "Python, MCP (the standard for letting an AI use tools), RCON (the server’s remote control), pytest and GitHub Actions. 1,092 automated tests passing." }],
  ],
  enlaces: [[{ es: "El código en GitHub", en: "The code on GitHub" }, "https://github.com/SkyToti/minecraft-rcon-mcp"]],
};
