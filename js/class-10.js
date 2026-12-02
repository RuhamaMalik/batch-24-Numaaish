// let users = ["Anooshy", "Amna", "Areesha", "Rida", "Dua", "Anshara", "Shajiha"];
// let foods = ["Burger", "Pasta", "Biryani", "Haleem", "Gulab Jamun"];


// for (let i = 0; i <= users.length - 1; i++) {
//     // document.write(`<h1>${users[i]}</h1>`);

//     for(let j=0; j <= foods.length - 1; j++){
//     document.write(`<li><b>${users[i]}</b>  -   ${foods[j]}</li>`);
//     }
// }


// /////////////////// forward counting
// let start = +prompt('Enter start Number');
// let end = +prompt('Enter end Number');

// for (let i = start; i <= end; i += 10) {
//     for (let j = i; j <= i + 9; j++) {
//         document.write(j + " ");
//     }
//     document.write("<br>")
// }


/////////////////// backward counting
// let start = +prompt('Enter start Number');
// let end = +prompt('Enter end Number');

// if (start > end) {
//     for (let i = start; i >= end; i -= 10) {
//         for (let j = i; j >= i - 9; j--) {
//             document.write(j + " ");
//         }
//         document.write("<br>");
//     }
// } else {
//     alert("Invalid Input");
// }



/////////////////// table

// let start = +prompt('Enter start Number'); // 1
// let end = +prompt('Enter end Number'); // 10
// let num = +prompt('Enter Number'); // 5

// for (let i = start; i <= end; i++) {
//     document.write(`${num} x ${i} = ${num * i} <br>`)
// }

// document.write(`2 x 1 = 2 <br>`)
// document.write(`2 x 2 = 4 <br>`)

// /////////////////// find max number

// let numbers = [45, 28, 999, 60, 108, 7, 82, 2, 8, 77874]; // 108
// let maxNum = numbers[0]; // 108
// for (let i = 0; i <= numbers.length - 1; i++) {
//     if (numbers[i] > maxNum) {
//         maxNum = numbers[i];
//     }
// }


// console.log(maxNum);




/////////////////// find min number

// let numbers = [45, 28, 999, 60, 108, 7, 82, 2, 8, 0,77874]; // 108
// let minNum = numbers[0]; // 108
// for (let i = 0; i <= numbers.length - 1; i++) {
//     if (numbers[i] < minNum) {
//         minNum = numbers[i];
//     }
// }


// console.log(minNum);