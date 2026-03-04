// In JavaScript, an array is an ordered list of 
// values. Each value is called an element specified by an index:

let scores = new Array();

let scoreas = new Array(9, 10, 8, 7, 6);

console.log(scoreas); // []



// push method adds a new element to the end of an array:
scoreas.push(11);

// removes the last element of an array and returns it
scoreas.pop(); 

// unshift method adds a new element to the beginning of an array:
scoreas.unshift(11);

//shift method removes the first element of an array and returns it
scoreas.shift();

//indexOf method returns the index of the first occurrence of a specified value in an array, or -1 if it is not found:
console.log(scoreas.indexOf(8)); // 2

// isArray method checks if a value is an array:
console.log(Array.isArray(scoreas)); // true



