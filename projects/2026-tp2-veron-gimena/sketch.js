let angulos = [];
let caos = false;
let sonido;
async function setup() {
let canvas = createCanvas(640, 520);
canvas.parent('div-sketch');
rectMode(CENTER);

sonido = await loadSound("sonido/piano1.mp3");

for(let i = 0; i < 20; i++){
    angulos[i] = 0;
}
}

function draw() {
background(255);
text("Hace clic para reproducir el sonido",320,75);
fill(180);


  //titulo de la obra
noStroke();
fill(80);
textAlign(CENTER);

textSize(20);
text("El orden y el caos",320,35);

textSize(12);
text("Hace clic para transformar",320,55);

stroke(210);
strokeWeight(0.7);
line(60,75,580,75);

let indice = 0;

for (let x = 100; x <=540; x = x + 110) {
for (let y = 130; y <=430; y = y + 110) {
    
push ();

translate (x, y);
rotate (angulos[indice]);

fill(180);
stroke(80);
strokeWeight(1.5);
rect(0,0,45,45);
pop();

indice = indice + 1;
    } 
}

fill(60);
noStroke()
textSize(14);

if (caos) {
    text ("caos", 320,490);
} else {
    text ("orden",320,490);
}
}

function mousePressed() {
caos = !caos;
if (sonido && !sonido.isPlaying()){
    sonido.loop();
    sonido.play();
}
for (let i = 0; i < 20; i++){
    if (caos) {
      angulos [i] = (i % 4 + 1) * PI / 12;
    } else {
angulos[i] = 0;
    }
}
}