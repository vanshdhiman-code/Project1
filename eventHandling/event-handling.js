function hover() {
  alert("good boi");
}
function Click() {
  alert("you clicked once");
}
function dblClick() {
  alert("you clicked twice");
}
let btn = document.querySelector(".calculatorButton");
const calculator = document.querySelector(".calculator");
function calcButton() {
  if (
    document.querySelector(".calculatorButton").innerHTML ===
    `Click to open calculator`
  ) {
    document.querySelector(".calculatorButton").innerHTML =
      `Click to close calculator`;
    calculator.innerHTML = "🚧Under construction🚧";
  } else if (
    document.querySelector(".calculatorButton").innerHTML ===
    "Click to close calculator"
  ) {
    document.querySelector(".calculatorButton").innerHTML =
      `Click to open calculator`;
    calculator.innerHTML = "";
  }
  document
    .querySelector(".calculatorButton")
    .classList.toggle("calculatorButtonActive");
}
btn.addEventListener("click", calcButton);
