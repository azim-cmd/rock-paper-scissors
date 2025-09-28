let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScorePara  = document.querySelector("#user-score");
let compScorePara  = document.querySelector("#computer-score");


let userScore = 0;
let computerScore = 0;

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})

const playGame = (userChoice) =>{
    console.log(`The user choice is ${userChoice}`);
    let computerChoice = genComputerChoice();
    console.log(`The computer choice is ${computerChoice}`);
    if(computerChoice === userChoice){
        drawGame();
    } else if( (computerChoice === "rock" && userChoice === "paper") || (computerChoice === "paper" && userChoice === "scissor" )|| (computerChoice === "scissor" && userChoice === "rock")){
        userWin();
    } else{
        compWin();
    }
}

const genComputerChoice = () => {
    let options = ["rock", "paper", "scissor"];
    let rndmIdx = Math.floor(Math.random() * 3);
    return options[rndmIdx];
}

const drawGame = () => {
    console.log("The game was draw");
    msg.innerText = "The game was draw";
}
const userWin = () => {
    userScore++;
    console.log("Congratulations!! You have won the game");
    msg.innerText = "Congratulations!! You won the game";
    userScorePara.innerText = userScore;
}

const compWin = () => {
    computerScore++;
    console.log("You lost the game");
    msg.innerText = "You lost the game";
    compScorePara.innerText = computerScore;
}