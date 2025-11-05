// Loop Practise 02
'use strict';

/*
 * Printing pyramid Numbers
*/

function pyraNum(n) {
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

let n = 4;
// pyraNum(n);


/*
 * Sum of numbers
*/

let sum = 1234;
