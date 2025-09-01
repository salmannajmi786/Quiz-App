let questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Paris", "Madrid", "London"],
        time: 60,
        marks: 2,
        answer: "Paris"
    },
    {
        question: "Which language is used for web apps?",
        options: ["PHP", "Python", "JavaScript", "All"],
        time: 60,
        marks: 2,
        answer: "All"
    },
    {
        question: "Who developed the theory of relativity?",
        options: ["Newton", "Einstein", "Tesla", "Bohr"],
        time: 60,
        marks: 2,
        answer: "Einstein"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "None"],
        time: 60,
        marks: 2,
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        time: 60,
        marks: 2,
        answer: "Mars"
    },
    {
        question: "In which year did World War II end?",
        options: ["1940", "1945", "1939", "1950"],
        time: 60,
        marks: 2,
        answer: "1945"
    },
    {
        question: "What is the boiling point of water?",
        options: ["90°C", "80°C", "100°C", "120°C"],
        time: 60,
        marks: 2,
        answer: "100°C"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Leo Tolstoy", "Mark Twain"],
        time: 60,
        marks: 2,
        answer: "William Shakespeare"
    },
    {
        question: "Which gas is most abundant in Earth's atmosphere?",
        options: ["Oxygen", "Hydrogen", "Carbon Dioxide", "Nitrogen"],
        time: 60,
        marks: 2,
        answer: "Nitrogen"
    },
    {
        question: "What is the largest mammal?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Rhino"],
        time: 60,
        marks: 2,
        answer: "Blue Whale"
    },
    {
        question: "What is 7 x 8?",
        options: ["54", "56", "64", "58"],
        time: 60,
        marks: 2,
        answer: "56"
    },
    {
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets"],
        time: 60,
        marks: 2,
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which organ pumps blood throughout the body?",
        options: ["Lungs", "Liver", "Heart", "Kidneys"],
        time: 60,
        marks: 2,
        answer: "Heart"
    },
    {
        question: "Which company developed the Windows OS?",
        options: ["Apple", "IBM", "Google", "Microsoft"],
        time: 60,
        marks: 2,
        answer: "Microsoft"
    },
    {
        question: "Which is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        time: 60,
        marks: 2,
        answer: "Pacific Ocean"
    }
];

let questionIndex = 0;
let totalMarks = 0;

let displayQuestion = document.getElementById("displayQuestion");
let displayOptions = document.getElementById("displayOptions");
let currentQuestionNo = document.getElementById("currentQuestionNo");
let totalQuestionNumber = document.getElementById("totalQuestionNumber");
let timerDisplay = document.getElementById("timerDisplay");

let timer = 0;
let timerInterval = null;

function startTimer() {
    clearInterval(timerInterval);
    let currentQuestion = questions[questionIndex];
    timer = currentQuestion.time;

    timerInterval = setInterval(() => {
        if (timer <= 0) {
            clearInterval(timerInterval);
            nextQuestion();
        } else {
            timerDisplay.innerText = timer;
            timer--;
        }
    }, 1000);
}

function checkAnswer(correctAnswer, selectedAnswer, marks) {
    if (correctAnswer === selectedAnswer) {
        totalMarks += marks;
    }
    clearInterval(timerInterval);
    nextQuestion();
}

function renderQuestion() {
    let currentQuestion = questions[questionIndex];

    currentQuestionNo.innerText = questionIndex + 1;
    totalQuestionNumber.innerText = questions.length;
    displayQuestion.innerText = currentQuestion.question;

    displayOptions.innerHTML = "";

    currentQuestion.options.forEach(option => {
        let button = document.createElement("button");
        button.innerText = option;
        button.onclick = function () {
            checkAnswer(currentQuestion.answer, option, currentQuestion.marks);
        };
        displayOptions.appendChild(button);
    });

    startTimer();
}

function nextQuestion() {
    if (questionIndex < questions.length - 1) {
        questionIndex++;
        renderQuestion();
    } else {
        clearInterval(timerInterval);
        timerDisplay.innerText = "";
        alert(`Quiz Finished! Your total marks: ${totalMarks}`);
    }
}

function prevQuestion() {
    if (questionIndex > 0) {
        questionIndex--;
        renderQuestion();
    }
}

renderQuestion();
