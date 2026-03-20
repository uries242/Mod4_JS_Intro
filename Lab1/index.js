// Task 1: Flexible String Manipulation with Function
function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) {
    return "Invalid name input";
  }

  const fnCap = firstName[0].toUpperCase();
  const fnRest = firstName.slice(1);
  const formattedFn = `${fnCap}${fnRest}`;

  const lnCap = lastName[0].toUpperCase();
  const lnRest = lastName.slice(1);
  const formattedLn = `${lnCap}${lnRest}`;

  return `${formattedLn}, ${formattedFn}`;
}

// Function Call
const nameFormatted = formatFullName("lateyko","adderley");
console.log(nameFormatted);



// Task 2: Mathematical Operations with Multiple Parameters
function calculateTotalCost(price, quantity, taxRate) {
  if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
    return "Invalid input.";
  } else {
    let totalCost = price * quantity * (1 + taxRate);
    return totalCost;
  }
}

//  Function Call
let testResult = calculateTotalCost("kj", 4, 0.3);
console.log(gtestResultg);



// Task 3: Functions with Conditional Logic
function checkEligibility(age, isEmployed) {
  if (age <= 18) {
    return "not eligible";
  } else if (age >= 18 && isEmployed) {
    return "eligible";
  } else {
    return "conditionally eligible";
  }
}


// Task 4: Refactoring for Reusability
function calculateTotalCost(price, quantity, taxRate, discount = 0) {
  if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
    return "Invalid input.";
  }

  let subtotal = price * quantity;
  let discountedSubtotal = subtotal - discount;
  let totalCost = discountedSubtotal * (1 + taxRate);

  return totalCost;
}
