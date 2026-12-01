// Escenario «Deck del iPad» (va justo después de La Isla). Invento: la consola del directo (dibujo `consola-directo`):
// el iPad como tablero de seis botones grandes que se hunden al pasar y al tocar (botones de verdad, con teclado) y el
// letrero «AL AIRE» colgado arriba; al llegar la chispa, la pata de Haku pisa «Micro» y el letrero se enciende
// (vivos-e.tsx). Composición (distinta a La Isla, que centra la isla con un abanico): la prueba real grande a la
// IZQUIERDA y arriba (el video de la deck, 54vw, inclinado −2°); a la derecha el texto y, debajo, la consola grande
// saliéndose por la orilla derecha y por abajo. El número gigante detrás del título. La línea entra arriba a la
// izquierda y baja por la orilla izquierda (5vw libres).
// En < 1024 px: apilado dentro del relleno (texto, video, consola).
import Dibujo from "@/components/dibujo/Dibujo";
import { rutaCaso } from "@/lib/idioma";
import { TEXTOS } from "@/lib/textos";
import Escenario, { Numero, Texto } from "../Escenario";
import { TEXTOS_INICIO } from "../textos";
import Vista from "../Vista";
import css from "./DeckDelIpad.module.css";
import type { PropsEscenario } from "./Lamina";
import { ConsolaViva } from "./vivos-e";

export default function DeckDelIpad({ caso, numero, idioma }: PropsEscenario) {
  const t = TEXTOS[idioma];
  const tx = TEXTOS_INICIO[idioma];
  const href = rutaCaso(idioma, caso.slug);
  const principal = caso.medios[0];
  return (
    <Escenario nombre={`caso-${caso.slug}`} lado="izq" etiqueta={caso.titulo} ancla={{ x: "26px", y: "28px" }} className={css.escena}>
      <div className={css.derecha}>
        <Numero n={numero} className={css.numero} />
        <Texto ancho="27rem" className={css.texto}>
          <h3 className={css.titulo}>{caso.titulo}</h3>
          <p className={css.resumen}>{caso.resumen}</p>
          <p className={css.pildoras}>
            <span className="rotulo-chico rounded-full border border-linea-viva px-3 py-1 text-hueso">{t.tipos[caso.tipo]}</span>
            <span className="rotulo-chico text-hueso-apagado">{caso.anio}</span>
          </p>
          <a href={href} className={`boton boton-principal ${css.boton}`}>
            {tx.verElCaso}
            <span className="sr-only">: {caso.titulo}</span>
            <span aria-hidden="true">→</span>
          </a>
        </Texto>
      </div>
      {principal && <Vista medio={principal} ancho="54vw" inclina={-2} href={href} idioma={idioma} className={css.vista} />}
      <div className={css.lado} data-obstaculo="">
        <ConsolaViva idioma={idioma}>
          <Dibujo nombre="consola-directo" vivo />
        </ConsolaViva>
      </div>
    </Escenario>
  );
}
