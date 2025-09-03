// var a = Boolean("");
// var b = Boolean("20");

// var a = prompt("enter num")

// let b = (a % 2 == 0) ? "even" : "odd";
// console.log(b)

// console.log(Number(a) + Number(b));


// var grade = "c";
// var marks = 75;

// if (grade === "b" || grade === "a" && marks >= 75) {

//     console.log("elible")
// }

// if (!(grade === "b" || grade === "a" && marks >= 75)) {
//     console.log("not elible")
// }

// debugger
// var age = 59

// if (age < 13) {
//     console.log("child")
// }

// else if (ag >= 13 && age <= 19) {
//     console.log("teenage")
// } else {
//     console.log("adult")
// }

var age = 12;

var res = age < 12 ? "child" : age <= 13 && age >= 13 ? "teen" : age < 19 ? "adult" : "enter valid";

console.log(res)