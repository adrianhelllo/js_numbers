const myNumber = 42
const myFloat = 42.0123456
const myStringNum = "42acbd"

console.log(typeof(myNumber), typeof(myFloat)); // No difference between ints and floats
console.log(myStringNum + myNumber); // concatenation cause of the string
console.log(Number(myStringNum) + myNumber); // Typecasting
console.log(Number("Adr")); // undefined behaviour -> returns NaN, not an error
console.log(Number(true), Number(false)); // 1, 0

// methods
console.log(Number.isInteger(myFloat)); // true
console.log(Number.parseFloat(myStringNum)); // removes non-numerics
console.log(Number.toFixed(myFloat, 3)); // includes three decimal places, rounds, returns str