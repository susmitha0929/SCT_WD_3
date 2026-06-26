const questions = [

{
    question: "Which language is used for web page structure?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: "HTML"
},

{
    question: "Which CSS property changes text color?",
    options: ["font-size", "color", "background", "margin"],
    answer: "color"
},

{
    question: "Which company developed Java?",
    options: ["Sun Microsystems", "Google", "Microsoft", "Apple"],
    answer: "Sun Microsystems"
},

{
    question: "What does JS stand for?",
    options: ["Java System", "JavaScript", "Just Script", "Jumbo Script"],
    answer: "JavaScript"
},

{
    question: "Which tag is used for hyperlinks?",
    options: ["<img>", "<a>", "<link>", "<h1>"],
    answer: "<a>"
}

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion(){

    const q = questions[currentQuestion];

    questionEl.textContent = q.question;

    optionsEl.innerHTML = "";

    q.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.addEventListener("click", () => {

            document.querySelectorAll(".option")
            .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");

            selectedAnswer = option;
        });

        optionsEl.appendChild(button);
    });
}

nextBtn.addEventListener("click", () => {

    if(selectedAnswer === ""){
        alert("Please select an answer.");
        return;
    }

    if(selectedAnswer === questions[currentQuestion].answer){
        score++;
    }

    selectedAnswer = "";

    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }
    else{
        showResult();
    }
});

function showResult(){

    document.getElementById("quiz").classList.add("hide");

    document.getElementById("result").classList.remove("hide");

    document.getElementById("score").innerHTML =
        `You scored ${score} out of ${questions.length}`;
}

loadQuestion();