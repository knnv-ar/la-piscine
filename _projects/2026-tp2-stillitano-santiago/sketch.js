/* ¸.·´¯`·.¸click    y   tecla¸.·´¯`·.¸ */
/* ¸.·´¯`·.¸disparan el evento¸.·´¯`·.¸ */

//⏔⏔⏔ ꒰ santiago stillitano ꒱ ⏔⏔⏔
//⏔⏔⏔ ꒰ trabajo practico n2 ꒱ ⏔⏔⏔
//⏔⏔⏔ ꒰ artes multimediales ꒱ ⏔⏔⏔
//⏔⏔⏔ ꒰ catedra   lacabanne ꒱ ⏔⏔⏔

let videos = [];
let cola = [];
let videosMouse = [];
let colaMouse = [];
let videoFondo;
let souvenir;
let patron = 0;
let MAX = 5;

function setup() {
  let canvas = createCanvas(640, 480);
  canvas.parent("div-sketch");

  // VIDEO FONDO -----
  // espera a que el video esté listo para reproducirse antes de seguir
  videoFondo = createVideo("videos/la-maman-et-la-putain-7.mp4");
  videoFondo.hide();
  //videoFondo.volume(0.2);
  videoFondo.elt.loop = true;
  videoFondo.elt.volume = 0.1;

  videoFondo.elt.play().catch(() => {
    // Si entraron directo por link/F5, arranca muteado para que la imagen corra igual
    videoFondo.elt.muted = true;
    videoFondo.elt.play();
  });

  // CANCION ------
  souvenir = createAudio("damia-un-souvenir.mp3");
  souvenir.elt.loop = true;
  souvenir.elt.volume = 0.04;
  souvenir.elt.play().catch(() => {});

  // VIDEOS TECLADO ---------
  lamamanetlaputain1 = createVideo("videos/la-maman-et-la-putain-1.mp4");
  lamamanetlaputain1.hide();
  lamamanetlaputain1.volume(1);
  videos.push(lamamanetlaputain1);

  lamamanetlaputain2 = createVideo("videos/la-maman-et-la-putain-2.mp4");
  lamamanetlaputain2.hide();
  lamamanetlaputain2.volume(1);
  videos.push(lamamanetlaputain2);

  lamamanetlaputain3 = createVideo("videos/la-maman-et-la-putain-3.mp4");
  lamamanetlaputain3.hide();
  lamamanetlaputain3.volume(1);
  videos.push(lamamanetlaputain3);

  lamamanetlaputain4 = createVideo("videos/la-maman-et-la-putain-4.mp4");
  lamamanetlaputain4.hide();
  lamamanetlaputain4.volume(1);
  videos.push(lamamanetlaputain4);

  lamamanetlaputain5 = createVideo("videos/la-maman-et-la-putain-5.mp4");
  lamamanetlaputain5.hide();
  lamamanetlaputain5.volume(1);
  videos.push(lamamanetlaputain5);

  lamamanetlaputain6 = createVideo("videos/la-maman-et-la-putain-6.mp4");
  lamamanetlaputain6.hide();
  lamamanetlaputain6.volume(1);
  videos.push(lamamanetlaputain6);

  lamamanetlaputain8 = createVideo("videos/la-maman-et-la-putain-8.mp4");
  lamamanetlaputain8.hide();
  lamamanetlaputain8.volume(1);
  videos.push(lamamanetlaputain8);

  lamamanetlaputain9 = createVideo("videos/la-maman-et-la-putain-9.mp4");
  lamamanetlaputain9.hide();
  lamamanetlaputain9.volume(1);
  videos.push(lamamanetlaputain9);

  lamamanetlaputain10 = createVideo("videos/la-maman-et-la-putain-10.mp4");
  lamamanetlaputain10.hide();
  lamamanetlaputain10.volume(1);
  videos.push(lamamanetlaputain10);

  lamamanetlaputain11 = createVideo("videos/la-maman-et-la-putain-11.mp4");
  lamamanetlaputain11.hide();
  lamamanetlaputain11.volume(1);
  videos.push(lamamanetlaputain11);

  lamamanetlaputain12 = createVideo("videos/la-maman-et-la-putain-12.mp4");
  lamamanetlaputain12.hide();
  lamamanetlaputain12.volume(1);
  videos.push(lamamanetlaputain12);

  lamamanetlaputain13 = createVideo("videos/la-maman-et-la-putain-13.mp4");
  lamamanetlaputain13.hide();
  lamamanetlaputain13.volume(1);
  videos.push(lamamanetlaputain13);

  lamamanetlaputain14 = createVideo("videos/la-maman-et-la-putain-14.mp4");
  lamamanetlaputain14.hide();
  lamamanetlaputain14.volume(1);
  videos.push(lamamanetlaputain14);

  lamamanetlaputain15 = createVideo("videos/la-maman-et-la-putain-15.mp4");
  lamamanetlaputain15.hide();
  lamamanetlaputain15.volume(1);
  videos.push(lamamanetlaputain15);

  lamamanetlaputain16 = createVideo("videos/la-maman-et-la-putain-16.mp4");
  lamamanetlaputain16.hide();
  lamamanetlaputain16.volume(1);
  videos.push(lamamanetlaputain16);

  lamamanetlaputain17 = createVideo("videos/la-maman-et-la-putain-17.mp4");
  lamamanetlaputain17.hide();
  lamamanetlaputain17.volume(1);
  videos.push(lamamanetlaputain17);

  lamamanetlaputain18 = createVideo("videos/la-maman-et-la-putain-18.mp4");
  lamamanetlaputain18.hide();
  lamamanetlaputain18.volume(1);
  videos.push(lamamanetlaputain18);

  lamamanetlaputain19 = createVideo("videos/la-maman-et-la-putain-19.mp4");
  lamamanetlaputain19.hide();
  lamamanetlaputain19.volume(1);
  videos.push(lamamanetlaputain19);

  lamamanetlaputain20 = createVideo("videos/la-maman-et-la-putain-20.mp4");
  lamamanetlaputain20.hide();
  lamamanetlaputain20.volume(1);
  videos.push(lamamanetlaputain20);

  lamamanetlaputain21 = createVideo("videos/la-maman-et-la-putain-21.mp4");
  lamamanetlaputain21.hide();
  lamamanetlaputain21.volume(1);
  videos.push(lamamanetlaputain21);

  lamamanetlaputain22 = createVideo("videos/la-maman-et-la-putain-22.mp4");
  lamamanetlaputain22.hide();
  lamamanetlaputain22.volume(1);
  videos.push(lamamanetlaputain22);

  lamamanetlaputain23 = createVideo("videos/la-maman-et-la-putain-23.mp4");
  lamamanetlaputain23.hide();
  lamamanetlaputain23.volume(1);
  videos.push(lamamanetlaputain23);

  lamamanetlaputain24 = createVideo("videos/la-maman-et-la-putain-24.mp4");
  lamamanetlaputain24.hide();
  lamamanetlaputain24.volume(1);
  videos.push(lamamanetlaputain24);

  //VIDEOS MOUSE ----------
  videoMouse1 = createVideo("videos/1116-1.mp4");
  videoMouse1.hide();
  videoMouse1.volume(0.1);
  videosMouse.push(videoMouse1);

  videoMouse2 = createVideo("videos/1116-2.mp4");
  videoMouse2.hide();
  videoMouse2.volume(0.1);
  videosMouse.push(videoMouse2);

  videoMouse3 = createVideo("videos/1116-3.mp4");
  videoMouse3.hide();
  videoMouse3.volume(0.1);
  videosMouse.push(videoMouse3);

  videoMouse4 = createVideo("videos/1116-4.mp4");
  videoMouse4.hide();
  videoMouse4.volume(0.1);
  videosMouse.push(videoMouse4);

  videoMouse5 = createVideo("videos/1116-5.mp4");
  videoMouse5.hide();
  videoMouse5.volume(0.1);
  videosMouse.push(videoMouse5);

  videoMouse6 = createVideo("videos/1116-6.mp4");
  videoMouse6.hide();
  videoMouse6.volume(0.1);
  videosMouse.push(videoMouse6);

  videoMouse7 = createVideo("videos/1116-7.mp4");
  videoMouse7.hide();
  videoMouse7.volume(0.1);
  videosMouse.push(videoMouse7);
}

