// Determine eligibility status
function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed) {
    return "You are eligible for the program.";
  } 
  if (age > 18 && !isEmployed) {
    return "You are conditionally eligible for the program.";
  }
  return "You are not eligible for the program.";
}

// Collect input and display eligibility result
function check() {
  const age = Number(document.getElementById("age").value);
  const employed = document.getElementById("employed").checked;
  const message = document.getElementById("message");

  message.textContent = checkEligibility(age, employed);
}