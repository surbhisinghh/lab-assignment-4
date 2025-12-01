// Quiz Questions Array
const quizQuestions = [
    {
        question: "Which is the longest river of India?",
        answer: "ganga"
    },
    {
        question: "Which language runs in a web browser?",
        answer: "javascript"
    },
    {
        question: "What is 4+3?",
        answer: 7
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "What symbol is used for comments in CSS ?",
        answer: "/* */"
    }
];

function runQuiz() {
    let score = 0; // Score Initialization

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        // If user pressed cancel
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Normalize input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! ✅");
        } else {
            alert(`Wrong ❌\nCorrect answer: ${quizQuestions[i].answer}`);
        }
    }

    // Display Final Score
    alert(`Quiz Completed!\nYour Score: ${score} / ${quizQuestions.length}`);
}

// Run quiz
runQuiz();