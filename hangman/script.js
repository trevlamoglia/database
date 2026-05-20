// Word list (you can add more)
const WORDS = [
  "STARRY",
  "PAINTING",
  "SUNFLOWER",
  "CANVAS",
  "BRUSH",
  "GALAXY",
  "MIDNIGHT",
  "MUSEUM",
  "PORTRAIT",
  "SKY",
  "RIVER",
  "CYPRESS",
  "WHEATFIELD",
  "EASEL",
  "PALETTE",
  "VAN GOGH",
  "STARS"
];

const MAX_LIVES = 7;

let secretWord = "";
let guessedLetters = new Set();
let wrongLetters = new Set();
let lives = MAX_LIVES;

const wordDisplay = document.getElementById("wordDisplay");
const wrongLettersEl = document.getElementById("wrongLetters");
const livesEl = document.getElementById("lives");
const messageEl = document.getElementById("message");
const keyboardEl = document.getElementById("keyboard");
const resetBtn = document.getElementById("resetBtn");
const canvas = document.getElementById("hangmanCanvas");
const ctx = canvas.getContext("2d");

// Initialize
initGame();
createKeyboard();
updateDisplay();
drawHangman();

// Game setup
function initGame() {
  secretWord = WORDS[Math.floor(Math.random() * WORDS.length)];
  guessedLetters = new Set();
  wrongLetters = new Set();
  lives = MAX_LIVES;
  messageEl.textContent = "";
  updateDisplay();
  clearCanvas();
  drawHangman();
  resetKeyboardButtons();
}

// Keyboard creation
function createKeyboard() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  keyboardEl.innerHTML = "";
  for (const ch of letters) {
    const btn = document.createElement("button");
    btn.textContent = ch;
    btn.className = "key-btn";
    btn.dataset.letter = ch;
    btn.addEventListener("click", () => handleGuess(ch, btn));
    keyboardEl.appendChild(btn);
  }

  // Optional: physical keyboard support
  document.addEventListener("keydown", (e) => {
    const key = e.key.toUpperCase();
    if (key.length === 1 && key >= "A" && key <= "Z") {
      const btn = [...document.querySelectorAll(".key-btn")].find(
        (b) => b.dataset.letter === key
      );
      if (btn && !btn.classList.contains("used") && lives > 0 && !isGameWon()) {
        handleGuess(key, btn);
      }
    }
  });
}

function resetKeyboardButtons() {
  document.querySelectorAll(".key-btn").forEach((btn) => {
    btn.disabled = false;
    btn.classList.remove("used");
  });
}

// Handle guesses
function handleGuess(letter, button) {
  if (guessedLetters.has(letter) || wrongLetters.has(letter) || lives <= 0) {
    return;
  }

  button.classList.add("used");
  button.disabled = true;

  if (secretWord.includes(letter)) {
    guessedLetters.add(letter);
    updateDisplay();
    if (isGameWon()) {
      messageEl.textContent = "You lit up the night! You won!";
      revealWord();
    }
  } else {
    wrongLetters.add(letter);
    lives--;
    updateDisplay();
    drawHangman();
    if (lives <= 0) {
      messageEl.textContent = `The night fell... The word was "${secretWord}".`;
      revealWord();
    }
  }
}

// Display updates
function updateDisplay() {
  // Word display
  wordDisplay.innerHTML = "";
  for (const ch of secretWord) {
    const span = document.createElement("span");
    span.textContent = guessedLetters.has(ch) || lives <= 0 ? ch : "";
    wordDisplay.appendChild(span);
  }

  // Wrong letters
  wrongLettersEl.textContent = [...wrongLetters].join(" ");

  // Lives
  livesEl.textContent = lives;
}

function revealWord() {
  wordDisplay.innerHTML = "";
  for (const ch of secretWord) {
    const span = document.createElement("span");
    span.textContent = ch;
    wordDisplay.appendChild(span);
  }
}

// Win check
function isGameWon() {
  for (const ch of secretWord) {
    if (!guessedLetters.has(ch)) return false;
  }
  return true;
}

// Canvas drawing
function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawHangman() {
  clearCanvas();

  // Background swirl hint
  drawSwirlBackground();

  ctx.lineWidth = 4;
  ctx.strokeStyle = "#ffe066";
  ctx.lineCap = "round";

  // Base
  if (lives <= MAX_LIVES) {
    drawLine(30, 230, 230, 230); // ground
    drawLine(70, 230, 70, 40);   // vertical
    drawLine(70, 40, 170, 40);   // top beam
    drawLine(170, 40, 170, 70);  // rope
  }

  const partsToDraw = MAX_LIVES - lives;

  if (partsToDraw >= 1) drawHead();
  if (partsToDraw >= 2) drawBody();
  if (partsToDraw >= 3) drawLeftArm();
  if (partsToDraw >= 4) drawRightArm();
  if (partsToDraw >= 5) drawLeftLeg();
  if (partsToDraw >= 6) drawRightLeg();
  if (partsToDraw >= 7) drawFace();
}

function drawLine(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawHead() {
  ctx.beginPath();
  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 4;
  ctx.arc(170, 95, 20, 0, Math.PI * 2);
  ctx.stroke();
}

function drawBody() {
  ctx.strokeStyle = "#ffd166";
  drawLine(170, 115, 170, 165);
}

function drawLeftArm() {
  ctx.strokeStyle = "#f4a261";
  drawLine(170, 130, 145, 150);
}

function drawRightArm() {
  ctx.strokeStyle = "#f4a261";
  drawLine(170, 130, 195, 150);
}

function drawLeftLeg() {
  ctx.strokeStyle = "#2a9d8f";
  drawLine(170, 165, 150, 200);
}

function drawRightLeg() {
  ctx.strokeStyle = "#2a9d8f";
  drawLine(170, 165, 190, 200);
}

function drawFace() {
  ctx.strokeStyle = "#ffe066";
  ctx.lineWidth = 2;

  // Eyes
  ctx.beginPath();
  ctx.moveTo(162, 90);
  ctx.lineTo(166, 94);
  ctx.moveTo(166, 90);
  ctx.lineTo(162, 94);

  ctx.moveTo(174, 90);
  ctx.lineTo(178, 94);
  ctx.moveTo(178, 90);
  ctx.lineTo(174, 94);
  ctx.stroke();

  // Mouth
  ctx.beginPath();
  ctx.arc(170, 103, 7, 0, Math.PI);
  ctx.stroke();
}

// Swirly Van Gogh–like background in canvas
function drawSwirlBackground() {
  const gradient = ctx.createRadialGradient(60, 60, 10, 130, 130, 160);
  gradient.addColorStop(0, "#274b7a");
  gradient.addColorStop(0.4, "#1b2a4a");
  gradient.addColorStop(1, "#050814");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Swirls
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255, 239, 150, 0.7)";
  ctx.beginPath();
  ctx.arc(70, 70, 26, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(120, 190, 255, 0.7)";
  ctx.beginPath();
  ctx.arc(200, 40, 18, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 215, 128, 0.6)";
  ctx.beginPath();
  ctx.arc(210, 190, 22, 0, Math.PI * 2);
  ctx.stroke();
}

// Reset button
resetBtn.addEventListener("click", initGame);
