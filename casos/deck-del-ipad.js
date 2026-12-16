// El directo: la deck del iPad. Molde y claves: ../../MOLDE-CASO.md. Coordenadas = fracciones del mundo; p = avance 0 → 1.
// Historia: el servidor se prende con OBS (el semáforo pasa a verde y el aro se enciende), un toque en el iPad hace cada cosa,
// llega el chat, se marca un momento, el semáforo avisa de una caída y vuelve; al final nadie lo usa y todo se duerme.
(window.CASOS = window.CASOS || {})["deck-del-ipad"] = {
  titulo: { es: "Deck del iPad", en: "iPad deck" },
  sub: { es: "Mi iPad como panel de control de mis transmisiones en vivo", en: "My iPad as the control panel for my live streams" },
  alto: 1350,
  mundo: { ar: 1350 / 2400, foto: "img/deck-del-ipad/k1.webp", borroso: "img/deck-del-ipad/k1-borroso.webp" },
  objeto: "deck",
  letrero: [0.5, 0.86],
  // «I» = el iPad llenando la ventana; en horizontal el iPad queda a la izquierda y el papel a la derecha
  camara: { cerca: 2.8,
    H: [[0, 0.5, 0.6, 1], [0.03, 0.5, 0.6, 1.02], [0.08, 0.64, 0.66, 1.45], [0.15, 0.64, 0.66, 1.45],
      [0.2, 0.513, 0.574, "I"], [0.42, 0.513, 0.574, "I"], [0.46, 0.66, 0.6, 1.9], [0.505, 0.66, 0.6, 1.9],
      [0.53, 0.36, 0.62, 1.75], [0.59, 0.36, 0.62, 1.75], [0.62, 0.513, 0.574, "I"], [0.74, 0.513, 0.574, "I"],
      [0.775, 0.68, 0.62, 2], [0.83, 0.68, 0.62, 2], [0.88, 0.64, 0.63, 1.3], [1, 0.64, 0.63, 1.3]],
    V: [[0, 0.3, 0.62, 1], [0.03, 0.3, 0.62, 1], [0.07, 0.8, 0.6, 1.04], [0.105, 0.8, 0.6, 1.04], [0.125, 0.66, 0.417, 1.2], [0.155, 0.66, 0.417, 1.2],
      [0.2, 0.47, 0.49, "I"], [0.42, 0.47, 0.49, "I"], [0.455, 0.69, 0.417, 1.2], [0.505, 0.69, 0.417, 1.2],
      [0.53, 0.25, 0.6, 1.02], [0.59, 0.25, 0.6, 1.02], [0.62, 0.47, 0.49, "I"], [0.74, 0.47, 0.49, "I"],
      [0.775, 0.66, 0.417, 1.2], [0.83, 0.66, 0.417, 1.2], [0.88, 0.76, 0.6, 1.02], [1, 0.76, 0.6, 1.02]] },
  // la prueba real: la deck en el iPad (el video se corta antes de la pestaña que enseña títulos de juegos)
  pantalla: { pieza: "ipad", tam: [1194, 834], cristal: [[0.1197, 0.086], [0.9011, 0.0537], [0.9547, 0.72], [0.1667, 0.7901]],
    estados: [
      [0, 0.5, "img/deck-del-ipad/deck.mp4", { es: "Toques en la deck: cambia de escena, silencia y reactiva el micro, recorre las caras del avatar y cambia de perfil de voz", en: "Taps on the deck: switching scene, muting and unmuting the mic, browsing the avatar’s faces and switching voice profile" }],
      [0.5, 0.68, "img/caso/deck-del-ipad/deck-avatar.webp", { es: "Pestaña Avatar: diez expresiones del avatar en píxeles", en: "Avatar tab: ten pixel-art avatar expressions" }],
      [0.68, 0.8, "img/caso/deck-del-ipad/deck-voz.webp", { es: "Pestaña Voz y música: tres perfiles de voz y el reproductor", en: "Voice and music tab: three voice profiles and the player" }],
      [0.8, 1.001, "img/caso/deck-del-ipad/deck.webp", { es: "Pestaña Directo: escenas, micro, marcar momento, grabar y salir al aire, con el estado de OBS arriba", en: "Live tab: scenes, mic, mark moment, record and go live, with OBS status on top" }]] },
  // piezas, de atrás hacia adelante
  piezas: [
    // el aro de luz del propio mundo: se enciende mientras se transmite y se apaga cuando nadie lo usa
    { id: "aro", src: "img/deck-del-ipad/aro.webp", pz: [0.7625, 0.565, 0.115, 216 / 276],
      destellos: { centro: [0.763, 0.502], ancho: 0.13, en: [0.06], durante: [[0.14, 0.77], [0.81, 0.905]] } },
    { id: "aro-apagado", src: "img/deck-del-ipad/aro-apagado.webp", tarde: true, pz: [0.759, 0.64, 0.138, 338 / 331], ve: [[0.905, 1]] },
    { id: "semaforo", src: "img/deck-del-ipad/semaforo.webp", pz: [0.655, 0.69, 0.042, 900 / 374], ve: [[0, 0.14], [0.77, 0.81]],
      destellos: { centro: [0.6653, 0.5358], ancho: 0.04, en: [0.772] } },
    { id: "semaforo-verde", src: "img/deck-del-ipad/semaforo-verde.webp", tarde: true, pz: [0.655, 0.69, 0.042, 900 / 374], ve: [[0.14, 0.77], [0.81, 1]],
      destellos: { centro: [0.6653, 0.5942], ancho: 0.045, en: [0.142, 0.812] } },
    { id: "bandera", src: "img/deck-del-ipad/bandera.webp", tarde: true, pz: [0.328, 0.705, 0.046, 786 / 565], brota: { desde: 0.525, hasta: 0.545, cuadros: 5 } },
    { id: "deck", src: "img/cuarto/P08.webp", pz: [0.252, 0.738, 0.1, 541 / 720] },
    { id: "micro", src: "img/deck-del-ipad/micro.webp", pz: [0.172, 0.726, 0.048, 631 / 535],
      viajes: [{ desde: 0.552, hasta: 0.56, cuadros: 2, arco: 0.006, balanceo: 9 }, { desde: 0.56, hasta: 0.568, cuadros: 2, arco: 0.005, balanceo: -9 },
               { desde: 0.568, hasta: 0.576, cuadros: 2, arco: 0.004, balanceo: 7 }, { desde: 0.576, hasta: 0.584, cuadros: 2, arco: 0.003, balanceo: -5 }] },
    { id: "ipad", src: "img/puesto/ipad.webp", pz: [0.47, 0.735, 0.215, 1180 / 1400] },
    // el chat: entra volando por la derecha y se planta junto al semáforo
    { id: "globo", src: "img/deck-del-ipad/globo-chat.webp", tarde: true, pz: [0.716, 0.728, 0.05, 770 / 578], ve: [[0.445, 1]],
      viajes: [{ desde: 0.445, hasta: 0.49, cuadros: 9, de: [0.93, 0.64], arco: 0.05, balanceo: -18 }] },
    { id: "haku", pz: [0.845, 0.895, 0.14, 362 / 459], gato: { cuadros: "img/haku-D{n}.webp", despierta: 0.065, despiertaV: 0.075, duerme: 0.905 } },
    { id: "tapa-haku", src: "img/deck-del-ipad/tapa-haku.webp", pz: [0.845, 0.93, 0.186, 95 / 446] },
  ],
  tickets: [
    [0.04, 0.125, { es: "En pleno directo", en: "Mid-stream" }, { es: "Mientras hablo con el chat no hay tiempo de buscar ventanas. Necesito botones grandes que respondan al primer toque.", en: "While I talk to chat there is no time to hunt for windows. I need big buttons that respond on the first tap." }],
    [0.125, 0.2, { es: "Se prende con OBS", en: "It starts with OBS" }, { es: "La app oficial no corre en Linux, así que hice la mía: un servidor pequeño en Rust que se prende con OBS y se apaga cuando OBS se cierra.", en: "The official app doesn’t run on Linux, so I made my own: a small Rust server that starts with OBS and shuts down when OBS closes." }],
    [0.21, 0.42, { es: "Un toque, una acción", en: "One tap, one action" }, { es: "Cambio de escena en Kick y TikTok a la vez, silencio el micro, cambio la cara del avatar o la voz. Cada acción pide una llave.", en: "I switch scenes on Kick and TikTok at once, mute the mic, change the avatar’s face or the voice. Every action needs a key." }],
    [0.44, 0.515, { es: "Lo que pasa en el canal", en: "What happens on the channel" }, { es: "La pestaña de Kick cambia el título, enseña los eventos del canal y escribe al chat como mi bot o como yo.", en: "The Kick tab changes the title, shows channel events and writes to chat as my bot or as me." }],
    [0.52, 0.605, { es: "Marcar el momento", en: "Mark the moment" }, { es: "Un toque marca el momento para sacar clips después. Otro silencia el micro y otro lo regresa.", en: "One tap marks the moment so I can cut clips later. Another mutes the mic, another brings it back." }],
    [0.62, 0.745, { es: "Útil o fuera", en: "Useful or gone" }, { es: "Diez caras para el avatar y tres perfiles de voz, a un toque. Probé mandar también el video al iPad y lo quité: se trababa.", en: "Ten faces for the avatar and three voice profiles, one tap away. I tried sending video to the iPad too and removed it: it stuttered." }],
    [0.765, 0.85, { es: "Si algo se cae, avisa", en: "If something drops, it tells me" }, { es: "Un semáforo de salud mide la velocidad de subida, los cuadros perdidos y el CPU de OBS, y vibra si algo se cae.", en: "A health light measures upload speed, dropped frames and OBS CPU, and vibrates if something drops." }],
    [0.875, 0.98, { es: "La prueba", en: "The proof" }, { es: "66 pruebas contra un OBS falso, incluido un directo que se cae a propósito. Sin nadie conectado, el servidor duerme.", en: "66 tests against a fake OBS, including a stream that drops on purpose. With nobody connected, the server sleeps." },
      [[{ es: "Memoria del servidor", en: "Server memory" }, "2.8 MB"], [{ es: "CPU sin nadie conectado", en: "CPU with nobody connected" }, "0 %"], [{ es: "Pruebas automáticas", en: "Automated tests" }, "66"]]],
  ],
  notas: [
    [{ es: "Qué es", en: "What it is" }, { es: "Un Stream Deck hecho en casa: una página que se abre en el iPad y un servidor pequeño en Rust que habla con OBS, el programa con el que transmito.", en: "A homemade Stream Deck: a page that opens on the iPad and a small Rust server that talks to OBS, the program I stream with." }],
    [{ es: "Para quién", en: "Who it is for" }, { es: "Para mí, en pleno directo. Cuando estoy hablando con el chat no hay tiempo de buscar ventanas: necesito botones grandes que respondan al primer toque.", en: "For me, mid-stream. While I am talking to chat there is no time to hunt for windows: I need big buttons that respond on the first tap." }],
    [{ es: "Mi papel", en: "My role" }, { es: "Decidí qué botones hacían falta usándolo en directos reales, y también lo que no debía tener. Dirigí a Claude Code para escribir el servidor y la página, con pruebas contra un OBS falso para no romper el real.", en: "I decided which buttons were needed by using it on real streams, and also what it should not have. I directed Claude Code to write the server and the page, with tests against a fake OBS so the real one never breaks." }],
    [{ es: "Tecnología", en: "Technology" }, { es: "Rust con solo cinco dependencias, OBS WebSocket para controlar la transmisión, Server-Sent Events para el estado en vivo, una página de HTML, CSS y JavaScript hecha para Safari en el iPad, y Supabase para los eventos del canal.", en: "Rust with only five dependencies, OBS WebSocket to control the stream, Server-Sent Events for live status, an HTML, CSS and JavaScript page built for Safari on the iPad, and Supabase for channel events." }],
  ],
};
