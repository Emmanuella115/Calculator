// Function to get values from inputs
function getValues() {
  let number1 = Number(document.getElementById("num1").value);
  let number2 = Number(document.getElementById("num2").value);
  return { number1, number2 };
}

// Add function
function add() {
  let values = getValues();
  let result = values.number1 + values.number2;
  document.getElementById("result").textContent = "Result: " + result;
}

// Subtract function
function subtract() {
  let values = getValues();
  let result = values.number1 - values.number2;
  document.getElementById("result").textContent = "Result: " + result;
}

// Multiply function
function multiply() {
  let values = getValues();
  let result = values.number1 * values.number2;
  document.getElementById("result").textContent = "Result: " + result;
}

// Divide function
function divide() {
  let values = getValues();

  if (values.number2 === 0) {
    document.getElementById("result").textContent = "Cannot divide by zero";
  } else {
    let result = values.number1 / values.number2;
    document.getElementById("result").textContent = "Result: " + result;
  }
}
