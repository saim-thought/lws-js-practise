'use strict';

/*
 * Printing Natural Numbers
*/

for (let i = 1; i <= 5; i++){
  // console.log(i);
}

/*
 * Printing Even Numbers
*/

for (let i = 2; i <= 10; i += 2){
  // console.log(i);
}

/*
 * Printing Odd Numbers
*/

for (let i = 1; i <= 15; i += 2){
  // console.log(i);
}

/*
 * 1 to 100 = ? Calculation
*/

// let sum = 0;
// for (let i = 1; i <= 100; i++){
//   sum = sum + i;
// }
// console.log(`This sum of 1 to 100 is : ${sum}`);

/*
 * (1-30) 3 er Multiple
*/

// let product = 1;
// for (let i = 1; i <= 30; i++){
//   if (i % 3 === 0) {
//     product = product * i;
//   }
// }

// console.log(product);

/*
 * 10 to 1 Reverse Print
*/

// let product = 10;
// for (let i = 10; i > 0; i--){
//   product = product - 1;
//   console.log(i);
// }

for (let i = 10; i > 0; i--){
  // console.log(i);
}

// Printing 20 to 11 reverse
for (let i = 20; i >= 11; i--){
  // console.log(i);
}

/*
 * Factorial Number Collection
 ? Note how to do it 👇
 todo: let me explain you now so the n is the value that i can decide or we can say the user decides and for i it's job is to continue the loop. whenever the loop about to run it cheaks that if the value of i is less then or equal to N. and we know that i is in a way representing the loop or from where the loop starts so it can continue running infinite like 1,2,3,...Infinite. but as we given it a condition that it have to less then or equal to the N value it will stop running if the value of i becomes bigger then N. and at last i++ incriments the value.
*/

// let N = parseInt(prompt('Enter a number'));

// let product = 1;

// for (let i = 1; i <= N; i++){
//   product = product * i;
// }

// console.log("The factorial of " + N + " is: " + product);

/*
 * Printing Odd Numbers  1 to 25 Plusing them = ?
*/

let N = 25;
let sum = 0;
for (let i = 1; i <= N; i += 2){
  sum = sum + i;
}
// console.log(`The Sum of 1 to ${N} is: ${ sum }`);


/*
 ? Making a for loop to print '*' in a row taking the input from the user
*/

/*
 * Hard Way
*/

// function printInput(n) {
//   for (let i = 1; i <= n; i++){
//     let starts = '*'.repeat(i);
//     for (let j = 1; j <= i; j++){
//       starts = starts + '*';
//     }
//     console.log(starts);
//   }
// }

/*
 ? Easy way
*/

function printInput(n) {
  for (let i = 1; i <= n; i++){
    let starts = '*'.repeat(i);
    console.log(starts);
  }
}

// let n = parseInt(prompt('Input a number'));
// let n = 5;
// printInput(n);

/*
 ? Self work
*/

let cars = ['BMW', 'Saab', 'Purche', 'Ferari'];
cars.push('Landcruser') ;

for (let i = 0; i < cars.length; i++){
  // console.log(cars[i]);
}


/*
 ? Reversing the String
*/

function reversingFunc(input) {
  input = String(input);
  let reverseStr = '';
  for (let i = input.length - 1; i >= 0; i--){
    reverseStr = reverseStr + input[i];
  }
  return reverseStr;
}

let string = 'hello';
// let string = prompt('Input any text');
// console.log(reversingFunc(string));


/*
 * Multiplication (Namota kind of like)
*/

function userInput(n) {
  for (let i = 1; i <= 10; i++){
    let result = n * i;
    console.log(`${n} x ${i} = ${result}`)
  }
}

// let n = 8;
// let n = parseInt(prompt('Enter your number'));
// userInput(n);


/*
 ? Factorial Result
*/

// let n = 5;
// let n = parseInt(prompt('Input a number'));

// let result = 1;
// for (let i = 1; i <= n; i++){
//   result = result * i;
// }

// console.log(result);


/*
 * Fibonacci Results
 todo: how it worked 👇
 ? let me explain to you what i understood from here : so basically we need an user input as n where the user will input a number as how many fibonucci number he wants. as we know febunucci numbers need 2 values to operate so we took a,b. then we started the loop and we took a variable as i and told him his starting point 1. and the condition that i should always be less then n. and icremented i++. and here is the main part of the work we printed a at first. then we completed the work of a + b and store it in a variable. and as we write a = b i think that means we are replacing the values of a witch was printed with the values of b. and at last we wrote that b is equal to next that might be means we are replacing the values of b with the next variable who is holding the answer.
*/

// let n = prompt(parseInt('Input a number'));
// let n = 6;
// let a = 0; let b = 1;

// for (let i = 0; i < n; i++){
//   // console.log(a);
//   let result = a + b;
//   a = b;
//   b = result;
// }


/*
 * Counting vowels
 ? for later
*/

// let vowels = ['A', 'E', 'I', 'O', 'U', 'a', 'e', 'i', 'o', 'u'];

// let input = 'programming';
// input.toLowerCase();
// let vowelCount = 0;

// for (let i = 0; i < vowelCount.length; i++){
//   let result = vowels[i] + vowelCount;
//   vowelCount++;
//   console.log(result);
// }


