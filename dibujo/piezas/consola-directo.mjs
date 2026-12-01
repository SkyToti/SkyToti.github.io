// Deck del iPad · «La consola del directo»: el iPad acostado como tablero de seis botones grandes (dos escenas, micro,
// avatar, marcar y Kick, como la pestaña Directo de verdad) y, colgado arriba, el letrero «AL AIRE» apagado. Por la
// orilla derecha asoma la pata de Haku: pisa un botón y el letrero se enciende. Lienzo 720×560.
// Cada botón tiene su capa encendida (`activo<i>`, en reposo oculta salvo la escena «Juego», al aire como en la
// captura) y su ancla `b<i>` (centro) para hundirse; el letrero encendido es `aire` (opacidad 0 en reposo).
// Lo anima a mano components/paginas/inicio/escenarios/vivos-e.tsx (botones de verdad encima, en HTML).
import { L, P, E, RR } from '../kit/formas.mjs';
import { grupo, T } from './inventos-comun.mjs';

export const CONSOLA = {
  ancho: 720,
  alto: 560,
  /** cajas de los seis botones [x, y, w, h] en el lienzo */
  botones: [0, 1, 2, 3, 4, 5].map((i) => [81 + (i % 3) * 175, 160 + Math.floor(i / 3) * 170, 166, 160]),
  letrero: [230, 30, 260, 70],
  pata: [760, 236],
};
export const ETIQUETAS = {
  es: ['Juego', 'Platicando', 'Micro', 'Avatar', 'Marcar', 'Kick'],
  en: ['Game', 'Chatting', 'Mic', 'Avatar', 'Mark', 'Kick'],
};
const ACTIVO = 0;

function ipad() {
  return [
    grupo('sombra-ipad', [RR(56, 512, 600, 14, 7, { trama: 'sombra' })], { capa: 'luz' }),
    grupo('ipad', [
      RR(44, 128, 632, 390, 30, { rol: 'marco' }),
      RR(44, 128, 632, 390, 30, { linea: 'ext' }),
      RR(70, 150, 580, 346, 12, { rol: 'pantalla' }),
      RR(70, 150, 580, 346, 12, { linea: 'fino', tinta: 'viva' }),
      E([57, 323], 4, 4, { linea: 'fino', tinta: 'viva' }),
    ]),
  ];
}

function botones() {
  const g = [];
  CONSOLA.botones.forEach(([x, y, w, h], i) => {
    const anim = `b${i}`;
    const etiqueta = (idioma, tinta) => T(ETIQUETAS[idioma][i], x + 16, y + h - 22, { tam: 25, tinta, peso: 700 });
    g.push(grupo(`boton${i}`, [
      RR(x, y, w, h, 10, { rol: 'robot', mueve: [3, 3], anim }),
      RR(x, y, w, h, 10, { linea: 'int', anim }),
      // la «tecla»: el filo de abajo, que se ve más cuando se hunde
      L([x + 10, y + h - 6], [x + w - 10, y + h - 6], { linea: 'fino', tinta: 'noche', anim }),
    ]));
    g.push(grupo(`rotulo${i}-es`, [{ ...etiqueta('es', 'hueso'), anim }]));
    g.push(grupo(`rotulo${i}-en`, [{ ...etiqueta('en', 'hueso'), anim }]));
    g.push(grupo(`activo${i}`, [
      RR(x, y, w, h, 10, { rol: 'bloque', mueve: [3, 3], anim }),
      RR(x, y, w, h, 10, { linea: 'int', tinta: 'noche', anim }),
      { ...etiqueta('es', 'noche'), anim, rotulo: 'es' },
      { ...etiqueta('en', 'noche'), anim, rotulo: 'en' },
    ], i === ACTIVO ? {} : { opacidad: 0 }));
  });
  return g;
}

