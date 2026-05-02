const quizData = [
  {
    question: "What does HTML stand for?",
    options: ["Hyperlinks and Text Markup", "Home Tool Markup Language", "Hyper Text Markup Language", "Hyper Tool Multi Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "What year was JavaScript created?",
    options: ["1995", "2000", "1992", "2005"],
    answer: "1995"
  },
  {
    question: "Which keyword creates a constant?",
    options: ["var", "let", "const", "define"],
    answer: "const"
  },
   {question: "Which method selects an element by ID?",

    options: ["getElementByClass", "getById", "querySelector", "getElementById"],

    answer: "getElementById"

  },

  {
    question: "Which of these is a JavaScript data type?",
    options: ["float", "number", "decimal", "real"],
    answer: "number"

  }
];

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option-btn");
const nextBtn = document.getElementById("next-btn");
const timerEl = document.getElementById("timer");

let currentQuestion = 0;
let score = 0;
let selectedOption = "";
let timeLeft = 15;
let timerInterval;

function startTimer() {
  timeLeft = 15;
  timerEl.textContent = timeLeft;
  clearInterval(timerInterval);
  
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleNext(); // Time khatam hone par automatic next
    }
  }, 1000);
}

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;
  options.forEach((btn, index) => {
    btn.textContent = current.options[index];
    btn.classList.remove("selected","correct","wrong");
    btn.disabled = false;
  });
   selectedOption = "";
  nextBtn.disabled = true;
  startTimer();
}

options.forEach(btn => {
  btn.addEventListener("click", () => {

    // Pehle sab reset
    options.forEach(opt => {
      opt.classList.remove("selected", "correct", "wrong");
    });

    btn.classList.add("selected");
    selectedOption = btn.textContent;

    const correctAnswer = quizData[currentQuestion].answer;

    // Check answer
    if (selectedOption === correctAnswer) {
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");

      // Correct option bhi highlight karo
      options.forEach(opt => {
        if (opt.textContent === correctAnswer) {
          opt.classList.add("correct");
        }
      });
    }

    // Ek hi selection allow → sab disable
    options.forEach(opt => opt.disabled = true);

    nextBtn.disabled = false;
  });
});

function handleNext() {
  if (selectedOption === quizData[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

nextBtn.addEventListener("click", handleNext);

function showResult() {
  clearInterval(timerInterval);
  document.getElementById("quiz").innerHTML = `
    <div style="text-align:center">
      <h2 style="font-size: 2rem">🎉 Quiz Completed!</h2>
      <p style="font-size: 1.2rem; margin-bottom: 1.5rem">You scored <strong>${score}</strong> out of ${quizData.length}</p>
      <button id="next-btn" onclick="location.reload()">Try Again</button>
    </div>
  `;
}

loadQuestion();