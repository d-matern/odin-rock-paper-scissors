let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll("button");
const result = document.querySelector("#result");

function getComputerChoice() {
  let result = "";
  const randomNumber = Math.round(Math.random() * 3);

  if (randomNumber === 1) {
    result = "rock";
  } else if (randomNumber === 2) {
    result = "scissors";
  } else {
    result = "paper";
  }

  return result;
}

// console.log(getComputerChoice());

function getHumanChoice() {
  const answer = prompt("Введите значение: rock или scissors или paper");
  //   console.log(answer);
  return answer;
}
// getHumanChoice();

function playRound(humanChoice, computerChoice) {
  let message = "";
  const humanChoiceLower = humanChoice.toLowerCase();
  console.log({ humanChoiceLower, computerChoice });

  if (
    (humanChoiceLower === "rock" && computerChoice === "rock") ||
    (humanChoiceLower === "scissors" && computerChoice === "scissors") ||
    (humanChoiceLower === "paper" && computerChoice === "paper")
  ) {
    message = "Ничья";
  } else if (humanChoiceLower === "scissors" && computerChoice === "rock") {
    message = "Вы проиграли! Камень победил ножницы";
    computerScore += 1;
  } else if (humanChoiceLower === "rock" && computerChoice === "scissors") {
    message = "Вы выиграли! Камень победил ножницы";
    humanScore += 1;
  } else if (humanChoiceLower === "paper" && computerChoice === "rock") {
    message = "Вы выиграли! Бумага победила камень";
    humanScore += 1;
  } else if (humanChoiceLower === "rock" && computerChoice === "paper") {
    message = "Вы проиграли! Бумага победила камень";
    computerScore += 1;
  } else if (humanChoiceLower === "scissors" && computerChoice === "paper") {
    message = "Вы выиграли! Ножницы победили бумагу";
    humanScore += 1;
  } else if (humanChoiceLower === "paper" && computerChoice === "scissors") {
    message = "Вы проиграли! Ножницы победили бумагу";
    computerScore += 1;
  }

  //   console.log(message);
  result.textContent = message;
}

// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();

// playRound(humanSelection, computerSelection);

function playGame() {
  for (let i = 1; i <= 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }
  const message = `набрав ${humanScore} балла против ${computerScore}`;

  if (humanScore === computerScore) {
    console.log(`Ничья, ${message}`);
  } else if (humanScore > computerScore) {
    console.log(`Вы выиграли, ${message}`);
  } else if (humanScore < computerScore) {
    console.log(`Вы проиграли, ${message}`);
  }
}
// playGame();

buttons.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    const computerSelection = getComputerChoice();
    console.log(e.target.getAttribute("id"));
    playRound(e.target.getAttribute("id"), computerSelection);

    if (humanScore === 5 || computerScore === 5) {
      const msg = `набрав ${humanScore} балла против ${computerScore}`;

      buttons.forEach((btn) => btn.setAttribute("disabled", "true"));

      if (humanScore > computerScore) {
        result.textContent = `Вы выиграли, ${msg}`;
      } else if (humanScore < computerScore) {
        result.textContent = `Вы проиграли, ${msg}`;
      }
      return;
    }
  }),
);
