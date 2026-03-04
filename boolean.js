// The JavaScript boolean primitive type has two literal values: true and false.
let completed = true;
let running = false;


// JavaScript allows the values of other types to be cast to boolean values. 
// To cast a non-Boolean value to a boolean value, you use the built-in Boolean() function.

let error = 'An error occurred';
let hasError = Boolean(error);

console.log(hasError);


// output

///true