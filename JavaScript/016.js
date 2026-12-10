<!-- HTML file: Is it an integer or not -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Is it an integer or not</title>
    <link rel="stylesheet" href="016.css">
</head>
<body>
    <p id="output"></p>
    <script src="016.js"></script>
</body>
</html>


/* CSS file: Is it an integer or not */

body {
    background-color: wheat;
}


// JavaScript file: Is it an integer or not

let num = 10;

let isDecimal = !Number.isInteger(num);

let resultMessage = isDecimal ? `${num} is a decimal number` : `${num} is not a decimal number`;

document.getElementById("output").innerHTML = `Number: ${num} <br> <strong>${resultMessage}</strong>`;
