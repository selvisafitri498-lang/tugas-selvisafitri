let catModel;
let catTexture;
let catSound;

let placedObjects = [];

function preload() {
  // MODEL + TEXTURE
  catModel   = loadModel('Mesh_Cat.obj', true);
  catTexture = loadImage('Tex_Cat.png');

  // SOUND
  catSound = loadSound('cat-meow-sound-383823.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
}

function draw() {
  background(210);

  // ===== LIGHTING =====
  ambientLight(150);
  directionalLight(255, 255, 255, 0.3, 1, -0.5);
  pointLight(255, 255, 255, 0, -200, 300);
  pointLight(200, 200, 255, 0, 200, 200);

  for (let obj of placedObjects) {
    push();
    translate(obj.x, obj.y, 0);

    // PERBAIKI ORIENTASI MODEL
    rotateX(PI);

    // ROTASI HALUS
    rotateY(frameCount * 0.02);

    // SKALA MODEL
    scale(0.8);

    // TEKSTUR ASLI
    texture(catTexture);
    specularMaterial(255);
    shininess(40);

    model(catModel);
    pop();
  }
}

// ===== TAP / KLIK =====
function touchStarted() {
  userStartAudio();

  if (catSound.isLoaded()) {
    catSound.play();
  }

  let x = mouseX - width / 2;
  let y = mouseY - height / 2;
  placedObjects.push({ x, y });

  return false;
}

// ===== RESPONSIF =====
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
