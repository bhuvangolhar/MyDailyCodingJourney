<!-- HTML file: Counting words only -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Counting words only</title>
    <link rel="stylesheet" href="010.css">
</head>
<body>
    <p id="output"></p>
    <script src="010.js"></script>
</body>
</html>


/* CSS file: Counting words only */

body {
    background-color: wheat;
}


// JavaScript file: Counting words only

let text = "Java is a high-level, object-oriented programming language which use the 'WORA' principle, allowing compiled code to run on any device with a JVM.";

let words = text.trim() === "" ? [] : text.trim().split(/\s+/);
let wordCount = words.length;

document.getElementById("output").innerHTML = `Word count only: ${wordCount}`;
