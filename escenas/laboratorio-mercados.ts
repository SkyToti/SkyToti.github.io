// `laboratorio-mercados`: caso «Laboratorio de mercados» (5 pasos). Cadena de cinco nodos, uno por paso de «Cómo
// funciona»: los precios entran al simulador (cota: 87 millones de operaciones), el examen de 2026 los compara contra el
// azar (compuerta: el primer pulso se detiene), lo que sobrevive pasa al radar en vivo (globo: el aviso de 15 s) y al
// final los números dan el veredicto (cota: 6 estrategias pasan los tres años). Cifras de contenido/casos/.
import type { Escena, Nodo, Paso, Trazo } from "./tipos";

const NODOS: Omit<Nodo, "ancho" | "alto">[] = [
  {
    id: "precios",
    tipo: "dato",
    etiqueta: { es: "PRECIOS 3 AÑOS", en: "PRICES, 3 YEARS" },
    nota: { es: "minuto a minuto", en: "minute by minute" },
  },
  {
    id: "simulador",
    tipo: "servicio",
    etiqueta: { es: "SIMULADOR RUST", en: "RUST SIMULATOR" },
    nota: { es: "14,580 estrategias", en: "14,580 strategies" },
  },
  {
    id: "examen",
    tipo: "dato",
    etiqueta: { es: "EXAMEN 2026", en: "2026 EXAM" },
    nota: { es: "un año que no vio", en: "a year it never saw" },
  },
  {
    id: "radar",
    tipo: "servicio",
    etiqueta: { es: "RADAR EN VIVO", en: "LIVE RADAR" },
    nota: { es: "califica cada aviso", en: "grades every alert" },
  },
  {
    id: "veredicto",
    tipo: "fin",
    etiqueta: { es: "VEREDICTO", en: "VERDICT" },
    nota: { es: "lo dan los números", en: "the numbers decide" },
  },
];

// En el celular van en zigzag: la cota del simulador y el globo del radar quedan a su lado, en la columna libre.
const ALTO: Nodo["alto"][] = [[2.5, 1], [1, 2.3], [2.5, 3.6], [1, 4.9], [2.5, 6.2]];
const nodos: Nodo[] = NODOS.map((n, i) => ({ ...n, ancho: [1 + (i * 11) / 4, 3], alto: ALTO[i]! }));
const trazos: Trazo[] = nodos.slice(1).map((n, i) => ({ id: `${nodos[i]!.id}-${n.id}`, de: nodos[i]!.id, a: n.id }));

const pasos: Paso[] = [
  { acciones: [{ enciende: "precios" }, { espera: 0.5 }] },
  { acciones: [{ dibuja: "precios-simulador" }, { pulso: "precios-simulador" }, { enciende: "simulador" }, { cuenta: "operaciones" }] },
  {
    acciones: [
      { dibuja: "simulador-examen" },
      { pulso: "simulador-examen" },
      { enciende: "examen" },
      { dibuja: "examen-radar" },
      { pulso: "examen-radar", color: "alto" },
      { compuerta: "azar", estado: "detiene" },
      { compuerta: "azar", estado: "abre" },
      { pulso: "examen-radar" },
    ],
  },
  { acciones: [{ enciende: "radar" }, { globo: "aviso" }] },
  { acciones: [{ dibuja: "radar-veredicto" }, { pulso: "radar-veredicto" }, { marca: "veredicto", como: "hecho" }, { cuenta: "pasan" }] },
];

const escena: Escena = {
  nombre: "laboratorio-mercados",
  nodos,
  trazos,
  compuertas: [{ id: "azar", en: "examen-radar", etiqueta: { es: "VS AZAR", en: "VS CHANCE" } }],
  cotas: [
    { id: "operaciones", junto: "simulador", valor: 87, sufijo: " M", etiqueta: { es: "operaciones en 2.9 s", en: "trades in 2.9 s" } },
    { id: "pasan", junto: "veredicto", valor: 6, etiqueta: { es: "pasan los tres años", en: "pass all three years" } },
  ],
  globos: [
    {
      id: "aviso",
      junto: "radar",
      texto: { es: "Aviso: 15 s antes de la oportunidad", en: "Alert: 15 s before the opportunity" },
      lado: "sale",
    },
  ],
  pasos,
};

export default escena;
