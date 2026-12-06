// Each question is an object: the text, the options, and the index of the 
right option
const questions = [
    {
         question: "Which tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which CSS property changes the color of text?",
        options: ["font-color", "text-color", "color", "foreground"],
        answer: 2
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        question: "Which array method adds an item at the end?",
        options: ["push()", "pop()", "shift()", "add()"],
        answer: 0
    },
    {
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "High Text Machine Language",
             "HyperTool Markup Logic",
            "Home Text Markup Language"
        ],
        answer: 0
    }
];

let current = 0;      // index of the question being shown
let score = 0;        // number of correct answers so far
let answered = false; // has the student already chosen an option?

const progress = document.getElementById("progress");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function showQuestion() {
    const q = questions[current];
    answered = false;

    progress.textContent = "Question " + (current + 1) + " of " + 
    questions.length;
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    nextBtn.disabled = true;
    nextBtn.textContent = (current === questions.length - 1) ? "Finish" : "Next";

    q.options.forEach(function (text, index) {
        const btn = document.createElement("button");
        btn.textContent = text;
        btn.className = "option";
        btn.addEventListener("click", function () {
            checkAnswer(index);
        });
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(chosen) {
     if (answered) {
        return;           // ignore a second click on the same question
    }
    answered = true;

    const correct = questions[current].answer;
    const buttons = optionsEl.querySelectorAll(".option");
    buttons[correct].classList.add("correct");
    if (chosen === correct) {
        score++;
    } else {
        buttons[chosen].classList.add("wrong");
    }
    nextBtn.disabled = false;
}

function showResult() {
    const percent = Math.round((score / questions.length) * 100);
    let message;
    if (percent >= 80) {
        message = "Excellent!";
    } else if (percent >= 50) {
        message = "Good, keep practising.";
    } else {
        message = "Revise the topics and try again.";
    }

    progress.textContent = "";
    questionEl.textContent = "Quiz finished";
    optionsEl.innerHTML = "";
    nextBtn.classList.add("hidden");
    scoreText.textContent = "You scored " + score + " out of " + 
    questions.length +
                            " (" + percent + "%). " + message;
    resultEl.classList.remove("hidden");
}

nextBtn.addEventListener("click", function () {
    current++;
    if (current < questions.length) {
        showQuestion();
    } else {
        showResult();
}
});

restartBtn.addEventListener("click", function () {
    current = 0;
    score = 0;
    resultEl.classList.add("hidden");
    nextBtn.classList.remove("hidden");
    showQuestion();
});

showQuestion();