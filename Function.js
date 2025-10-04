function checkEvenOdd(number) {
  if (number % 2 === 0) {
    return number + " is Even";
  } else {
    return number + " is Odd";
  }
}

// Example usage
console.log(checkEvenOdd(10)); // Output: 10 is Even
console.log(checkEvenOdd(7)); // Output: 7 is Odd
