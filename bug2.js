// Original
function celsiusToFahrenheit(celsius) {
  return celsius * 9/5 - 32; 
}

// Fixed
function celsiusToFahrenheit(celsius) {
  return celsius * 9/5 + 32;
}
// Original
function calculateArea(width, height {
  return width * height;
}

// Fixed
function calculateArea(width, height) {
  return width * height;
}

// Response: Missing closing parenthesis in function parameters.
// Bug: Missing closing parenthesis after 'height'
// This caused a SyntaxError: Unexpected token '{'
// Fix: Add ')' before the opening curly brace
function calculateArea(width, height) {
  return width * height;
}
// Bug 2: Logical Error
// Fault: Used subtraction (- 32) instead of addition (+ 32).
// This makes the conversion formula incorrect and gives wrong results.
// Fix: Replace '-' with '+' so the formula is (celsius * 9/5 + 32).
function celsiusToFahrenheit(celsius) {
  return celsius * 9/5 + 32;
}
