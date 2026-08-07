// ==== if ==== //
// The if statement executes block if a condition is true.

if (true) {
    console.log("The condition is true");
}

// The condition can be a value or an expression. Typically, the condition evaluates to a boolean value, which is true or false.
let age = 18
if(age >= 18 ){
    console.log("You are eligible to vote");
}


// ==== if...else ==== //   
// The if statement executes a block if a condition is true. When the condition is false, it does nothing.

// But if you want to execute a statement if the condition is false, you can use an if...else statement.
// if( false  ) {
//   // ...
// } else { 
//   // ...
//   console.log("The condition is false");
// }


// ==== if...else if...else ==== // 
// The if an if…else statements accepts a single condition and executes the if or else block accordingly based on the condition.

// To check multiple conditions and execute the corresponding block if a condition is true, you use the if...else...if statement like this:

// if (condition1) {
//   // ...
// } else if (condition2) {
//   // ...
// } else if (condition3) {
//   //...
// } else {
//   //...
// }

const age1 = 20; 

if (age1 < 13) { 
    console.log("You are a child");
} else if (age1 < 20) {
    console.log("You are a teenager");
} else {
    console.log("You are an adult");
}   


// ===  ternary operator === //
