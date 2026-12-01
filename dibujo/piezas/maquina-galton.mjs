// Laboratorio de mercados · «La máquina de Galton»: un tablero de clavos ALTO (640×1180) por el que caen las
// estrategias como bolitas y se apilan en columnas: la campana del AZAR, centrada en ~51.5 %. La línea ámbar vertical
// es el punto de equilibrio (55.2 % con el pago de 81 %): casi ninguna columna la cruza (esas pocas, en ámbar). La
// punteada es el de 52.1 % (pago de 92 %). Las alturas finales de las columnas salen de los datos REALES del examen
// 2026 (components/mundo/inventos/galton-examen-2026.ts). Haku vigila parado en una repisa junto a la línea: su pata
// regresa a la bolita que intenta cruzarla.
// Se pinta en el servidor con <Dibujo vivo> (entrada y hervor del kit); las bolitas, el crecer de las columnas, el
// manotazo y los clavos que se apartan del cursor los anima a mano components/paginas/inicio/escenarios/vivos-e.tsx.
// Anclas: `k<n>` cada clavo, `col<i>` cada columna (pivote en el piso), `pata` (la de Haku, pivote en el hombro).
import { L, PL, PG, E, R, RR } from '../kit/formas.mjs';
import { grupo, prefijar, rotulos, flecha, T } from './inventos-comun.mjs';
import { hakuEmpujando, mover } from './haku.mjs';
import { HISTOGRAMA, MAQUINA, EQUILIBRIO, EQUILIBRIO_92, MEDIANA, xDe } from '../../components/mundo/inventos/galton-examen-2026.ts';

const { ancho: W, alto: H, x0: X0, col: C, piso: PISO, altoMax: HMAX } = MAQUINA;
const N = HISTOGRAMA.cuentas.length;
const X1 = X0 + N * C;
const MAX = Math.max(...HISTOGRAMA.cuentas);
const XE = xDe(EQUILIBRIO), XE92 = xDe(EQUILIBRIO_92), XM = xDe(MEDIANA);
const [BX, BY] = MAQUINA.boca;

function marco() {
  return [
    grupo('patas-maquina', [
      PG([[78, 1128], [118, 1128], [104, 1180], [90, 1180]], { rol: 'robot' }), PL([[78, 1128], [90, 1180], [104, 1180], [118, 1128]], { linea: 'ext' }),
      PG([[522, 1128], [562, 1128], [550, 1180], [536, 1180]], { rol: 'robot' }), PL([[522, 1128], [536, 1180], [550, 1180], [562, 1128]], { linea: 'ext' }),
    ]),
    grupo('marco', [
      RR(30, 20, 580, 1112, 18, { rol: 'marco' }),
      RR(30, 20, 580, 1112, 18, { linea: 'ext' }),
      RR(46, 176, 548, 940, 8, { rol: 'pantalla' }),
      RR(46, 176, 548, 940, 8, { linea: 'fino', tinta: 'viva' }),
      // tornillos de las esquinas
      ...[[44, 34], [596, 34], [44, 1118], [596, 1118]].map((c) => E(c, 4, 4, { linea: 'fino', tinta: 'viva' })),
    ]),
  ];
}

function embudo() {
  const izq = [[150, 44], [BX - 16, BY - 8]], der = [[514, 44], [BX + 16, BY - 8]];
  const bolas = [];
  // la carga: bolitas esperando en el embudo (filas que se angostan hacia la boca)
  [[118, 8], [104, 6], [90, 5], [76, 3], [62, 2]].forEach(([y, n], f) => {
    for (let i = 0; i < n; i++) bolas.push([BX + (i - (n - 1) / 2) * 15 + (f % 2) * 3, 196 - y]);
  });
  return [
    grupo('embudo', [
      PG([izq[0], der[0], der[1], [BX + 16, BY], [BX - 16, BY], izq[1]], { rol: 'auricular' }),
      PL([izq[0], izq[1], [BX - 16, BY]], { linea: 'ext' }),
      PL([der[0], der[1], [BX + 16, BY]], { linea: 'ext' }),
      L([izq[0][0] - 6, 44], [der[0][0] + 6, 44], { linea: 'ext' }),
    ]),
    grupo('carga', bolas.flatMap((c) => [E(c, 6.5, 6.5, { rol: 'sobre', mueve: [1.5, 1.5] }), E(c, 6.5, 6.5, { linea: 'fino', tinta: 'noche' })])),
  ];
}

/** los clavos: solo relleno (riso: sombra corrida + punta hueso), cada uno con su ancla para apartarse del cursor */
function clavos() {
  const piezas = [];
  const anclas = {};
  let n = 0;
  for (let f = 0; f < MAQUINA.filas; f++) {
    const y = MAQUINA.clavoY + f * MAQUINA.clavoPaso;
    for (let x = 64 + (f % 2) * 12; x <= 578; x += 24) {
      const anim = `k${n}`;
      piezas.push(E([x, y], 4.6, 4.6, { rol: 'robot', mueve: [2, 2], anim }), E([x, y], 3.4, 3.4, { rol: 'sobre', mueve: [0, 0], anim }));
      anclas[anim] = [x, y];
      n++;
    }
  }
  return { grupo: grupo('clavos', piezas), anclas, n };
}

