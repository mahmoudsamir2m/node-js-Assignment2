// 1. Difference between forEach and for...of:
// - forEach is an array method that executes a callback for each element. It does NOT support break or continue.
// - for...of is a loop that can iterate over any iterable (arrays, strings, maps, sets) and supports break/continue.
// Example:
// const arr = [1, 2, 3];
// arr.forEach(num => console.log(num)); // 1 2 3
// for (const num of arr) {
//   if (num === 2) break;
//   console.log(num); // 1
// }

// 2. Hoisting and Temporal Dead Zone (TDZ):
// - Hoisting: JavaScript moves declarations (var, function) to the top of their scope.
// Example:
// console.log(a); // undefined
// var a = 5;

// - TDZ: Variables declared with let/const are in TDZ from the start of the block until declaration. Accessing them throws an error.
// Example:
// console.log(b);
// let b = 10;

// 3. Differences between == and ===:
// - == compares values after type coercion.
// - === compares both value and type (strict equality).
// Example:
// 5 == "5"  // true
// 5 === "5" // false

// 4. How try-catch works and importance in async operations:
// - try block contains code that may throw an error.
// - catch block handles the error, preventing the program from crashing.
// Example:
// try {
//   JSON.parse("invalid json");
// } catch (error) {
//   console.log("Error caught:", error.message);
// }

// // Important in async operations to catch promise rejections:
// async function fetchData() {
//   try {
//     const res = await fetch("invalid_url");
//   } catch (error) {
//     console.log("Fetch failed:", error);
//   }
// }

// 5. Type conversion vs coercion:
// - Conversion: Explicitly changing type using functions.
// Example:
// const num = Number("123"); // conversion from string to number
// - Coercion: JavaScript automatically converts types during operations.
// Example:
// "5" + 1 // "51"  (string concatenation)
// "5" - 1 // 4    (string converted to number)
