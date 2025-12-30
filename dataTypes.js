// JavaScript has the primitive data types:
// null
// undefined
// boolean
// number
// string
// symbol – available from ES2015
// bigint – available from ES2020


// complex type is object 


// JavaScript is a dynamically typed language, meaning that a variable isn’t associated with a specific type


let counter = 120; // counter is a number
counter = false;   // counter is now a boolean
counter = "foo";   // counter is now a string


let countern = 120;
console.log(typeof(countern)); // "number"

countern = false; 
console.log(typeof(countern)); // "boolean"

countern = "Hi";
console.log(typeof(countern)); // "string"


// The null type
// The null type is the second primitive data type that also has only one value null

let obj = null;
console.log(typeof obj); // object


// NaN
// NaN stands for Not a Number.

// console.log('a'/2); // NaN;

// The NaN does not equal any value, including itself.

 console.log(NaN/2); // NaN
console.log(NaN == NaN); // false



// The symbol type

// the symbol type does not have a literal form.
let s1 = Symbol();

console.log(Symbol() == Symbol()); // false


// The bigint type

// The bigint type represents the whole numbers that are larger than 2^53 – 1

let pageView = 9007199254740991n;
console.log(typeof(pageView)); // 'bigint'


// The object type

// In JavaScript, an object is a collection of properties, where each property is defined as a key-value pair.

let emptyObject = {};

let person = {
    firstName: 'John',
    lastName: 'Doe'
};


let contact = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '(408)-555-9999',
    address: {
        building: '4000',
        street: 'North 1st street',
        city: 'San Jose',
        state: 'CA',
        country: 'USA'
    }
}

console.log(contact.firstName);
console.log(contact.lastName);