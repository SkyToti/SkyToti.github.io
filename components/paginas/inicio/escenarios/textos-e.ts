// Textos de interfaz de los escenarios «Laboratorio de mercados» y «Deck del iPad», en los dos idiomas. Viven aquí y no
// en ../textos.ts para que cada escenario se pueda rehacer sin tocar archivos comunes. Las cifras y los nombres de los
// botones salen del caso (contenido/casos/) y de la captura real de la deck (pestaña Directo).
import type { Idioma } from "@/lib/idioma";

export type TextosE = {
  /** nombre accesible de las cifras del caso */
  laPrueba: string;
  /** la máquina de Galton, para quien no la ve (datos del examen 2026) */
  maquina: string;
  /** botón que suelta otra tanda de bolitas */
  soltar: string;
  /** rótulo de la captura del radar */
  radar: string;
  /** la consola del directo (grupo de botones de juguete) */
  consola: string;
  /** nombre accesible de cada botón de la consola, en el orden del dibujo */
  botones: [string, string, string, string, string, string];
  /** se anuncia cuando el letrero cambia */
  alAire: string;
  fueraDelAire: string;
};

export const TEXTOS_E: Record<Idioma, TextosE> = {
  es: {
    laPrueba: "La prueba, en cifras",
    maquina:
      "Máquina de Galton con los datos reales del examen 2026: 11,708 estrategias caen como bolitas y forman la campana del azar, con la mediana en 51.5 % de aciertos. La línea del punto de equilibrio, 55.2 % con el pago de 81 %, casi ninguna la cruza.",
    soltar: "Soltar otra tanda",
    radar: "El radar en vivo",
    consola: "La consola del directo, de juguete: toca los botones",
    botones: ["Escena Juego", "Escena Platicando", "Micro al aire", "Cara del avatar", "Marcar momento", "Pestaña de Kick"],
    alAire: "Al aire",
    fueraDelAire: "Fuera del aire",
  },
  en: {
    laPrueba: "The proof, in numbers",
    maquina:
      "Galton board with the real data from the 2026 exam: 11,708 strategies fall like marbles and build the bell curve of chance, with the median at a 51.5 % hit rate. Almost none cross the break-even line, 55.2 % at an 81 % payout.",
    soltar: "Drop another batch",
    radar: "The live radar",
    consola: "The stream console, a toy version: press the buttons",
    botones: ["Game scene", "Chatting scene", "Mic on air", "Avatar face", "Mark moment", "Kick tab"],
    alAire: "On air",
    fueraDelAire: "Off air",
  },
};
