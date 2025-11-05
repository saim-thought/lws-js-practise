'use strict';

/*
 * Lodo Project
*/

// function myFunction(min, max) {
//   return Math.floor(Math.random() * (max - min + 1) + min);
// }

// console.log(myFunction(1, 6));


/*
 * Alphavately Student's Name Shajano
*/

// const students = ['Tanjim', 'Saim', 'Sakib', 'Alvin'];

// console.log(students.sort());

/*
 * Serially Roll Number Shajano
*/

// const rollNumbers = [26, 10, 31, 75, 42];

// console.log(rollNumbers.sort(function (a, b) {
//   return a - b
// }));

/*
 * Finding a Leap Year
*/

// function findLeapYear(year) {
//   if ((year % 400 === 0) || (year % 4) && (year !== 100)) {
//     console.log(`${year} is a leap year`)
//   } else {
//     console.log(`${year} is not a leap year`)
//   }
// }

// findLeapYear(2024);


/*
 * Counting The Numbers of Vowels
*/

const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];

function myFunction(sentence) {
  let count = 0;
  let letters = Array.from(sentence);

  letters.forEach(
    function (value) {
      if (vowels.includes(value)) {
        count++
      }
    }
  )
  return count;
}

// console.log(myFunction('I lOve Bangladesh'));
// console.log(myFunction('My Name Is Saim Alam'));
// console.log(myFunction('My Other Name Alvin Zaman'));
// console.log(myFunction('Shy lynx fly'));


/*
 * Detecting Duplicate Numbers
*/

const numbers = [1, 4, 4, 6, 7, 8, 9, 10, 6, 1];

const duplicate = numbers.filter(
  function (value, index, array) {
    return array.indexOf(value) !== index
  }
)

const dupSort = duplicate.sort(
  function (a, b) {
    return a - b
  }
)

console.log(dupSort);

/*
 * Detecting Unique Numbers 
*/

const uniques = numbers.filter(
  function (value, index, array) {
    return array.indexOf(value) === index
  }
)

console.log(uniques);