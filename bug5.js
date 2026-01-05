// Original
function findMax(a, b) {
  if (a > b) {
    return b;
  }
  return a;
}

// Fixed
function findMax(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}
// Bug 5: Logical Error
// Fault: The function returns 'b' when 'a' is greater,
// and returns 'a' when 'b' is greater. This is reversed logic.
// Response: Correct the return values so the function always returns the larger number.
function findMax(a, b) {
  if (a > b) {
    return a; // ✅ return 'a' when it's greater
  }
  return b;   // ✅ return 'b' when it's greater
}

