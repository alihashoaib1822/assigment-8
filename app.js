//QUESTION NO 1-----------------------------------
let input = prompt("Enter a character (number or letter):");

let charCode = input.charCodeAt(0);

if (charCode >= 48 && charCode <= 57) {
  console.log("Input is a Number.");
} else if (charCode >= 65 && charCode <= 90) {
  console.log("Input is an Uppercase Letter.");
} else if (charCode >= 97 && charCode <= 122) {
  console.log("Input is a Lowercase Letter.");
} else {
  console.log("Input is not a number or letter.");
}

//QUESTION NO 2----------------------------------
let num1 = +prompt("Enter first integer:");
let num2 = +prompt("Enter second integer:");

if (num1 > num2) {
  console.log(num1 + " is larger.");
} else if (num2 > num1) {
  console.log(num2 + " is larger.");
} else {
  console.log("Both numbers are equal.");
}

//QUESTION NO 3----------------------------------
let number = +prompt("Enter a number:");

if (number > 0) {
  console.log("The number is Positive.");
} else if (number < 0) {
  console.log("The number is Negative.");
} else {
  console.log("The number is Zero.");
}

//QUESTION NO 4---------------------------------
let char = prompt("Enter a single character:").toLowerCase();

if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
  console.log(true); // It is a vowel
} else {
  console.log(false); // Not a vowel
}

//QUESTION NO 5----------------------------------
// a. Store correct password
let correctPassword = "12345";

// b. Ask user to enter their password
let userPassword = prompt("Enter your password:");

// c. Validate the passwords
if (!userPassword) {
  console.log("Please enter your password.");
} else if (userPassword === correctPassword) {
  console.log("Correct! The password you entered matches the original password.");
} else {
  console.log("Incorrect password.");
}

//QUESTION NO 6----------------------------------
var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

console.log(greeting); // "Good day"


//QUESTION NO 7-----------------------------------
var time = +prompt("Enter time in 24-hour format (e.g. 1900):");
var greeting;

if (time >= 0 && time < 1200) {
  greeting = "Good Morning!";
} else if (time >= 1200 && time < 1700) {
  greeting = "Good Afternoon!";
} else if (time >= 1700 && time < 2100) {
  greeting = "Good Evening!";
} else if (time >= 2100 && time <= 2359) {
  greeting = "Good Night!";
} else {
  greeting = "Invalid time! Please enter a valid 24-hour time (0000–2359).";
}

alert(greeting);