function letrero() {
  const [x, y, w, h] = CONSOLA.letrero;
  const cables = [L([x + 40, 0], [x + 40, y], { linea: 'fino', tinta: 'viva' }), L([x + w - 40, 0], [x + w - 40, y], { linea: 'fino', tinta: 'viva' })];
  const texto = (palabra, tinta) => T(palabra, x + w / 2, y + 48, { tam: 36, ancla: 'middle', tinta, peso: 800 });
  return [
    grupo('letrero', [...cables, RR(x, y, w, h, 14, { rol: 'marco' }), RR(x, y, w, h, 14, { linea: 'ext' })]),
    grupo('letrero-es', [texto('AL AIRE', 'viva')]),
    grupo('letrero-en', [texto('ON AIR', 'viva')]),
    grupo('aire', [
      RR(x, y, w, h, 14, { rol: 'bloque', anim: 'aire' }),
      RR(x, y, w, h, 14, { linea: 'ext', tinta: 'noche', anim: 'aire' }),
      { ...texto('AL AIRE', 'noche'), anim: 'aire', rotulo: 'es' },
      { ...texto('ON AIR', 'noche'), anim: 'aire', rotulo: 'en' },
      // rayitas de luz alrededor
      ...[[-22, 10, -8, 22], [-22, 60, -8, 50], [w + 22, 10, w + 8, 22], [w + 22, 60, w + 8, 50]].map(([a, b, c, d]) => L([x + a, y + b], [x + c, y + d], { linea: 'int', tinta: 'ambar', anim: 'aire' })),
    ], { opacidad: 0 }),
  ];
}

function pata() {
  const [px, py] = CONSOLA.pata;
  const a = { anim: 'pata' };
  return grupo('pata', [
    P(`M ${px + 20} ${py - 24} C ${px - 30} ${py - 28} ${px - 60} ${py - 22} ${px - 74} ${py - 14} L ${px - 74} ${py + 16} C ${px - 60} ${py + 22} ${px - 30} ${py + 26} ${px + 20} ${py + 24} Z`, { rol: 'pelaje', ...a }),
    P(`M ${px + 20} ${py - 24} C ${px - 30} ${py - 28} ${px - 60} ${py - 22} ${px - 74} ${py - 14}`, { linea: 'ext', ...a }),
    P(`M ${px - 74} ${py + 16} C ${px - 60} ${py + 22} ${px - 30} ${py + 26} ${px + 20} ${py + 24}`, { linea: 'ext', ...a }),
    E([px - 84, py + 1], 23, 21, { rol: 'puntas', ...a }),
    E([px - 84, py + 1], 23, 21, { linea: 'ext', ...a }),
    P(`M ${px - 99} ${py - 10} C ${px - 95} ${py - 6} ${px - 95} ${py - 1} ${px - 99} ${py + 2}`, { linea: 'int', tinta: 'noche', ...a }),
    P(`M ${px - 99} ${py + 6} C ${px - 95} ${py + 10} ${px - 95} ${py + 14} ${px - 99} ${py + 16}`, { linea: 'int', tinta: 'noche', ...a }),
    E([px - 79, py + 3], 6.5, 5.5, { rol: 'almohadilla', ...a }),
  ]);
}

function consola() {
  const anclas = { aire: [CONSOLA.letrero[0] + CONSOLA.letrero[2] / 2, CONSOLA.letrero[1] + CONSOLA.letrero[3] / 2], pata: CONSOLA.pata };
  CONSOLA.botones.forEach(([x, y, w, h], i) => (anclas[`b${i}`] = [x + w / 2, y + h / 2]));
  // los rótulos dentro de la capa encendida: uno por idioma; el texto del otro idioma se quita aquí
  const porIdioma = (grupos) => grupos.map((g) => ({ ...g, piezas: g.piezas.filter((p) => !p.rotulo) }));
  const capas = [...ipad(), ...botones(), ...letrero(), pata()];
  // la capa encendida lleva los dos idiomas: se separa en dos grupos (…-es / …-en) que el CSS esconde como los rótulos
  const grupos = [];
  for (const g of capas) {
    const conRotulo = g.piezas.filter((p) => p.rotulo);
    if (!conRotulo.length) {
      grupos.push(g);
      continue;
    }
    grupos.push(...porIdioma([g]));
    for (const idioma of ['es', 'en']) grupos.push({ ...g, nombre: `${g.nombre}-${idioma}`, piezas: conRotulo.filter((p) => p.rotulo === idioma) });
  }
  return {
    nombre: 'consola-directo',
    titulo: 'El iPad como consola del directo: seis botones grandes, el letrero «al aire» colgado arriba y la pata de Haku que pisa un botón',
    vb: [0, 0, CONSOLA.ancho, CONSOLA.alto],
    tope: 120,
    grupos,
    anclas,
    orden: [['sombra-ipad', 'ipad'], CONSOLA.botones.flatMap((_, i) => [`boton${i}`, `rotulo${i}-es`, `rotulo${i}-en`]), ['letrero', 'letrero-es', 'letrero-en'], ['pata']],
    gestos: {},
    alEntrar: [],
    alPasar: [],
  };
}

/** se registra sola en dibujo/generar.mjs (piezas con `ilustraciones()`) */
export function ilustraciones() {
  return [consola()];
}
