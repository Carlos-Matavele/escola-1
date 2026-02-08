let ondas = [];
let torre;
let casa;
let obstaculo;
let intensidade = 0;

function setup() {
  createCanvas(800, 500);
  torre = createVector(100, height / 2);
  casa = {
    x: 600,
    y: 260,
    w: 120,
    h: 100
  };
  obstaculo = {
    x: 400,
    y: 180,
    w: 30,
    h: 160
  };
}

function draw() {
  background(255);

  drawTorre();
  drawCasa();
  drawObstaculo();

  // Emitir nova onda
  if (frameCount % 20 === 0) {
    ondas.push({ pos: torre.copy(), raio: 0 });
  }

  // Atualizar e desenhar ondas
  intensidade = 0;
  for (let i = ondas.length - 1; i >= 0; i--) {
    let onda = ondas[i];
    stroke(0, 100, 255, 150);
    strokeWeight(2);
    noFill();
    ellipse(onda.pos.x, onda.pos.y, onda.raio * 2);

    // Se onda alcança a casa, calcular intensidade
    let d = dist(onda.pos.x, onda.pos.y, casa.x + casa.w / 2, casa.y + casa.h / 2);
    if (abs(onda.raio - d) < 2) {
      if (bloqueadoPorObstaculo(torre, casa, obstaculo)) {
        intensidade += 0.3; // sinal enfraquecido
      } else {
        intensidade += 1.0; // sinal limpo
      }
    }

    onda.raio += 2;

    if (onda.raio > width * 1.5) ondas.splice(i, 1);
  }

  drawSinal(intensidade);
}

// ======= Desenhos ========

function drawTorre() {
  fill(100);
  rect(torre.x - 10, torre.y - 60, 20, 60);
  fill('black');
  triangle(torre.x - 20, torre.y - 60, torre.x + 20, torre.y - 60, torre.x, torre.y - 90);
  fill('red');
  ellipse(torre.x, torre.y - 90, 10);
  noStroke();
  fill(0);
  textAlign(CENTER);
  text("Torre de Rádio", torre.x, torre.y + 20);
}

function drawCasa() {
  let col = map(intensidade, 0, 2, 200, 0);
  fill(255, col, col);
  rect(casa.x, casa.y, casa.w, casa.h);
  fill(150, 75, 0);
  triangle(casa.x, casa.y, casa.x + casa.w / 2, casa.y - 50, casa.x + casa.w, casa.y);

  fill(intensidade > 0.5 ? 'green' : 'gray');
  textSize(16);
  textAlign(CENTER);
  text(intensidade > 0.5 ? "Sinal forte" : "Sinal fraco", casa.x + casa.w / 2, casa.y + casa.h + 25);
}

function drawObstaculo() {
  fill(120);
  rect(obstaculo.x, obstaculo.y, obstaculo.w, obstaculo.h);
  fill(0);
  textAlign(CENTER);
  text("Obstáculo", obstaculo.x + obstaculo.w / 2, obstaculo.y - 5);
}

// ======= Verificações e indicadores =======

function drawSinal(nivel) {
  // barra de sinal
  fill(0);
  textAlign(LEFT);
  text("Intensidade do sinal:", 20, 30);

  stroke(0);
  noFill();
  rect(180, 15, 200, 20);
  fill(nivel > 0.5 ? 'green' : 'gray');
  let largura = constrain(nivel * 100, 0, 200);
  rect(180, 15, largura, 20);
}

// Raycasting simples: detecta se obstáculo está no caminho da onda
function bloqueadoPorObstaculo(origem, destino, obs) {
  let x1 = origem.x;
  let y1 = origem.y;
  let x2 = destino.x + destino.w / 2;
  let y2 = destino.y + destino.h / 2;

  // Checa interseção com os quatro lados do obstáculo
  return lineIntersectsRect(x1, y1, x2, y2, obs.x, obs.y, obs.w, obs.h);
}

function lineIntersectsRect(x1, y1, x2, y2, rx, ry, rw, rh) {
  return (
    lineIntersectsLine(x1, y1, x2, y2, rx, ry, rx + rw, ry) || // topo
    lineIntersectsLine(x1, y1, x2, y2, rx, ry, rx, ry + rh) || // esquerda
    lineIntersectsLine(x1, y1, x2, y2, rx + rw, ry, rx + rw, ry + rh) || // direita
    lineIntersectsLine(x1, y1, x2, y2, rx, ry + rh, rx + rw, ry + rh)    // baixo
  );
}

function lineIntersectsLine(x1, y1, x2, y2, x3, y3, x4, y4) {
  // Equação de interseção de dois segmentos de linha
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (den === 0) return false;

  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
  const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / den;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1;
}
