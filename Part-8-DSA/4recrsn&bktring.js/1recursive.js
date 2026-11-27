// Recursion is a technique where a function calls itself to solve a smaller version of the same problem.
// =======================================================================
// Example 1: Count Down
function countDown(n) {
  if (n === 0) return;

  console.log(n);
  countDown(n - 1); // Recursive Call
}

countDown(5);

// =======================================================================
// Example 2: Sum of Numbers
function sum(n) {
  if (n === 1) return 1;
  return n + sum(n - 1); // Recursive Call
}

console.log(sum(5));
// =======================================================================
// Example 3: Factorial
function factorial(n) {
  if (n === 0) return 1;

  return n * factorial(n - 1); // Recursive Call
}

console.log(factorial(5));
// =======================================================================