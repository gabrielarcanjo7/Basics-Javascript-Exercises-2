/* Write a program that reads 4 numbers. 
   In each case, it must return the corresponding message:
   - If all numbers are odd → "ALL NUMBERS ARE ODD"
   - If all numbers are even → "ALL NUMBERS ARE EVEN"
*/

// Generate 4 random numbers between 0 and 100
let firstNumber = Math.floor(Math.random() * 101);
let secondNumber = Math.floor(Math.random() * 101);
let thirdNumber = Math.floor(Math.random() * 101);
let fourthNumber = Math.floor(Math.random() * 101);

console.log(`Generated numbers: ${firstNumber}, ${secondNumber}, ${thirdNumber}, ${fourthNumber}`);

if (firstNumber % 2 === 0 && secondNumber % 2 === 0 && thirdNumber % 2 === 0 && fourthNumber % 2 === 0) {
    console.log("ALL NUMBERS ARE EVEN");
} else if (firstNumber % 2 !== 0 && secondNumber % 2 !== 0 && thirdNumber % 2 !== 0 && fourthNumber % 2 !== 0) {
    console.log("ALL NUMBERS ARE ODD");
} else {
    console.log("MIXED NUMBERS");
}