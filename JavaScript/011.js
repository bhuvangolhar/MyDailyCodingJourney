<!-- HTML file: Check anagrams -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Check anagrams</title>
    <link rel="stylesheet" href="011.css">
</head>
<body>
    <p id="output"></p>
    <script src="011.js"></script>
</body>
</html>


/* CSS file: Check anagrams */

body {
    background-color: wheat;
}


// JavaScript file: Check anagrams

let str1 = "listen";
let str2 = "silent";

function sortString(str) {
    return str
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .split("")
        .sort()
        .join("");
}
let isAnagram = sortString(str1) === sortString(str2);

let resultMessage = isAnagram ? "They are anagrams" : "They are not anagrams";

document.getElementById("output").innerHTML = `String 1: "${str1}" <br> String 2: "${str2}" <br> <strong>${resultMessage}</strong>`;
