//Imagenes 
var TR, TB, TY, TG, TN1, TN2; 

//Imagenes sin pantalla
var TRs, TBs, TYs, TGs, TN1s, TN2s;

var TeleRojaPrendida = false;
var TeleAzulPrendida = false;
var TeleNegra1Prendida = false;
var TeleNegra2Prendida = false;
var TeleGrisPrendida = false;

//Imagenes teles "prendidas"
var vmb; 

var discos;
var efectos;
var efectoR = 0;

//Videos 
var rotoscopia;

//Sonidos
var Saltar, SonidoAzul; 

// mini juego tele arriba
var tX = 452;
var tY = 12;

// Recuadro del mini juego 
var juegoDX = 23;
var juegoDY = 27;
var juegoW = 190;
var juegoH = 144;
var juegoX = tX + juegoDX;
var juegoY = tY + juegoDY;
  
// Personaje
var jugador;
var gravedad = 0.6;
var fuerzaSalto = -11;

// Obstáculos
var obstaculos = [];
var separacion = 200;

// Estado
var velocidad = 4;
var puntos = 0;
var juegoTerminado = false;
var sueloY;

// Textos 
var frases = [
  "¿Para quién trabaja el jefe de mi jefe?",
  "¿Qué pasa cuando el trabajo no dignifica?",
  "¿Cuánto vale tu tiempo? ¿Cuánto puedes permitirte hacerlo valer?",
  "En mi grupo de amigos, todos son universitarios pero:",
  "Licenciada en Bellas Artes + Máster en Diseño gráfico = Camarera de catering",
  "Licenciado en Ciencias de la Computación = Albañil de obra",
  "Licenciada en Agronomía = Despachante de comida rápida",
  "Licenciada en Sociología = Barista",
  "¿WTF es la meritocracia?",
  "En este mundo lleno de información, disfrazada de noticias en una pantalla, deberíamos hacernos más preguntas."
];
var fraseActual = -1;   //tele apagada

// Pantalla de la tele gris (ajustalo al hueco)
var pantGX = 440;
var pantGY = 500;
var pantGW = 320;
var pantGH = 240;
var margenTexto = 20;   // espacio entre el borde de la pantalla y el texto

async function  setup() {

   let canvas = createCanvas(800, 800); 
  canvas.parent('div-sketch'); // ESTA LÍNEA ES OBLIGATORIA
  
  //Roja
  TR = await loadImage("assets/1.png");
  //Roja sin patalla
  TRs = await loadImage("assets/2.png");
  //Azul 
  TB= await loadImage("assets/3.png");
  //Azul sin pantalla
  TBs= await loadImage("assets/4.png");
  //Tele negra arriba
  TN1= await loadImage("assets/6.png");
  //Tele negra arriba sin pantalla
  TN1s= await loadImage ("assets/5.png");
  //Tele negra raya
  TN2= await loadImage("assets/7.png");
  //Tele negra raya sin pantalla
  TN2s= await loadImage("assets/8.png");
  //Tele gris 
  TG= await loadImage ("assets/9.png");
  //Tele gris sin pantalla
  TGs= await loadImage("assets/10.png");  

  rotoscopia = createVideo("assets/videlamelorotoscopia.mp4");
  rotoscopia.hide();      
  rotoscopia.volume(0);   

  Saltar = createAudio("assets/saltar.mp3");
  Saltar.hide();
  Saltar.volume(0.5);

  SonidoAzul = createAudio("assets/teleazulaudio.mp3");
  SonidoAzul.hide();

  //imagenes tele "prendida"
  vmb= await loadImage("assets/12.png");
  
  discos= await loadImage("assets/11.png");
  efectos = [
    { t1: [255, 255, 255], t2: null,            modo: BLEND,   op: 255 }, // original
    { t1: [150, 0, 255],   t2: [255, 0, 120],   modo: SCREEN,  op: 255 }, // violeta
    { t1: [0, 120, 255],   t2: [255, 60, 120],  modo: OVERLAY, op: 200 }, // azul 
    { t1: [255, 0, 200],   t2: [0, 255, 255],   modo: ADD,     op: 150 }  // neón
  ];

  // mini juego
  sueloY = juegoH - 30;
  iniciarJuego();
}

function draw() {
  background(13, 3, 0);
  
  if (TeleRojaPrendida) {
    image(rotoscopia, 60, 100, 300, 260);
    image(TRs,25,70);
  } else {
    image(TR,25,70);
  }
  
  if (TeleAzulPrendida) {
    dibujarConEfecto(discos, 54, 460, discos.width, discos.height, efectos[efectoR]);
    image(TBs, 12, 415);
  } else {
    image(TB, 12, 415);
  }
  
  if (TeleNegra1Prendida) {
    actualizarJuego();          // mini juego lógica
    dibujarJuego();             
    image(TN1s, tX, tY);        
  } else {
    image(TN1, tX, tY);
  }
  
  if (TeleNegra2Prendida) {
    image(vmb,480,240);
    image(TN2s, 444, 212);
  } else {
    image(TN2, 444, 212);
  }
  
  if (TeleGrisPrendida) {
    push();
    noStroke();
    fill(15, 25, 20);
    rect(pantGX, pantGY, pantGW, pantGH);

    // texto
    fill(230);
    textAlign(CENTER, CENTER);
    textSize(20);
    text(frases[fraseActual],
         pantGX + margenTexto, pantGY + margenTexto,
         pantGW - 2 * margenTexto, pantGH - 2 * margenTexto);
    pop();

    image(TGs, 422, 477);   // la tele sin pantalla, encima
  } else {
    image(TG, 422, 477);
  }
}

