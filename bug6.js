// Original
function divide(a, b) {
  return a / b;
}

// Fixed
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero not allowed");
  }
  return a / b;
}

// Bug 6: Runtime Error
// Fault: The function divides 'a' by 'b' without checking if 'b' is zero.
// This can cause a crash or return Infinity when b = 0.
// Response: Add error handling to prevent division by zero.
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  return a / b;
}
    if (b === 0) 