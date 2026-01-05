// Original
function isAdult(age) {
  return age > 18;
}

// Fixed
function isAdult(age) {
  return age >= 18;
}

// Response: Should allow age 18 as valid.
function isAdult(age) {
  return age >= 18; // ✅ includes age 18 as adult
}
// Bug 8: Logical Error
// Fault: The function checks if age > 18,
// which excludes people who are exactly 18 years old.
// Response: Use >= 18 so that age 18 is considered an adult.
function isAdult(age) {
  return age >= 18;
}function isAdult(age) {
  return age >= 18;