const questions = [
  {
    question: "Which HTML element is not a semantic element?",
    answer: [
      { text: "<section>", correct: false },
      { text: "<article>", correct: false },
      { text: "<div>", correct: true },
      { text: "<header>", correct: false },
    ],
  },
  {
    question:
      "In CSS, what is the difference between relative and absolute positioning?",
    answer: [
      {
        text: "Relative positions the element relative to its nearest positioned ancestor.",
        correct: false,
      },
      {
        text: "Absolute positions the element relative to its first positioned ancestor, not the viewport.",
        correct: true,
      },
      {
        text: "Relative always positions relative to the viewport.",
        correct: false,
      },
      {
        text: "Absolute positions relative to the document root always.",
        correct: false,
      },
    ],
  },
  {
    question: "What will `typeof NaN` return in JavaScript?",
    answer: [
      { text: "undefined", correct: false },
      { text: "NaN", correct: false },
      { text: "number", correct: true },
      { text: "object", correct: false },
    ],
  },
  {
    question: "Which CSS property is not inherited by default?",
    answer: [
      { text: "color", correct: false },
      { text: "font-size", correct: false },
      { text: "border", correct: true },
      { text: "font-family", correct: false },
    ],
  },
  {
    question: "In JavaScript, what is the difference between `==` and `===`?",
    answer: [
      {
        text: "`==` checks only value, `===` checks both value and type.",
        correct: true,
      },
      { text: "Both check only value.", correct: false },
      {
        text: "`==` checks type only, `===` checks value only.",
        correct: false,
      },
      { text: "They are completely the same.", correct: false },
    ],
  },
  {
    question:
      "Which HTML attribute is used to specify that an input field must be filled out?",
    answer: [
      { text: "validate", correct: false },
      { text: "required", correct: true },
      { text: "mandatory", correct: false },
      { text: "needed", correct: false },
    ],
  },
  {
    question: "What does `flex: 1` mean in CSS Flexbox?",
    answer: [
      { text: "The item will shrink but not grow.", correct: false },
      {
        text: "The item will grow and shrink equally to fill available space.",
        correct: true,
      },
      { text: "The item is fixed and won’t grow.", correct: false },
      { text: "The item ignores available space.", correct: false },
    ],
  },
  {
    question:
      "What will the following output in JavaScript? console.log([] + []);",
    answer: [
      { text: "0", correct: false },
      { text: "undefined", correct: false },
      { text: "An empty string", correct: true },
      { text: "[]", correct: false },
    ],
  },
  {
    question: "Which HTML tag is used to define client-side JavaScript?",
    answer: [
      { text: "<js>", correct: false },
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
      { text: "<code>", correct: false },
    ],
  },
  {
    question:
      "In CSS Grid, what does `grid-template-columns: repeat(3, 1fr)` do?",
    answer: [
      { text: "Creates 3 equal-width columns.", correct: true },
      { text: "Creates 3 fixed 100px columns.", correct: false },
      { text: "Repeats 3 rows with equal height.", correct: false },
      { text: "Creates 3 columns with auto width.", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreCard = document.querySelector(".score");
let questionIndex = 0;
let score = 0;

function startQuiz() {
  nextButton.innerHTML = "Next";
  showQuestion();
}
function showQuestion() {
  resetState();
  let currentQuestion = questions[questionIndex];
  let questionNumber = questionIndex + 1;
  questionElement.innerHTML = `${questionNumber}. ${currentQuestion.question}`;
  currentQuestion.answer.forEach((answer) => {
    console.log(answer.text);
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    answerButton.append(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    nextButton.disabled = true;
    button.addEventListener("click", selectAnser);
  });
}
nextButton.addEventListener("click", () => {
  if (questionIndex == questions.length - 1) {
    quizEnd();
  } else {
    questionIndex++;
    startQuiz();
  }
});
function resetState() {
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}
function selectAnser(e) {
  const selectedButton = e.target;
  nextButton.disabled = false;
  const isCorrect = selectedButton.dataset.correct === "true";
  if (isCorrect) {
    score++;
    selectedButton.classList.add("correct");
  } else {
    selectedButton.classList.add("wrong");
  }
  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
}
function quizEnd() {
  questionElement.innerHTML = "";
  resetState();
  scoreCard.innerHTML = `you scored ${score} out of ${questions.length}`;
  nextButton.innerHTML = "Restart Quiz";
  nextButton.addEventListener("click", () => {
    questionIndex = 0;
    startQuiz();
    scoreCard.innerHTML = "";
  });
}

startQuiz();
