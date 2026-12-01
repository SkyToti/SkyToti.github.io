// Datos de «La máquina de Galton» (escenario Laboratorio de mercados).
// Procedencia: examen 2026 del simulador del laboratorio (año que no vio al elegir), 11,708 estrategias con ≥ 200
// operaciones; histograma de su porcentaje de aciertos desde 0.40 con paso de 0.005 (cada cuenta es [desde, desde+0.005)).
// Las cuentas del histograma suman 11,702 (las 6 que faltan caen fuera de 0.40–0.62). Mediana 51.5 %. Puntos de
// equilibrio: 55.2 % con el pago de 81 % (el principal) y 52.1 % con el de 92 %.
// Lo leen el generador del dibujo (dibujo/piezas/maquina-galton.mjs: la altura final de cada columna) y el escenario
// (a qué columna cae cada bolita). Node lo importa con la eliminación de tipos: nada de sintaxis que no se pueda borrar.

export const HISTOGRAMA = {
  desde: 0.4,
  paso: 0.005,
  cuentas: [
    0, 6, 3, 4, 6, 11, 11, 22, 36, 51, 66, 113, 181, 208, 308, 350, 421, 448, 503, 456, 661, 920, 1115, 1368, 1290, 960, 669,
    462, 332, 198, 164, 102, 79, 52, 39, 26, 22, 15, 11, 6, 4, 2, 1, 0,
  ],
};

export const MEDIANA = 0.515;
export const EQUILIBRIO = 0.552; // pago 81 %
export const EQUILIBRIO_92 = 0.521; // pago 92 %

/** Geometría compartida por el dibujo y las bolitas (unidades del viewBox de 640 × 1180). */
export const MAQUINA = {
  ancho: 640,
  alto: 1180,
  /** x de la orilla izquierda de la primera columna y ancho de cada columna */
  x0: 56,
  col: 12,
  /** piso de las columnas y altura de la más alta */
  piso: 1060,
  altoMax: 330,
  /** clavos: fila 0 en y = clavoY, una fila cada clavoPaso; columnas cada 24 (las impares corridas 12) */
  clavoY: 204,
  clavoPaso: 32,
  filas: 11,
  /** boca del embudo (de donde sale cada bolita) */
  boca: [332, 162] as [number, number],
  /** Haku, de perfil y mirando a la izquierda, parado en una repisa a la derecha de la línea: dónde pisa y su escala */
  haku: { x: 486, y: 722, s: 0.9 },
  /** su pata delantera (la del manotazo): el hombro (pivote) y la punta en reposo */
  hombro: [451.8, 673.4] as [number, number],
  punta: [426.6, 700.4] as [number, number],
};

/** x (viewBox) de un porcentaje de aciertos (0.40–0.62) */
export const xDe = (v: number): number => MAQUINA.x0 + ((v - HISTOGRAMA.desde) / HISTOGRAMA.paso) * MAQUINA.col;
