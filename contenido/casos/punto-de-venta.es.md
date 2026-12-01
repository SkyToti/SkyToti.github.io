---
titulo: "Mr. Beelector, la caja de mi puesto de libros"
slug: "punto-de-venta"
orden: 9
anio: 2026
tipo: "producto"
resumen: "La caja de Mr. Beelector, mi puesto de libros, reescrita en Rust para el iPad: abre al instante, tiene diseño propio y una base de datos blindada."
papel: "Fui el cliente, el usuario y quien lo dirigió: decidí las pantallas y las reglas, dirigí a los agentes de IA que escribieron el código, aprobé el diseño viéndolo funcionar y pedí que atacaran el sistema antes de confiarle mi puesto."
tecnologia:
  - "Rust"
  - "Leptos"
  - "WebAssembly"
  - "Trunk"
  - "Supabase (PostgreSQL)"
  - "PWA"
cifras:
  - valor: "92"
    etiqueta: "pruebas automáticas de la app"
  - valor: "61 ms"
    etiqueta: "de abrir a poder escribir en la búsqueda"
  - valor: "272 KB"
    etiqueta: "pesa el programa completo, comprimido"
  - valor: "Más de 80"
    etiqueta: "intentos de ataque probados contra la base"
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
    alt: "Una venta completa: buscar, agregar al carrito, cobrar en efectivo y el recibo con la abeja lectora."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/venta.webp"
    ancho: 1440
    alto: 900
    alt: "Pantalla de venta con tres títulos en el carrito y el total, sobre una librería de ejemplo."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/recibo.webp"
    ancho: 1440
    alto: 900
    alt: "Recibo de una venta en efectivo, con el cambio y la abeja sobre la colmena."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/libros.webp"
    ancho: 1440
    alto: 900
    alt: "Inventario en lista: costo, precio, margen y existencias de cada libro."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/reportes.webp"
    ancho: 1440
    alto: 900
    alt: "Reportes de la semana: ventas por día, por hora y por forma de pago."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/cobro.webp"
    ancho: 1440
    alto: 900
    alt: "Cobro en efectivo con teclado grande y billetes rápidos."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/libro-edicion.webp"
    ancho: 1440
    alto: 900
    alt: "Edición de un libro en un panel lateral, con el margen calculado al escribir."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/proveedores.webp"
    ancho: 1440
    alto: 900
    alt: "Proveedores en el tema claro, con datos de ejemplo."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/estante-papel.webp"
    ancho: 1440
    alto: 900
    alt: "El estante de libros en el tema claro, pensado para usarse al sol."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/categorias.webp"
    ancho: 1440
    alto: 900
    alt: "Pantalla Categorías en oscuro: lista de siete categorías y, de la elegida, renombrar, fusionar, borrar y sus libros."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/ventas-corregir.webp"
    ancho: 1440
    alto: 900
    alt: "Pantalla Ventas en tema claro: lista de ventas y detalle de una con sus libros y la opción de corregir forma de pago y nota."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/ventas-anular.webp"
    ancho: 1440
    alto: 900
    alt: "Diálogo para anular una venta con motivo obligatorio escrito y casilla para regresar los libros al inventario."
  - tipo: "imagen"
    src: "/medios/punto-de-venta/antes.webp"
    ancho: 1280
    alto: 800
    alt: "El sistema anterior, hecho con Next.js: la misma pantalla de venta antes del rediseño."
---

## Qué es

El sistema de caja de Mr. Beelector («la abeja lectora»), mi puesto de libros en el Callejón del Libro, en el centro de Cuernavaca. Con él se cobra, se lleva el inventario, se registran los proveedores y se sacan los reportes de ventas. La primera versión la hice con Next.js. Esta es la segunda: la misma caja, reescrita en Rust, que corre en el navegador y está publicada como app instalable para el iPad desde el que vendo.

## Para quién

Lo hice para mí: yo atiendo el puesto y yo lo administro. En la calle lo que importa es no hacer esperar a nadie, así que la regla fue una sola: que responda al instante. Cada persona entra con su cuenta y ve solo lo que le toca, y el administrador confirma su entrada con un código que le llega al celular.

## Cómo funciona

1. Quien atiende busca el libro por título, autor o código, o pasa el lector de códigos de barras.
2. Lo agrega al carrito y cobra en efectivo o con tarjeta; el sistema calcula el cambio.
3. La venta descuenta sola las existencias y deja su recibo.
4. El inventario avisa qué libros se están acabando y guarda quién movió qué.
5. Quien administra ve las ventas por día, por hora y por categoría, y las descarga.

Si se va el internet, sigue vendiendo con lo último que descargó y sube las ventas después, sin duplicarlas. Si hay que anular una venta, el administrador lo hace con un motivo y los libros regresan al inventario; todo queda en una bitácora que nadie puede borrar. La base se respalda sola cada semana. Funciona en tema oscuro o claro, con teclado o con el dedo.

## Mi papel

Fui el cliente, el usuario y quien lo dirigió. Decidí las pantallas y las reglas con lo que me hacía falta en el mostrador, y dirigí a los agentes de IA que escribieron el código. El diseño lo aprobé pantalla por pantalla viéndolo funcionar, no en maquetas. Antes de confiarle mi puesto pedí que atacaran el sistema: la revisión encontró que la base de datos anterior dejaba leer las ventas sin iniciar sesión. Quedó cerrado: hoy nadie entra sin cuenta, las cuentas nuevas solo existen por invitación, y el precio y el total de cada venta los decide el servidor, no el dispositivo.

## La prueba

El video y las capturas son del sistema real, corriendo con una librería de ejemplo: los libros son clásicos y las ventas son inventadas. Las cifras están medidas, no estimadas: 92 pruebas automáticas de la lógica en Rust, 111 pasos de extremo a extremo contra un servidor simulado, 61 milisegundos de abrir a poder escribir, y una búsqueda que responde en menos de un milisegundo por tecla entre 1,100 libros. La base se probó con más de 80 intentos de ataque, desde fuera y desde dentro, y todos se rechazan. Hoy la app ya trabaja con la base real, en Supabase.

## Tecnología

Rust, Leptos y WebAssembly para la app; Supabase (PostgreSQL) para los datos y las reglas de acceso; Trunk para compilar. Se instala como PWA.
