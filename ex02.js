// - Write a program that generates a random number between 1 and 10 — this is the 'winning' number, Then, it also generates another random number between 1 and 10 and checks if the person won or not. If they won, display the prize; if not, show a different message

const winnerNumber = Math.floor(Math.random() * 10) + 1;

const randomNumber = Math.floor(Math.random() * 10) + 1;

if (randomNumber === winnerNumber) {
  console.log(
    `Congratulations! You've won the prize! the winning number was ${randomNumber}.`
  );
} else {
  console.log(
    `Sorry, your number was ${randomNumber}, but the winning number was ${winnerNumber}. Better luck next time!`
  );
}
