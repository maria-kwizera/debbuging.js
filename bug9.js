// Original
let numbers = [1, 2, 3];
console.log(numbers[5].toString());

// Fixed
let numbers = [1, 2, 3];
if (numbers[5] !== undefined) {
  console.log(numbers[5].toString());
} else {
  console.log("Index out of range");
}
// Bug 9: Runtime Error
// Fault: Tried to access numbers[5], but the array only has 3 elements (indexes 0–2).
// This makes numbers[5] undefined, and calling .toString() on undefined causes:
// TypeError: Cannot read properties of undefined.
// Response: Check that the index exists before calling .toString(), or use a valid index.
let numbers = [1, 2, 3];

// Safe fix: validate index before using it
if (numbers[5] !== undefined) {
  console.log(numbers[5].toString());
} else {
  console.log("Index out of range");
}

// Alternative fix: use a valid index
console.log(numbers[2].toString()); // Output: "3"
