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

let stingsubtraction = 1 + "World!";

console.log(stingsubtraction); // "1World!"

let boolestring = true - " is true";
console.log(boolestring); // NaN (because " is true" cannot be converted to a number)

let result = "5" * 2; // This will perform multiplication, converting '5' to 5

console.log(result); // 10

let divisionResult = "10" / 2; // This will perform division, converting '10' to 10

console.log(divisionResult); // 5

const number = 10;
const number2 = 79;
const reminder = number2 % number;

// console.log(reminder); // 9

const array = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const evenArray = [];
const oddArray = [];

const testingArry = [];

for (let i = 0; i < array.length; i++) {
  if (array[i] % 2 === 0) {
    evenArray.push(array[i]);
  } else {
    oddArray.push(array[i]);
  }
}

// console.log("even",evenArray)
// console.log("odd",oddArray)

for (let j = 0; j < array.length; j++) {
  if ([10, 7, 3, 5].includes(array[j])) {
    testingArry.push(array[j]);
  }
}

// console.log("testingArry", testingArry);

// Introduction to JavaScript assignment operators
// In JavaScript, an assignment operator (=) assigns a value to a variable.

let a = 2;
console.log((a += 1)); // 3
let b = 4;
console.log((a += b)); // 6  if comment first console

//  unary operators that take a single operand and perform an operation.

let x = 10;
let y = +x;

console.log(y); // 10

// let a = 10, b = 20, c = 30;

// In this example, JavaScript evaluates from right to left.

// a = b = c; // all variables are 30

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
let name1 = "alice",
  name2 = "bob";

let resulta = name1 < name2;
console.log(resulta); // true
console.log(name1 == "alice"); // true

// Unary Operators	Name	Meaning
// +x	Unary Plus	Convert a value into a number
// -x	Unary Minus	Convert a value into a number and negate it
// ++x	Increment Operator (Prefix)	Add one to the value
// –x	Decrement Operator (Prefix)	Subtract one from the value
// x++	Increment Operator (Postfix)	Add one to the value
// x–	Decrement Operator (Postfix)	Subtract one from the value

// console.log("minuse")

const newVal = "10";

console.log(+newVal); // will convert string ot number

let weight = 90;
weight = --weight + 5;

console.log(weight); // 94

//

// Home » JavaScript Tutorial » JavaScript Comparison Operators

// JavaScript Comparison Operators
// If this JavaScript tutorial saves you hours of work, please whitelist it in your ad blocker 😭 and
// Donate Now
// to support us ❤️ in paying for web hosting and CDN to keep the site running.
// Summary: in this tutorial, you will learn how to use JavaScript comparison operators to compare two values.

// Introduction to JavaScript comparison operators
// To compare two values, you use a comparison operator. The following table shows the comparison operators in JavaScript:

// Operator	Meaning
// <	less than
// >	greater than
// <=	less than or equal to
// >=	greater than or equal to
// ==	equal to
// !=	not equal to




// Compare numbers
// If values are numbers, the comparison operators perform a numeric comparison. For example:


// let a = 10, 
//     b = 20; 

// console.log(a >= b);  // false
// console.log(a == 10); // true


// Compare strings
// If the operands are strings, JavaScript compares the character codes numerically one by one in the string.


// let name1 = 'alice',
//     name2 = 'bob';    

// let result = name1 < name2;
// console.log(result); // true
// console.log(name1 == 'alice'); // true


// Compare a number with a value of another type
// If one value is a number and the other is not,
//  the comparison operator will convert the non-numeric value into a number and compare them numerically. For example:

// console.log(10 < '20'); // true



// Compare null and undefined
// In JavaScript, null equals undefined. It means that the following expression returns true.

// console.log(null == undefined); // true



// ompare NaN with other values
// If either value is NaN, then the equal operator(==) returns false.

// console.log(NaN == 1); // false
// Code language: JavaScript (javascript)
// Even
// console.log(NaN == NaN); // false


// The strict equal and not strict equal operators behave like the equal and 
// not equal operators except that they don’t convert the operand before comparison. See the following example:


// console.log("10" == 10); // true
// console.log("10" === 10); // false



// ///////////////===================== Logical operatores =====================//////////////// //

// The logical operators are important in JavaScript 
// because they allow you to compare variables and do something based on the result of that comparison.

// ! (Logical NOT)
// || (Logical OR)
// && (Logical AND)

// JavaScript uses an exclamation point ! to represent
//  the logical NOT operator. The ! operator can be applied to a single value of any type, not just a Boolean value.

// let eligible = false,
//     required = true;

// console.log(!eligible);
// console.log(!required);


//  The Logical AND operator (&&)

// JavaScript uses the double ampersand (&&) to represent the logical AND operator. The following expression uses the && operator:



// 3) The Logical OR operator (||)
// JavaScript uses the double-pipe || to represent the logical OR operator. You can apply the || operator to two values of any type:



/// =============== Control Flow ============/////////

