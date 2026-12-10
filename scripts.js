let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let result = "";
  const randomNumber = Math.round(Math.random() * 3);

  if (randomNumber === 1) {
    result = "камень";
  } else if (randomNumber === 2) {
    result = "ножницы";
  } else {
    result = "бумага";
  }

  return result;
}

// console.log(getComputerChoice());

function getHumanChoice() {
  const answer = prompt("Введите значение: камень или ножницы или бумага");
  //   console.log(answer);
  return answer;
}
// getHumanChoice();

function playRound(humanChoice, computerChoice) {
  let message = "";
  const humanChoiceLower = humanChoice.toLowerCase();
  console.log({ humanChoiceLower, computerChoice });

  if (
    (humanChoiceLower === "камень" && computerChoice === "камень") ||
    (humanChoiceLower === "ножницы" && computerChoice === "ножницы") ||
    (humanChoiceLower === "бумага" && computerChoice === "бумага")
  ) {
    message = "Ничья";
  } else if (humanChoiceLower === "ножницы" && computerChoice === "камень") {
    message = "Вы проиграли! Камень победил ножницы";
    computerScore += 1;
  } else if (humanChoiceLower === "камень" && computerChoice === "ножницы") {
    message = "Вы выиграли! Камень победил ножницы";
    humanScore += 1;
  } else if (humanChoiceLower === "бумага" && computerChoice === "камень") {
    message = "Вы выиграли! Бумага победила камень";
    humanScore += 1;
  } else if (humanChoiceLower === "камень" && computerChoice === "бумага") {
    message = "Вы проиграли! Бумага победила камень";
    computerScore += 1;
  } else if (humanChoiceLower === "ножницы" && computerChoice === "бумага") {
    message = "Вы выиграли! Ножницы победили бумагу";
    humanScore += 1;
  } else if (humanChoiceLower === "бумага" && computerChoice === "ножницы") {
    message = "Вы проиграли! Ножницы победили бумагу";
    computerScore += 1;
  }

  //   console.log(message);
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
playGame();
