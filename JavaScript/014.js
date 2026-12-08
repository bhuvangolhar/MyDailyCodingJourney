<!-- HTML file: Even or odd or zero -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Even or odd or zero</title>
    <link rel="stylesheet" href="014.css">
</head>
<body>
    <p id="output"></p>
    <script src="014.js"></script>
</body>
</html>


/* CSS file: Even or odd or zero */

body {
    background-color: wheat;
}


// JavaScript file: Even or odd or zero

let num = 1;

let resultMessage;

if (num === 0) {
    resultMessage = `The given integer is zero`;
} else if (num % 2 === 0) {
    resultMessage = `${num} is an even integer`;
} else {
    resultMessage = `${num} is an odd integer`;
}

document.getElementById("output").innerHTML = `Integer: ${num} <br> <strong>${resultMessage}</strong>`;
