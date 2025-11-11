// "Create a program where the judges will give an explanation for each score given. Scores from 0 to 10 are allowed. Each score must contain a different message.

let studentScore = 8.5;

switch (Math.floor(studentScore)) {
    case 0:
        console.log("Terrible! You scored 0. Time to start from scratch.");
        break;
    case 1:
        console.log("Very poor. You only got 1. Keep trying!");
        break;
    case 2:
        console.log("You scored 2. Still far from the goal, but don’t give up.");
        break;
    case 3:
        console.log("Only 3 points. You need much more practice.");
        break;
    case 4:
        console.log("You got 4. Almost halfway, but not enough yet.");
        break;
    case 5:
        console.log("Halfway there! A 5 means you passed the minimum, but you can do better.");
        break;
    case 6:
        console.log("You scored 6. Decent, but there’s room for improvement.");
        break;
    case 7:
        console.log("Good job! A 7 shows solid effort.");
        break;
    case 8:
        console.log("Great work! An 8 means you really studied well.");
        break;
    case 9:
        console.log("Excellent! A 9 is almost perfect.");
        break;
    case 10:
        console.log("Outstanding! A perfect 10, congratulations!");
        break;
    default:
        console.log("Invalid grade. Please enter a number between 0 and 10.");
}