---
titulo: "Mr. Beelector, the register for my book stall"
slug: "punto-de-venta"
orden: 9
anio: 2026
tipo: "producto"
resumen: "The register for Mr. Beelector, my book stall, rewritten in Rust for the iPad: it opens instantly, has its own design and a hardened database."
papel: "I was the customer, the user and the one directing it: I decided the screens and the rules, directed the AI agents that wrote the code, approved the design by watching it run, and asked for the system to be attacked before trusting it with my stall."
tecnologia:
  - "Rust"
  - "Leptos"
  - "WebAssembly"
  - "Trunk"
  - "Supabase (PostgreSQL)"
  - "PWA"
cifras:
  - valor: "92"
    etiqueta: "automated tests in the app"
  - valor: "61 ms"
    etiqueta: "from opening to typing in the search box"
  - valor: "272 KB"
    etiqueta: "is the whole program, compressed"
  - valor: "Over 80"
    etiqueta: "attack attempts tested against the database"
privado: true
escena: "caja-libreria"
portada: "/medios/punto-de-venta/venta.webp"
demo: "/demo/punto-de-venta/index.html"
medios:
  - tipo: "video"
    src: "/medios/punto-de-venta/venta.mp4"
    poster: "/medios/punto-de-venta/venta.jpg"
    ancho: 1440
    alto: 900
    alt: "A full sale: search, add to cart, charge in cash, and the receipt with the reading bee."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/venta.webp"
    ancho: 1440
    alto: 900
    alt: "Sale screen with three titles in the cart and the total, on a sample bookstore."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/recibo.webp"
    ancho: 1440
    alto: 900
    alt: "Receipt for a cash sale, with the change and the bee on the hive."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/libros.webp"
    ancho: 1440
    alto: 900
    alt: "Inventory as a list: cost, price, margin and stock for each book."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/reportes.webp"
    ancho: 1440
    alto: 900
    alt: "Weekly reports: sales by day, by hour and by payment method."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/cobro.webp"
    ancho: 1440
    alto: 900
    alt: "Cash checkout with a large keypad and quick bills."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/libro-edicion.webp"
    ancho: 1440
    alto: 900
    alt: "Editing a book in a side panel, with the margin computed as you type."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/proveedores.webp"
    ancho: 1440
    alto: 900
    alt: "Suppliers in the light theme, with sample data."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/estante-papel.webp"
    ancho: 1440
    alto: 900
    alt: "The bookshelf in the light theme, made for use in daylight."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/categorias.webp"
    ancho: 1440
    alto: 900
    alt: "Categories screen in dark theme: list of seven categories and, for the selected one, rename, merge, delete and its books."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/ventas-corregir.webp"
    ancho: 1440
    alto: 900
    alt: "Sales screen in light theme: list of sales and the detail of one, with its books and the option to fix payment method and note."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/ventas-anular.webp"
    ancho: 1440
    alto: 900
    alt: "Dialog to void a sale with the mandatory reason filled in and a checkbox to return the books to stock."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/antes.webp"
    ancho: 1280
    alto: 800
    alt: "The previous system, built with Next.js: the same sale screen before the redesign."
---

## What it is

The register system for Mr. Beelector ("the reading bee"), my book stall on the Callejón del Libro, a street of booksellers in downtown Cuernavaca. It handles sales, inventory, suppliers and sales reports. I built the first version with Next.js. This is the second: the same register, rewritten in Rust, running in the browser and published as an installable app for the iPad I sell from.

## Who it's for

I built it for myself: I run the stall and I manage it. On the street the thing that matters is not making anyone wait, so there was a single rule: it must respond instantly. Each person signs in with their own account and sees only what they need, and the manager confirms their sign-in with a code sent to their phone.

## How it works

1. Whoever is at the counter finds the book by title, author or code, or scans its barcode.
2. They add it to the cart and charge in cash or by card; the system works out the change.
3. The sale updates stock on its own and leaves a receipt.
4. Inventory flags the books that are running low and records who changed what.
5. The manager sees sales by day, by hour and by category, and downloads them.

If the internet drops, it keeps selling with the last data it downloaded and uploads the sales afterwards, without duplicating them. To void a sale, the manager gives a reason and the books go back into inventory; everything lands in a log nobody can delete. The database backs itself up every week. It works in a dark or light theme, with a keyboard or a finger.

## My role

I was the customer, the user and the one directing it. I decided the screens and the rules from what I needed at the counter, and I directed the AI agents that wrote the code. I approved the design screen by screen while watching it run, not from mockups. Before trusting it with my stall I asked for the system to be attacked: the review found that the previous database let anyone read the sales without signing in. That is closed now: nobody gets in without an account, new accounts exist only by invitation, and the price and total of every sale are decided by the server, not by the device.

## The proof

The video and screenshots show the real system running on a sample bookstore: the books are classics and the sales are made up. The figures are measured, not estimated: 92 automated tests of the Rust logic, 111 end-to-end steps against a simulated server, 61 milliseconds from opening to typing, and a search that answers in under a millisecond per keystroke across 1,100 books. The database was tested with over 80 attack attempts, from outside and from inside, and all of them are rejected. Today the app already runs on the real database, on Supabase.

## Technology

Rust, Leptos and WebAssembly for the app; Supabase (PostgreSQL) for the data and access rules; Trunk to build it. It installs as a PWA.
