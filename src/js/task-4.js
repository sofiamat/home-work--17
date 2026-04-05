//ЗАВДАННЯ 4
//Створити розмітку зі списком елементів. За допомогою JavaScript отримати доступ до першого елемента списку та змінити його вміст на новий текст.

const list = document.querySelector(".list-anime");
// console.log(list);

const firstElement = list.firstElementChild;
// console.log(firstElement);

const firstText = firstElement.firstElementChild;
// console.log(firstText);

firstText.textContent = "Bungo Stray Dogs";
// console.log(firstText);
