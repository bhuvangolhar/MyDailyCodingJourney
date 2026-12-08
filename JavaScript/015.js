<!-- HTML file: Is it prime or not -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Is it prime or not</title>
    <link rel="stylesheet" href="015.css">
</head>
<body>
    <p id="output"></p>
    <script src="015.js"></script>
</body>
</html>


/* CSS file: Is it prime or not */

body {
    background-color: wheat;
}


// JavaScript file: Is it prime or not

let num = 2;
let isPrime = true;

if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}

let resultMessage = isPrime ? `${num} is a prime number` : `${num} is not a prime number`;

document.getElementById("output").innerHTML = `Integer: ${num} <br><strong>${resultMessage}</strong>`;
