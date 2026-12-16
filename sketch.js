let info = { library: "等待 Game Map 載入…", title: "", pages: [] };
let page = { index: -1, total: 0, label: "" };
let balls = [];
const pageResult = {};
let tabs = [];
let buttons = [];

function setup() {
  const holder = document.getElementById("p5-holder");
  createCanvas(holder.clientWidth || 400, 420).parent(holder);
  textFont("sans-serif");

  H5PBridge.on("ready", data => { info = data; });
  H5PBridge.on("page", data => { page = data; });
  H5PBridge.on("answer", result => {
    if (page.index >= 0) pageResult[page.index] = result.correct ? "ok" : "ng";
    balls.push({
      x: random(40, width - 40),
      y: 120,
      vy: random(-3, -1),
      r: 22,
      ok: result.correct,
      label: result.correct ? "✔" : "✘"
    });
    if (balls.length > 30) balls.shift();
  });
  H5PBridge.on("reset", () => {
    balls = [];
    for (const index in pageResult) delete pageResult[index];
  });
}

function windowResized() {
  const holder = document.getElementById("p5-holder");
  resizeCanvas(holder.clientWidth || 400, 420);
}

function draw() {
  background(250, 251, 255);
  drawHeader();
  drawTabs();
  drawBalls();
  drawScore();
  drawButtons();
}

function drawHeader() {
  noStroke();
  fill(31, 59, 87);
  rect(0, 0, width, 54);
  fill(255);
  textSize(16);
  textAlign(LEFT, CENTER);
  text(`遊戲地圖（${info.library}）`, 14, 18);
  fill(190, 210, 230);
  textSize(13);
  text(page.index >= 0 ? `目前：${page.label}` : "等待選擇關卡", 14, 38);
}

function drawTabs() {
  tabs = [];
  const count = info.pages.length;
  if (!count) return;
  const tabWidth = min(120, (width - 20) / count - 6);
  info.pages.forEach((label, index) => {
    const x = 10 + index * (tabWidth + 6);
    const y = 64;
    const height = 34;
    const current = index === page.index;
    stroke(current ? color(31, 59, 87) : 200);
    strokeWeight(current ? 2 : 1);
    fill(pageResult[index] === "ok" ? color(214, 245, 226) :
      pageResult[index] === "ng" ? color(255, 224, 228) :
        current ? color(232, 240, 250) : 255);
    rect(x, y, tabWidth, height, 6);
    noStroke();
    fill(40);
    textSize(12);
    textAlign(CENTER, CENTER);
    text(fitText(label, tabWidth), x + tabWidth / 2, y + height / 2);
    tabs.push({ x, y, w: tabWidth, h: height, index });
  });
}

function drawBalls() {
  for (const ball of balls) {
    ball.vy += 0.25;
    ball.y += ball.vy;
    const floor = height - 70;
    if (ball.y > floor - ball.r) {
      ball.y = floor - ball.r;
      ball.vy *= -0.55;
    }
    noStroke();
    fill(ball.ok ? color(46, 170, 100) : color(230, 70, 90));
    circle(ball.x, ball.y, ball.r * 2);
    fill(255);
    textSize(16);
    textAlign(CENTER, CENTER);
    text(ball.label, ball.x, ball.y + 1);
  }
}

function drawScore() {
  const result = H5PBridge.score();
  const x = width - 60;
  const y = 190;
  const diameter = 80;
  noFill();
  stroke(230);
  strokeWeight(10);
  circle(x, y, diameter);
  if (result.max) {
    stroke(255, 176, 32);
    arc(x, y, diameter, diameter, -HALF_PI, -HALF_PI + TWO_PI * result.score / result.max);
  }
  noStroke();
  fill(40);
  textAlign(CENTER, CENTER);
  textSize(18);
  text(`${result.score}/${result.max}`, x, y);
  textSize(11);
  fill(110);
  text("得分", x, y + diameter / 2 + 14);
}

function drawButtons() {
  buttons = [
    { label: "重新作答", action: () => H5PBridge.reset() },
    { label: "顯示答案", action: () => H5PBridge.showSolutions() }
  ];
  buttons.forEach((button, index) => {
    button.x = 14 + index * 110;
    button.y = height - 50;
    button.w = 100;
    button.h = 36;
    const hover = mouseX > button.x && mouseX < button.x + button.w &&
      mouseY > button.y && mouseY < button.y + button.h;
    noStroke();
    fill(hover ? color(45, 85, 125) : color(31, 59, 87));
    rect(button.x, button.y, button.w, button.h, 8);
    fill(255);
    textSize(14);
    textAlign(CENTER, CENTER);
    text(button.label, button.x + button.w / 2, button.y + button.h / 2);
  });
}

function mousePressed() {
  for (const tab of tabs) {
    if (inside(tab)) return H5PBridge.goTo(tab.index);
  }
  for (const button of buttons) {
    if (inside(button)) return button.action();
  }
}

const inside = rect => mouseX > rect.x && mouseX < rect.x + rect.w &&
  mouseY > rect.y && mouseY < rect.y + rect.h;

function fitText(value, width) {
  let textValue = String(value || "");
  if (textWidth(textValue) <= width - 10) return textValue;
  while (textValue.length > 1 && textWidth(textValue + "…") > width - 10) {
    textValue = textValue.slice(0, -1);
  }
  return textValue + "…";
}
