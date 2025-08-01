const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f",
    "g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!",
    "@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

const noNumbers = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f",
    "g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+",
    "=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

const noSymbols = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f",
    "g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const noNumSym = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f",
    "g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

let filteredCharacters = [];

let firstPasswordEl = document.getElementById("firstPassword");
let secondPasswordEl = document.getElementById("secondPassword");
let passwordGeneratorEl = document.getElementById("passwordGeneratorBtn");
let userPassLengthEl = document.getElementById("userPassLength");
let useNumbersEl = document.getElementById("numbers");
let useNumbers = true;
let useSymbolsEl = document.getElementById("symbols");
let useSymbols = true;


firstPasswordEl.addEventListener("click", copyPassword);
secondPasswordEl.addEventListener("click", copyPassword);
passwordGeneratorEl.addEventListener("click", checkConditions);
useNumbersEl.addEventListener("click", switchNumbers);
useSymbolsEl.addEventListener("click", switchSymbols);

function generatePassword(chars) {
    firstPasswordEl.textContent = "";
    secondPasswordEl.textContent = "";
    for (i=0; i<chars; i++) {
        firstPasswordEl.textContent += filteredCharacters[Math.floor(Math.random()*filteredCharacters.length)];
        secondPasswordEl.textContent += filteredCharacters[Math.floor(Math.random()*filteredCharacters.length)];
    }
}

function checkConditions() {
    let userChars = 15;
    charset(useNumbers, useSymbols);
    if (!userPassLengthEl.value) {
        generatePassword(userChars, filteredCharacters);
    } else if (userPassLengthEl.value < 1 || userPassLengthEl.value > 20){
        alert("Password must be between 1 and 20 chars long");
        firstPasswordEl.textContent = "";
        secondPasswordEl.textContent = "";
        userPassLengthEl.value = null;
        return;
    } else userChars = userPassLengthEl.value;
    generatePassword(userChars, filteredCharacters);
}

function copyPassword() {
    if(!this.textContent){
        alert("No password generated!");
        return;
    }
    navigator.clipboard.writeText(this.textContent);
    //alert("Copied the text: " + this.textContent);
}

function charset(num, sym) {
    if (num && sym) {
        filteredCharacters = characters; 
    } else if (!num && !sym) {
        filteredCharacters = noNumSym;
    } else if (!num) {
        filteredCharacters = noNumbers;
    } else if(!sym) {
        filteredCharacters = noSymbols;
    }
    console.log(filteredCharacters);
}

function switchNumbers() {
    useNumbers = !useNumbers;
    if (useNumbers) {
        useNumbersEl.textContent = "Use numbers";
    } else useNumbersEl.textContent = "Do not use numbers";
}

function switchSymbols() {
    useSymbols = !useSymbols;
    if (useSymbols) {
        useSymbolsEl.textContent = "Use Symbols";
    } else useSymbolsEl.textContent = "Do not use Symbols";
}