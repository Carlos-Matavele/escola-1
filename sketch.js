let desloc = 0;

function setup() {
  createCanvas(900, 600);
}

function draw() {
  background(255);

  desloc += 0.1;

  // Layout 3x2
  let w = width / 3;
  let h = height / 2;

  drawTitleBox(0, 0, w, h, "Reflexão", reflexao, desloc);
  drawTitleBox(w, 0, w, h, "Refração", refracao, desloc);
  drawTitleBox(2*w, 0, w, h, "Interferência", interferencia, desloc);
  drawTitleBox(0, h, w, h, "Polarização", polarizacao, desloc);
  drawTitleBox(w, h, w, h, "Dispersão", dispersao, desloc);
  drawTitleBox(2*w, h, w, h, "Difração", difracao, desloc);
}

function drawTitleBox(x, y, w, h, title, fn, desloc) {
  push();
  translate(x, y);
  stroke(150);
  noFill();
  rect(0, 0, w, h);
  noStroke();
  fill(0);
  textSize(16);
  textAlign(CENTER, TOP);
  text(title, w/2, 5);
  fn(w, h, desloc);
  pop();
}

// 1. Reflexão
function reflexao(w, h, desloc) {
  let origem = createVector(w*0.2, h*0.8);
  let pontoIncidencia = createVector(w*0.5, h*0.5);
  let dirIncidente = p5.Vector.sub(pontoIncidencia, origem);
  let dirRefletido = createVector(dirIncidente.x, -dirIncidente.y);
  let reflexao = p5.Vector.add(pontoIncidencia, dirRefletido.setMag(w*0.4));

  stroke(100);
  strokeWeight(3);
  line(0, h*0.5, w, h*0.5);

  stroke('blue');
  strokeWeight(2);
  drawWave(origem, pontoIncidencia, desloc);

  stroke('red');
  strokeWeight(2);
  drawWave(pontoIncidencia, reflexao, desloc);

  fill(0);
  noStroke();
  ellipse(pontoIncidencia.x, pontoIncidencia.y, 6);
}

// 2. Refração
function refracao(w, h, desloc) {
  stroke(100);
  strokeWeight(3);
  line(w/2, 0, w/2, h);

  let origem = createVector(w*0.1, h*0.8);
  let meio = createVector(w/2, h*0.5);
  let dirAntes = p5.Vector.sub(meio, origem);
  dirAntes.normalize();

  let angleInc = dirAntes.heading();
  let angleRef = angleInc * 0.7;

  let comprimento = w*0.4;
  let depois = createVector(meio.x + comprimento*cos(angleRef), meio.y + comprimento*sin(angleRef));

  stroke('blue');
  strokeWeight(2);
  drawWave(origem, meio, desloc);

  stroke('green');
  strokeWeight(2);
  drawWave(meio, depois, desloc);

  fill(0);
  noStroke();
  ellipse(meio.x, meio.y, 6);
}

// 3. Interferência
function interferencia(w, h, desloc) {
  let amp = 10;
  noFill();

  let cx = w/2;
  let cy = h/2;

  stroke('blue');
  strokeWeight(2);
  beginShape();
  for(let x=0; x<w; x++) {
    let y = cy + amp * sin(0.05 * x - desloc);
    vertex(x, y);
  }
  endShape();

  stroke('red');
  strokeWeight(2);
  beginShape();
  for(let x=0; x<w; x++) {
    let y = cy + amp * sin(0.05 * x + desloc);
    vertex(x, y);
  }
  endShape();

  stroke('purple');
  strokeWeight(3);
  beginShape();
  for(let x=0; x<w; x++) {
    let y = cy + amp * (sin(0.05 * x - desloc) + sin(0.05 * x + desloc));
    vertex(x, y);
  }
  endShape();
}

// 4. Polarização
function polarizacao(w, h, desloc) {
  stroke('blue');
  strokeWeight(2);
  noFill();

  let cx = w/2;
  let cy = h/2;
  let amp = 20;
  let length = w*0.8;

  stroke(150);
  line(cx - length/2, cy, cx + length/2, cy);

  beginShape();
  for(let x=0; x<length; x+=2) {
    let px = cx - length/2 + x;
    let py = cy + amp * sin(0.1 * x - desloc);
    vertex(px, py);
  }
  endShape();

  stroke('red');
  strokeWeight(3);
  for(let x = cx - length/2; x <= cx + length/2; x += 30) {
    line(x, cy, x, cy - 15);
  }
}

// 5. Dispersão
function dispersao(w, h, desloc) {
  noFill();
  let baseY = h/2;
  let amp = 10;
  let length = w*0.8;
  let cx = w/2;

  let colors = ['red','orange','yellow','green','blue','indigo','violet'];

  for(let c = 0; c < colors.length; c++) {
    stroke(colors[c]);
    strokeWeight(2);
    beginShape();
    for(let x=0; x<length; x++) {
      let px = (w - length)/2 + x;
      let speed = 0.05 + c*0.01;
      let py = baseY + amp * sin(speed * x - desloc);
      vertex(px, py + c*4);
    }
    endShape();
  }
}

// 6. Difração
function difracao(w, h, desloc) {
  stroke('blue');
  strokeWeight(2);
  noFill();

  let baseY = h*0.8;
  let amp = 15;

  beginShape();
  for(let x=0; x<w*0.4; x++) {
    let y = baseY + amp * sin(0.1 * x - desloc);
    vertex(x, y);
  }
  endShape();

  fill(0);
  noStroke();
  ellipse(w*0.4, baseY, 10);

  stroke('blue');
  strokeWeight(1.5);
  for(let angle = -PI/3; angle <= PI/3; angle += PI/90) {
    beginShape();
    for(let r=0; r < w*0.5; r+=5) {
      let x = w*0.4 + r*cos(angle);
      let y = baseY + r*sin(angle) + amp * sin(0.15 * r - desloc);
      vertex(x, y);
    }
    endShape();
  }
}

// Função auxiliar para desenhar onda senoidal entre dois pontos
function drawWave(start, end, desloc) {
  let amp = 6;
  noFill();
  beginShape();

  let dir = p5.Vector.sub(end, start);
  let len = dir.mag();
  dir.normalize();

  for (let i = 0; i < len; i++) {
    let x = start.x + dir.x * i;
    let y = start.y + dir.y * i + sin(i * 0.3 - desloc) * amp;
    vertex(x, y);
  }

  endShape();
}


