// let fruits = ['apple', 'mango', 'banana', 'lychee', 'grapes'];

// fruits[2] = "tomato";
// fruits[3] = "strawberry"; // update

// fruits[5]="cherry";
// fruits[8] = "avacado"; //// add


// fruits.length = 0; /// []
// fruits = [];

// let fruits =[];
// fruits[0] = 'apple';
// console.log(fruits);



// let nestedArr = [
//     "egg",
//     "potato",
//     ['banana', 'mango', ["green apple", "red apple", "golden apple"],"orange"],
//     "bread"];

// console.log(nestedArr[2][1]); // mango
// console.log(nestedArr[2].length); // 3 
// console.log(nestedArr[2][3]); //  orange
// console.log(nestedArr[2][3]); //  orange
// console.log(nestedArr[2][2][1]); //  red apple


//////////////////////// METHODS

//// push ---------- add last
//// pop ----------- remove last
//// unshift ------- add start
//// shift --------- remove start
//// slice
//// splice

// let fruits = ['apple', 'mango', 'banana', 'lychee', 'grapes'];

// fruits.push("lychee", "dragon fruit","peach");
// let removeEle = fruits.pop();
// fruits.pop();
// console.log(removeEle);


// fruits.unshift("lychee", "dragon fruit","peach");

// console.log(fruits.shift()); 
// fruits.shift();
// fruits.shift();
// console.log(fruits);


// let x = 5;
// let y = x;

// y=10;

// console.log(x);




let original = [
    "egg",
    "potato",
    ['banana', 'mango', ["green apple", "red apple", "golden apple"], "orange"],
    "bread"];

    // let copy = original;
    let copy = original.slice();

    // original[1] = "update";
    copy[1] = "update";

    console.log(original);
    console.log(copy);
    

    ////////////////////// slice --- shallow copy
