// [] Create 5 objects in this format
// {
//     name: ""
//     age: ""
//     gender: ""
//     profession: ""
//     nationality: ""
// }


// When running the program, it should print whether the person is approved or not. To be approved, the person must be of legal age and Brazilian.


const firstPerson = {
    name: "Alice",
    age: 18,
    gender: "female",
    profession: "dev front-end",
    nationality: "Brazilian",
}

const secondPerson = {
    name: "Bob",
    age:    17,
    gender: "male",
    profession  : "dev back-end",
    nationality: "Brazilian"
}

const thirdPerson = {
    name: "Charlie",
    age: 22,
    gender: "male",
    profession: "dev full-stack",
    nationality: "engligh"
}

const fourthPerson = {
    name: "Diana",
    age: 19,   
    gender: "female",
    profession: "dev mobile",
    nationality: "Brazilian"
}

const fifthPerson = {
    name: "Eva",
    age: 20,    
    gender: "female",
    profession: "dev data",
    nationality: "asian"
}

const people = [firstPerson, secondPerson, thirdPerson, fourthPerson, fifthPerson];


for (const person of people) {
    if (person.age >= 18 && person.nationality.toLowerCase() === "brazilian") {
        console.log(`${person.name} is approved.`);
    } else {
        console.log(`${person.name} is not approved.`);
    }
}
