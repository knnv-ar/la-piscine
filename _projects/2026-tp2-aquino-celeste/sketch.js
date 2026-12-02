let song;

let pelo;
let manos;
let ojos;
let rostro1;
let rostro2;

let fase = 0;
let errores = 0;
let limite = 20;

let tiempoError = 0;
let duracionEstribillo = 19.8;

let elementos = [];
let mensajes = [];
let eventos = [];

let ultimoNivel = 0;

// CARGA DE RECURSOS

async function setup() {
  let canvas = createCanvas(800, 600);
  canvas.parent("div-sketch");
  pixelDensity(1);
  noSmooth();

  // GIFS
  pelo = await cargarImagen("hair2.gif");
  manos = await cargarImagen("hands.gif");
  ojos = await cargarImagen("eyes.gif");
  rostro2 = await cargarImagen("likeyou3.gif");

  // CANCION
  song = createAudio("song.mp3");
  song.hide();
  song.volume(1);

  // MENSAJES INICIALES
  mensajes.push("> SYSTEM BOOTING...");
  mensajes.push("> HUMAN REPLICATION PROGRAM v1.0");
  mensajes.push("> WAITING FOR USER INPUT...");

  // SECUENCIA DE APARICION
  crearEventos();
}

// CARGAR IMAGEN SIN DETENER TODO EL PROGRAMA SI FALLA

async function cargarImagen(nombre) {
  try {
    return await loadImage(nombre);
  } catch (error) {
    console.error("NO SE PUDO CARGAR: " + nombre);
    return null;
  }
}

// CREAR SECUENCIA

function crearEventos() {

  eventos = [];

  // PRIMER ESTRIBILLO
  eventos.push(
    { tiempo: 0.5, imagen: "pelo", mensaje: "> ADDING HAIR... SUCCESS", hecho: false },
    { tiempo: 3.2, imagen: "manos", mensaje: "> ADDING HANDS... SUCCESS", hecho: false },
    { tiempo: 5.5, imagen: "manos", mensaje: "> GENERATING FINGERS...", hecho: false },
    { tiempo: 5.5, imagen: "rostro1", mensaje: "> FACE DATA DETECTED", hecho: false },
    { tiempo: 9.5, imagen: "ojos", mensaje: "> ADDING EYES... SUCCESS", hecho: false },
    { tiempo: 14, imagen: "ojos", mensaje: "> EYE MOVEMENT DETECTED", hecho: false },
    { tiempo: 14, imagen: "rostro2", mensaje: "> GENERATING HUMAN FACE...", hecho: false }
  );

  // SEGUNDO ESTRIBILLO
  eventos.push(
    { tiempo: 20.3, imagen: "pelo", mensaje: "> HAIR REPLICATION...", hecho: false },
    { tiempo: 23, imagen: "manos", mensaje: "> HAND STRUCTURE DETECTED", hecho: false },
    { tiempo: 25.3, imagen: "manos", mensaje: "> FINGER DATA CORRUPTED", hecho: false },
    { tiempo: 25.3, imagen: "rostro1", mensaje: "> FACE REPLICATION ERROR", hecho: false },
    { tiempo: 29.3, imagen: "ojos", mensaje: "> EYES GENERATED", hecho: false },
    { tiempo: 33.8, imagen: "ojos", mensaje: "> HUMAN EXPRESSION UNKNOWN", hecho: false },
    { tiempo: 33.8, imagen: "rostro2", mensaje: "> RECOGNITION FAILURE", hecho: false }
  );
}

// DIBUJO PRINCIPAL

function draw() {

  background(0);

  if (fase == 0) {
    dibujarTerminalInicial();
  }

  if (fase == 1) {

    let tiempo = song.time();

    // PROCESAR APARICIONES
    procesarEventos(tiempo);

    // SACUDIDA DE PANTALLA
    let movimiento = min(errores * 0.35, 9);

    push();

    translate(
      random(-movimiento, movimiento),
      random(-movimiento, movimiento)
    );

    dibujarFondo();
    dibujarCodigo();
    dibujarElementos();

    pop();

    // INTERFERENCIAS
    dibujarInterferencias();

    // NIVELES DE CORRUPCION
    controlarErrores();

    // COLAPSO POR INTERACCION
    if (errores >= limite) {
      colapsarSistema();
    }

    // COLAPSO AL TERMINAR LA CANCION
    let duracion = song.duration();

    if (duracion > 0 && tiempo >= duracion - 0.1) {
      colapsarSistema();
    }
  }

  if (fase == 2) {
    dibujarErrorFinal();

    if (millis() - tiempoError >= 10000) {
      reiniciarSistema();
    }
  }
}

