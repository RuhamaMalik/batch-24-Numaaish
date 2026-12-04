// let str = "You've asked the user to give you the name of a city. ";

// console.log(str[0]); // 
// console.log(str[str.length-1]); // 
// console.log(str.length);
// console.log(str.slice(7,12)); // asked
// console.log(str.slice(6)); // 
// console.log(str.slice(-6,-2));



// str.slice(0, 0 + 12)
// let str = `The New Yorker ruhama magazine doesn't allow the phrase "World War II." They say it should
// be "the Second World War." So let's search the following sentence for the banned characters
// and replace them with the phrase that the New Yorker prefers.
// It is startling to think that, even in the darkest depths of World War II, J. R. R. Tolkien was
// writing the trilogy, ruhama which contains, with the weird applicability available only to poetry and
// myth, the essential notion that the good gray wizard can understand the evil magi precisely
// because he is just enough like them to grasp their minds and motives in ways that they cannot
// grasp his.`;

// console.log(str.slice(0,9) +"the Second World War." +  str.slice(22));

// for (let i = 0; i <= str.length - 1; i++) {
//     if (str.slice(i, i + 6).toLowerCase() === 'ruhama') {
//         console.log(str.slice(i+6));

//        document.write(str.slice(0, i) + "-----" + str.slice(i+6));
//     }
// }

// `The New Yorker magazine doesn't allow the phrase "the Second World War. "`
// console.log(str.slice(0, 0+12));



// let str = "You've Batch24 the asked user to give asked  you the name of a city. ";

// console.log(str.indexOf('asked')); // 7 
// console.log(str.lastIndexOf('asked')); // 53 

// let index = str.indexOf("asked");
// if (index !== -1) {
//     console.log(str.slice(0, index) + "don't ask" + str.slice(index + 5));
// }

// let text= "Batch24"
// console.log(text.charAt(text.length-1)); // 4



let str = "You've asked the asked user to give Asked  you the name of a city. ";

// console.log(str.replace("asked", " ----- "));
// console.log(str.replace(/asked/gi, " ----- "));
