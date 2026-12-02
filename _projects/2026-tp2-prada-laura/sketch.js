let angulo = 0;
let activarDatos = false;
let rojo = 0;
let capa;
let sonido;

let datos = [];

let palabras = [
  "SYSTEM",
  "ERROR",
  "MEMORY",
  "WARNING",
  "CORRUPTED",
  "NO SIGNAL",
  "OVERLOAD",
  "DISCONNECTED"
];

async function setup() {
  let canvas = createCanvas(520, 520, WEBGL);
  canvas.parent('div-sketch');

  sonido = await loadSound("data.mp3");

  capa = createGraphics(520, 520);
  capa.textFont("monospace");
}

function draw() {
  background(5);

  // luces de los circulitos
  ambientLight(40);
  pointLight(100, 100, 250, 0, 0, 200);

  // el cuadrado de fondo
  push();
  noFill();
  stroke(220, 30, 45);
  strokeWeight(1);
  rectMode(CENTER);
  rect(0, 0, 350, 350);
  pop();

  // movimiento del remolino
  if (rojo < 200) {
    push();
    rotateY(angulo);
    angulo += 0.05;

    noStroke();
    ambientMaterial(0, 0, 255);
    cylinder(7, 470);

    for (let i = 0; i < 150; i++) {
      let altura = map(i, 0, 150, -230, 230);
      let radio = map(i, 0, 150, 85, 10);
      let giro = i * 0.30;

      let x = cos(giro) * radio;
      let z = sin(giro) * radio;

      push();
      translate(x, altura, z);
      sphere(14);
      pop();
    }
    pop();
  }

  // agrego toda la info
  if (activarDatos && frameCount % 3 == 0 && datos.length < 600) {
    datos.push({
      x: random(width),
      y: random(height),
      tam: random(10, 45),
      numero: floor(random(1000, 9999)),
      palabra: random(palabras),
      tipo: floor(random(3))
    });

    rojo++;
  }

  // dibujo toda la info
  capa.clear();
  capa.textAlign(LEFT, BASELINE);

  for (let d of datos) {
    capa.stroke(220, 30, 45);
    capa.strokeWeight(1);

    if (d.tipo == 0) {
      capa.noFill();
      capa.rect(d.x, d.y, d.tam, d.tam);
    }

    if (d.tipo == 1) {
      capa.line(d.x, d.y, d.x + d.tam * 2, d.y);
    }

    capa.noStroke();
    capa.fill(255, 55, 65);
    capa.textSize(d.tam / 2);
    capa.text(d.numero, d.x, d.y);

    capa.fill(220, 35, 50);
    capa.textSize(10);
    capa.text(d.palabra, d.x, d.y + 14);
  }

  // FRASE INICIAL
  if (!activarDatos) {
    capa.textFont("monospace");
    capa.textSize(18);
    capa.textAlign(CENTER, CENTER);
    capa.noStroke();
    capa.fill(220, 30, 45);
    capa.text("TODO ESTÁ BAJO CONTROL", 260, 510);
  }

  // frase final
  if (rojo >= 200) {

    if (frameCount % 30 < 18) {

      // rectangulo negro
      capa.noStroke();
      capa.fill(0);
      capa.rect(20, 200, 480, 120);

      // TEXTO FINAL
      capa.textFont("monospace");
      capa.textSize(25);
      capa.textAlign(CENTER, CENTER);
      capa.fill(255, 55, 65);

      capa.text("¿PERO QUIÉN TIENE", 260, 245);
      capa.text("EL CONTROL?", 260, 280);
    }
  }

  // muestro capa
  push();
  resetMatrix();
  image(capa, -width / 2, -height / 2);
  pop();
}

// inicio sonido
async function iniciarSonido() {
  if (sonido && !sonido.isPlaying()) {
    sonido.play();
  }
}

// CONTROLES
function keyPressed() {
  if (key === 'a' || key === 'A') {
    activarDatos = true;
    iniciarSonido();
  }

  if (key === 'r' || key === 'R') {
    activarDatos = false;
    rojo = 0;
    datos = [];

    if (sonido && sonido.isPlaying()) {
      sonido.stop();
    }

    angulo = 0;
  }
}
