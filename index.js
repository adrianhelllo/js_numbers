const myNumber = 42
const myFloat = 42
const myStringNum = "42"

console.log(typeof(myNumber), typeof(myFloat)); // No difference between ints and floats
console.log(myStringNum + myNumber) // concatenation cause of the string
console.log(Number(myStringNum) + myNumber) // typecasting