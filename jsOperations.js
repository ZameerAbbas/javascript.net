
// arithmetic operations in JavaScript 
// Addition	+
// Subtraction	-
// Multiplication	*
// Division	/


let sum = 10 + 20;
console.log(sum); // 30


let difference = 50 - 15;
console.log(difference); // 35  

let product = 5 * 6;
console.log(product); // 30 

let quotient = 100 / 4; 

console.log(quotient); // 25

// Modulus operator returns the remainder of a division operation
let remainder = 10 % 3;
console.log(remainder); // 1    


let convertingValue = 5 + "10"; // This will concatenate the number and string
console.log(convertingValue); // "510"


let numbervale = 5 + Number("10"); // This will perform addition
console.log(numbervale); // 15

let booleanValue = true + 1; // true is treated as 1
console.log(booleanValue); // 2

let falseValue = false + 1; // false is treated as 0
console.log(falseValue); // 1

let stingsubtraction  = 1+ "World!";

console.log(stingsubtraction); // "1World!"

let boolestring = true - " is true";
console.log(boolestring); // NaN (because " is true" cannot be converted to a number)



let result = '5' * 2; // This will perform multiplication, converting '5' to 5

console.log(result); // 10

let divisionResult = '10' / 2; // This will perform division, converting '10' to 10

console.log(divisionResult); // 5



const number = 10;
const number2 =79
const reminder = number2 % number

console.log(reminder); // 9


const array = [1,2,3,4,5,6,7,8,9]
const evenArray =[]
const oddArray = []

const testingArry = []

for(let i = 0; i < array.length ; i++){

    if (array[i] % 2  === 0){
        evenArray.push(array[i])
    }
    else{
        oddArray.push(array[i])
    }
}

console.log("even",evenArray)
console.log("odd",oddArray)

for (let j = 0; j < array.length; j++) {
  if ([10, 7, 3, 5].includes(array[j])) {
    testingArry.push(array[j]);
  }
}

console.log("testingArry", testingArry);

// Introduction to JavaScript assignment operators
// In JavaScript, an assignment operator (=) assigns a value to a variable.

let  a = 2;
console.log( a+=1) // 3
let b = 4
console.log(a+=b) // 6  if comment first console

//  unary operators that take a single operand and perform an operation.

let x = 10;
let y = +x;

console.log(y); // 10

// JavaScript Comparison Operators//

// To compare two values, you use a comparison operator

// <	less than
// >	greater than
// <=	less than or equal to
// >=	greater than or equal to
// ==	equal to
// !=	not equal to

let r1 = 20 > 10; // true
let r2 = 20 < 10; // false
let r3 = 10 == 10; // true



//  check data tpye if match true eslse fasle
let name1 = 'alice',
    name2 = 'bob';    

let resulta = name1 < name2;
console.log(resulta); // true
console.log(name1 == 'alice'); // true