function draw() {
  //limpieza teclado
  for (let i = cola.length - 1; i >= 0; i--) {
    let v = cola[i][0];
    if (v.duration() > 0 && v.time() >= v.duration()) {
      cola.splice(i, 1);
    }
  }

  //limpieza mouse
  for (let i = colaMouse.length - 1; i >= 0; i--) {
    let v = colaMouse[i][0];
    if (v.duration() > 0 && v.time() >= v.duration()) {
      colaMouse.splice(i, 1);
    }
  }
  //revisa los elementos del array de atras para adelante, compara duracion con momento en el tiempo del video, borra los que han terminado

  image(videoFondo, 0, 0, width, height);

  //dibuja el video si hay un video en la cola, y si ese video tiene margen ( probabilidad 30% ) lo transforma usando translate
  if (cola.length > 0) {
    if (cola.length > 1) {
      let anterior = cola[cola.length - 2];
      push();
      translate(anterior[1], anterior[1]);
      image(
        anterior[0],
        0,
        0,
        width - anterior[1] * 2,
        height - anterior[1] * 2,
      );
      pop();
    }

    let actual = cola[cola.length - 1];
    push();
    translate(actual[1], actual[1]);
    image(actual[0], 0, 0, width - actual[1] * 2, height - actual[1] * 2);
    pop();
  }

  //dibujar mouse
  let w = width * 0.3;
  let h = height * 0.3;
  for (let i = 0; i < colaMouse.length; i++) {
    blendMode(colaMouse[i][3]);
    image(colaMouse[i][0], colaMouse[i][1], colaMouse[i][2], w, h);
  }
  blendMode(BLEND);
}

