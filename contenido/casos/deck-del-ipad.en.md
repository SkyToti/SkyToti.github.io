---
titulo: "An iPad deck for my live streams"
slug: "deck-del-ipad"
orden: 7.5
anio: 2026
tipo: "herramienta"
resumen: "I turned my iPad into a control panel for my live streams, backed by a Rust server that uses 2.8 MB of memory."
papel: "I designed every button around what I need mid-stream, directed the AI that wrote the server and the page, and tested it on real broadcasts."
tecnologia:
  - "Rust"
  - "OBS WebSocket"
  - "Server-Sent Events"
  - "HTML, CSS and JavaScript"
  - "Supabase"
cifras:
  - valor: "2.8 MB"
    etiqueta: "of memory for the Rust server"
  - valor: "0 %"
    etiqueta: "CPU while nobody is using it"
  - valor: "66"
    etiqueta: "automated tests, without touching the real OBS"
escena: "deck-ipad"
privado: true
portada: "/medios/deck-del-ipad/deck.webp"
medios:
  - tipo: "video"
    src: "/medios/deck-del-ipad/deck.mp4"
    poster: "/medios/deck-del-ipad/deck.jpg"
    ancho: 1194
    alto: 834
    alt: "Taps on the Deck: switching scene, muting and unmuting the mic, browsing Avatar, switching voice profile and opening Kick."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck.webp"
    ancho: 1440
    alto: 1006
    alt: "Live tab: five scenes (Game on air), mic, Discord and music mutes, Glossy, mark moment, and record / go-live buttons, with OBS status on top."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck-kick.webp"
    ancho: 1440
    alto: 1006
    alt: "Kick tab: today's title and game, game list, follower goal, recent events, test alerts and quick chat phrases."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck-avatar.webp"
    ancho: 1440
    alto: 1006
    alt: "Avatar tab: ten pixel-art avatar expressions (Normal, Wave, Laugh, Hype, Troll, Scared, Thinking, Sad, Angry, Asleep)."
  - tipo: "imagen"
    src: "/medios/deck-del-ipad/deck-voz.webp"
    ancho: 1440
    alto: 1006
    alt: "Voice and music tab: three voice profiles (Dubbing, Singer, Tuned) and a player with controls."
---

## What it is

A home-made Stream Deck. The official app does not run on Linux, so I built my own: a page that opens on the iPad and a small Rust server that talks to OBS, the program I stream with.

## Who it is for

For me, mid-stream. While I am playing and talking to chat there is no time to hunt for windows: I need big buttons that respond on the first tap.

## How it works

1. When the stream starts, the server starts on its own alongside OBS and shuts down when OBS closes.
2. The iPad opens the page over the home WiFi; actions require a key.
3. Each button sends an action: switch scenes on Kick and TikTok at once, mute the mic, change the avatar's face, or mark a moment to cut clips later.
4. A health light measures the stream (upload speed, dropped frames and OBS CPU) and vibrates if something drops.
5. The Kick tab changes the game and the title, shows channel events, and writes to chat as my bot or as me.

## My role

I decided which buttons were needed by using it on real streams, and also what it should not have: I tried sending video to the iPad and removed it because it stuttered. I directed Claude Code to write the server and the page, with tests against a fake OBS so the real one never breaks.

## The proof

66 automated tests pass against a fake OBS, including a stream that "drops" on purpose. A test with a headless browser caught a Safari trap: it only keeps six open connections per server, and buttons got stuck in a queue. It was fixed and the test stays forever.

With nobody connected the server sleeps: 2.8 MB of memory and 0 % CPU.

## Technology

Rust with only five dependencies, OBS WebSocket to control the stream, Server-Sent Events for live status, an HTML, CSS and JavaScript page built for Safari on the iPad, and Supabase for channel events.
