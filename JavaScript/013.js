<!-- HTML file: Positive or negative or zero -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Positive or negative or zero</title>
    <link rel="stylesheet" href="013.css">
</head>
<body>
    <p id="output"></p>
    <script src="013.js"></script>
</body>
</html>


/* CSS file: Positive or negative or zero */

body {
    background-color: wheat;
}


// JavaScript file: Positive or negative or zero

let num = 1;

let resultMessage;

if (num > 0) {
    resultMessage = `${num} is a positive integer`;
} else if (num < 0) {
    resultMessage = `${num} is a negative integer`;
} else {
    resultMessage = `The given integer is zero`;
}

document.getElementById("output").innerHTML = `Integer: ${num} <br> <strong>${resultMessage}</strong>`;
