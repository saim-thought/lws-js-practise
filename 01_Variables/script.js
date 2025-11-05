// 'use strict';

let tsG = 'Apple, Banana, Berry';
tsG.slice(7, 13);

let fruits = [
  'Apple, Banana, Berry',
  'Mango', 'Lichi',
]

// console.log(fruits[0].slice(15, 20));
// console.log(fruits.slice(1, 3));



// Test

// let colors = ['Red', 'Blue', 'Green', 'Yellow', 'Purple'];

// console.log(colors.slice(2, 4));
// console.log(colors.slice(1,4));


let animals = ['Cat', 'Dog', 'Rabbit', 'Horse', 'Elephant'];

// console.log(animals.slice(1, 4));
// console.log(animals.slice(3, 5));


// let fruitsNew = 'Apple, Banana, Berry';
// console.log(fruitsNew.slice(7));
// console.log(fruitsNew.slice(-13));

// let txt = 'The Quick Quick Brown Fox Jumps Over The Lazy Sheep';

// console.log(txt.indexOf('Quick', 10));

// let txt = "Hello world!, I'm Anime Fan";

// console.log(txt.includes('Anime'));
// console.log(txt.includes('world', 12));


// let txt = "Hello world, I'm Anime Fan";
// console.log(txt.startsWith('world', 6));

// let txt2 = "Hello world, I'm Anime Fan";
// console.log(txt2.endsWith('world', 11));

const person = ['Alvin', 'Zaman', 18];

// console.log(person.length);

// const fruitsNew = ['Mango', 'Berry', 'Banana', 'Orange', 'Grapes'];

// fruitsNew[5] = 'Pineapple';
// fruitsNew[6] = 'Nashpati';
// fruitsNew[7] = 'Straberry';

// console.log(fruitsNew[fruitsNew.length - 1]);


// for (let i = 0; i < fruitsNew.length; i++){
//   console.log(i);
//   console.log(fruitsNew[i]);
// }

// function myFunction(value) {
//   console.log(value);
// }

// fruitsNew.forEach(myFunction);

// const num = [1, 2, 3];

// console.log(num instanceof Array);
// console.log(num instanceof Object);
// const ok = { name: 'Alvin', age: 19 };
// console.log(ok instanceof Array);
// console.log(ok instanceof Object);

// const fruits1 = ['Mango, Apple, Orenge'];
// fruits.push('Straberry');
// console.log(fruits);
// console.log(fruits.length);


// const numbers = [54, 26, 78, 13, 5, 64, 1];

// numbers.sort(function (a, b) {
//   return (a - b);
// });

// console.log(numbers);

// Calling Highest Number
// function maxNum(arr) {
//   return Math.max.apply(null, arr)
// }

// Calling Minimum Number
// function minNum(arr) {
//   return Math.min.apply(null, arr)
// }

// console.log(maxNum(numbers));
// console.log(minNum(numbers));



// const cars = [
//   { name: 'Volvo', year:2016},
//   { name: 'Saab', year: 2001},
//   { name: 'BMW', year: 2010},
// ]

// function compareYears(a, b) {
//   return a.year - b.year
// }

// console.log(cars.sort(compareYears));

/*
 * Allign Based On Numbers
*/

// const cars = [
//   ['Volvo', 2016],
//   ['Saab', 2001],
//   ['BMW', 2010],
// ]

// console.log(cars.sort((a, b) => a[1] - b[1]));

/*
 * Allign Based On Letter's
*/

// const car = [
//   { name: 'Volvo', year:2016},
//   { name: 'Saab', year: 2001},
//   { name: 'BMW', year: 2010},
// ]

// console.log(car.sort(function (a, b) {
//   let x = a.name.toLowerCase();
//   let y = b.name.toLowerCase();
//   if (x < y) {
//     return -1
//   } else if (x > y) {
//     return 1
//   } else {
//     return 0
//   }
// }));

// const numbers = [45, 15, 4, 25];
// const newNum = [45, 68, 15, 4, 25];
// const newNum2 = [45, 9, 15, 4, 25];

// function myFunction(value) {
//   return value * 2;
// }

// const newArr = newNum.map(myFunction);
// console.log(newArr);

