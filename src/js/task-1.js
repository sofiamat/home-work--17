//ЗАВДАННЯ 1
//Створити розмітку з кнопкою та текстовим полем. За допомогою JavaScript отримати доступ до кнопки та текстового поля за їх ідентифікаторами та змінити текст на кнопці на значення текстового поля.

const text = document.querySelector("#text-task-1");
// console.log(text);

const button = document.querySelector("#button-task-1");
// console.log(button);

//............................
// 1 спосіб
// button.textContent = text.textContent;

//............................
// 2 спосіб
let isButtonTextChanged = false;

button.addEventListener("click", () => {
  if (!isButtonTextChanged) {
    button.textContent = text.textContent;
    isButtonTextChanged = true;
    // button.textContent = "hide the password";
  } else {
    button.textContent = "u can click me";
    isButtonTextChanged = false;
    // button.textContent = "show the password";
  }
});
