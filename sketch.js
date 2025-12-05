let hearts = ["❤️","🧡","💛","💚","💙","💜","🩷"];
let colors = ["#FF0000","#FF7F00","#FFD700","#00CC44","#1E90FF","#800080","#FF69B4"];

let heartEmoji = "❤️";
let diamond1Color, diamond2Color, bgColor;
let lastColors = {};

let angle1 = 0;
let angle2 = 90;
let totalSteps = 60; 
let stepAngle = 360 / totalSteps;

let heartSize;
let vibration = 0;
let vibrating = false;

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER, CENTER);
  textSize(100);
  heartSize = 100;
  
  pickNewColors();
  
  setInterval(() => {
    vibrating = true;
    vibration = 8;
    
    angle1 = (angle1 + stepAngle) % 360;
    angle2 = (angle2 + stepAngle) % 360;
    
    pickNewColors();
  }, 1000);
}

function draw() {
  background(bgColor);
  
  push();
  translate(width/2, height/2);
  
  // 震动
  let offsetX = 0, offsetY = 0;
  if (vibrating) {
    offsetX = random(-vibration, vibration);
    offsetY = random(-vibration, vibration);
    vibration *= 0.8;
    if (vibration < 0.5) vibrating = 0, vibrating = false;
  }
  translate(offsetX, offsetY);
  
  // 菱形们
  drawDiamond(diamond1Color, angle1);
  drawDiamond(diamond2Color, angle2);
  
  // 爱心
  textSize(heartSize);
  text(heartEmoji, 0, 0);
  
  pop();
}

function drawDiamond(c, rotation) {
  push();
  rotate(radians(rotation));
  fill(c);
  noStroke();
  let w = width * 0.32;  
  let h = height * 0.9;   
  beginShape();
  vertex(-w/2, 0);
  vertex(0, -h/2);
  vertex(w/2, 0);
  vertex(0, h/2);
  endShape(CLOSE);
  pop();
}

 // This part using CHATGPT
function pickNewColors() {
  let indices = shuffle([...Array(hearts.length).keys()]);
  let newColors = {};
  
  do {
    indices = shuffle([...Array(hearts.length).keys()]);
    newColors.bg = colors[indices[0]];
    newColors.heart = colors[indices[1]];
    newColors.d1 = colors[indices[2]];
    newColors.d2 = colors[indices[3]];
  } while (
    newColors.bg === newColors.heart ||
    newColors.bg === newColors.d1 ||
    newColors.bg === newColors.d2 ||
    newColors.heart === newColors.d1 ||
    newColors.heart === newColors.d2 ||
    newColors.d1 === newColors.d2 ||
    (lastColors.bg === newColors.bg ||
     lastColors.heart === newColors.heart ||
     lastColors.d1 === newColors.d1 ||
     lastColors.d2 === newColors.d2)
  );
  
  bgColor = newColors.bg;
  heartEmoji = hearts[colors.indexOf(newColors.heart)];
  diamond1Color = newColors.d1;
  diamond2Color = newColors.d2;
  
  lastColors = {...newColors};
}