const questions = [
    {
        question: "What is the capital of Japan?",
        answers: ["Beijing", "Seoul", "Tokyo", "Bandkok"],
        correct: 2
    },
    {
        question: "What does HTML stand for?",
        answers: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Mode Language", "None of the above"],
        correct: 0
    },
    {
        question: "Which planet is closest to the sun?",
        answers: ["Venus", "Earth", "Mars", "Mercury"],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questionEl = document.querySelector("#question");
const answersBtns = document.querySelectorAll(".answer-btn");
const scoreEl = document.querySelector("#score");
const timerEl = document.querySelector("#timer");
const nextBtn = document.querySelector("#next-btn");

function loadQuestion() {
    const current = questions[currentQuestion];
    questionEl.textContent = current.question;
    answersBtns.forEach((btn, index) => {
        btn.textContent = current.answers[index];
        btn.className = "answer-btn";
        btn.disabled = false;
        btn.style.backgroundColor = "";
        btn.style.borderColor = "";
    });
    startTimer();
}
loadQuestion();

answersBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        const correct = questions[currentQuestion].correct;

        answersBtns.forEach(b => b.disabled = true);

        if (index === correct) {
            btn.style.backgroundColor = "#28a745";
            btn.style.borderColor = "#28a745"
            score++;
            scoreEl.textContent = "SCORE: " + score;
        } else {
            btn.style.backgroundColor = "#dc3545";
            btn.style.borderColor = "#dc3545";
            answersBtns[correct].style.backgroundColor = "#28a745";
            answersBtns[correct].style.borderColor = "#28a745";
        }
    });
});

function startTimer() {
  clearInterval(timer);
  timeLeft = 15;
  
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = "TIME: 00:" + (timeLeft < 10 ? "0" + timeLeft : timeLeft);
    
    if (timeLeft === 0) {
      clearInterval(timer);
      currentQuestion++;
      if (currentQuestion < questions.length) {
        loadQuestion();
        startTimer();
      } else {
        document.querySelector(".container").innerHTML = `
          <h2>Quiz Complete! 🎉</h2>
          <p>Your final score is ${score} out of ${questions.length}</p>
          <button onclick="location.reload()">Play Again</button>
        `;
      }
    }
  }, 1000);
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".container").innerHTML = `
        <h2>Quiz Complete! 🎉</h2>
        <p>Your final score is ${score} out of ${questions.length}</p>
        <button onclick = "location.reload()">Play Again</button>
        `;
    };
});