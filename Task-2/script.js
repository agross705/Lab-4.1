// Calculate total cost including tax
function calculateTotalCost(price, quantity, taxRate) {
  // Validate numeric and non-negative input
  if (
    isNaN(price) || isNaN(quantity) || isNaN(taxRate) ||
    price < 0 || quantity < 0 || taxRate < 0
  ) {
    return "Invalid input.";
  }

  // Required formula
  const totalCost = (price * quantity) * (1 + taxRate);

  // Return value formatted to 2 decimal places
  return totalCost.toFixed(2);
}

// Collect input and display result
function calculate() {
  const price = Number(document.getElementById("price").value);
  const quantity = Number(document.getElementById("quantity").value);
  const taxRate = Number(document.getElementById("taxRate").value);
  const result = document.getElementById("result");

  result.textContent = calculateTotalCost(price, quantity, taxRate);
}
