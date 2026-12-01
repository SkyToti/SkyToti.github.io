---
titulo: "Deck del iPad para mis directos"
slug: "deck-del-ipad"
orden: 7.5
anio: 2026
tipo: "herramienta"
resumen: "Convertí mi iPad en un panel de control para mis transmisiones en vivo, con un servidor en Rust que usa 2.8 MB de memoria."
papel: "Diseñé cada botón según lo que necesito en pleno directo, dirigí a la IA que escribió el servidor y la página, y la probé en transmisiones reales."
tecnologia:
  - "Rust"
  - "OBS WebSocket"
  - "Server-Sent Events"
  - "HTML, CSS y JavaScript"
  - "Supabase"
cifras:
  - valor: "2.8 MB"
    etiqueta: "de memoria del servidor en Rust"
  - valor: "0 %"
    etiqueta: "de CPU mientras nadie lo usa"
  - valor: "66"
    etiqueta: "pruebas automáticas, sin tocar el OBS real"
escena: "deck-ipad"
privado: true
portada: "/medios/deck-del-ipad/deck.webp"
medios:
  - tipo: "video"
    src: "/medios/deck-del-ipad/deck.mp4"
    poster: "/medios/deck-del-ipad/deck.jpg"
    ancho: 1194
    alto: 834
    alt: "Toques en la Deck: cambia de escena, silencia y reactiva el micro, recorre Avatar, cambia de perfil de voz y abre Kick."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck.webp"
    ancho: 1440
    alto: 1006
    alt: "Pestaña Directo: cinco escenas (Juego al aire), silenciar micro, Discord y música, Glossy, marcar momento, y botones de grabar y salir al aire, con estado de OBS arriba."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck-kick.webp"
    ancho: 1440
    alto: 1006
    alt: "Pestaña Kick: título y juego del día, lista de juegos, meta de seguidores, eventos recientes, alertas de prueba y frases rápidas para el chat."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck-avatar.webp"
    ancho: 1440
    alto: 1006
    alt: "Pestaña Avatar: diez expresiones del avatar en píxeles (Normal, Saludo, Risa, Hype, Troll, Susto, Pienso, Triste, Enojado, Dormido)."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck-voz.webp"
    ancho: 1440
    alto: 1006
    alt: "Pestaña Voz y música: tres perfiles de voz (Doblaje, Cantante, Afinado) y reproductor con controles."
---

## Qué es

Un Stream Deck hecho en casa. La app oficial no funciona en Linux, así que construí la mía: una página que se abre en el iPad y un servidor pequeño en Rust que habla con OBS, el programa con el que transmito.

## Para quién

Para mí, en pleno directo. Cuando estoy jugando y hablando con el chat no hay tiempo de buscar ventanas: necesito botones grandes que respondan al primer toque.

## Cómo funciona

1. Al iniciar el directo, el servidor se prende solo junto con OBS y se apaga cuando OBS se cierra.
2. El iPad abre la página por el WiFi de la casa; las acciones piden una llave.
3. Cada botón manda una acción: cambiar de escena en Kick y TikTok a la vez, silenciar el micrófono, cambiar la cara del avatar o marcar un momento para sacar clips después.
4. Un semáforo de salud mide la transmisión (velocidad de subida, cuadros perdidos y CPU de OBS) y vibra si algo se cae.
5. La pestaña de Kick cambia el juego y el título, enseña los eventos del canal y escribe al chat como mi bot o como yo.

## Mi papel

Decidí qué botones hacían falta usándolo en directos reales, y también lo que no debía tener: probé mandar video al iPad y lo quité porque se trababa. Dirigí a Claude Code para escribir el servidor y la página, con pruebas contra un OBS falso para no romper el real.

## La prueba

66 pruebas automáticas aprobadas contra un OBS falso, incluido un directo que «se cae» a propósito. Una prueba con un navegador sin ventana encontró una trampa de Safari: solo deja seis conexiones abiertas por servidor y los botones se quedaban en cola. Se corrigió y la prueba quedó para siempre.

Sin nadie conectado, el servidor duerme: 2.8 MB de memoria y 0 % de CPU.

## Tecnología

Rust con solo cinco dependencias, OBS WebSocket para controlar la transmisión, Server-Sent Events para el estado en vivo, una página de HTML, CSS y JavaScript hecha para Safari en el iPad, y Supabase para los eventos del canal.
