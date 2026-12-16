// El consultorio: un día de la clínica dental en su CRM. Molde y claves: ../../MOLDE-CASO.md. Coordenadas = fracciones del mundo; p = avance 0 → 1.
(window.CASOS = window.CASOS || {})["crm-dental"] = (() => {
  const IH = [0.5256, 0.5144, "I"], IV = [0.5, 0.395, "I"];               // el monitor llenando la ventana (horizontal / vertical)
  const k = (p, v) => [p, ...v];
  const M = "img/caso/crm-dental/";
  return {
  titulo: { es: "CRM dental", en: "Dental CRM" },
  sub: { es: "Donde una clínica dental lleva su agenda, sus pacientes, sus presupuestos y su caja", en: "Where a dental clinic keeps its schedule, patients, treatment quotes and cash register" },
  alto: 1350,
  mundo: { ar: 1350 / 2400, foto: "img/crm-dental/k1.webp", borroso: "img/crm-dental/k1-borroso.webp" },
  objeto: "fichero",
  letrero: [0.5, 0.8],
  camara: { cerca: 2.93,
    H: [[0, 0.5, 0.56, 1], [0.03, 0.5, 0.56, 1.02], [0.07, 0.42, 0.52, 1.3], k(0.12, IH), k(0.2, IH),
      [0.24, 0.67, 0.55, 1.9], [0.33, 0.67, 0.55, 1.9], k(0.36, IH), k(0.44, IH),
      [0.465, 0.66, 0.62, 1.8], [0.52, 0.66, 0.62, 1.8], k(0.54, IH), k(0.59, IH),
      [0.615, 0.4, 0.58, 1.8], [0.65, 0.4, 0.58, 1.8], k(0.67, IH), k(0.71, IH),
      [0.725, 0.5, 0.48, 1.4], [0.765, 0.5, 0.48, 1.4], k(0.785, IH), k(0.835, IH),
      [0.875, 0.45, 0.6, 1.15], [1, 0.45, 0.6, 1.15]],
    V: [[0, 0.27, 0.41, 1.22], [0.03, 0.27, 0.41, 1.22], [0.07, 0.33, 0.41, 1.22], k(0.12, IV), k(0.2, IV),
      [0.24, 0.72, 0.55, 1], [0.33, 0.72, 0.55, 1], k(0.36, IV), k(0.44, IV),
      [0.465, 0.7, 0.62, 1.15], [0.52, 0.7, 0.62, 1.15], k(0.54, IV), k(0.59, IV),
      [0.615, 0.33, 0.41, 1.22], [0.65, 0.33, 0.41, 1.22], k(0.67, IV), k(0.71, IV),
      [0.725, 0.56, 0.41, 1.22], [0.765, 0.56, 0.41, 1.22], k(0.785, IV), k(0.835, IV),
      [0.875, 0.38, 0.41, 1.22], [1, 0.38, 0.41, 1.22]], borrosoV: [1.3] },
  pantalla: { pieza: "monitor", tam: [1280, 788], cristal: [[0.0809, 0.0889], [0.9159, 0.0903], [0.9176, 0.647], [0.0832, 0.6432]],
    estados: [
      [0, 0.3, M + "4-agenda-hoy-1280.webp", { es: "Agenda del día por sillón, con datos de una clínica ficticia", en: "The day’s schedule by chair, with data from a fictional clinic" }],
      [0.3, 0.47, M + "7-expediente-1280.webp", { es: "Expediente clínico con una nota firmada y cerrada", en: "Clinical record with a signed, closed note" }],
      [0.47, 0.6, M + "presupuesto.webp", { es: "Presupuesto de un paciente ficticio, con la firma de aceptación", en: "A fictional patient’s treatment quote, with the acceptance signature" }],
      [0.6, 0.752, M + "caja.webp", { es: "Corte de caja: lo cobrado en efectivo y con tarjeta", en: "Cash register closing: what was collected in cash and by card" }],
      [0.752, 0.86, M + "5-whatsapp-1280.webp", { es: "Una cita agendada por la recepcionista de WhatsApp aparece en la agenda", en: "An appointment booked by the WhatsApp receptionist shows up on the schedule" }],
      [0.86, 1.01, M + "tablero-1280.webp", { es: "Tablero del dueño: citas de la semana, pacientes nuevos y lo cobrado", en: "Owner dashboard: appointments this week, new patients and money collected" }]] },
  piezas: [
    { id: "haku", pz: [0.297, 0.575, 0.11, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.05, despiertaV: 0.05, duerme: 0.875 } },
    // el frente del asiento le tapa la orilla de abajo; la lámpara del sillón se enciende y lo despierta
    { id: "tapa-haku", src: "img/crm-dental/tapa-haku.webp", pz: [0.2975, 0.6000, 0.1050, 70 / 252],
      destellos: { centro: [0.232, 0.185], ancho: 0.13, en: [0.04] } },
    { id: "monitor", src: "img/comun/monitor.webp", pz: [0.5, 0.715, 0.2, 0.925] },
    // la ficha del paciente: asoma del cajón abierto del archivero y vuela a la mesa
    { id: "ficha", src: "img/crm-dental/ficha.webp", tarde: true, origen: "50% 100%", pz: [0.64, 0.738, 0.036, 0.7986], ve: [[0.25, 1]],
      viajes: [{ desde: 0.25, hasta: 0.265, cuadros: 3, de: [0.815, 0.505], a: [0.815, 0.465] },
               { desde: 0.27, hasta: 0.305, cuadros: 8, arco: 0.16, balanceo: -22, escala: 1.7 }] },
    // el lápiz: del montón de papeles a la ficha, y firma
    { id: "lapiz", src: "img/crm-dental/lapiz.webp", origen: "8% 85%", pz: [0.672, 0.705, 0.045, 0.8663],
      viajes: [{ desde: 0.465, hasta: 0.49, cuadros: 6, de: [0.79, 0.70], a: [0.655, 0.70], arco: 0.07 }, { desde: 0.495, hasta: 0.52, cuadros: 6 }],
      giros: [{ desde: 0.495, hasta: 0.5, cuadros: 2, de: 0, a: -10 }, { desde: 0.5, hasta: 0.505, cuadros: 2, a: 6 }, { desde: 0.505, hasta: 0.51, cuadros: 2, a: -8 },
              { desde: 0.51, hasta: 0.515, cuadros: 2, a: 5 }, { desde: 0.515, hasta: 0.52, cuadros: 2, a: 0 }] },
    // lo que cayó de la repisa: el fichero con su calendario; brinca cuando entra la cita de WhatsApp
    { id: "fichero", src: "img/cuarto/P02.webp", pz: [0.22, 0.735, 0.09, 685 / 720],
      viajes: [{ desde: 0.753, hasta: 0.765, cuadros: 4, arco: 0.015, balanceo: 6 }, { desde: 0.893, hasta: 0.905, cuadros: 4, arco: 0.012, balanceo: -5 }],
      destellos: { centro: [0.24, 0.69], ancho: 0.07, en: [0.766, 0.906] } },
    { id: "caja", src: "img/crm-dental/caja.webp", pz: [0.345, 0.735, 0.07, 1.0411],
      destellos: { centro: [0.345, 0.66], ancho: 0.1, en: [0.647] } },
    // el cobro: la moneda cae dentro de la caja
    { id: "moneda", src: "img/crm-dental/moneda.webp", tarde: true, pz: [0.348, 0.68, 0.022, 0.8588], ve: [[0.62, 1]],
      viajes: [{ desde: 0.62, hasta: 0.645, cuadros: 7, de: [0.355, 0.3], giro: 540 }] },
  ],
  // el mensaje de WhatsApp: entra por la ventana y se mete al monitor
  volador: { src: "img/recepcionista-ia/globo-hueso.webp", ancho: 0.04, ar: 0.9295, aleteo: 4, oculto: [[0, 0.72], [0.752, 1]],
    ruta: [[0, 0.62, 0.28], [0.72, 0.62, 0.28], [0.735, 0.58, 0.36], [0.75, 0.52, 0.5], [1, 0.52, 0.5]] },
  tickets: [
    [0.06, 0.2, { es: "1 · La agenda", en: "1 · The schedule" }, { es: "Recepción abre la agenda de cada doctor y ve el día entero, sillón por sillón.", en: "The front desk opens each doctor’s schedule and sees the whole day, chair by chair." }],
    [0.21, 0.33, { es: "2 · Llega un paciente", en: "2 · A patient comes in" }, { es: "Su cita entra en un hueco libre y su expediente queda a la mano del doctor.", en: "The appointment goes into a free slot and the record is ready for the doctor." }, null, "izq"],
    [0.34, 0.44, { es: "3 · El expediente", en: "3 · The clinical record" }, { es: "El doctor escribe la nota, la firma y la cierra. Lo cerrado ya no cambia.", en: "The doctor writes the note, signs it and closes it. Once closed, it stays as it is." }],
    [0.45, 0.59, { es: "4 · El presupuesto", en: "4 · The quote" }, { es: "Con el paciente en el sillón, el doctor arma el presupuesto y el paciente lo firma ahí mismo.", en: "With the patient in the chair, the doctor builds the quote and the patient signs it right there." }],
    [0.6, 0.71, { es: "5 · La caja", en: "5 · The cash register" }, { es: "Recepción cobra y registra el pago. Al cerrar el día, el corte separa lo cobrado en efectivo y con tarjeta.", en: "The front desk takes the payment and records it. At closing time, the cash count splits cash from card." }],
    [0.72, 0.85, { es: "6 · Y el WhatsApp", en: "6 · And WhatsApp" }, { es: "La recepcionista de WhatsApp lee de aquí precios, horarios y la agenda. La cita que agenda aparece aquí.", en: "The WhatsApp receptionist reads prices, hours and the schedule from here. The appointments it books show up here." }],
    [0.87, 0.98, { es: "La prueba", en: "The proof" }, { es: "Cada cambio se comprueba solo, también recorriendo la app como lo haría una persona.", en: "Every change checks itself, including runs that go through the app the way a person would." },
      [[{ es: "Pruebas automáticas aprobadas", en: "Automated tests passing" }, "420"], [{ es: "Líneas de TypeScript", en: "Lines of TypeScript" }, "~34,700"], [{ es: "Commits (cambios guardados)", en: "Commits (saved changes)" }, "99"]]],
  ],
  notas: [
    [{ es: "Qué es", en: "What it is" }, { es: "Una aplicación para el consultorio. Ahí viven la agenda de cada doctor, los pacientes, los presupuestos, los cobros y la caja.", en: "An application for the clinic. It holds each doctor’s schedule, the patients, the treatment quotes, the payments and the cash register." }],
    [{ es: "Para quién", en: "Who it is for" }, { es: "Para recepción, doctores y dueños de clínicas dentales. La recepcionista de WhatsApp lee de aquí los precios, los horarios y la agenda.", en: "For front desk staff, doctors and owners of dental clinics. The WhatsApp receptionist reads prices, hours and the schedule from here." }],
    [{ es: "Mi papel", en: "My role" }, { es: "Decidí qué debía resolver y cómo se organizaba por dentro. Dirigí a Claude Code, escribí las reglas que no se podían romper y revisé cada cambio. Nada se acepta sin que pasen las pruebas.", en: "I decided what it had to solve and how it was organized inside. I directed Claude Code, wrote the rules that could not be broken and reviewed every change. Nothing is accepted unless the tests pass." }],
    [{ es: "Tecnología", en: "Technology" }, { es: "React 19, Vite, TypeScript, Supabase (PostgreSQL), Vitest, Playwright, app instalable (PWA) y monorepo con pnpm.", en: "React 19, Vite, TypeScript, Supabase (PostgreSQL), Vitest, Playwright, an installable app (PWA) and a pnpm monorepo." }],
  ],
  enlaces: [[{ es: "Abrir la demo (datos de ejemplo)", en: "Open the demo (sample data)" }, "demo/crm/"]],
  };
})();
