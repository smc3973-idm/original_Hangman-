const words = ["javascript", "python", "hangman", "programming", "developer", "interface", "computer"];

let selectedWord = "";
let correctLetters = [];
let wrongLetters = [];
let attemptsLeft = 6;

const wordEl = document.getElementById("word");
const wrongEl = document.getElementById("wrong-letters");
const attemptsEl = document.getElementById("attempts");
const keyboard = document.getElementById("keyboard");
const restartBtn = document.getElementById("restart");

function startGame() {
  selectedWord = words[Math.floor(Math.random() * words.length)];
  correctLetters = [];
  wrongLetters = [];
  attemptsLeft = 6;
  updateWord();
  updateStatus();
  renderKeyboard();
}

function updateWord() {
  wordEl.innerHTML = selectedWord
    .split("")
    .map(letter => (correctLetters.includes(letter) ? letter : "_"))
    .join(" ");

  if (wordEl.innerText.replace(/\s/g, "") === selectedWord) {
    setTimeout(() => alert("🎉 You Win! The word was: " + selectedWord), 100);
    disableKeyboard();
  }
}

function updateStatus() {
  wrongEl.textContent = wrongLetters.join(", ");
  attemptsEl.textContent = attemptsLeft;

  if (attemptsLeft <= 0) {
    setTimeout(() => alert("💀 Game Over! The word was: " + selectedWord), 100);
    disableKeyboard();
  }
}

function handleGuess(letter, button) {
  button.disabled = true;

  if (selectedWord.includes(letter)) {
    correctLetters.push(letter);
    updateWord();
  } else {
    wrongLetters.push(letter);
    attemptsLeft--;
    updateStatus();
  }
}

function renderKeyboard() {
  keyboard.innerHTML = "";
  for (let i = 65; i <= 90; i++) {
    const letter = String.fromCharCode(i).toLowerCase();
    const btn = document.createElement("button");
    btn.textContent = letter;
    btn.classList.add("key");
    btn.addEventListener("click", () => handleGuess(letter, btn));
    keyboard.appendChild(btn);
  }
}

function disableKeyboard() {
  document.querySelectorAll(".key").forEach(btn => (btn.disabled = true));
}

restartBtn.addEventListener("click", startGame);

startGame();