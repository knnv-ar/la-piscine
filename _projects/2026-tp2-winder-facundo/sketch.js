let Artista1;
let Artista2;
let Meme1;
let Meme2;
let Meme3;
let Meme4;
let Meme5;
let FondoBanana;
let Obras = [];

let ImagenActual = 0;
let Estado = 0;
let imagenesCargadas = false;
let errorCarga = false;


// CARGA DE IMÁGENES

async function CargarImagenes() {

  // Obras
  Obras[0] = {
    original: await loadImage("./imagenes/arte/comediante.jpeg"),
    nombre: "Comediante"
  };

  Obras[1] = {
    original: await loadImage("./imagenes/arte/lafuente.jpeg"),
    nombre: "La Fuente"
  };

  Obras[2] = {
    original: await loadImage("./imagenes/arte/popart.jpg"),
    nombre: "Pop Art"
  };

  // Memes
  Meme1 = await loadImage("./imagenes/retoque/memesorprendido.png");
  Meme2 = await loadImage("./imagenes/retoque/negrosorprendido.png");
  Meme3 = await loadImage("./imagenes/retoque/anteojos.png");
  Meme4 = await loadImage("./imagenes/retoque/riendomeme.png");
  Meme5 = await loadImage("./imagenes/retoque/monomeme.png");

  // Artistas
  Artista1 = await loadImage("./imagenes/artistas/maurizzioc.png");
  Artista2 = await loadImage("./imagenes/artistas/marcel_duchamp.png");

  // Fondos
  FondoBanana = await loadImage("./imagenes/fondos/comediante.jpg");

  imagenesCargadas = true;
}


// SETUP

async function setup() {

  let canvas = createCanvas(1000, 1000);
  canvas.parent('div-sketch');

  frameRate(30);

  background(220);
  fill(0);
  textSize(30);
  textAlign(CENTER, CENTER);
  text("Cargando imágenes...", width / 2, height / 2);

  try {
    await CargarImagenes();
  } catch (error) {
    console.error("Error al cargar las imágenes:", error);
    errorCarga = true;
  }
}


// DRAW

function draw() {

  background(220);

  // Error de carga
  if (errorCarga) {
    fill(0);
    noStroke();
    textSize(30);
    textAlign(CENTER, CENTER);
    text("Error al cargar las imágenes", width / 2, height / 2);
    return;
  }

  // Espera de carga
  if (!imagenesCargadas) {
    fill(0);
    noStroke();
    textSize(30);
    textAlign(CENTER, CENTER);
    text("Cargando imágenes...", width / 2, height / 2);
    return;
  }

  // ESTADO 0: INICIO

  if (Estado == 0) {

    fill(0);
    noStroke();
    textSize(30);
    textAlign(CENTER, CENTER);

    text(
      "Presiona cualquier tecla para comenzar",
      500,
      500
    );

  }

  // ESTADO 1: MUESTRA

  else if (Estado == 1) {

    RetocarObra();

    if (ImagenActual == 2) {
      image(Obras[ImagenActual].original, 125, 250);
    } else {
      image(Obras[ImagenActual].original, 300, 300);
    }

  }

  // ESTADO 2: FINAL

  else if (Estado == 2) {

    fill(0);
    noStroke();
    textSize(30);
    textAlign(CENTER, CENTER);
    text("Gracias por ver", 500, 500);

  }
}


// CAMBIO DE ESTADOS CON EL TECLADO

function keyPressed() {

  if (!imagenesCargadas) {
    return;
  }

  if (Estado == 0) {

    Estado = 1;
    ElegirObra();

  } else if (Estado == 1) {

    Estado = 2;

  } else if (Estado == 2) {

    Estado = 0;
    ImagenActual = 0;

  }
}


// CAMBIO DE OBRAS CON EL MOUSE

function mousePressed() {

  if (!imagenesCargadas) {
    return;
  }

  if (Estado == 1) {
    ElegirObra();
  }
}


// SELECCIÓN ALEATORIA

function ElegirObra() {

  ImagenActual = floor(random(Obras.length));

}


// FUNCIÓN PARA RETOCAR LAS OBRAS

function RetocarObra() {

  push();

  // RETOQUES DE COMEDIANTE

  if (ImagenActual == 0) {

    push();

    tint(random(180, 255), random(0, 220), 0);
    image(FondoBanana, 0, 0);

    pop();

    // Líneas verticales

    stroke(0);
    strokeWeight(5);

    for (let i = 0; i < 70; i++) {
      line(10 + i * 15, 0, 10 + i * 15, 1000);
    }

    // Números

    push();

    fill(0);
    noStroke();
    textAlign(LEFT, BASELINE);
    textSize(60);
    text("6", 65, 160);

    for (let x = 100; x < 1000; x += 40) {
      for (let y = 160; y < 1000; y += 40) {
        text("0", x, y);
      }
    }

    pop();

    // Memes y artista

    push();

    translate(850, 700);
    rotate(PI / 6);
    image(Meme1, 0, 0);

    pop();

    image(Meme2, 0, 500);
    image(Artista1, 500, 80);
    image(Meme3, 545, 179);

    // Título

    noStroke();
    textSize(80);
    textAlign(CENTER, BASELINE);
    fill(200, 200, 0);
    text("El Comediante", 300, 100);

  }

  // RETOQUES DE LA FUENTE

  else if (ImagenActual == 1) {

    noStroke();
    fill(random(50, 200));
    rect(0, 0, 1000, 1000);

    textSize(50);
    textAlign(LEFT, BASELINE);
    fill(255);
    stroke(0);
    strokeWeight(3);
    text("La Fuente", 200, 100);

    image(Meme4, 0, 500);
    image(Artista2, 680, 70);
    image(Meme5, 500, 600);

    textSize(30);
    textAlign(CENTER, BASELINE);
    text("Aceptan cualquier cosa ¿No?", 400, 200);

  }

  // RETOQUES DE POP ART

  else if (ImagenActual == 2) {

    noStroke();
    fill(255, 20, 147);
    rect(0, 0, 1000, 1000);

    // Rectángulos aleatorios

    for (let i = 0; i < 30; i++) {

      let x = random(-150, 1000);
      let y = random(-150, 1000);

      fill(
        random(255),
        random(255),
        random(255)
      );

      rect(x, y, 300, 300);

    }

    // Título

    textSize(100);
    textAlign(CENTER, BASELINE);
    stroke(0);
    strokeWeight(15);

    fill(random(255), random(255), random(255));
    text("PoP ArT", 500, 150);

  }

  pop();

}
