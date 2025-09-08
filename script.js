let userScore = 0;
let compScore = 0;

const userScoreEl = document.getElementById("User_score");
const compScoreEl = document.getElementById("Comp_score");
const msg = document.getElementById("msg");

const choices = document.querySelectorAll(".choices");

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        const userChoice = choice.id;
        playGame(userChoice);
    });
});

function playGame(userChoice) {
    const options = ["Rock", "Paper", "Scissors"];
    const compChoice = options[Math.floor(Math.random() * 3)];

    if (userChoice === compChoice) {
        msg.innerText = `Draw! Both chose ${userChoice}`;
    } else if (
        (userChoice === "Rock" && compChoice === "Scissors") ||
        (userChoice === "Paper" && compChoice === "Rock") ||
        (userChoice === "Scissors" && compChoice === "Paper")
    ) {
        userScore++;
        userScoreEl.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
    } else {
        compScore++;
        compScoreEl.innerText = compScore;
        msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
    }
}