// function myFunc(value) {
//   return value > 10;
// }

// const newWay = newNum2.filter(myFunc);
// console.log(newWay);

// function myFunction(total, value, index, array) {
//   return total + value;
//   // return total + (value * value);
// }

// const reNu = numbers.reduce(myFunction);

// console.log(reNu);

// const numbers = [45, 15, 4, 25];

// function myFunction(value, index, array) {
//   return value > 1;
// }

// const reNu = numbers.every(myFunction);

// console.log(reNu);

// function myFunction(value, index, array) {
//   return value > 180;
// }

// const reNu = numbers.some(myFunction);

// console.log(reNu);


const fruitsNew = ['Mango', 'Berry', 'Banana', 'Orange', 'Grapes'];


// console.log(fruitsNew.indexOf('Banana'));

// const fruitNew = ['Mango', 'Berry', 'Banana', 'Orange', 'Grapes', 'Banana'];

// console.log(fruitNew.lastIndexOf('Banana'));

// console.log(fruitsNew.includes('Apple'));
// console.log(fruitsNew.includes('Orange'));

const numbers = [45, 15, 4, 25];

// function newFunction(value, index, array) {
//   return value > 18;
//   // return value < 45;
// }

// console.log(numbers.find(newFunction));
// console.log(numbers.findIndex(newFunction));

// console.log(Array.from('ABCDEFG'));

// const a = new Date();
// const a = new Date(2024, 10, 23, 12, 52, 10, 12);

// To print 1905
// const a = new Date(05, 10, 12);
// const a = new Date(-24, 10, 12);

// To print 1805
// const a = new Date(1805, 10, 12);

// Using String
// const a = new Date('November 13, 2132, 11:25:05');

// console.log(a);

// To print mounth according to index numbers
// const a = new Date();

// const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// console.log(months[a.getMonth()]);
// console.log(a.getMonth());


// const e = new Date();
// e.setDate(e.getDate() + 50);
// console.log(e);

// let today = new Date();
// let someDay = new Date();
// someDay.setFullYear(2200, 11, 5);

// if (today > someDay) {
//   console.log(today);
// } else {
//   console.log(someDay);
// }

/*
 * JavaScript Math
*/

// console.log(Math.PI);

// console.log(Math.floor(Math.random() * 10) + 1);
// console.log(Math.floor(Math.random() * 11));


/*
 * JavaScript Comparisons
*/

// let age = 17;

// if(age >= 18){
//   console.log('Youre adult!')
// } else {
//   console.log('Youre not adult')
// }

/*
 ? ShortCut Way
 * Alternative of 'if' & 'else'
*/


// let voterSelection = (age >= 18 ? 'Youre adult to vote' : 'Youre not enough to vote');

// console.log(voterSelection);

// console.log(age >= 18 ? 'Youre adult to vote' : 'Youre not adult to vote');

// console.log(age >= 18 ? (age < 30) ? 'Youre adult' : 'Youre Old' : 'Youre young!');

// console.log(age >= 18 ? 'Youre adult' : 'Youre young!');

// let age = '19';

// age = Number(age);

// if (isNaN(age)) {
//   console.log('Not a number')
// } else {
//   console.log(age < 18 ? 'Youre young' : 'Youre adult')
// }

// let names = 35;

// console.log(names == 'sakib' ? "I'm sakib" : "I don't know you!");



let age = 18;

// console.time("Execution Time");
if (age < 18) {
  console.log('Youre young!')
} else if (age == 18) {
  console.log('Youre matured!')
} else if (age > 18 && age < 30) {
  console.log('Youre adult!')
} else {
  console.log('Youre old!')
}
// console.timeEnd("Execution Time");

// console.log('-------------');

// console.time("Execution Time");
switch (true) {
  case (age < 18):
    console.log('Youre young');
    break;
  case (age == 18):
    console.log('Youre mature');
    break;
  case (age > 18 && age < 30):
    console.log('Youre adult');
    break;
  default:
    console.log('Age is unknown');
}
// console.timeEnd("Execution Time");

let letters = ['A', 'B', 'C', 'D', 'E'];

for (let i = 0; i < letters.length; i++){
  console.log(letters[i]);
}