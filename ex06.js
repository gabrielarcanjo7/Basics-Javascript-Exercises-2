// Write a program that generates a number and tells whether it is even or odd.

let randomNumber = Math.floor(Math.random() * 101);

if (randomNumber % 2 === 0) {
    console.log(`The number ${randomNumber} is even.`);
} else {
    console.log(`The number ${randomNumber} is odd.`);
}