function columnas() {
  const piezas = [];
  const anclas = {};
  HISTOGRAMA.cuentas.forEach((c, i) => {
    if (!c) return;
    const h = (c / MAX) * HMAX;
    const x = X0 + i * C + 1;
    const desde = HISTOGRAMA.desde + i * HISTOGRAMA.paso;
    const anim = `col${i}`;
    const rol = desde >= EQUILIBRIO ? 'bloque' : 'sobre';
    piezas.push(R(x, PISO - h, C - 2, h, { rol, mueve: [2, 1], anim }));
    if (h >= 6) piezas.push(R(x, PISO - h, C - 2, h, { linea: 'fino', tinta: 'noche', anim }));
    anclas[anim] = [x + (C - 2) / 2, PISO];
  });
  return { grupo: grupo('columnas', piezas), anclas };
}

function eje() {
  const marcas = [0.4, 0.45, 0.5, 0.55, 0.6];
  return grupo('piso', [
    L([50, PISO], [590, PISO], { linea: 'ext' }),
    ...marcas.map((v) => L([xDe(v), PISO + 4], [xDe(v), PISO + 16], { linea: 'fino', tinta: 'apagado' })),
    // la mediana: un triangulito bajo el piso
    PG([[XM, PISO + 6], [XM - 7, PISO + 18], [XM + 7, PISO + 18]], { rol: 'bloque', mueve: [0, 0] }),
  ]);
}

function equilibrio() {
  return grupo('equilibrio', [
    L([XE, 184], [XE, PISO + 22], { linea: 'int', tinta: 'ambar', remate: 0 }),
    L([XE92, 690], [XE92, PISO], { linea: 'fino', tinta: 'viva', punteado: '7 7' }),
  ]);
}

/** la repisa donde vigila Haku (a la derecha de la línea, arriba de las columnas que la pasan) y Haku mismo: el de
 *  perfil que empuja (dibujo/piezas/haku.mjs), en espejo para mirar a la línea; su pata delantera es el ancla `pata`.
 *  Sus grupos llevan el prefijo `haku-`: con el guía vivo solo se ven cuando el guía se convierte en él. */
function haku() {
  const { x, y, s } = MAQUINA.haku;
  const p = hakuEmpujando({ pataAnim: 'pata' });
  const m = mover({ ...p, grupos: p.grupos.filter((g) => g.nombre !== 'mesa' && g.nombre !== 'aire' && g.nombre !== 'sobre') }, { x, y, s, espejo: true });
  const repisa = grupo('repisa', [
    R(438, y, 156, 10, { rol: 'mesa' }),
    L([438, y], [594, y], { linea: 'ext' }),
    L([438, y + 10], [594, y + 10], { linea: 'int', tinta: 'viva' }),
    L([438, y], [438, y + 10], { linea: 'ext' }),
    PL([[560, y + 10], [594, y + 44]], { linea: 'int', tinta: 'viva' }),
  ]);
  return { grupos: [repisa, ...prefijar({ grupos: m.grupos }, 'haku').grupos], anclas: m.anclas };
}

function textos() {
  const tam = { tam: 17, ancla: 'middle', tinta: 'apagado', peso: 600 };
  const ejeT = [0.4, 0.45, 0.5, 0.55, 0.6].map((v) => T(`${Math.round(v * 100)} %`, xDe(v), PISO + 40, tam));
  const linea = (eq, pago) => [
    T(eq, XE + 12, 812, { tam: 21, tinta: 'ambar' }),
    T('55.2 %', XE + 12, 852, { tam: 38, tinta: 'ambar' }),
    T(pago, XE + 12, 880, { tam: 17, tinta: 'apagado', peso: 600 }),
  ];
  const azar = (palabra) => [T(palabra, 112, 880, { tam: 30, tinta: 'hueso' }), ...flecha('M 150 894 C 168 940 214 962 262 972', [262, 972], 20, 'hueso')];
  return rotulos(
    [
      ...ejeT,
      ...linea('equilibrio', 'con pago de 81 %'),
      T('52.1 % · pago 92 %', XE92 - 8, 684, { tam: 15, ancla: 'end', tinta: 'apagado', peso: 600 }),
      T('mediana 51.5 %', XM, PISO + 64, { tam: 16, ancla: 'middle', tinta: 'ambar', peso: 600 }),
      ...azar('el azar'),
    ],
    [
      ...ejeT,
      ...linea('break-even', 'at an 81 % payout'),
      T('52.1 % · 92 % payout', XE92 - 8, 684, { tam: 15, ancla: 'end', tinta: 'apagado', peso: 600 }),
      T('median 51.5 %', XM, PISO + 64, { tam: 16, ancla: 'middle', tinta: 'ambar', peso: 600 }),
      ...azar('chance'),
    ],
  );
}

function maquinaGalton() {
  const k = clavos();
  const c = columnas();
  const h = haku();
  const grupos = [
    ...marco(),
    ...embudo(),
    k.grupo,
    c.grupo,
    eje(),
    equilibrio(),
    ...textos(),
    ...h.grupos,
  ];
  return {
    nombre: 'maquina-galton',
    titulo: 'Una máquina de Galton: las estrategias caen como bolitas y forman la campana del azar; casi ninguna pasa la línea del punto de equilibrio',
    vb: [0, 0, W, H],
    tope: 190,
    grupos,
    anclas: { ...k.anclas, ...c.anclas, ...h.anclas },
    orden: [['patas-maquina', 'marco'], ['embudo', 'carga'], ['clavos'], ['piso', 'columnas'], ['equilibrio', 'rotulos-es', 'rotulos-en', 'repisa'], h.grupos.filter((g) => g.nombre !== 'repisa').map((g) => g.nombre)],
    gestos: {},
    alEntrar: [],
    alPasar: [],
  };
}

/** se registra sola en dibujo/generar.mjs (piezas con `ilustraciones()`) */
export function ilustraciones() {
  return [maquinaGalton()];
}

export const CLAVOS = clavos().n;
export { X1 };
