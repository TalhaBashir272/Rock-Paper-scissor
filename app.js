let userScore = 0;
let compScore = 0;

const box = document.querySelectorAll(".boxImg");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  // rock, paper sicssors
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.style.backgroundColor = "black";
  msg.innerText = "Game was Draw. Try again!";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.style.backgroundColor = "green";
    msg.innerText = `You Win! ${userChoice} beat ${compChoice}`;
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.style.backgroundColor = "red";
    msg.innerText = `You Lose! ${compChoice} beat ${userChoice}`;
  }
};
const playGame = (userChoice) => {
  // Generate Computer Choice
  const compChoice = genCompChoice();
  if (userChoice === compChoice) {
    // Draw Game
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      //rock,paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

box.forEach((boxImg) => {
  boxImg.addEventListener("click", () => {
    const userChoice = boxImg.id;
    playGame(userChoice);
  });
});
