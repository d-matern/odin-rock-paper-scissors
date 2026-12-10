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

console.log(getComputerChoice());

function getHumanChoice() {
  const answer = prompt("Введите значение: камень или ножницы или бумага");
  console.log(answer);
}
getHumanChoice();
