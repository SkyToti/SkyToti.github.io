"use client";
// Lo que se mueve y se toca en los escenarios «Laboratorio de mercados» y «Deck del iPad» (cliente). Los dos envuelven
// un dibujo que pinta el servidor (<Dibujo vivo>: entrada y hervor del kit) y lo animan desde fuera con GSAP por sus
// anclas (`data-anim`, pivote en `data-o`).
//   <GaltonViva>   al terminar de dibujarse la máquina caen ~3 docenas de bolitas entre los clavos; las columnas crecen
//                  hasta su altura REAL (galton-examen-2026.ts) y a la bolita que va a cruzar la línea de equilibrio
//                  Haku (parado en su repisa) la regresa de un manotazo. Clic, toque o el botón (teclado) sueltan otra tanda; los
//                  clavos se apartan del cursor.
//   <ConsolaViva>  seis botones de verdad (HTML) encima de los del iPad dibujado: se hunden al pasar y al tocar (resorte)
//                  y cambian la escena; al llegar, la pata de Haku pisa «Micro» y se enciende el letrero «AL AIRE».
// Sin `html.mueve` (sin JavaScript o con menos movimiento) todo queda en su estado final y quieto.
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { EQUILIBRIO, HISTOGRAMA, MAQUINA } from "@/components/mundo/inventos/galton-examen-2026";
import type { Idioma } from "@/lib/idioma";
import { gsap, useGSAP } from "@/lib/gsap";
import cssL from "./LaboratorioDeMercados.module.css";
import cssD from "./DeckDelIpad.module.css";
import { TEXTOS_E } from "./textos-e";

const hayMovimiento = () =>
  document.documentElement.classList.contains("mueve") && !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** números pseudoaleatorios con semilla (cada tanda es distinta, pero la primera siempre igual) */
