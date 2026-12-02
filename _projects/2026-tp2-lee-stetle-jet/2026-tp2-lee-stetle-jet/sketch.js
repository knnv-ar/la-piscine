let frases = [
  "everything is connected",
  "to be transformed, do not copy",
  "write your own code of life",
  "leave your effects. no matter how small it will be",
  "love your own fragments"
];

let huellas = [];
let indiceFrase = 0;
let musica;
let musicaIniciada = false;

async function setup() {
  let canvas = createCanvas(800, 600);
  if (document.getElementById("div-sketch")) {
    canvas.parent("div-sketch");
  }
  musica = await loadSound("beezkneez.mp3");
  textFont("monospace");
  textAlign(CENTER, CENTER);
}

function draw() {
  background(245);

  fill(40);
  textSize(16);
  text("Click the screen to see the messages / Press the space key to delete all", width / 2, 35);

  for (let i = 0; i < huellas.length; i++) {
    dibujarHuella(huellas[i]);
  }
}

function dibujarHuella(item) {
  push();
  translate(item.x, item.y);
  fill(item.gris);
  textSize(item.tam);
  text(item.texto, 0, 0);
  pop();
}

function mousePressed() {
  if (typeof userStartAudio === "function") {
    userStartAudio();
  }

  if (!musicaIniciada && musica) {
    if (musica.ctx && musica.ctx.state === "suspended") {
      musica.ctx.resume();
    }
    if (typeof musica.loop === "function") {
      musica.loop(true);
    }
    if (typeof musica.play === "function") {
      musica.play();
    }
    musicaIniciada = true;
  }

  let nuevaHuella = {
    texto: frases[indiceFrase],
    x: mouseX,
    y: mouseY,
    tam: random(16, 32),
    gris: random(20, 140)
  };

  huellas.push(nuevaHuella);
  indiceFrase = (indiceFrase + 1) % frases.length;
}

function keyPressed() {
  if (key === " ") {
    huellas = [];
  }
}