// Non-strict example
x = 10;
console.log(x); 

function test() {
  y = 20; 
}
test();
console.log(y);


// Strict-mode example
'use strict';

x = 10;
console.log(x);

function test() {
  y = 20; 
}
test();
console.log(y);


// a) In non-strict mode:
// - JavaScript automatically creates global variables
//   when you forget to use let, var, or const.
// - x becomes a global variable.
// - y also becomes a global variable even though it was
//   created inside a function.
// - No error is thrown (this can be dangerous).


// b) In strict mode:
// - JavaScript does NOT allow undeclared variables.
// - x causes a ReferenceError immediately.
// - y also causes a ReferenceError inside the function.
// - The code stops running as soon as the error happens.


// c) Why modern developers prefer strict mode:

// 1. Prevents bugs:
//    - Stops accidental global variables.

// 2. Makes code safer:
//    - Forces proper variable declarations.

// 3. Easier debugging:
//    - Errors appear immediately instead of silently failing.

// 4. Better for large projects:
//    - Keeps code predictable and maintainable.

// 5. Standard in modern JavaScript:
//    - Used by default in ES modules and frameworks.
