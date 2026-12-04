<!-- HTML file: Is it a leap year or not -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Is it a leap year or not</title>
    <link rel="stylesheet" href="012.css">
</head>
<body>
    <p id="output"></p>
    <script src="012.js"></script>
</body>
</html>


/* CSS file: Is it a leap year or not */

body {
    background-color: wheat;
}


// JavaScript file: Is it a leap year or not

let year = 2021;

let isLeapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

let resultMessage = isLeapYear ? `${year} was a leap year` : `${year} was not a leap year`;

document.getElementById("output").innerHTML = `<strong>${resultMessage}</strong>`;
