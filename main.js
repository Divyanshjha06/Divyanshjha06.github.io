const allQuizData = [
    {
        question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",
        options: [{ text: "A whisper", correct: false }, { text: "An echo", correct: true }, { text: "A ghost", correct: false }, { text: "Music", correct: false }],
    },
    {
        question: "You measure my life in hours and I serve you by expiring. I’m quick when I’m thin and slow when I’m fat. The wind is my enemy. What am I?",
        options: [{ text: "A fire", correct: false }, { text: "A candle", correct: true }, { text: "A lifetime", correct: false }, { text: "A battery", correct: false }],
    },
    {
        question: "What is seen in the middle of March and April that can’t be seen at the beginning or end of either month?",
        options: [{ text: "The sun", correct: false }, { text: "The letter 'R'", correct: true }, { text: "Rain", correct: false }, { text: "A full moon", correct: false }],
    },
    {
        question: "You see a boat filled with people. It has not sunk, but when you look again you don’t see a single person on the boat. Why?",
        options: [{ text: "They jumped off", correct: false }, { text: "All the people were married", correct: true }, { text: "They were invisible", correct: false }, { text: "It was a ghost ship", correct: false }],
    },
    {
        question: "A man looks at a painting in a museum and says, \"Brothers and sisters I have none, but that man's father is my father's son.\" Who is in the painting?",
        options: [{ text: "His father", correct: false }, { text: "His son", correct: true }, { text: "Himself", correct: false }, { text: "His brother", correct: false }],
    },
    {
        question: "I am the beginning of the end, and the end of time and space. I am essential to creation, and I surround every place. What am I?",
        options: [{ text: "The letter 'A'", correct: false }, { text: "The letter 'E'", correct: true }, { text: "Nothing", correct: false }, { text: "The number 0", correct: false }],
    },
    {
        question: "What can fill a room but takes up no space?",
        options: [{ text: "Air", correct: false }, { text: "Light", correct: true }, { text: "Sound", correct: false }, { text: "Water", correct: false }],
    },
    {
        question: "If you have it, you want to share it. If you share it, you haven't got it. What is it?",
        options: [{ text: "A rumor", correct: false }, { text: "A secret", correct: true }, { text: "Money", correct: false }, { text: "A joke", correct: false }],
    },
    {
        question: "The person who makes it, sells it. The person who buys it never uses it. The person who uses it never knows they're using it. What is it?",
        options: [{ text: "A poison", correct: false }, { text: "A coffin", correct: true }, { text: "A wig", correct: false }, { text: "A fake ID", correct: false }],
    },
    {
        question: "What has a head, a tail, is brown, and has no legs?",
        options: [{ text: "A snake", correct: false }, { text: "A penny", correct: true }, { text: "A stick", correct: false }, { text: "A shadow", correct: false }],
    },
    {
        question: "What is it that you must give before you can keep it?",
        options: [{ text: "A promise", correct: false }, { text: "Your word", correct: true }, { text: "A gift", correct: false }, { text: "A secret", correct: false }],
    },
    {
        question: "A is the brother of B. B is the brother of C. C is the father of D. So how is D related to A?",
        options: [{ text: "A is D's brother", correct: false }, { text: "A is D's uncle", correct: true }, { text: "A is D's father", correct: false }, { text: "A is D's cousin", correct: false }],
    },
    {
        question: "If an electric train is traveling south, which way is the smoke going?",
        options: [{ text: "North", correct: false }, { text: "There is no smoke", correct: true }, { text: "South", correct: false }, { text: "West", correct: false }],
    },
    {
        question: "What two things can you never eat for breakfast?",
        options: [{ text: "Eggs and Bacon", correct: false }, { text: "Lunch and Dinner", correct: true }, { text: "Pancakes and Syrup", correct: false }, { text: "Cereal and Milk", correct: false }],
    },
    {
        question: "If you drop a yellow hat in the Red Sea, what does it become?",
        options: [{ text: "Red", correct: false }, { text: "Wet", correct: true }, { text: "Orange", correct: false }, { text: "It disappears", correct: false }],
    },
    {
        question: "What has a mouth, but never speaks, a bed, but never sleeps?",
        options: [{ text: "A baby", correct: false }, { text: "A river", correct: true }, { text: "A doll", correct: false }, { text: "A puppet", correct: false }],
    },
    {
        question: "What gets wetter as it dries?",
        options: [{ text: "A sponge", correct: false }, { text: "A towel", correct: true }, { text: "Ice", correct: false }, { text: "A plant", correct: false }],
    },
    {
        question: "The more you take, the more you leave behind. What are they?",
        options: [{ text: "Memories", correct: false }, { text: "Footsteps", correct: true }, { text: "Time", correct: false }, { text: "Regrets", correct: false }],
    },
    {
        question: "I have no voice, but I can teach you all there is to know. I have no body, but I can take you to places you've never been. What am I?",
        options: [{ text: "A map", correct: false }, { text: "A book", correct: true }, { text: "A teacher", correct: false }, { text: "The internet", correct: false }],
    },
    {
        question: "What is always on its way but never arrives?",
        options: [{ text: "The future", correct: false }, { text: "Tomorrow", correct: true }, { text: "The mail", correct: false }, { text: "A package", correct: false }],
    },
];

let quizData = [];
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const questionContainer = document.getElementById("question-container");
const scoreSpan = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

let currentQuestionIndex = 0;
let score = 0;

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startQuiz() {
    shuffleArray(allQuizData);
    quizData = allQuizData.slice(0, 5);
    currentQuestionIndex = 0;
    score = 0;
    progressBar.style.width = "0%";

    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    const question = quizData[currentQuestionIndex];
    questionContainer.innerHTML = `
        <div class="question">${question.question}</div>
        <div class="options">
            ${question.options
                .map(
                    (option, index) =>
                        `<div class="option" data-index="${index}">${option.text}</div>`
                )
                .join("")}
        </div>
    `;

    const options = document.querySelectorAll(".option");
    options.forEach((option) => {
        option.addEventListener("click", selectAnswer);
    });
    updateProgressBar();
}

function selectAnswer(e) {
    const selectedOption = e.target;
    const selectedIndex = selectedOption.dataset.index;
    const correct = quizData[currentQuestionIndex].options[selectedIndex].correct;

    if (correct) {
        score++;
        selectedOption.classList.add("correct");
    } else {
        selectedOption.classList.add("wrong");
    }

    document.querySelectorAll(".option").forEach((option) => {
        option.style.pointerEvents = "none"; // Disable further clicks
    });
    nextBtn.style.display = "block";
}

function showNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
        nextBtn.style.display = "none";
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    scoreSpan.textContent = `${score} / ${quizData.length}`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}

function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", showNextQuestion);
restartBtn.addEventListener("click", restartQuiz);
nextBtn.style.display = "none";
