// Capitalize first letter of a string
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// Format name as "Last, First"
function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) {
    return "Invalid name input.";
  }
  return `${capitalize(lastName)}, ${capitalize(firstName)}`;
}
// Collect input and display formatted name
function handleFormat() {
  const first = document.getElementById("firstName").value.trim();
  const last = document.getElementById("lastName").value.trim();
  const output = document.getElementById("output");

  output.textContent = formatFullName(first, last);
}