function azar(semilla: number) {
  let s = semilla >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pivote = (el: Element): [number, number] => {
  const [x, y] = (el.getAttribute("data-o") ?? "0 0").split(" ").map(Number);
  return [x ?? 0, y ?? 0];
};

// ── Laboratorio de mercados · la máquina de Galton ──────────────────────────────────────────────────────────────
const BOLITAS = 36; // por tanda
const R = 6.5; // radio de una bolita (unidades del dibujo)
const MAX = Math.max(...HISTOGRAMA.cuentas);
const ALTURAS = HISTOGRAMA.cuentas.map((c) => (c / MAX) * MAQUINA.altoMax);
const ACUM = HISTOGRAMA.cuentas.reduce<number[]>((a, c) => [...a, (a.at(-1) ?? 0) + c], []);
const TOTAL = ACUM.at(-1) ?? 1;
const centroCol = (i: number) => MAQUINA.x0 + i * MAQUINA.col + MAQUINA.col / 2;
/** la columna de la rebelde: la primera del otro lado de la línea que tiene estrategias de verdad */
const REBELDE = HISTOGRAMA.cuentas.findIndex((c, i) => c > 0 && HISTOGRAMA.desde + i * HISTOGRAMA.paso >= EQUILIBRIO + 0.01);
/** a dónde la regresa el manotazo: la columna más alta (donde está el azar) */
const REGRESO = HISTOGRAMA.cuentas.indexOf(MAX);

export function GaltonViva({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null);
  const capa = useRef<SVGGElement>(null);
  const api = useRef<{ tanda: () => void } | null>(null);
  const tx = TEXTOS_E[idioma];

  useGSAP(
    (_c, contextSafe) => {
      const el = raiz.current;
      if (!el || !contextSafe || !hayMovimiento()) return;
      const dibujo = el.querySelector<SVGSVGElement>("svg[data-dibujo]");
      if (!dibujo) return;
      const cols = new Map<number, SVGGElement>();
      dibujo.querySelectorAll<SVGGElement>('[data-anim^="col"]').forEach((g) => cols.set(Number(g.dataset.anim!.slice(3)), g));
      const clavos = [...dibujo.querySelectorAll<SVGGElement>('[data-anim^="k"]')].map((g) => ({ g, o: pivote(g), lejos: true }));
      const pata = dibujo.querySelector<SVGGElement>('[data-anim="pata"]');
      const bolas = [...(capa.current?.querySelectorAll<SVGCircleElement>("circle") ?? [])];
      const todas = [...cols.values()];
      todas.forEach((g) => gsap.set(g, { scaleY: 0, svgOrigin: g.getAttribute("data-o") ?? "0 0" }));
      gsap.set(bolas, { opacity: 0, x: MAQUINA.boca[0], y: MAQUINA.boca[1] });

      let llenas = false;
      let n = 0;
      let corriendo: gsap.core.Timeline | null = null;

      const caida = (bola: SVGCircleElement, col: number, rnd: () => number, crece: number | null, rebelde: boolean) => {
        const tl = gsap.timeline();
        let x = MAQUINA.boca[0] + (rnd() - 0.5) * 6;
        const meta = centroCol(rebelde ? REBELDE : col);
        tl.set(bola, { opacity: 1, x, y: MAQUINA.boca[1] });
        for (let f = 0; f < MAQUINA.filas; f++) {
          const faltan = MAQUINA.filas - f;
          const d = meta - x;
          const p = 0.5 + 0.5 * Math.max(-1, Math.min(1, d / (faltan * 12)));
          x += rnd() < p ? 12 : -12;
          x = Math.max(MAQUINA.x0 + R, Math.min(MAQUINA.x0 + HISTOGRAMA.cuentas.length * MAQUINA.col - R, x));
          const y = MAQUINA.clavoY + f * MAQUINA.clavoPaso - 10;
          tl.to(bola, { x, duration: 0.085, ease: "sine.out" }, ">").to(bola, { y, duration: 0.085, ease: "power1.in" }, "<");
        }
        const alto = (c: number) => MAQUINA.piso - ALTURAS[c]! * (crece ?? 1) - R;
        if (rebelde && pata) {
          // va derecho a la línea… y Haku levanta la pata y la regresa al montón
          const [px, py] = MAQUINA.punta;
          const o = `${MAQUINA.hombro[0]} ${MAQUINA.hombro[1]}`;
          tl.to(bola, { x: px - R - 1, y: py - 8, duration: 0.32, ease: "power1.in" });
          tl.to(pata, { rotation: 38, svgOrigin: o, duration: 0.2, ease: "power2.out" }, "<0.02");
          tl.to(pata, { rotation: -14, svgOrigin: o, duration: 0.09, ease: "power3.in" }, ">");
          tl.to(bola, { x: centroCol(REGRESO), duration: 0.62, ease: "power2.out" }, ">");
          tl.to(bola, { keyframes: [{ y: py - 60, duration: 0.24, ease: "power2.out" }, { y: alto(REGRESO), duration: 0.4, ease: "power2.in" }] }, "<");
          tl.to(pata, { rotation: 0, svgOrigin: o, duration: 0.9, ease: "elastic.out(1, 0.45)" }, "<0.1");
        } else {
          tl.to(bola, { x: meta, y: alto(col), duration: 0.34, ease: "power2.in" });
        }
        tl.to(bola, { keyframes: [{ y: "-=7", duration: 0.09, ease: "power1.out" }, { y: "+=7", duration: 0.09, ease: "power1.in" }] });
        if (crece !== null) tl.add(() => void gsap.to(todas, { scaleY: crece, duration: 0.3, ease: "power2.out", overwrite: "auto" }), "<");
        tl.to(bola, { opacity: 0, duration: 0.25 }, ">0.05");
        return tl;
      };

      const tanda = contextSafe(() => {
        if (corriendo?.isActive()) return;
        const rnd = azar(20260 + n++);
        const tl = gsap.timeline();
        const crecer = !llenas;
        bolas.slice(0, BOLITAS).forEach((bola, k) => {
          // la columna sale de la distribución real (lo más probable: la campana alrededor de 51.5 %)
          const u = rnd() * TOTAL;
          const col = Math.max(0, ACUM.findIndex((a) => a > u));
          tl.add(caida(bola, col, rnd, crecer ? (k + 1) / BOLITAS : null, k === 9), k * 0.085);
        });
        llenas = true;
        corriendo = tl;
      });
      api.current = { tanda };

      // arranca cuando la máquina termina de dibujarse y Haku ya está a la vista: con el guía vivo, cuando el guía se
      // convierte en el Haku de la máquina (`haku:entra-en-escena`); red: 2.5 s después de dibujarse
      const propio = el.closest<HTMLElement>('[data-haku="propio"]') ?? el;
      let espera = 0;
      const alEntrar = () => {
        window.clearTimeout(espera);
        espera = window.setTimeout(tanda, 150);
      };
      const alDibujarse = () => {
        if (!document.documentElement.hasAttribute("data-haku-guia-vivo")) alEntrar();
        else espera = window.setTimeout(tanda, 2500);
      };
      propio.addEventListener("haku:entra-en-escena", alEntrar);
      if (el.querySelector("[data-entro]")) alDibujarse();
      else el.addEventListener("dibujo:entro", alDibujarse, { once: true });

      // los clavos se apartan del cursor (solo ratón) y regresan con resorte
      let cuadro = 0;
      let punto: [number, number] | null = null;
      const aparta = () => {
        cuadro = 0;
        if (!punto) return;
        const [px, py] = punto;
        for (const c of clavos) {
          const dx = c.o[0] - px;
          const dy = c.o[1] - py;
          const d = Math.hypot(dx, dy);
          if (d < 52) {
            const k = ((52 - d) / 52) * 9;
            gsap.to(c.g, { x: (dx / (d || 1)) * k, y: (dy / (d || 1)) * k, duration: 0.2, ease: "power2.out", overwrite: "auto" });
            c.lejos = false;
          } else if (!c.lejos) {
            gsap.to(c.g, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
            c.lejos = true;
          }
        }
      };
      const mueve = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const m = dibujo.getScreenCTM();
        if (!m) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        punto = [p.x, p.y];
        if (!cuadro) cuadro = requestAnimationFrame(aparta);
      };
      const sale = () => {
        punto = [-999, -999];
        if (!cuadro) cuadro = requestAnimationFrame(aparta);
      };
      el.addEventListener("pointermove", mueve, { passive: true });
      el.addEventListener("pointerleave", sale);
      return () => {
        el.removeEventListener("pointermove", mueve);
        el.removeEventListener("pointerleave", sale);
        el.removeEventListener("dibujo:entro", alDibujarse);
        propio.removeEventListener("haku:entra-en-escena", alEntrar);
        window.clearTimeout(espera);
        cancelAnimationFrame(cuadro);
      };
    },
    { scope: raiz },
  );

  return (
    <div ref={raiz} className={cssL.maquina} data-idioma={idioma} onClick={(e) => (e.target as Element).closest("button") || api.current?.tanda()}>
      {children}
      <svg className={cssL.bolitas} viewBox={`0 0 ${MAQUINA.ancho} ${MAQUINA.alto}`} aria-hidden="true" focusable="false">
        <g ref={capa}>
          {Array.from({ length: BOLITAS }, (_, i) => (
            <circle key={i} r={R} cx={0} cy={0} opacity={0} />
          ))}
        </g>
      </svg>
      <button type="button" className={`rotulo-chico ${cssL.soltar}`} onClick={() => api.current?.tanda()}>
        {tx.soltar}
      </button>
    </div>
  );
}

// ── Deck del iPad · la consola del directo ────────────────────────────────────────────────────────────────────
const LIENZO_D = { ancho: 720, alto: 560 };
const BOTONES: [number, number, number, number][] = [0, 1, 2, 3, 4, 5].map((i) => [81 + (i % 3) * 175, 160 + Math.floor(i / 3) * 170, 166, 160]);
const PATA_D: [number, number] = [760, 236];
const MICRO = 2;

const caja = ([x, y, w, h]: [number, number, number, number]): CSSProperties => ({
  left: `${(x / LIENZO_D.ancho) * 100}%`,
  top: `${(y / LIENZO_D.alto) * 100}%`,
  width: `${(w / LIENZO_D.ancho) * 100}%`,
  height: `${(h / LIENZO_D.alto) * 100}%`,
});

export function ConsolaViva({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  const raiz = useRef<HTMLDivElement>(null);
  const aviso = useRef<HTMLParagraphElement>(null);
  const tx = TEXTOS_E[idioma];
  // estado de la consola: la escena al aire (0 o 1) y si el micro (y el letrero) están al aire
  const [escena, setEscena] = useState(0);
  const [aire, setAire] = useState(false);
  const api = useRef<{ hunde: (i: number, fuerte: boolean) => void; suelta: (i: number) => void; enciende: (i: number, si: boolean) => void; letrero: (si: boolean) => void } | null>(null);

  useGSAP(
    (_c, contextSafe) => {
      const el = raiz.current;
      if (!el || !contextSafe) return;
      const dibujo = el.querySelector<SVGSVGElement>("svg[data-dibujo]");
      if (!dibujo) return;
      const mueve = hayMovimiento();
      const anclas = (i: number) => dibujo.querySelectorAll<SVGGElement>(`[data-anim="b${i}"]`);
      const activo = (i: number) => dibujo.querySelectorAll<SVGGElement>(`[data-g^="activo${i}"]`);
      const letrero = dibujo.querySelectorAll<SVGGElement>('[data-g^="aire"]');
      const pata = dibujo.querySelector<SVGGElement>('[data-anim="pata"]');
      const origen = (g: Element) => g.getAttribute("data-o") ?? "0 0";

      const hunde = contextSafe((i: number, fuerte: boolean) => {
        if (!mueve) return;
        anclas(i).forEach((g) =>
          gsap.to(g, { y: fuerte ? 9 : 3, scale: fuerte ? 0.95 : 0.985, svgOrigin: origen(g), duration: fuerte ? 0.08 : 0.18, ease: "power2.out", overwrite: "auto" }),
        );
      });
      const suelta = contextSafe((i: number) => {
        anclas(i).forEach((g) => gsap.to(g, { y: 0, scale: 1, svgOrigin: origen(g), duration: mueve ? 0.7 : 0, ease: "elastic.out(1, 0.4)", overwrite: "auto" }));
      });
      const enciende = contextSafe((i: number, si: boolean) => {
        gsap.to(activo(i), { opacity: si ? 1 : 0, duration: mueve ? 0.12 : 0, ease: "steps(2)" });
      });
      const ponLetrero = contextSafe((si: boolean) => {
        gsap.killTweensOf(letrero);
        if (!mueve || !si) gsap.to(letrero, { opacity: si ? 1 : 0, duration: mueve ? 0.15 : 0 });
        // se enciende como un tubo: dos parpadeos y queda
        else gsap.to(letrero, { keyframes: [{ opacity: 1, duration: 0.05 }, { opacity: 0.2, duration: 0.07 }, { opacity: 1, duration: 0.05 }, { opacity: 0.45, duration: 0.09 }, { opacity: 1, duration: 0.06 }] });
      });
      api.current = { hunde, suelta, enciende, letrero: ponLetrero };

      if (!mueve || !pata) return;
      // al llegar: la pata de Haku entra, pisa «Micro» y el letrero se enciende
      const [bx, by] = [BOTONES[MICRO]![0] + BOTONES[MICRO]![2] / 2, BOTONES[MICRO]![1] + BOTONES[MICRO]![3] / 2];
      const llega = () => {
        const tl = gsap.timeline({ delay: 0.3 });
        tl.to(pata, { x: bx - (PATA_D[0] - 84), y: by - PATA_D[1], duration: 0.45, ease: "power2.out" })
          .add(() => hunde(MICRO, true))
          .to(pata, { y: by - PATA_D[1] + 9, duration: 0.08, ease: "power2.in" }, "<")
          .add(() => {
            setAire(true);
            enciende(MICRO, true);
            ponLetrero(true);
            suelta(MICRO);
          }, ">0.12")
          .to(pata, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, 0.5)" }, ">0.35");
      };
      if (el.querySelector("[data-entro]")) llega();
      else el.addEventListener("dibujo:entro", llega, { once: true });
      return () => el.removeEventListener("dibujo:entro", llega);
    },
    { scope: raiz },
  );

  const toca = (i: number) => {
    const a = api.current;
    if (!a) return;
    a.hunde(i, true);
    window.setTimeout(() => a.suelta(i), 90);
    if (i === 0 || i === 1) {
      if (i !== escena) {
        a.enciende(escena, false);
        a.enciende(i, true);
        setEscena(i);
      }
    } else if (i === MICRO) {
      const si = !aire;
      setAire(si);
      a.enciende(MICRO, si);
      a.letrero(si);
      if (aviso.current) aviso.current.textContent = si ? tx.alAire : tx.fueraDelAire;
    } else {
      // marcar, avatar y Kick: destellan
      a.enciende(i, true);
      window.setTimeout(() => a.enciende(i, false), 520);
    }
  };

  return (
    <div ref={raiz} className={cssD.consola} data-idioma={idioma} role="group" aria-label={tx.consola}>
      {children}
      {BOTONES.map((b, i) => (
        <button
          key={i}
          type="button"
          className={cssD.tecla}
          style={caja(b)}
          aria-label={tx.botones[i]}
          aria-pressed={i < 2 ? escena === i : i === MICRO ? aire : undefined}
          onPointerEnter={(e) => e.pointerType === "mouse" && api.current?.hunde(i, false)}
          onPointerLeave={() => api.current?.suelta(i)}
          onFocus={() => api.current?.hunde(i, false)}
          onBlur={() => api.current?.suelta(i)}
          onClick={() => toca(i)}
        />
      ))}
      <p ref={aviso} className="sr-only" aria-live="polite" />
    </div>
  );
}
