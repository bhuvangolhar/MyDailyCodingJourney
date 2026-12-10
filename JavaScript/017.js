<!-- HTML file: Find the largest integer -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Find the largest integer</title>
    <link rel="stylesheet" href="017.css">
</head>
<body>
    <p id="output"></p>
    <script src="017.js"></script>
</body>
</html>


/* CSS file: Find the largest integer */

body {
    background-color: wheat;
}


// JavaScript file: Find the largest integer

let num1 = 100;
let num2 = 200;
let num3 = 300;

let largest;

if (num1 >= num2 && num1 >= num3) {
    largest = num1;
} else if (num2 >= num1 && num2 >= num3) {
    largest = num2;
} else {
    largest = num3;
}

document.getElementById("output").innerHTML = `Given integers: ${num1}, ${num2}, ${num3} <br> <strong>The largest integer is ${largest}</strong>`;
