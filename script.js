const defaultCards = [
  { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
  { question: "Which CSS property controls text size?", answer: "font-size" },
  { question: "What keyword declares a constant in JavaScript?", answer: "const" }
];

let flashcards = JSON.parse(localStorage.getItem("codealpha_flashcards")) || defaultCards;
let currentIndex = 0;
let knownCount = 0;
let practiceCount = 0;

const flashcard = document.getElementById("flashcard");
const questionText = document.getElementById("questionText");
const answerText = document.getElementById("answerText");
const cardCounter = document.getElementById("cardCounter");
const flipBtn = document.getElementById("flipBtn");
const scoreControls = document.getElementById("scoreControls");
const knownScoreEl = document.getElementById("knownScore");
const practiceScoreEl = document.getElementById("practiceScore");

function saveCards() {
  localStorage.setItem("codealpha_flashcards", JSON.stringify(flashcards));
}

function updateScoreboard() {
  knownScoreEl.textContent = knownCount;
  practiceScoreEl.textContent = practiceCount;
}

function renderCard() {
  flashcard.classList.remove("is-flipped");
  scoreControls.classList.add("hidden");
  flipBtn.textContent = "Show Answer";

  if (flashcards.length === 0) {
    questionText.textContent = "No cards available! Add one below.";
    answerText.textContent = "Empty";
    cardCounter.textContent = "Card 0 of 0";
    return;
  }

  if (currentIndex >= flashcards.length) currentIndex = flashcards.length - 1;
  if (currentIndex < 0) currentIndex = 0;

  questionText.textContent = flashcards[currentIndex].question;
  answerText.textContent = flashcards[currentIndex].answer;
  cardCounter.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;
}

function toggleFlip() {
  if (flashcards.length === 0) return;
  flashcard.classList.toggle("is-flipped");
  const isFlipped = flashcard.classList.contains("is-flipped");
  flipBtn.textContent = isFlipped ? "Show Question" : "Show Answer";

  if (isFlipped) {
    scoreControls.classList.remove("hidden");
  } else {
    scoreControls.classList.add("hidden");
  }
}

function nextCard() {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex + 1) % flashcards.length;
  renderCard();
}

document.getElementById("cardScene").addEventListener("click", toggleFlip);
flipBtn.addEventListener("click", toggleFlip);

// Score Tracking Listeners
document.getElementById("rightBtn").addEventListener("click", () => {
  knownCount++;
  updateScoreboard();
  nextCard();
});

document.getElementById("wrongBtn").addEventListener("click", () => {
  practiceCount++;
  updateScoreboard();
  nextCard();
});

document.getElementById("resetScoreBtn").addEventListener("click", () => {
  knownCount = 0;
  practiceCount = 0;
  updateScoreboard();
});

// Navigation Listeners
document.getElementById("nextBtn").addEventListener("click", nextCard);

document.getElementById("prevBtn").addEventListener("click", () => {
  if (flashcards.length === 0) return;
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  renderCard();
});

// Add Card Listener
document.getElementById("addBtn").addEventListener("click", () => {
  const qInput = document.getElementById("newQuestion");
  const aInput = document.getElementById("newAnswer");
  const q = qInput.value.trim();
  const a = aInput.value.trim();

  if (!q || !a) {
    alert("Please enter both a question and an answer!");
    return;
  }

  flashcards.push({ question: q, answer: a });
  saveCards();
  currentIndex = flashcards.length - 1;
  qInput.value = "";
  aInput.value = "";
  renderCard();
});

// Delete Card Listener
document.getElementById("deleteBtn").addEventListener("click", () => {
  if (flashcards.length === 0) return;
  flashcards.splice(currentIndex, 1);
  saveCards();
  renderCard();
});

renderCard();
