---
titulo: "Laboratorio de mercados"
slug: "laboratorio-de-mercados"
orden: 3.5
anio: 2026
tipo: "datos"
resumen: "Un laboratorio en Rust que puso a prueba 14,580 estrategias de trading con tres años de datos para separar la suerte de la ventaja real."
papel: "Planteé las preguntas y las reglas para no engañarme, dirigí a los agentes de IA que escribieron el código y no di por bueno ningún resultado sin revisarlo contra el azar."
tecnologia:
  - "Rust"
  - "axum y Tokio"
  - "Burn (red neuronal en GPU con Vulkan)"
  - "Python y Pandas"
  - "LightGBM"
  - "WebSocket"
cifras:
  - valor: "14,580"
    etiqueta: "estrategias medidas con tres años de datos"
  - valor: "87 millones"
    etiqueta: "de operaciones simuladas en 2.9 segundos"
  - valor: "4 millones"
    etiqueta: "de velas de un minuto analizadas"
  - valor: "6"
    etiqueta: "estrategias superaron el punto de equilibrio los tres años"
escena: "laboratorio-mercados"
privado: true
portada: "/medios/laboratorio-de-mercados/radar.webp"
medios:
  - tipo: "video"
    src: "/medios/laboratorio-de-mercados/radar.mp4"
    poster: "/medios/laboratorio-de-mercados/radar.jpg"
    ancho: 1440
    alto: 900
    alt: "Recorrido de arriba abajo por el Radar con los relojes de México y Tokio corriendo."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar.webp"
    ancho: 1440
    alto: 900
    alt: "Tablero Radar en modo oscuro: dos estrategias probadas con su ventaja al pago actual, cuatro pares con velas de 5 minutos y su RSI, y tres tarjetas de prueba en papel, calendario y historial."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar-reglas.webp"
    ancho: 1440
    alto: 900
    alt: "Parte superior del Radar: tabla de reglas que se califican solas con número de señales, acierto y resultado con $1 en mercado real y OTC, y la lista de operaciones recientes."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar-historial.webp"
    ancho: 1440
    alto: 900
    alt: "Señales de la plataforma calificadas solas: acierto global, resultado por activo, desglose por vencimiento y lista de las últimas calificadas con ganó/perdió."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar-calendario.webp"
    ancho: 1440
    alto: 900
    alt: "Prueba en papel por estrategia, calendario de días gotobi con fecha en México y Tokio, e historial de señales, sobre el bloque de señales calificadas."
---

## Qué es

Empezó con una pregunta: ¿se le puede ganar con matemáticas a una plataforma de opciones binarias? En internet sobran videos que dicen que sí. En lugar de creerles, construí un laboratorio para medirlo.

Tiene tres partes: un simulador en Rust que prueba miles de estrategias en segundos, herramientas de análisis en Python y un radar: un tablero web en Rust que lee los precios en vivo y califica solo cada señal.

## Para quién

Para mí, como cliente y como científico. El objetivo no era encontrar una estrategia que se viera bien, sino saber con números si alguna gana de verdad y no solo por suerte.

## Cómo funciona

1. Reúne tres años de precios minuto a minuto de cuatro pares de divisas y los compara contra los precios reales de la plataforma, tick por tick.
2. El simulador en Rust combina indicadores, horarios y vencimientos: 14,580 estrategias y 87 millones de operaciones en 2.9 segundos.
3. Elige con 2024 y 2025 y examina con 2026, un año que no vio. Cada resultado se compara contra el azar y contra el punto de equilibrio del pago real.
4. Lo que sobrevive pasa al radar en vivo: avisa en el escritorio 15 segundos antes de cada oportunidad y califica solo cada aviso cuando vence.
5. Al final, los números dan el veredicto, aunque no sea el que yo quería.

## Mi papel

Fijé las reglas para no engañarme: separar los años de elegir y de examinar, comparar siempre con datos revueltos al azar, usar el pago real y no el de la cuenta de práctica, y desconfiar de cualquier acierto alto. Esa última regla salvó el proyecto: un modelo de LightGBM marcó 61–67 % de aciertos, y al desglosarlo por hora resultó ser un hueco de precios al cambio de día, en un horario en que la plataforma ni siquiera opera.

Dirigí a Claude Code para escribir el simulador, el radar y las herramientas, y revisé cada resultado antes de creerlo.

## La prueba

De 14,580 estrategias, solo 6 superaron el punto de equilibrio en los tres años, y ninguna por un margen que no pudiera ser suerte. También medí 20 patrones de velas japonesas, soportes y resistencias, líneas de tendencia, un modelo de LightGBM con 54 variables y una red neuronal entrenada en la GPU. La red terminó con la misma pérdida que adivinar al azar (0.693).

En vivo, el radar calificó 109 oportunidades. Lo que su filtro descartó acertó 36 % y lo que sugirió, 47 %: el filtro separa, pero no llega al 52 % que pide el pago. Con datos públicos de Binance repetí la medición en cripto: en el corto plazo las comisiones se comen cualquier ventaja.

La conclusión es honesta: no hay atajo. Lo valioso es el método, que sirve para medir cualquier idea antes de arriesgar dinero en ella.

## Tecnología

Rust para el simulador y el radar (axum y Tokio para el servidor web, Burn para la red neuronal en la GPU con Vulkan), Python con Pandas y LightGBM para el análisis, y WebSocket para leer los precios en vivo.