// TERMINAL INICIAL

function dibujarTerminalInicial() {

  dibujarFondo();

  fill(57, 255, 20);
  textAlign(LEFT, TOP);
  textSize(17);

  text("SYSTEM TERMINAL v1.0", 20, 80);
  text("STATUS: WAITING", 20, 105);

  textAlign(CENTER, CENTER);
  textSize(30);

  text("I WANT TO BE LIKE YOU", width / 2, height / 2);

  if (frameCount % 60 < 30) {
    textAlign(LEFT, CENTER);
    text(">", 30, height - 40);
  }

  textSize(12);
  textAlign(LEFT, BOTTOM);
  text("CLICK TO INITIALIZE", 30, height - 15);
}

// FONDO DE COMPUTADORA

function dibujarFondo() {

  background(0);

  // LINEAS DE PANTALLA
  stroke(57, 255, 20, 25);
  strokeWeight(1);

  for (let y = 0; y < height; y += 5) {
    line(0, y, width, y);
  }

  noStroke();

  // ENCABEZADO
  fill(57, 255, 20);
  textAlign(LEFT, TOP);
  textSize(13);

  text("HUMAN REPLICATION PROGRAM", 20, 18);
  text("SYSTEM STATUS: RUNNING", 20, 38);

  stroke(57, 255, 20, 100);
  line(20, 62, width - 20, 62);

  noStroke();
}

// PROCESAR EVENTOS DE LA CANCION

function procesarEventos(tiempo) {

  for (let evento of eventos) {

    if (!evento.hecho && tiempo >= evento.tiempo) {

      evento.hecho = true;

      mensajes.push(evento.mensaje);

      let img = obtenerImagen(evento.imagen);

      if (img) {
        agregarElemento(img, evento.imagen);
      }
    }
  }
}

// OBTENER IMAGEN

function obtenerImagen(nombre) {

  if (nombre == "pelo") return pelo;
  if (nombre == "manos") return manos;
  if (nombre == "ojos") return ojos;
  if (nombre == "rostro1") return rostro1;
  if (nombre == "rostro2") return rostro2;

  return null;
}

// AGREGAR ELEMENTO A LA PANTALLA

function agregarElemento(img, nombre) {

  let ancho = random(130, 190);
  let alto = ancho * 0.75;

  let x = random(20, width - ancho - 20);
  let y = random(100, height - alto - 20);

  // BUFFER DE BAJA RESOLUCION
  let buffer = createGraphics(
    max(1, floor(ancho / 4)),
    max(1, floor(alto / 4))
  );

  buffer.noSmooth();

  elementos.push({
    imagen: img,
    nombre: nombre,
    x: x,
    y: y,
    ancho: ancho,
    alto: alto,
    buffer: buffer
  });
}

// DIBUJAR ELEMENTOS ACUMULADOS

function dibujarElementos() {

  for (let elemento of elementos) {

    let buffer = elemento.buffer;

    buffer.clear();

    // DIBUJAR GIF EN BAJA RESOLUCION
    buffer.image(
      elemento.imagen,
      0,
      0,
      buffer.width,
      buffer.height
    );

    // TRANSFORMAR A VERDE MONOCROMATICO
    buffer.loadPixels();

    for (let i = 0; i < buffer.pixels.length; i += 4) {

      let rojo = buffer.pixels[i];
      let verde = buffer.pixels[i + 1];
      let azul = buffer.pixels[i + 2];

      let brillo =
        rojo * 0.299 +
        verde * 0.587 +
        azul * 0.114;

      buffer.pixels[i] = 0;
      buffer.pixels[i + 1] = brillo;
      buffer.pixels[i + 2] = brillo * 0.3;
    }

    buffer.updatePixels();

    // DIBUJAR AMPLIADO Y PIXELADO
    image(
      buffer,
      elemento.x,
      elemento.y,
      elemento.ancho,
      elemento.alto
    );
  }
}

