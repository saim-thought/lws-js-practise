'use strict';

let days = 5;

switch (days) {
  case 1:
    console.log('Sunday');
    break;
  case 2:
    console.log('Monday');
    break;
  case 3:
    console.log('Tuesday');
    break;
  case 4:
    console.log('Wednesday');
    break;
  case 5:
    console.log('Thusday');
    break;
  case 6:
    console.log('Friday');
    break;
  case 7:
    console.log('Saturday');
    break;
  default:
    console.log(`${days} is not a day`)
}

/*
 * Incase of Calcultor
*/

let condition = '+';
let a = 54;
let b = 42;

switch (condition) {
  case '+':
    console.log(a + b);
    break;
  case '-':
    console.log(a - b);
    break;
  case '*':
    console.log(a * b);
    break;
  case '/':
    console.log(a / b);
    break;
  case '%':
    console.log(a % b);
    break;
  default:
    console.log('Invalid')
}

/*
 * Grading Numbers
*/

let mark = 95;

switch (true) {
  // case (typeof mark !== 'number' || isNaN(mark)):
  //   console.log('Invalid input');
  //   break; // Too hrash to use
  case mark < 0:
    console.log("Negative numbers isn't allowed");
    break;
  case mark > 100:
    console.log('Invalid Number');
    break;
  case mark > 80:
    console.log('A+');
    break;
  case mark > 70:
    console.log('A');
    break;
  case mark > 60:
    console.log('B');
    break;
  case mark > 50:
    console.log('C');
    break;
  case mark > 40:
    console.log('D');
    break;
  case mark >= 23:
    console.log('E');
    break;
  case mark < 23:
    console.log('F');
    break;
  default:
    console.log('Not a number');
}

/*
 * Trafic Light Switch Case
*/

let light = 'Green';
let correctLight = light.toLowerCase();

switch (correctLight) {
  case 'red':
    console.log('Stop');
    break;
  case 'yellow':
      console.log('Ready');
      break;
  case 'green':
    console.log('Go');
    break;
  default:
    console.log('Invalid Input');
}

/*
 * Browser Detection and Info
*/

let browser = 'firefox';
let correctBrowser = browser.toLowerCase();

switch (correctBrowser) {
  case 'google crome':
    case 'crome':
    console.log('A product of Google');
    break;
  case 'safari':
    console.log("Only supports apple's own device's");
    break;
  case 'opera mini':
    case 'opera':
    console.log('Sopports all devices');
    break;
  case 'mozila firefox':
    case 'firefox':
    console.log("Support's all device's");
    break;
  default:
    console.log('Invalid Input');
}


/*
 * Mounth Switch Case
*/

let mounth = 5;

switch (mounth) {
  case 1:
    console.log('January');
    break;
  case 2:
    console.log('February');
    break;
  case 3:
    console.log('March');
    break;
  case 4:
    console.log('April');
    break;
  case 5:
    console.log('May');
    break;
  case 6:
    console.log('June');
    break;
  case 7:
    console.log('July');
    break;
  case 8:
    console.log('August');
    break;
  case 9:
    console.log('September');
    break;
  case 10:
    console.log('October');
    break;
  case 11:
    console.log('November');
    break;
  case 12:
    console.log('December');
    break;
  default:
    console.log('Is not a number');
}