const questions = [
  { text: "Using a personal phone during a meeting?", answer: false },
  { text: "Giving constructive feedback in public?", answer: true },
  { text: "Arriving late without notice?", answer: false },
  { text: "Suggesting improvements to a process?", answer: true },
  { text: "Ignoring an important email?", answer: false },
  { text: "Asking for help when something is unclear?", answer: true },
  { text: "Constantly interrupting colleagues?", answer: false },
  { text: "Admitting your own mistake?", answer: true },
  { text: "Making offensive jokes at work?", answer: false },
  { text: "Sharing knowledge with the team?", answer: true },
  { text: "Leaving early without informing anyone?", answer: false },
  { text: "Giving credit where it’s due?", answer: true },
  { text: "Promising something you can’t deliver?", answer: false },
  { text: "Proposing new ideas in meetings?", answer: true },
  { text: "Working in isolation and ignoring the team?", answer: false }
];

let availableQuestions = [];
let currentQuestion = null;

function resetQuestions() {
  availableQuestions = [...questions];
}

function newQuestion() {
  if (availableQuestions.length === 0) {
    resetQuestions();
  }

  const index = Math.floor(Math.random() * availableQuestions.length);
  currentQuestion = availableQuestions[index];

  availableQuestions.splice(index, 1);

  document.getElementById("question-text").textContent =
    currentQuestion.text;

  const result = document.getElementById("result");
  result.classList.add("hidden");
  result.textContent = "";
}

function answer(choice) {
  if (!currentQuestion) return;

  const result = document.getElementById("result");
  result.classList.remove("hidden");

  if (choice === currentQuestion.answer) {
    result.textContent = "Correct answer!";
    result.className = "result correct";
  } else {
    result.textContent = "Wrong answer!";
    result.className = "result wrong";
  }
}

function goHome() {
  window.location.href = "index.html";
}

resetQuestions();
