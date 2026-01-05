// Original
if (quantity > 1000
  console.log("Valid tonnage");
}

// Fixed
if (quantity > 1000) {
  console.log("Valid tonnage");
}
// Bug 10: Syntax Error
// Fault: The if statement is missing a closing parenthesis before the opening curly brace.
// This causes: SyntaxError: Unexpected token '{'.
// Response: Add the missing ')' to properly close the condition.
if (quantity > 1000) {
  console.log("Valid tonnage");
}
