// // Условие
// if (20 === 20) {
//     console.log('20 равно 20');
// }else {
//     console.log('20 не равно 20');
// }

// // Тернарный оператор
// console.log(20 === 20 ? "Двадцать равно двадцать" : "Двадцать не равно двадцать");

// // Свитч кейс
// const num = prompt('Введите вашу роль');

// switch (num) {
//     case "admin":
//         console.log('Вы вошли как администратор😘');       
//         break;
//     case "manager":
//         console.log('Вы вошли как менеджер💕');
//         break;
//     default:
//         console.log('Вы вошли как пользователь🥲');
// };

// Цикл (for)
// for (let i = 0; i < 100; i++) {
//     console.log("Здарова Мусака!");
//     console.log(i);
// }


// // Цикл (while)
// let o = 0;
// while (o < 100) {
//     console.log("Здарова Мусака!");
//     console.log(o);
//     o = o+3;
// }
// // Циклы работают только в состоянии True


// const count = +prompt('Введите число');
// prompt всегда возвращает строку
// for (let i = 1; i <= count; i++) {
//     document.write(`<span style="display: block"> 
//         Здравствуйте, Мусака
//         <b>${i}</b>
//         </span>`);
// };


// let o = 1;
// while (o <= count) {
//     document.write(`<span style="display: block"> 
//         Здравствуйте, Мусака
//         <b>${o}</b>
//         </span>`);
//     o++;
// };

// let p = 4;
// do {
//     document.write(`<span style="display: block"> 
//         Здравствуйте, Мусака
//         <b>${p}</b>
//         </span>`);
//     p++;
// } while (p < 3);
// // do wile - цикл выполнится хотя бы один раз

for (let i = 2; i <= 20; i++) {
    for (let j = 2; j <= 20; j++) {
        document.write(`
                <div class="item">
                    ${i} * ${j} = ${i * j}
                </div>
        `);
    }
}