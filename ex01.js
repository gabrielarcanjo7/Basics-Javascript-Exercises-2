// - Write a program that checks if a person is Brazilian or not

const firstPerson = {
  name: "John",
  age: 30,
  nationality: "American",
};

const secondPerson = {
  name: "Maria",
  age: 25,
  nationality: "Brazilian",
};

firstPerson.nationality === "Brazilian"
  ? console.log(`${firstPerson.name} is Brazilian.`)
  : console.log("This person is not Brazilian!");
secondPerson.nationality === "Brazilian"
  ? console.log(`${secondPerson.name} is Brazilian.`)
  : console.log("This person is not Brazilian!");
