// Refactored total cost calculator with optional discount
function calculateTotalCost(price, quantity, taxRate, discount = 0) {
  // Validate numeric and non-negative input
  if (
    isNaN(price) || isNaN(quantity) || isNaN(taxRate) || isNaN(discount) ||
    price < 0 || quantity < 0 || taxRate < 0 || discount < 0
  ) {
    return "Invalid input.";
  }

  // Prevent discount from exceeding subtotal
  const subtotal = price * quantity;
  if (discount > subtotal) {
    return "Invalid input.";
  }

  // Apply discount before tax
  const discountedSubtotal = subtotal - discount;
  const totalCost = discountedSubtotal * (1 + taxRate);

  // Return value formatted to 2 decimal places
  return totalCost.toFixed(2);
}

// Collect input and display result
function calculate() {
  const price = Number(document.getElementById("price").value);
  const quantity = Number(document.getElementById("quantity").value);
  const taxRate = Number(document.getElementById("taxRate").value);
  const discount =
    Number(document.getElementById("discount").value) || 0;

  const result = document.getElementById("result");

  result.textContent =
    calculateTotalCost(price, quantity, taxRate, discount);
}
