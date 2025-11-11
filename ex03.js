// - Write a program that receives 3 integers and prints which one is the largest and which one is the smallest

const firstNum = 5;
const secondNum = 101;
const thirdNum = 100;

const largestNum = Math.max(firstNum, secondNum, thirdNum);
const smallestNum = Math.min(firstNum, secondNum, thirdNum);

console.log(`The largest number is ${largestNum} and the smallest number is ${smallestNum}.`);
