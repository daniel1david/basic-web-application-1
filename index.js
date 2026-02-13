const task = document.getElementById("task");
const toDoContainer = document.querySelector(".to-do-container");
const calculatorContainer = document.querySelector(".calculator-container");
const passwordContainer = document.querySelector(".password-container");

task.addEventListener("change", () => {
  switch (task.value) {
    case "select":
      toDoContainer.classList.remove("active");
      calculatorContainer.classList.remove("active");
      passwordContainer.classList.remove("active");
      console.log(`${task.value}`);
      break;
    case "to-do":
      toDoContainer.classList.add("active");
      calculatorContainer.classList.remove("active");
      passwordContainer.classList.remove("active");
      console.log(`${task.value}`);
      break;
    case "calculator":
      calculatorContainer.classList.add("active");
      toDoContainer.classList.remove("active");
      passwordContainer.classList.remove("active");
      console.log(`${task.value}`);
      break;
    case "password-generator":
      passwordContainer.classList.add("active");
      toDoContainer.classList.remove("active");
      calculatorContainer.classList.remove("active");
      console.log(`${task.value}`);
      break;

    default:
      break;
  }
});

// To do List
const addToDo = document.getElementById("addToDo");
addToDo.addEventListener("click", () => {
  const checkBtn = document.createElement("input");
  const newItem = document.createElement("input");
  const removeBtn = document.createElement("button");
  const toDoDiv = document.createElement("div");

  toDoDiv.className = "to-do-item";

  checkBtn.type = "checkbox";
  checkBtn.className = "checkBtn";

  newItem.type = "text";
  newItem.placeholder = "Enter a task";
  newItem.className = "to-do-label incomplete";

  removeBtn.className = "removeItem";
  removeBtn.innerText = "x";
  removeBtn.value = "remove";

  toDoDiv.appendChild(checkBtn);
  toDoDiv.appendChild(newItem);
  toDoDiv.appendChild(removeBtn);
  toDoContainer.insertBefore(toDoDiv, addToDo);
  removeItem = document.querySelectorAll(".removeItem");

});

toDoContainer.addEventListener("click", (event) => {
  const toDoLabel = document.querySelector(".toDoLabel");


  if (event.target.value === "remove") {
    const itemToRemove = event.target.closest('.to-do-item');
    if (itemToRemove) {
      itemToRemove.remove();
      console.log("Item removed");
    }
  }
})

// Calculator
const caluculatorDisplay = document.getElementById("display");
function addToDisplay(input) {
  caluculatorDisplay.value += input;
}

function clearDisplay() {
  caluculatorDisplay.value = "";
}

function calculate() {
  try {
    caluculatorDisplay.value = eval(caluculatorDisplay.value);
  } catch (error) {
    caluculatorDisplay.value = "Error";
  }
}

// Password generator
const passwordDisplay = document.getElementById("passwordDisplay");
const passwordBtn = document.getElementById("passwordBtn");
const message = document.getElementById("message");
const passwordChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv0123456789!@#$%^&*()-_=+./';

function generatePassword() {
  let passwordLength = document.getElementById("passwordLength");
  let length = Number(passwordLength.value);
  let randomPassword = "";

  if (length < 8 || isNaN(length) || length === 0) {
    message.textContent = "Password length must be at least 8";
    passwordDisplay.value = "";
    console.log("DIDN'T make it");
  } else {
    for (i = 0; i < length; i++) {
      randomPassword += passwordChars.charAt(Math.floor(Math.random() * passwordChars.length));
      passwordDisplay.value = randomPassword;
    }
    passwordDisplay.value = randomPassword;
    message.textContent = "";
    console.log("Password:", randomPassword);
  }
}

function clearPassword() {
  passwordDisplay.value = "";
}