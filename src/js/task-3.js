//ЗАВДАННЯ 3
// Створити розмітку з посиланням та зображенням. За допомогою JavaScript отримати доступ до посилання та змінити значення атрибута "href" на нову URL-адресу. Також отримати доступ до зображення та додати новий атрибут "alt" з описом зображення.

const link = document.querySelector(".link-task-3");
// console.log(link);

link.href = "https://en.wikipedia.org/wiki/Volleyball";
// console.log(link);

//............................................

const photo = document.querySelector(".photo-task-3");
// console.log(photo);

photo.alt = "this is a ball of volleyball";
// console.log(photo);
