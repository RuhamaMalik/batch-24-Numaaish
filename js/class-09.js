// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }


// for (let i = 1; i <= 100; i++) {
//     if(i % 2 === 0){
//           console.log(`Even: ${i}`);
//     }
// }


// for (let i = 1; i <= 10; i = i+2) {
//     console.log(i);
// }


// for (let i = 1; i < 11; i++) {
//     console.log(i);
// }


// for(let i = 10;   i >= 1;  i--){
// console.log(i);
// }

// for(let i = 1; i <= 10; i++){
// console.log('Hello ' + i);
// }


// let cities = ['Karachi', 'Peshawar', 'Islamabad', 'Lahore', 'Abbottabad', 'Quetta'];

// for (let i = 0; i <= cities.length - 1; i++) {
//     console.log( "My city: " +  cities[i]);
// }



// let cities = ['Karachi', 'Peshawar', 'Islamabad', 'Lahore', 'Abbottabad'];
// let userCity = prompt("Enter your city name!");
// let isFound = false;

// for (let i = 0; i <= cities.length - 1; i++) {
//     if (userCity.toLowerCase() === cities[i].toLowerCase()) {
//         isFound = true;
//         console.log("Order placed!");
//         break;
//     } 
// }





// // if(isFound === false){
// if(!isFound){
// console.log("Service not avaailbale");
// }



// console.log(!true);

let arr = [["a", "b", "c"], [1, 2, 3, 4, 5], ["x", "y", "z"]];

// console.log(arr[1][0]);


//           1
for (let i = 0; i <= arr.length - 1; i++) {

    console.log(arr[i]); // [1, 2, 3, 4, 5]

    //           2
    for (let j = 0; j <= arr[i].length - 1; j++) {
      console.log(arr[i][j]); // arr[1][1]    ----- 2
    }



} 





