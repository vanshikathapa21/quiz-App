console.log("JS is working!");

// 1. Quiz array
const quiz = [
  {
    question: "Capital of India?",
    options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    answer: "Delhi"
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  },
  {
    question: "Which is a programming language?",
    options: ["HTML", "CSS", "Python", "Photoshop"],
    answer: "Python"
  }
];

// 2. HTML elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next");
const scoreEl = document.getElementById("score");
const progressE1= document.getElementById("progress");
const restartbtn = document.getElementById("restart");

// 3. Variables
let currentQuestion = 0;
let score = 0;

// 4. Show question function
function showQuestion() {
  const q = quiz[currentQuestion]; 
progressE1.textContent = `Question ${currentQuestion + 1} of ${quiz.length}`;

  questionEl.textContent = q.question;
  optionsEl.innerHTML = ""; 

  q.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option");
    optionsEl.appendChild(button); 

    button.addEventListener("click", () => {

        const allOptions = document.querySelectorAll(".option");
      allOptions.forEach(btn => btn.disabled = true);

    
     if(option === q.answer){
        button.style.backgroundColor = "#4CAF50"; // green
        button.style.color = "#fff";
        score++;
      } else {
        button.style.backgroundColor = "#f44336"; // red
        button.style.color = "#fff";

    
        allOptions.forEach(btn => {
          if(btn.textContent === q.answer){
            btn.style.backgroundColor = "#4CAF50";
            btn.style.color = "#fff";
          }
        });
      }
      
      nextBtn.style.display = "block";
    });
  });

  nextBtn.style.display = "none";
}
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if(currentQuestion < quiz.length){
    showQuestion();
  } else {
    quizEnd();
  }
});

function quizEnd(){
   questionEl.textContent = "Quiz Completed 🎉";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";

  const percentage = ((score / quiz.length) * 100).toFixed(0);

  scoreEl.textContent = `Your Score: ${score} / ${quiz.length} (${percentage}%)`;
  progressE1.textContent = "";
 restartbtn.style.display = "block";
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  scoreEl.textContent = "";
  restartBtn.style.display = "none";
  showQuestion();
});

showQuestion();
