<!-- HTML file: Find the smallest integer -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Find the smallest integer</title>
    <link rel="stylesheet" href="018.css">
</head>
<body>
    <p id="output"></p>
    <script src="018.js"></script>
</body>
</html>


/* CSS file: Find the smallest integer */

body {
    background-color: wheat;
}


// JavaScript file: Find the smallest integer

let num1 = 5;
let num2 = 10;
let num3 = 15;

let smallest;

if (num1 <= num2 && num1 <= num3) {
    smallest = num1;
} else if (num2 <= num1 && num2 <= num3) {
    smallest = num2;
} else {
    smallest = num3;
}

document.getElementById("output").innerHTML = `Given integers: ${num1}, ${num2}, ${num3} <br> <strong>The smallest integer is ${smallest}</strong>`;
