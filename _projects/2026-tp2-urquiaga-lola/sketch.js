let img;
let huellas = [];
let cargado = false;

const frases = [
  "ESCANEO INICIADO",
  "ACTIVIDAD DETECTADA",
  "INFORMACIÓN CAPTURADA",
  "RASTREANDO IDENTIDAD",
  "ACTUALIZANDO...",
  "BUSCANDO DATOS",
  "HUMANO REGISTRADO",
  "PROCESANDO..."
];

async function setup() {

  let canvas = createCanvas(512, 512);
  canvas.parent('div-sketch');
  imageMode(CENTER);
  textAlign(CENTER, CENTER);

  // esperar carga imagen con await
  img = await loadImage("textura.jpg");
  //se puede empezar cuando carga
  cargado = true;
}

function draw() {

  if (!cargado) {
    background(0);

    fill(255);
    textSize(20);
    text("Cargando imagen...", width / 2, height / 2);
    //si no carga return
    return;
  }
  
  background(0);

  // Imagen de fondo casi invisible
  tint(255, 35);
  // Imagen tamaño del canvas
  image(
    img,
    width / 2,
    height / 2,
    width,
    height
  );
  //desactivar transparencia para dibujos
  noTint();
  
  dibujarHuellas();
  dibujarFrases();
 
 // instrucciones
if (millis() < 5000) {
  fill(230); // gris claro
  noStroke();
  rect(width / 2 - 110, height - 35, 220, 25, 5);

  fill(0);
  textSize(14);
  textAlign(CENTER);

  text(
    "El movimiento deja tu rastro",
    width / 2,
    height - 20
  );
}

}

function mouseMoved() {
  //guardar la huella en array
  huellas.push({
    x: mouseX,
    y: mouseY,
    offset: random(TWO_PI)
  });

  // a partir de 300 regisgtros se borra el más antiguo
  if (huellas.length > 300) {
    huellas.shift();
  }
}

function dibujarHuellas() {
 //recorrer huellas
  for (let h of huellas) {
  //tamaño pulsante que oscile, respire, vibre, algo asi
    let tam = map(
      sin(frameCount * 0.04 + h.offset),
      -1,
      1,
      50,
      110
    );
  //que tome una porción y la pegue en otra parte
    copy(
      img,
      map(h.x, 0, width, 0, img.width), 
      map(h.y, 0, height, 0, img.height), //origen
      80,
      80, //copia 80*80px
      h.x - tam / 2,
      h.y - tam / 2, //destino
      tam,
      tam //final se redimensiona 
    );
   // circulo tipo destello
    noStroke();
    fill(255, 20);
    ellipse(h.x, h.y, tam);
  }
}

function dibujarFrases() {

  // que espere a que interactúe al menos 30 huellas para mostrar primera
  if (huellas.length < 30) return;

  // que cambie cada 120 cuadros y que roten en loop
  let indice = floor(frameCount / 120) % frases.length;

  let frase = frases[indice];

  textSize(20);
  textAlign(CENTER, CENTER);

  // fondo gris claro semitransparente
  let padding = 15;
  let ancho = textWidth(frase) + padding * 2;
  let alto = 40;

  fill(240, 240, 240, 180); // gris claro con transparencia
  noStroke();
  rect(
    width / 2 - ancho / 2,
    height - 85,
    ancho,
    alto,
    8
  );

  // texto
  fill(0);
  text(
    frase,
    width / 2,
    height - 65
  );
}
 
function keyPressed() {

  // Reiniciar con r 
  if (key === "r" || key === "R") {
    huellas = [];
  }
}