function mousePressed() {
  // botón tele roja prende y apaga
  if (mouseX > 348 && mouseX < 348 + 24 && mouseY > 370 && mouseY < 370 + 24) {
    TeleRojaPrendida = !TeleRojaPrendida;
    if (TeleRojaPrendida) {
      rotoscopia.loop();
    } else {
      rotoscopia.pause();
    }
  }

  // botón tele azul: prende / apaga
    if (mouseX > 356 && mouseX < 356 + 24 && mouseY > 734 && mouseY < 734 + 24) {
    TeleAzulPrendida = !TeleAzulPrendida;
    if (TeleAzulPrendida) {
      SonidoAzul.stop();
      SonidoAzul.play();
    } else {
      SonidoAzul.stop();
    }
  }

  // Boton tele azul, gota, cambia de efectos
  if (mouseX > 300 && mouseX < 300 + 40 && mouseY > 735 && mouseY < 735 + 20) {
    efectoR = (efectoR + 1) % efectos.length;
  }

  // botón tele negra arriba (TN1): prende / apaga el juego
  if (mouseX > 468 && mouseX < 468 + 270 && mouseY > 30 && mouseY < 30 + 170) {
    TeleNegra1Prendida = !TeleNegra1Prendida;
    if (TeleNegra1Prendida) {
      iniciarJuego();   // el mini juego arranca cada vez que prendemos la tele
    }
  }

  // botón tele negra raya
  if (mouseX > 468 && mouseX < 468 + 280 && mouseY > 230 && mouseY < 230 + 220) {
    TeleNegra2Prendida = !TeleNegra2Prendida;
  }
  
   // botón tele gris
  if (mouseX > 440 && mouseX < 440 + 320 && mouseY > 500 && mouseY < 500 + 240) {
    fraseActual++;
    if (fraseActual >= frases.length) {
      fraseActual = -1;
    }
    TeleGrisPrendida = (fraseActual >= 0);
  }
}

// Si me da tiempo tengo que mejorar esto
function dibujarConEfecto(img, x, y, w, h, e) {
  // capa de abajo
  tint(e.t1[0], e.t1[1], e.t1[2]);
  image(img, x, y, w, h);

  // capa de arriba, mezclada con el modo elegido
  if (e.t2) {
    blendMode(e.modo);
    tint(e.t2[0], e.t2[1], e.t2[2], e.op);
    image(img, x, y, w, h);
    blendMode(BLEND);   
  }
  noTint();             
}

// Mini juego 

function iniciarJuego() {
  jugador = { x: 40, y: sueloY - 30, w: 14, h: 30, vy: 0, enSuelo: true };
  obstaculos = [];
  velocidad = 4;
  puntos = 0;
  separacion = 200;
  juegoTerminado = false;
}

function saltar() {
  if (!TeleNegra1Prendida) return;   // solo se juega con la tele prendida
  if (juegoTerminado) {
    iniciarJuego();
    return;
  }
   if (jugador.enSuelo) {
    jugador.vy = fuerzaSalto;
    jugador.enSuelo = false;
    Saltar.stop();   // vuelve al principio por si todavía sonaba
    Saltar.play();
  }
}

function actualizarJuego() {
  if (juegoTerminado) return;

  // física del personaje
  jugador.vy += gravedad;
  jugador.y += jugador.vy;
  if (jugador.y >= sueloY - jugador.h) {
    jugador.y = sueloY - jugador.h;
    jugador.vy = 0;
    jugador.enSuelo = true;
  }

  var ultimo = obstaculos[obstaculos.length - 1];
  if (!ultimo || ultimo.x < juegoW - separacion) {
    obstaculos.push({ x: juegoW + 20, w: random(14, 22), h: random(14, 26) });
    separacion = random(150, 280);
  }
  for (var i = obstaculos.length - 1; i >= 0; i--) {
    var o = obstaculos[i];
    o.x -= velocidad;

    if (o.x + o.w < 0) {
      obstaculos.splice(i, 1);
      continue;
    }

    var choca =
      jugador.x + jugador.w > o.x + 3 &&
      jugador.x < o.x + o.w - 3 &&
      jugador.y + jugador.h > sueloY - o.h + 4;
    if (choca) {
      juegoTerminado = true;
    }
  }

  // puntaje y dificultad
  puntos += 0.1;
  velocidad = 4 + puntos / 40;
}

function dibujarJuego() {
  
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(juegoX, juegoY, juegoW, juegoH);
  drawingContext.clip();

  push();
  translate(juegoX, juegoY);

  // fondo del juego
  fill(240);
  noStroke();
  rect(0, 0, juegoW, juegoH);

  // piso
  stroke(0);
  strokeWeight(2);
  line(0, sueloY, juegoW, sueloY);

  // personaje
  noStroke();
  fill(0);
  rect(jugador.x, jugador.y, jugador.w, jugador.h);

  // obstáculos (triángulos)
  for (var i = 0; i < obstaculos.length; i++) {
    var o = obstaculos[i];
    triangle(o.x, sueloY, o.x + o.w / 2, sueloY - o.h, o.x + o.w, sueloY);
  }

  // puntaje
  textSize(14);
  textAlign(RIGHT, TOP);
  text(floor(puntos), juegoW - 10, 10);

  // mensaje de fin
  if (juegoTerminado) {
    textAlign(CENTER, CENTER);
    textSize(18);
    text("GAME OVER", juegoW / 2, juegoH / 2 - 10);
    textSize(11);
    text("espacio para reiniciar", juegoW / 2, juegoH / 2 + 12);
  }

  pop();
  drawingContext.restore();
}

function keyPressed() {
  if (key === ' ' || keyCode === UP_ARROW) {
    saltar();
    return false;   // evita que la página scrollee con la barra espaciadora
  }
}