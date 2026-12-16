// La recepción de la clínica, de noche. Molde y claves: ../../MOLDE-CASO.md. Coordenadas = fracciones del mundo; p = avance 0 → 1.
(window.CASOS = window.CASOS || {})["recepcionista-ia"] = {
  titulo: { es: "Recepcionista con IA", en: "AI receptionist" },
  sub: { es: "Contesta el WhatsApp de una clínica dental y agenda las citas, aunque la recepción ya esté cerrada", en: "Answers a dental clinic’s WhatsApp and books the appointments, even when the front desk is closed" },
  alto: 1250,
  mundo: { ar: 1350 / 2400, foto: "img/recepcionista-ia/k1.webp", borroso: "img/recepcionista-ia/k1-borroso.webp" },
  objeto: "campana",
  letrero: [0.6, 0.83],
  // «I» = el teléfono llenando la ventana (es una pantalla alta: se mide por el alto)
  camara: { cerca: 2.6,
    H: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1.02], [0.1, 0.5, 0.56, 1.22], [0.16, 0.66, 0.584, "I"], [0.35, 0.66, 0.584, "I"],
      [0.41, 0.6, 0.5, 1.5], [0.52, 0.6, 0.5, 1.5], [0.56, 0.6, 0.62, 1.9], [0.64, 0.6, 0.62, 1.9],
      [0.69, 0.66, 0.584, "I"], [0.8, 0.66, 0.584, "I"], [0.85, 0.5, 0.52, 1.12], [1, 0.5, 0.52, 1.12]],
    V: [[0, 0.5, 0.62, 1], [0.03, 0.5, 0.62, 1], [0.08, 0.22, 0.6, 1.02], [0.12, 0.4, 0.58, 1.05], [0.16, 0.652, 0.526, "I"], [0.35, 0.652, 0.526, "I"],
      [0.41, 0.5, 0.42, 1.12], [0.52, 0.5, 0.42, 1.12], [0.56, 0.46, 0.6, 1.5], [0.64, 0.46, 0.6, 1.5],
      [0.69, 0.652, 0.526, "I"], [0.8, 0.652, 0.526, "I"], [0.85, 0.5, 0.42, 1.08], [1, 0.5, 0.42, 1.08]] },
  // la prueba real: la conversación de WhatsApp, dentro del cristal del teléfono
  pantalla: { pieza: "telefono", tam: [540, 1168], cristal: [[0.2541, 0.036], [0.8586, 0.0343], [0.8617, 0.896], [0.255, 0.8984]],
    estados: [
      [0, 0.66, "img/caso/recepcionista-ia/conversacion.mp4", { es: "Conversación real por WhatsApp con una clínica de demostración: el asistente da el precio, revisa la agenda y confirma la cita", en: "A real WhatsApp conversation with a demo clinic: the assistant gives the price, checks the calendar and confirms the appointment" }],
      [0.66, 1, "img/caso/recepcionista-ia/anuncio.mp4", { es: "El anuncio: un paciente escribe a las 11 de la noche y el asistente le agenda", en: "The ad: a patient writes at 11 pm and the assistant books the appointment" }]] },
  piezas: [
    { id: "haku", pz: [0.166, 0.808, 0.14, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.075, despiertaV: 0.09, duerme: 0.86 } },
    { id: "tapa-cojin", src: "img/recepcionista-ia/tapa-cojin.webp", pz: [0.1660, 0.8360, 0.1060, 55 / 254] },
    // las citas que ya están en el calendario al final (brotan una por una)
    { id: "cita-2", src: "img/recepcionista-ia/cita.webp", tarde: true, pz: [0.436, 0.332, 0.034, 0.8116], brota: { desde: 0.86, hasta: 0.875, cuadros: 4 } },
    { id: "cita-3", src: "img/recepcionista-ia/cita.webp", tarde: true, pz: [0.559, 0.442, 0.034, 0.8116], brota: { desde: 0.875, hasta: 0.89, cuadros: 4 } },
    { id: "cita-4", src: "img/recepcionista-ia/cita.webp", tarde: true, pz: [0.374, 0.497, 0.034, 0.8116], brota: { desde: 0.89, hasta: 0.905, cuadros: 4 } },
    { id: "campana", src: "img/cuarto/P01.webp", pz: [0.44, 0.752, 0.105, 484 / 720],
      viajes: [{ desde: 0.565, hasta: 0.595, cuadros: 6, arco: 0.022, balanceo: 9 }, { desde: 0.6, hasta: 0.625, cuadros: 5, arco: 0.012, balanceo: -6 }],
      destellos: { centro: [0.43, 0.66], ancho: 0.13, en: [0.57, 0.605] } },
    { id: "telefono", src: "img/comun/telefono.webp", pz: [0.645, 0.752, 0.118, 1.4982] },
    { id: "respuesta", src: "img/recepcionista-ia/globo-ambar.webp", tarde: true, pz: [0.74, 0.5, 0.062, 0.9424], ve: [[0.385, 0.53]], brota: { desde: 0.385, hasta: 0.405, cuadros: 5 } },
    { id: "cita", src: "img/recepcionista-ia/cita.webp", tarde: true, pz: [0.497, 0.387, 0.034, 0.8116], ve: [[0.44, 1]],
      viajes: [{ desde: 0.44, hasta: 0.49, cuadros: 9, de: [0.66, 0.5], arco: 0.12, balanceo: -16 }] },
  ],
  // el mensaje del paciente: entra por la ventana, pasa junto a Haku (lo despierta) y se mete al teléfono
  volador: { src: "img/recepcionista-ia/globo-hueso.webp", ancho: 0.06, ar: 0.9295, aleteo: 4, oculto: [[0, 0.035], [0.15, 1]],
    ruta: [[0, 0.86, 0.3], [0.035, 0.86, 0.3], [0.075, 0.3, 0.56], [0.1, 0.34, 0.44], [0.14, 0.64, 0.47], [0.15, 0.645, 0.52], [1, 0.645, 0.52]] },
  tickets: [
    [0.04, 0.15, { es: "Son las 11 de la noche", en: "It is 11 pm" }, { es: "La recepción ya cerró y un paciente escribe al WhatsApp de la clínica. Antes, ese mensaje esperaba hasta la mañana.", en: "The front desk is closed and a patient writes to the clinic’s WhatsApp. That message used to wait until morning." }],
    [0.17, 0.36, { es: "Alguien contesta", en: "Someone answers" }, { es: "Es una conversación real con una clínica de demostración: da el precio que la clínica aprobó, revisa la agenda y confirma la cita.", en: "This is a real conversation with a demo clinic: it gives the price the clinic approved, checks the calendar and confirms the appointment." }],
    [0.385, 0.53, { es: "Revisa antes de ofrecer", en: "Checks before offering" }, { es: "Mira la agenda antes de proponer una hora. Luego agenda, cancela o cambia la cita en el calendario de la clínica.", en: "It looks at the calendar before proposing a time. Then it books, cancels or moves the appointment in the clinic’s calendar." }],
    [0.555, 0.665, { es: "Y si hace falta una persona", en: "And when a person is needed" }, { es: "Toca la campana: le pasa la conversación al equipo. Yo definí qué puede hacer el asistente y qué no.", en: "It rings the bell: the conversation goes to the team. I defined what the assistant may and may not do." }],
    [0.7, 0.81, { es: "El anuncio", en: "The ad" }, { es: "Así se lo cuento a una clínica en medio minuto. También llevé la parte comercial: prospección, propuestas e instalación en sitio.", en: "This is how I pitch it to a clinic in half a minute. I also ran the business side: prospecting, proposals and on-site setup." }],
    [0.855, 0.97, { es: "La prueba", en: "The proof" }, { es: "En producción desde septiembre de 2026 con una clínica dental real, con la API oficial de WhatsApp y el número de la propia clínica.", en: "In production since September 2026 with a real dental clinic, on the official WhatsApp API and the clinic’s own number." },
      [[{ es: "Pruebas automáticas", en: "Automated tests" }, "523"], [{ es: "Líneas de TypeScript", en: "Lines of TypeScript" }, "~14,000"]]],
  ],
  notas: [
    [{ es: "Qué es", en: "What it is" }, { es: "Un asistente con IA que atiende el WhatsApp de una clínica dental. Responde dudas, da precios y maneja la agenda de citas.", en: "An AI assistant that handles a dental clinic’s WhatsApp. It answers questions, gives prices and manages the appointment calendar." }],
    [{ es: "Para quién", en: "Who it is for" }, { es: "Para clínicas dentales en México, donde el WhatsApp se acumula y la recepción no alcanza a contestar todo.", en: "For dental clinics in Mexico, where WhatsApp piles up and the front desk cannot answer everything." }],
    [{ es: "Mi papel", en: "My role" }, { es: "Lo concebí, lo diseñé y lo llevé a producción. Dirigí a Claude Code para escribir el código, definí qué podía y qué no podía hacer el asistente, y revisé cada cambio.", en: "I conceived it, designed it and took it to production. I directed Claude Code to write the code, defined what the assistant could and could not do, and reviewed every change." }],
    [{ es: "Tecnología", en: "Technology" }, { es: "TypeScript, Node.js, SDK de Anthropic con tool use, WhatsApp Cloud API, Google Calendar y Supabase. 523 pruebas automáticas: cada cambio se comprueba solo antes de publicarse.", en: "TypeScript, Node.js, the Anthropic SDK with tool use, WhatsApp Cloud API, Google Calendar and Supabase. 523 automated tests: every change checks itself before it ships." }],
  ],
  enlaces: [[{ es: "El sitio del producto: yacontesto.com", en: "The product site: yacontesto.com" }, "https://yacontesto.com"]],
};