// CODIGO EN PANTALLA

function dibujarCodigo() {

  fill(57, 255, 20);
  noStroke();

  textAlign(LEFT, TOP);
  textSize(13);

  // MOSTRAR LOS ULTIMOS MENSAJES
  let cantidad = min(mensajes.length, 13);
  let inicio = mensajes.length - cantidad;

  for (let i = 0; i < cantidad; i++) {

    let mensaje = mensajes[inicio + i];

    let y = height - 30 - (cantidad - i) * 22;

    fill(57, 255, 20, 220);
    text(mensaje, 20, y);
  }

  // CURSOR
  if (frameCount % 60 < 30) {
    fill(57, 255, 20);
    text(">", 20, height - 12);
  }
}

// INTERFERENCIAS Y GLITCH

function dibujarInterferencias() {

  let intensidad = min(floor(errores), 18);

  // FRANJAS HORIZONTALES
  for (let i = 0; i < intensidad; i++) {

    let y = random(height);

    stroke(57, 255, 20, random(30, 150));
    strokeWeight(random(1, 4));

    line(0, y, width, y);
  }

  // BLOQUES DE CORRUPCION
  noStroke();

  for (let i = 0; i < intensidad; i++) {

    fill(57, 255, 20, random(20, 100));

    rect(
      random(width),
      random(height),
      random(5, 50),
      random(2, 12)
    );
  }

  // INVERSION OCASIONAL
  if (errores >= 12 && random() < 0.04) {
    filter(INVERT);
  }
}

// CONTROLAR ERRORES

function controlarErrores() {

  let nivel = floor(errores / 5);

  if (nivel > ultimoNivel) {

    ultimoNivel = nivel;

    if (nivel == 1) {
      mensajes.push("> WARNING: DATA INSTABILITY");
    }

    if (nivel == 2) {
      mensajes.push("> ERROR: HUMAN DATA CORRUPTED");
    }

    if (nivel == 3) {
      mensajes.push("> FATAL ERROR: REPLICATION FAILURE");
    }

    if (nivel >= 4) {
      mensajes.push("> SYSTEM CRITICAL FAILURE");
    }
  }
}

// COLAPSO DEL SISTEMA

function colapsarSistema() {

  if (fase == 1) {

    fase = 2;
    tiempoError = millis();

    song.stop();
  }
}

// PANTALLA FINAL

function dibujarErrorFinal() {

  background(0);

  fill(57, 255, 20);
  textAlign(CENTER, CENTER);

  textSize(40);
  text("ERROR ERROR", width / 2, 220);

  textSize(25);
  text("HUMAN REPLICATION FAILED", width / 2, 280);

  textSize(17);
  text("SYSTEM FAILURE", width / 2, 330);

  for (let i = 0; i < 8; i++) {
    fill(57, 255, 20, random(80, 255));

    text(
      "ERROR",
      random(width),
      random(380, height)
    );
  }
}

// REINICIO

function reiniciarSistema() {

  fase = 0;
  errores = 0;
  ultimoNivel = 0;

  elementos = [];
  mensajes = [];

  mensajes.push("> SYSTEM BOOTING...");
  mensajes.push("> HUMAN REPLICATION PROGRAM v1.0");
  mensajes.push("> WAITING FOR USER INPUT...");

  crearEventos();

  song.stop();
  song.time(0);
}

// INTERACCIONES

function mousePressed() {

  if (fase == 0) {

    fase = 1;

    userStartAudio();

    song.volume(1);
    song.play();

  } else if (fase == 1) {

    errores += 2;
  }
}

// ARRASTRAR MOUSE

function mouseDragged() {

  if (fase == 1) {
    errores += 0.5;
  }
}

// MOVER MOUSE

function mouseMoved() {

  if (fase == 1) {
    errores += 0.1;
  }
}

