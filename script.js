
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        answer: 1
    },
    {
        question: "Which language makes web pages interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },
    {
        question: "Which HTML tag is used to create a link?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: [
            "<!-- -->",
            "#",
            "//",
            "/* */"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selected = false;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    selected = false;

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progressBar").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    document.getElementById("nextBtn").disabled = true;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent = option;

        button.onclick = () => selectAnswer(index, button);

        optionsDiv.appendChild(button);
    });

    document.getElementById("nextBtn").textContent =
        currentQuestion === questions.length - 1
            ? "Show Result"
            : "Next Question";
}

function selectAnswer(index, button) {
    if (selected) return;

    selected = true;

    const correctAnswer = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((option, i) => {
        option.classList.add("disabled");

        if (i === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (index === correctAnswer) {
        score++;
    } else {
        button.classList.add("wrong");
    }

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
    if (!selected) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    document.getElementById("finalScore").textContent =
        `${score} / ${questions.length}`;

    document.getElementById("percentage").textContent =
        `Your percentage: ${percentage}%`;

    let message = "";

    if (percentage === 100) {
        message = "Excellent! Perfect Score! 🏆";
    } else if (percentage >= 60) {
        message = "Great job! Keep learning! 🎉";
    } else {
        message = "Good try! Practice more! 💪";
    }

    document.getElementById("message").textContent = message;

    document.getElementById("progressBar").style.width = "100%";
}

function restartQuiz() {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}
