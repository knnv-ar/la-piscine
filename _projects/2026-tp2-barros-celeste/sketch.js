const nombres = [
  "img1.jpg",
  "img2.jpeg",
  "img3.jpeg",
  "img4.jpeg",
  "img5.jpg",
  "img6.jpg",
];

// mitad del tamano del cubo en el que estamos
const H = 500;
// tamano del cubo que esta en el centro
const TAM = 160;
// altura a la que esta la camara y el cubo
const ALTURA = 150;

// distancia de la camara al centro cuando orbita
const RADIO = 300;
// velocidad de giro de la camara alrededor del centro
const VEL_ORBITA = 0.4;

let imgs = [];

let vid;

let sonido;

// posicion de la camara en x
let px = 0;
// posicion de la camara en z
let pz = 350;
// giro horizontal de la camara
let yaw = 0;
// giro vertical de la camara
let pitch = 0;

let fov = Math.PI / 3;
// angulo actual de la orbita
let angulo = 0;

async function setup() {
  const cnv = createCanvas(800, 600, WEBGL);

  // vincula el canvas al contenedor de la galeria si existe
  if (document.getElementById("div-sketch")) {
    cnv.parent("div-sketch");
  }

  // centra el canvas
  cnv.style("display", "block");
  cnv.style("margin", "auto");

  // las coordenadas de textura van de 0 a 1
  textureMode(NORMAL);

  noStroke();

  imgs = await Promise.all(nombres.map((n) => loadImage(n)));

  vid = createVideo("video.mp4");

  vid.volume(0);

  vid.hide();

  vid.loop();

  sonido = await loadSound("sonidos/tp2.m4a");
}

function draw() {
  background(0);

  if (imgs.length < 6) return;

  orbitar();

  // perspectiva (fov)
  perspective(fov, width / height, 1, 5000);

  // ubi de la camara
  camera(
    // posicion de la camara en x
    px,
    // posicion de la camara en y
    ALTURA,
    // posicion de la camara en z
    pz,
    // punto al que mira en x
    px + Math.cos(pitch) * Math.sin(yaw),
    // punto al que mira en y
    ALTURA + Math.sin(pitch),
    // punto al que mira en z
    pz - Math.cos(pitch) * Math.cos(yaw),
    // vector que indica donde esta el arriba
    0,
    1,
    0
  );

  // pared frente
  pared(imgs[0], [-H, -H, -H], [H, -H, -H], [H, H, -H], [-H, H, -H]);

  // pared derecha
  pared(imgs[1], [H, -H, -H], [H, -H, H], [H, H, H], [H, H, -H]);

  // pared de atras
  pared(imgs[2], [H, -H, H], [-H, -H, H], [-H, H, H], [H, H, H]);

  // pared izquierda
  pared(imgs[3], [-H, -H, H], [-H, -H, -H], [-H, H, -H], [-H, H, H]);

  // piso
  pared(imgs[4], [-H, H, -H], [H, H, -H], [H, H, H], [-H, H, H]);

  // techo
  pared(imgs[5], [-H, -H, H], [H, -H, H], [H, -H, -H], [-H, -H, -H]);

  if (vid) {
    push();

    // mueve el cubo a la altura de la camara
    translate(0, ALTURA, 0);
    scale(latido());

    texture(vid);

    box(TAM);

    // restaura el estado de transformaciones
    pop();
  }
}

// mueve la camara en circulo alrededor del centro
function orbitar() {
  const dt = Math.min(deltaTime / 1000, 0.05);

  // suma al angulo segun la velocidad y el tiempo
  angulo += VEL_ORBITA * dt;

  // calcula la posicion de la camara sobre la circunferencia
  px = RADIO * Math.sin(angulo);
  pz = RADIO * Math.cos(angulo);

  // hace que la camara mire siempre hacia el centro
  yaw = -angulo;

  pitch = 0;
}

// dibuja un cuadrado con una imagen de textura a partir de 4 vertices
function pared(img, a, b, c, d) {
  // imagen
  texture(img);

  beginShape();

  // cada vertice lleva sus coordenadas 3d y su coordenada de textura
  vertex(...a, 0, 0);
  vertex(...b, 1, 0);
  vertex(...c, 1, 1);
  vertex(...d, 0, 1);

  endShape(CLOSE);
}

// devuelve un factor de escala que simula un latido de un corazon
function latido() {
  // posicion dentro del ciclo de 900 ms, de 0 a 1
  const t = (millis() % 900) / 900;

  const lub = Math.exp(-Math.pow((t - 0.1) / 0.06, 2));

  // segundo pulso mas chico centrado en 0.3
  const dub = Math.exp(-Math.pow((t - 0.3) / 0.07, 2)) * 0.6;

  // escala base 1 mas un agrandamiento segun los pulsos
  return 1 + 0.25 * (lub + dub);
}

// se ejecuta al hacer clic, sirve para activar video y sonido
function mousePressed() {
  if (vid) vid.play();

  // si el sonido existe y no esta sonando lo inicia en bucle
  if (sonido && !sonido.isPlaying()) {
    sonido.loop(true);
    sonido.play();
  }
}

function mouseWheel(event) {
  // modifica el fov con la rueda
  fov = constrain(fov + event.delta * 0.001, Math.PI / 8, Math.PI * 0.8);

  return false;
}

function keyPressed() {
  if (key === " ") {
    // pausa el sonido si existe
    if (sonido) sonido.pause();

    return false;
  }
}
