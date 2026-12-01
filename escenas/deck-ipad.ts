// `deck-ipad`: caso «Deck del iPad para mis directos» (5 pasos). OBS ⇄ servidor en Rust ⇄ iPad: el servidor nace con
// OBS (1), el iPad entra con su llave (2: compuerta), un botón cambia la escena en Kick y TikTok a la vez y la cara del
// avatar (3), el semáforo de salud mide la transmisión (4) y la pestaña de Kick cambia juego y título y escribe al chat
// (5). Cifras de contenido/casos/deck-del-ipad.*.md.
import type { Escena } from "./tipos";

const escena: Escena = {
  nombre: "deck-ipad",
  nodos: [
    {
      id: "ipad",
      tipo: "persona",
      etiqueta: { es: "IPAD", en: "IPAD" },
      nota: { es: "WiFi de la casa", en: "home WiFi" },
      ancho: [1, 3],
      alto: [1, 1],
    },
    {
      id: "servidor",
      tipo: "servicio",
      etiqueta: { es: "SERVIDOR RUST", en: "RUST SERVER" },
      nota: { es: "2.8 MB de memoria", en: "2.8 MB of memory" },
      ancho: [5, 3],
      alto: [1, 2.4],
    },
    { id: "obs", tipo: "servicio", etiqueta: { es: "OBS", en: "OBS" }, ancho: [9, 3], alto: [1, 3.8] },
    {
      id: "kick",
      tipo: "servicio",
      etiqueta: { es: "PESTAÑA KICK", en: "KICK TAB" },
      nota: { es: "juego, título y chat", en: "game, title and chat" },
      ancho: [5, 1],
      alto: [4, 1.4],
    },
    {
      id: "semaforo",
      tipo: "dato",
      etiqueta: { es: "SEMÁFORO", en: "HEALTH LIGHT" },
      nota: { es: "subida, cuadros y CPU", en: "upload, frames and CPU" },
      ancho: [5, 5.5],
      alto: [4, 3],
    },
    {
      id: "escenas",
      tipo: "fin",
      etiqueta: { es: "KICK + TIKTOK", en: "KICK + TIKTOK" },
      nota: { es: "la misma escena a la vez", en: "the same scene at once" },
      ancho: [12, 1.5],
      alto: [1, 6],
    },
    { id: "avatar", tipo: "fin", etiqueta: { es: "AVATAR", en: "AVATAR" }, ancho: [12, 4.5], alto: [4, 6] },
  ],
  trazos: [
    { id: "ipad-servidor", de: "ipad", a: "servidor" },
    { id: "servidor-obs", de: "servidor", a: "obs" },
    { id: "obs-escenas", de: "obs", a: "escenas" },
    { id: "obs-avatar", de: "obs", a: "avatar", alto: { via: 4.9 } },
    { id: "servidor-semaforo", de: "servidor", a: "semaforo", alto: { forma: "hv" } },
    { id: "servidor-kick", de: "servidor", a: "kick", alto: { forma: "hv" } },
  ],
  compuertas: [{ id: "llave", en: "ipad-servidor", etiqueta: { es: "LLAVE", en: "KEY" } }],
  cotas: [{ id: "pruebas", junto: "obs", valor: 66, etiqueta: { es: "pruebas sin el OBS real", en: "tests, no real OBS" } }],
  pasos: [
    { acciones: [{ enciende: "obs" }, { dibuja: "servidor-obs" }, { pulso: "servidor-obs", vuelve: true }, { enciende: "servidor" }] },
    {
      acciones: [
        { enciende: "ipad" },
        { dibuja: "ipad-servidor" },
        { pulso: "ipad-servidor", color: "alto" },
        { compuerta: "llave", estado: "detiene" },
        { compuerta: "llave", estado: "abre" },
        { pulso: "ipad-servidor" },
      ],
    },
    {
      acciones: [
        { pulso: "servidor-obs" },
        { dibuja: ["obs-escenas", "obs-avatar"] },
        { pulsos: ["obs-escenas", "obs-avatar"] },
        { marca: "escenas", como: "hecho" },
        { enciende: "avatar" },
      ],
    },
    { acciones: [{ dibuja: "servidor-semaforo" }, { pulso: "servidor-semaforo", vuelve: true }, { enciende: "semaforo" }, { cuenta: "pruebas" }] },
    { acciones: [{ dibuja: "servidor-kick" }, { pulso: "servidor-kick", vuelve: true }, { marca: "kick", como: "hecho" }] },
  ],
};

export default escena;