function keyPressed() {
  let activo = random(videos);

  for (let i = cola.length - 1; i >= 0; i--) {
    if (cola[i][0] === activo) {
      cola.splice(i, 1);
    }
  }

  let margen = 0;
  if (random(1) < 0.4) {
    margen = random(30, 50);
  }

  cola.push([activo, margen]);
  activo.time(0);
  activo.play();
}

function mousePressed() {
  let activo = random(videosMouse);

  for (let i = colaMouse.length - 1; i >= 0; i--) {
    if (colaMouse[i][0] == activo) {
      colaMouse.splice(i, 1);
    }
  }

  if (colaMouse.length >= MAX) {
    colaMouse.shift();
  }

  let w = width * 0.3;
  let h = height * 0.3;
  let margen = 20;
  let x = 0;
  let y = 0;

  if (patron == 0) {
    x = margen;
    y = margen;
  } else if (patron == 1) {
    x = width / 2 - w / 2;
    y = height / 2 - h / 2;
  } else if (patron == 2) {
    x = width - w - margen;
    y = height - h - margen;
  } else if (patron == 3) {
    x = width - w - margen;
    y = margen;
  } else if (patron == 4) {
    x = margen;
    y = height - h - margen;
  }

  patron = patron + 1;
  if (patron >= 5) {
    patron = 0;
  }

  let modos = [SCREEN, DIFFERENCE, EXCLUSION, HARD_LIGHT, LIGHTEST];
  let modo = random(modos);

  colaMouse.push([activo, x, y, modo]);

  activo.time(0);
  activo.play();
}

function desbloquearAudio() {
  if (videoFondo && videoFondo.elt) {
    videoFondo.elt.muted = false;
    videoFondo.elt.volume = 0.1;
    if (videoFondo.elt.paused) videoFondo.elt.play();
  }

  if (souvenir && souvenir.elt) {
    souvenir.elt.muted = false;
    souvenir.elt.volume = 0.04;
    if (souvenir.elt.paused) souvenir.elt.play();
  }
}

// Escucha el primer clic o tecla en toda la página de la galería
window.addEventListener("pointerdown", desbloquearAudio);
window.addEventListener("keydown", desbloquearAudio);
