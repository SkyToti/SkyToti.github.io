---
titulo: "Market lab"
slug: "laboratorio-de-mercados"
orden: 3.5
anio: 2026
tipo: "datos"
resumen: "A Rust lab that tested 14,580 trading strategies on three years of data to tell luck apart from a real edge."
papel: "I framed the questions and the rules that keep me honest, directed the AI agents that wrote the code, and accepted no result until I had checked it against chance."
tecnologia:
  - "Rust"
  - "axum and Tokio"
  - "Burn (GPU neural network on Vulkan)"
  - "Python and Pandas"
  - "LightGBM"
  - "WebSocket"
cifras:
  - valor: "14,580"
    etiqueta: "strategies measured on three years of data"
  - valor: "87 million"
    etiqueta: "simulated trades in 2.9 seconds"
  - valor: "4 million"
    etiqueta: "one-minute candles analyzed"
  - valor: "6"
    etiqueta: "strategies beat break-even in all three years"
escena: "laboratorio-mercados"
privado: true
portada: "/medios/laboratorio-de-mercados/radar.webp"
medios:
  - tipo: "video"
    src: "/medios/laboratorio-de-mercados/radar.mp4"
    poster: "/medios/laboratorio-de-mercados/radar.jpg"
    ancho: 1440
    alto: 900
    alt: "Top-to-bottom scroll through the Radar with the Mexico and Tokyo clocks running."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar.webp"
    ancho: 1440
    alto: 900
    alt: "Dark Radar dashboard: two tested strategies with their edge at the current payout, four pairs with 5-minute candles and RSI, and paper-test, calendar and history cards."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar-reglas.webp"
    ancho: 1440
    alto: 900
    alt: "Top of the Radar: table of rules that grade themselves, with signal count, hit rate and result per $1 in real and OTC markets, plus a list of recent trades."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar-historial.webp"
    ancho: 1440
    alto: 900
    alt: "Platform signals graded automatically: overall hit rate, result per asset, breakdown by expiry and a list of the latest graded signals with won/lost."
  - tipo: "imagen"
    src: "/medios/laboratorio-de-mercados/radar-calendario.webp"
    ancho: 1440
    alto: 900
    alt: "Paper test per strategy, calendar of gotobi days in Mexico and Tokyo time, and signal history, above the graded-signals block."
---

## What it is

It started with a question: can math beat a binary options platform? The internet is full of videos saying yes. Instead of believing them, I built a lab to measure it.

It has three parts: a Rust simulator that tests thousands of strategies in seconds, analysis tools in Python, and a radar: a Rust web dashboard that reads live prices and grades every signal on its own.

## Who it is for

For me, as both client and scientist. The goal was never a strategy that looks good. It was to know, with numbers, whether any of them truly wins and not just by luck.

## How it works

1. It gathers three years of minute-by-minute prices for four currency pairs and checks them against the platform's real prices, tick by tick.
2. The Rust simulator combines indicators, sessions and expiries: 14,580 strategies and 87 million trades in 2.9 seconds.
3. It picks with 2024 and 2025 and tests on 2026, a year it never saw. Every result is compared against chance and against the break-even point of the real payout.
4. Whatever survives goes to the live radar: it alerts on the desktop 15 seconds before each opportunity and grades every alert when it expires.
5. In the end, the numbers give the verdict, even when it is not the one I wanted.

## My role

I set the rules that keep me honest: separate the years used to pick from the year used to test, always compare against shuffled data, use the real payout instead of the practice account's, and distrust any high hit rate. That last rule saved the project: a LightGBM model showed 61–67 % accuracy, and broken down by hour it turned out to be a price gap at the daily rollover, at a time when the platform does not even trade.

I directed Claude Code to write the simulator, the radar and the tools, and I reviewed every result before believing it.

## The proof

Out of 14,580 strategies, only 6 beat break-even in all three years, and none by a margin that could not be luck. I also measured 20 Japanese candlestick patterns, support and resistance, trendlines, a LightGBM model with 54 features and a neural network trained on the GPU. The network ended with the same loss as a random guess (0.693).

Live, the radar graded 109 opportunities. What its filter discarded hit 36 % and what it suggested hit 47 %: the filter separates them, but it does not reach the 52 % the payout demands. With public Binance data I repeated the measurement on crypto: in the short term, fees eat any edge.

The conclusion is honest: there is no shortcut. What is valuable is the method, which can measure any idea before risking money on it.

## Technology

Rust for the simulator and the radar (axum and Tokio for the web server, Burn for the GPU neural network on Vulkan), Python with Pandas and LightGBM for analysis, and WebSocket to read live prices.
