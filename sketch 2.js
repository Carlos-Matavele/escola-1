let desloc = 0;

function setup() {
  createCanvas(1000, 700);
}

function draw() {
  background(255);
  desloc += 0.1;

  let tipos = [
    { nome: "Ondas de Rádio", cor: "blue", freq: 0.02, amp: 40 },
    { nome: "Micro-ondas", cor: "orange", freq: 0.05, amp: 35 },
    { nome: "Infravermelho", cor: "red", freq: 0.07, amp: 30 },
    { nome: "Luz Visível", cor: "green", freq: 0.1, amp: 25 },
    { nome: "Ultravioleta", cor: "purple", freq: 0.15, amp: 20 },
    { nome: "Raios-X", cor: "black", freq: 0.3, amp: 15 },
    { nome: "Raios Gama", cor: "gray", freq: 0.5, amp: 10 }
  ];

  textSize(20);
  textAlign(CENTER, CENTER);
  fill(0);
  text("Exemplos de Ondas Eletromagnéticas", width / 2, 30);

  let spacing = 80;
  for (let i = 0; i < tipos.length; i++) {
    let y = 80 + i * spacing;
    drawOnda(50, y, tipos[i].nome, tipos[i].cor, tipos[i].freq, tipos[i].amp);
  }
}

function drawOnda(xStart, yBase, rotulo, cor, freq, amp) {
  stroke(cor);
  strokeWeight(2);
  noFill();
  beginShape();
  for (let x = 0; x < 900; x++) {
    let y = yBase + amp * sin(freq * x - desloc);
    vertex(x + xStart, y);
  }
  endShape();

  noStroke();
  fill(0);
  textSize(14);
  text(rotulo, 920, yBase);
}
