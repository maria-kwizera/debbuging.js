// Original
function calculateArea(width, height) {
  return width * height;
}
// Bug 1: Syntax Error
// Fault: The function definition is missing a closing parenthesis
// after 'height' in the parameter list.
// This causes: SyntaxError: Unexpected token '{'.
// Response: Add the missing ')' before the opening curly brace.

function calculateArea(width, height) 
{
  return width * height;
}
// Original
function celsiusToFahrenheit(celsius) {
  return celsius * 9/5 + 32; 
}