/*
 * Number pyramid
 ? Explanation 👇
 ? Note : The outer loop ends when i > n. The second loop ends when j > i. The third loop ends when k < 1.
 todo: At first to complete our task we have took a function and apply the loop lets call it the outer loop so his job is to generate the rows according to the users input. to align the numbers in pyramid shape we took a variable named it as spaces and applied the repeat method and given it a condition (n - i). so if the user input 'n' as 4 the 'i' will -1 it in the first iteration and the amount of spaces that will be applied in the first iterated output will be 3. and eventually the second time (4 - 2) = 2 and it will continue to do so until the result of (n - 1) = 0. now focus on the second loop its job is to generate the numbers. to store the generated numbers we took a variable named as increase. in the second loop we took another variable named as j. j will start its iteration from 1 and it have to be less then or equal to i and that's the condition. (Note: i is the iteration for the how many times the loop running, like we said i is less then or equal to n the same will be j toward i. as example if we input n as 4, i will iterate 4 times and so will j. so if i run for 4 times like i = 1, i = 2, i = 3, i = 4 it will be same for j = 1, j = 2, j = 3, j = 4). so when the second loop will start to run j will be storing the results in increase variable like a pile of data. as we wrote that increase = increase + j. its output will be like j = 1: increase = increase + 1 = 1; j = 2: increase = increase + 2 = 12; j = 3: increase = increase + 3 = 123; and it will continue to store data until i eventually equals to n and j eventually equals to i. lets move to the third loop to store its output results we took a variable named as decrease. in the loop we took a variable named k. its only motive is to decrease the value what is he getting from the outer loop.the third loop completly depends on the outer loop. so here we write k = i - 1(Note: i is the value of how many times the loop is running. simply we call it the current value). and we also wrote a condition k >= 1 which means the value of k will be bigger then or equal to 1 but can't less then it. if it happens the loop wont run. as example if k = 1 - 1 = 0 its false; but if k = 2 - 1 = 1; k = 3 - 1 = 2 it will work and increment k-- and every time it will -1 from the values of the outer loop. and it will keep storing these data in the decrease variable like the second loop does. like as example if k = 2 - 1 = 1, it will store it in decrement like decrement = decrement + k; k = 3 - 1 = 2, it will store it in decrement variable and keep doing so until i becomes bigger or equals to n and j becomes bigger or equals to i and finally we will use console.log(spaces + increase + decrease); and input let n = 4; newFunc(n).
*/

function newFunc(n) {
  for (let i = 1; i <= n; i++){
    let spaces = ' '.repeat(n - i);

    let increase = '';
    for (let j = 1; j <= i; j++){
      increase = increase + j;
    }

    let decrease = '';
    for (let k = i - 1; k >= 1; k--){
      decrease = decrease + k;
    }

    console.log(spaces + increase + decrease);
  }
}

let n = 5;
// newFunc(n);



/*
 * Detecting prime number
 ? here's the note 👇
 todo: so basically to execute our task we took a variable named as "n" where the user will input the number he wants. and next i took a function and to judge the number the user will give (n) i put an if. if the user gives a number less then or equal to 1 the "if " will return that massage we set "numbers equal to 1 or less then not allowed". if the the the user's given number is bigger then 1 then the function will procced its work. in the next step we set the for loop it will start it's iteration from i = 2 as we won't accept number less then or equal to 1. and then we explain the condition it must be less or equal to Math.sqrt(n). the job of math.sqrt() is to square root the number the user has given so our work will be less we can save our energy and time we only have to focus from 2 to the square root value. because the divisors stays in pairs the smaller number must be less then or equal to the square value. also the loop will only iterate from only from 2 to the square value as we shortly says iteration i++. and inside it we use another "if" it will see if the users given number (n) is divided by or not strictly . to explain the condition we said the if that n % i ===  0 if this happens the function will stop working and retun the output he found. if the user's given number (n) is not divided by any number within the range of the squre value then we will print that the user's given number is a prime number.
*/

function primeFunc(user) {
  if (user <= 1) {
    console.log('numbers equal to 1 or less then not allowed');
    return;
  }

  for (let i = 2; i <= Math.sqrt(user); i++){
    if (user % i === 0) {
      console.log(`${user} isn't a prime number devided by ${i}`);
      return;
    }
  }
  console.log(`${user} its a prime number`);
}

let user = 12;
// primeFunc(user);

// trying by myself
function isPrime(n1) {
  if (n1 <= 1) {
    console.log('Less or equal to 1 not allowed');
    return;
  }

  for (let i = 2; i <= Math.sqrt(n1); i++){
    if (n1 % i === 0) {
      console.log(`${n1} is not a prime number devided by ${i}`);
      return;
    }
  }
  console.log(`${n1} is a prime number`);
}

let n1 = 37;
// isPrime(n1);

/*
 * Finding Minimum Number
*/

function findMin (nums) {
  let minNum = nums[0];
  for (let i = 1; i < nums.length; i++){
    if (nums[i] < minNum) {
      minNum = nums[i];
    }
  }
  console.log(`The min number is : ${minNum}`);
}
let nums = [4, 7, 1, 9, 2];
findMin(nums);


/*
 * Finding Minimum Number
*/

let num = [4, 7, 1, 9, 2];
function findMax(num) {
  let maxNum = num[0];
  for (let i = 1; i < num.length; i++){
    if (num[i] > maxNum) {
      maxNum = num[i];
    }
  }
  console.log(`The max number is : ${maxNum}`);
}
findMax(num);