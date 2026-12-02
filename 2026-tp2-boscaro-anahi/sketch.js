let centroGolpeX;
let centroGolpeY;

let posicionesX = [];
let posicionesY = [];

let videoBase;
let videoGolpe;

let golpeActivado= false ;


async function setup() {
 let canvas = createCanvas(500, 500);
  canvas.parent('div-sketch');
  
  videoBase = createVideo("videos/base.mp4");
  videoBase.size(width, height);
  videoBase.loop();
  videoBase.hide();

  videoGolpe = createVideo("videos/piña.mp4");
  videoGolpe.size(width, height);
  videoGolpe.hide();


}

  

function draw() {
  background(0);

  if (golpeActivado == false) {
    image(videoBase, 0, 0);
  } else {
    image(videoGolpe, 0, 0, 500, 500);;

    if (videoGolpe.time() >= videoGolpe.duration()) {
      golpeActivado = false;
    }
  }

  // VOLVER A DIBUJAR TODAS LAS FIGURAS
  for (let i = 0; i < posicionesX.length; i++) {

    centroGolpeX = posicionesX[i];
    centroGolpeY = posicionesY[i];

    dibujarFigura();
  }
}


// HACER CLICK
function mousePressed() {
  if (golpeActivado == false) {
    posicionesX.push(mouseX);
    posicionesY.push(mouseY);

    reproducirVideoGolpe();
  }
}


function reproducirVideoGolpe() {
  golpeActivado = true;
  videoGolpe.time(0);
  videoGolpe.play();
}

  
//FIGURA VIDRIO ROTO
 function dibujarFigura (){
  push() 

  noFill()
  stroke (0)
  strokeWeight (2)
  translate(centroGolpeX, centroGolpeY);
   scale (0.4)

   
  beginShape();
vertex(-240, -180);
vertex(-190, -150);
vertex(-120, -125);
vertex(-65, -145);
vertex(0, -175);
vertex(30, -180);
vertex(65, -245);
vertex(55, -155);
vertex(100, -170);
vertex(160, -145);
vertex(180, -205);
vertex(165, -125);
vertex(190, -70);
vertex(240, -25);
endShape();

beginShape();
vertex(-240, 0);
vertex(-190, -15);
vertex(-170, 45);
vertex(-120, 100);
vertex(-80, 145);
vertex(-15, 185);
vertex(0, 240);
endShape();

beginShape();
vertex(240, 0);
vertex(195, 25);
vertex(160, 65);
vertex(120, 115);
vertex(65, 145);
vertex(15, 175);
endShape();

beginShape();
vertex(-240, 165);
vertex(-190, 130);
vertex(-145, 95);
vertex(-100, 45);
endShape();

beginShape();
vertex(240, 100);
vertex(195, 115);
vertex(155, 155);
vertex(110, 190);
vertex(65, 220);
endShape();


// LINEAS RADIALES DESDE EL IMPACTO
line(0, 0, -240, -180);
line(0, 0, -190, -150);
line(0, 0, -170, 45);
line(0, 0, -240, 165);
line(0, 0, -120, 100);
line(0, 0, -65, -245);
line(0, 0, 30, -180);
line(0, 0, 65, -245);
line(0, 0, 180, -205);
line(0, 0, 240, -25);
line(0, 0, 240, 100);
line(0, 0, 155, 155);
line(0, 0, 110, 190);
line(0, 0, 0, 240);
line(0, 0, -15, 185);
line(0, 0, 65, 220);


// GRIETAS INTERMEDIAS
beginShape();
vertex(-190, -150);
vertex(-165, -95);
vertex(-145, -40);
vertex(-100, 5);
vertex(-80, 65);
vertex(-120, 100);
endShape();

beginShape();
vertex(-120, -125);
vertex(-90, -90);
vertex(-50, -65);
vertex(-25, -20);
vertex(0, 0);
endShape();

beginShape();
vertex(-65, -145);
vertex(-35, -100);
vertex(-15, -55);
vertex(15, -15);
endShape();

beginShape();
vertex(30, -180);
vertex(45, -130);
vertex(40, -80);
vertex(55, -35);
vertex(0, 0);
endShape();

beginShape();
vertex(100, -170);
vertex(90, -120);
vertex(110, -75);
vertex(85, -30);
vertex(0, 0);
endShape();

beginShape();
vertex(165, -125);
vertex(125, -95);
vertex(140, -45);
vertex(160, 65);
endShape();

beginShape();
vertex(190, -70);
vertex(145, -25);
vertex(110, 15);
vertex(65, 55);
vertex(15, 80);
endShape();

beginShape();
vertex(-170, 45);
vertex(-110, 35);
vertex(-65, 60);
vertex(-30, 105);
vertex(-15, 185);
endShape();

beginShape();
vertex(-100, 45);
vertex(-65, 20);
vertex(-30, 45);
vertex(0, 90);
vertex(65, 145);
endShape();

beginShape();
vertex(120, 115);
vertex(85, 90);
vertex(55, 110);
vertex(15, 175);
endShape();

beginShape();
vertex(195, 25);
vertex(145, 55);
vertex(105, 85);
vertex(65, 145);
endShape();


// PEQUEÑAS GRIETAS Y RAMIFICACIONES
line(-190, -150, -185, -100);
line(-165, -95, -135, -110);
line(-145, -40, -165, -15);
line(-120, -125, -105, -85);
line(-90, -90, -45, -115);
line(-50, -65, -70, -25);
line(-25, -20, -55, 5);
line(-65, -145, -30, -160);
line(45, -130, 75, -145);
line(90, -120, 125, -135);
line(110, -75, 145, -85);
line(140, -45, 175, -55);
line(145, 55, 180, 75);
line(85, 90, 90, 130);
line(55, 110, 20, 125);
line(-65, 60, -100, 85);
line(-30, 105, -55, 140);
line(-110, 35, -145, 15);
line(-80, 65, -110, 100);
line(15, 80, 45, 65);
line(65, 145, 75, 180);
line(0, 90, -15, 125);
line(110, 190, 130, 220);
  pop()

 }


//PROMPT PARA GENERAR EL VIDEO (A PARTIR DE UNA IMAGEN): 
/*
Fotografía de referencia utilizada para la identidad y apariencia exacta de la persona, conservando sus rasgos faciales, peinado, proporciones corporales y vestimenta. Video realista de 3 segundos de duración en formato 16:9. PLANO: Plano medio corto, frontal y centrado. La persona está de pie. EXPRESIÓN: Pasa de seria a una expresión de intenso enojo, furia y agresión al lanzar los puñetazos. SECUENCIA DE MOVIMIENTOS RÁPIDOS Y VIOLENTOS ESTILO BOXEADOR: 1. Comienza mirando a la cámara. 2. Lanza un puñetazo muy rápido, fuerte y agresivo con el brazo DERECHO directamente hacia el lente de la cámara, y lo retrae inmediatamente. 3. Retrae el brazo  y vuelve a la posición central. IMPORTANTE: Debe ser un puñetazo claramente, movimientos muy rápidos, explosivos y violentos como los de un boxeador profesional. Cámara fija e intacta.
*/