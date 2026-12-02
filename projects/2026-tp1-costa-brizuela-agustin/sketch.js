function setup() {
  let canvas = createCanvas(512, 512);
  canvas.parent('div-sketch');

  noFill();
  stroke(0);
  strokeWeight(1);
  rectMode(CENTER);
}

function draw() {
  background(255);

  let margen = 18;
  let tamañoCuadrado = 18;

  let columnas = floor((width - margen * 2) / tamañoCuadrado);
  let filas = floor((height - margen * 2) / tamañoCuadrado);

  randomSeed(1);

  let aleatorio = 0.3;
  let radioEfecto = 40;

  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {

      let x = margen + c * tamañoCuadrado;
      let y = margen + f * tamañoCuadrado;

      let x2 = random(-aleatorio, aleatorio) * tamañoCuadrado;
      let y2 = random(-aleatorio, aleatorio) * tamañoCuadrado;
      let rotacion = random(-aleatorio, aleatorio);

      // Empuje de los cuadrados
      let distancia = dist(mouseX, mouseY, x, y);
      let empuje = 0;

      if (distancia < radioEfecto) {
        let proporcion = distancia / radioEfecto;
        empuje = tamañoCuadrado * 1.5 * (1 - proporcion);

        if (x < mouseX) {
          empuje *= -1;
        }
      }

      push();
      translate(
        x + tamañoCuadrado / 2 + x2 + empuje,
        y + tamañoCuadrado / 2 + y2
      );
      rotate(rotacion);
      square(0, 0, tamañoCuadrado);
      pop();
    }
  }
}
