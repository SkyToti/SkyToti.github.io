// Escenario «Laboratorio de mercados» (va justo después del tramo de YaContesto). Idea firma: la máquina de Galton.
// A la izquierda, la máquina ALTA (dibujo `maquina-galton`, 640×1180) saliéndose por arriba: las estrategias caen
// como bolitas y forman la campana del azar con los datos REALES del examen 2026; la línea ámbar del punto de
// equilibrio casi nadie la cruza, y la que lo intenta se lleva el manotazo de la pata de Haku (vivos-e.tsx). A la
// derecha, el título, las dos cifras del caso enormes en una fila y, abajo, la prueba real en grande: el radar en vivo
// (Vista a 51vw, inclinada). El número gigante detrás del título. La línea viva entra arriba a la izquierda y baja por
// la orilla izquierda (5vw libres antes de la máquina).
// En < 1024 px: todo apilado dentro del relleno (texto, cifras, máquina, radar).
import Dibujo from "@/components/dibujo/Dibujo";
import { rutaCaso } from "@/lib/idioma";
import { TEXTOS } from "@/lib/textos";
import Escenario, { Numero, Texto } from "../Escenario";
import { TEXTOS_INICIO } from "../textos";
import Vista from "../Vista";
import type { PropsEscenario } from "./Lamina";
import css from "./LaboratorioDeMercados.module.css";
import { TEXTOS_E } from "./textos-e";
import { GaltonViva } from "./vivos-e";

export default function LaboratorioDeMercados({ caso, numero, idioma }: PropsEscenario) {
  const t = TEXTOS[idioma];
  const tx = TEXTOS_INICIO[idioma];
  const te = TEXTOS_E[idioma];
  const href = rutaCaso(idioma, caso.slug);
  const principal = caso.medios[0];
  const cifras = (caso.cifras ?? []).slice(0, 2);
  return (
    <Escenario nombre={`caso-${caso.slug}`} lado="der" etiqueta={caso.titulo} ancla={{ x: "26px", y: "28px" }} className={css.escena}>
      <figure className={css.lado} data-obstaculo="" data-haku="propio">
        <GaltonViva idioma={idioma}>
          <Dibujo nombre="maquina-galton" vivo />
        </GaltonViva>
        <figcaption className="sr-only">{te.maquina}</figcaption>
      </figure>
      <div className={css.contenido}>
        <Numero n={numero} className={css.numero} />
        <Texto ancho="30rem" className={css.texto}>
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
        {cifras.length > 0 && (
          <ul className={css.cifras} aria-label={te.laPrueba}>
            {cifras.map((c) => (
              <li key={c.etiqueta} className={css.cifra}>
                <span className={css.valor}>{c.valor}</span>
                <span className={css.etiqueta}>{c.etiqueta}</span>
              </li>
            ))}
          </ul>
        )}
        {principal && <Vista medio={principal} ancho="51vw" inclina={2.5} href={href} idioma={idioma} className={css.vista} />}
      </div>
    </Escenario>
  );
}
