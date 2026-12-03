// JavaScript Challenges

// 1. Personalized Greeting
/*var userName=window.prompt("enter your user name");
var userAge=+window.prompt("enter your user age");
console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${2026-userAge}`);
*/

// -------------------
// 2. Currency Converter Easy
/*
var egp=+window.prompt("Enter egp amount for convert it!");
var USD=47.22;
var EUR=54.35;
var GBP=61.95;
console.log(`${egp} EGP = $${egp/USD} USD, €${egp/EUR} EUR, £${egp/GBP} GBP `);
*/

// -------------------
// 3. Even or Odd Checker
/*
var test = document.getElementById("h");

var num = +window.prompt("enter a number!");

if (num % 2 == 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}
*/

// -------------------
// 4. Time of Day Greeting Easy
/*
var hour = -1;

if (hour >= 0 && hour <= 23) {
  if (hour >= 12 && hour <= 17) {
    console.log("hour =" + hour + " Good afternoon!");
  } else if (hour >= 18 && hour <= 23) {
    console.log("hour =" + hour + " Good evening!");
  } else {
    console.log("hour =" + hour + " Good morning!");
  }
} else {
  console.log("This is not a time of day");
}
*/

// -------------------
// 5. Average Score Calculator Easy
/*
var score1 = +prompt("enter score1!");
var score2 = +prompt("enter score2!");
var score3 = +prompt("enter score3!");

var Average;

Average = (score1 + score2 + score3) / 3;

if (Average >= 50 && Average <= 100) {
  console.log("Average: " + Average, "Status: Pass");
} else if (Average <= 50 && Average >= 0) {
  console.log("Average: " + Average, "Status: Fail");
} else {
  console.log("Average: " + Average + " is not a Score");
}
*/

// -------------------
// 6. Simple Calculator Easy
/*
var num1 = +prompt("enter num1!");
var num2 = +prompt("enter num2!");
var operator = prompt("enter operator!");

switch (operator) {
  case "+":
    console.log(`${num1} + ${num2} = ${num1 + num2}`);
    break;
  case "*":
    console.log(`${num1} * ${num2} = ${num1 * num2}`);
    break;
  case "-":
    console.log(`${num1} - ${num2} = ${num1 - num2}`);
    break;
  case "/":
    console.log(`${num1} / ${num2} = ${num1 / num2}`);
    break;

  default:
    console.log("this is not operator");
    break;
}
}
*/

// -------------------
// 7. Multiplication Table Easy
/*

var number = +prompt("enter a number");

for (var i = 1; i <= 10; i++) {
  console.log(`${number} * ${i} = ${number * i}`);
}
*/

// -------------------
// 8. Even Numbers Printer Easy
/*
for (var i = 2; i <= 10; i++) {
  i % 2 == 0 ? console.log(i) : "";
}
*/

// -------------------
// 9. Factorial Calculator Easy
/*
var num = 5;
for (var i = 1; i < 5; i++) {
  num *= i;
}
console.log(num);
*/

// -------------------
// 10. Smallest Integer Finder Easy
/*
var n=1;

while (n*n<=50) {
    n++;
    console.log(n)
}

console.log(n)
*/

// -------------------
// 11. Value Swapper
/*
var num1=+prompt('enter num1 !');
var num2=+prompt('enter num2 !')
num1=num1+num2;
num2=num1-num2;
num1=num1-num2;
console.log(`"After Swapping: num1= ${num1} num2= ${num2}`)
*/

// -------------------
// 12. Movie Access Checker Easy
/*

var age = +prompt("enter your age!");
var hasTicket = prompt("are you has Ticket?");
if (age >= 18 || hasTicket == "yes") {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}

*/

// -------------------
// 13. Largest Number Finder Easy
/*
var a = +prompt("enter number 1!");
var b = +prompt("enter number 2!");
var c = +prompt("enter number 3!");

if (a > b) {
  if (a > c) {
    console.log(`Largest number is:${a} `);
  }
} else if (b > a) {
  if (b > c) {
    console.log(`Largest number is:${b} `);
  }
} else {
  console.log(`Largest number is:${c} `);
}

*/


// -------------------
// 14. Salary Calculator Easy
/*

var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));

var regular;
var overtime;

if (hours > 40) {
  var overtimeHours = hours - 40;
  regular = 40 * rate;
  overtime = overtimeHours * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}

var total = regular + overtime;

console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

*/




// 15. BMI Calculator Easy
/*

var weight = +prompt("Enter weight in kg:");
var height = +prompt("Enter height in meters:");

var bmi = weight / (height * height);
var category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);

*/


// 16. Shopping Cart Total Intermediate
/*


var amount = Number(prompt("Enter  amount:"));

var tax = amount * 0.1;
var discount = 0;

if (amount > 100) {
  discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;
console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);

*/



// 17. ATM Simulator Easy
/*
var currentBalance = 500;
var operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");

switch (operation) {
  case "1":
    console.log(`Your balance is: $${currentBalance}`);
    break;

  case "2": {
    var amount = +prompt("Enter amount to withdraw:");
    if (amount > currentBalance) {
      console.log("Insufficient funds.");
    } else {
      currentBalance -= amount;
      console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
    }
    break;
  }

  case "3": {
    var amount = +prompt("Enter amount to deposit:");
    currentBalance += amount;
    console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
    break;
  }

  default:
    console.log("Invalid operation.");
}

*/



// 18. FizzBuzz Easy
/*

for (var i = 1; i <= 100; i++) {
  var output = "";

  if (i % 3 === 0) {
    output += "Fizz";
  }

  if (i % 5 === 0) {
    output += "Buzz";
  }

  console.log(output || i);
}


*/


// 19. Star Pattern Printer Hard
/*

var rows = +prompt("Enter number of rows:");

for (var i = 1; i <= rows; i++) {
  let line = "";

  for (var j = 1; j <= i; j++) {
    line += "*";
  }

  console.log(line);
}
*/



// 20. Sum of Digits Medium
/*
var num = prompt("Enter a number:");
var sum = 0;

for (var i = 0; i < num.length; i++) {
  sum += +num[i];
}

console.log(`Sum of digits: ${sum}`);
*/


