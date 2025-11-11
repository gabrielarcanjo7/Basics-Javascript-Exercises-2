/* Write a program that reads a number and tells whether it is:
- odd,
- even,
- a prime and odd number,
- even and divisible by 5.
*/

let randomNumber = Math.floor(Math.random() * 101);
console.log(`The number is: ${randomNumber}`);

// Check if the number is even or odd
if (randomNumber % 2 === 0) {
    console.log("It is even.");

    // Check if the number is even and divisible by 5
    if (randomNumber % 5 === 0) {
        console.log("It is even and divisible by 5.");
    }
} else {
    console.log("It is odd.");
}

// Check if the number is prime
let isPrime = true;
if (randomNumber <= 1) {
    isPrime = false; // 0 and 1 are not prime numbers
} else {
    for (let i = 2; i < randomNumber; i++) {
        if (randomNumber % i === 0) {
            isPrime = false; // Found a divisor → not prime
            break;
        }
    }
}

// If the number is prime and odd
if (isPrime && randomNumber % 2 !== 0) {
    console.log("It is a prime and odd number.");
}