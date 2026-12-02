let telonImg;
let bocaImg;
let marcoImg;
let moscaImg;
let puchoImg;
let pelosImg;
let moscaAudio;

let puchosX = [];
let puchosY = [];
let pelosX = [];
let pelosY = [];

async function setup() {  
  let canvas = createCanvas(550, 600); 
  canvas.parent('div-sketch'); // ESTA LÍNEA ES OBLIGATORIA

  noCursor();

  // saca el menú del navegador del click derch
  let lienzo = document.querySelector('canvas');
  lienzo.addEventListener('contextmenu', (e) => e.preventDefault());

  telonImg = await loadImage("foto/telon.jpg");
  bocaImg = await loadImage("foto/boca.jpg");
  marcoImg = await loadImage("foto/marco.png");
  moscaImg = await loadImage("foto/mosca.png");
  puchoImg = await loadImage("foto/pucho.png");
  pelosImg = await loadImage("foto/pelos.png");

  // audio en loop
  moscaAudio = new Audio("sonido/mosca.wav");
  moscaAudio.loop = true;
}

function draw() {
  // telon
  imageMode(CORNER);
  image(telonImg, 0, 0, width, height);

  // boca centrada
  imageMode(CENTER);
  let anchoBoca = 350;
  let altoBoca = 300;
  image(bocaImg, width / 2, height / 2, anchoBoca, altoBoca);

  // marco
  let anchoMarco = 600;
  let altoMarco = 450;
  image(marcoImg, width / 2, height / 2, anchoMarco, altoMarco);

  // cartel
  dibujarCartelTexto();

  // colillas guardadas
  imageMode(CENTER);
  for (let i = 0; i < puchosX.length; i++) {
    image(puchoImg, puchosX[i], puchosY[i], 40, 40);
  }

  // sellos de pelos guardados
  imageMode(CENTER);
  for (let i = 0; i < pelosX.length; i++) {
    image(pelosImg, pelosX[i], pelosY[i], 220, 220);
  }

  // mosca en mouse con temblor
  imageMode(CENTER);
  let temblorX = random(-2, 2);
  let temblorY = random(-2, 2);
  image(moscaImg, mouseX + temblorX, mouseY + temblorY, 50, 50);
}

// dibuja cartel
function dibujarCartelTexto() {
  push();

  let xCartel = width / 2;
  let yCartel = 55;
  let wCartel = 210;
  let hCartel = 45;

  // sombra cartel
  rectMode(CENTER);
  fill(0, 0, 0, 120);
  rect(xCartel + 2, yCartel + 2, wCartel, hCartel);

  // fondo de cartel
  fill(235, 230, 215);
  stroke(60, 50, 40);
  strokeWeight(1);
  rect(xCartel, yCartel, wCartel, hCartel);

  // tipografia
  textFont('verdana');
  textSize(22);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);

  fill(40, 35, 30);

  text("Tutto Passa", xCartel, yCartel + 2);

  pop();
}

function mousePressed(event) {
  if (moscaAudio && moscaAudio.paused) {
    moscaAudio.play().catch(() => {});
  }

  imageMode(CENTER);

  // click izq pelos
  if (mouseButton === LEFT || (event && event.button === 0)) {
    pelosX.push(mouseX);
    pelosY.push(mouseY);
  }

  // click derch cigarrillo
  if (mouseButton === RIGHT || (event && event.button === 2)) {
    puchosX.push(mouseX);
    puchosY.push(mouseY);
  }
}

// reinicio de la interaccion
function keyPressed() {
  if (key === 'b' || key === 'B' || key === 'c' || key === 'C') {
    puchosX = [];
    puchosY = [];
    pelosX = [];
    pelosY = [];
  }
}