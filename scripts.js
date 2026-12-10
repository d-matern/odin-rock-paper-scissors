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
