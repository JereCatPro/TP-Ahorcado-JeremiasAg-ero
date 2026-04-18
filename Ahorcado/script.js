const wordList = ["GATOBASICO", "PAPULUGA", "KASLIHIJADELCAOS", "GAMATOTO", "MININYANDAM", 
    "BAHAMUTCAT", "ZEROLUZA", "YUJIROHANMA", "CLANDEAVENTUREROS", "KASAJIZO", 
    "GANGLION", "GATOMURALLA", "GATOVALQUIRIA", "DARKTANYA", "MITAMA", 
    "SODOM", "BUNBUN", "CYCLONE", "DOGE", "SNOACHE", "JAMIERA", "CATMAN"];
let selectedWord = "";
let guessedLetters = [];
let mistakes = 0;
const maxMistakes = 6;

const wordDisplay = document.getElementById("word-display");
const keyboard = document.getElementById("keyboard");
const hangmanStatus = document.getElementById("display-hangman");
const message = document.getElementById("message");
const resetBtn = document.getElementById("reset-btn");


function initGame() {
    mistakes = 0;
    guessedLetters = [];
    selectedWord = wordList[Math.floor(Math.random() * wordList.length)];
    
    message.innerText = "";
    hangmanStatus.innerText = `Errores: ${mistakes} / ${maxMistakes}`;
    
    setupKeyboard();
    updateDisplay();
}


function setupKeyboard() {
    keyboard.innerHTML = "";
    const alphabet = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    
    alphabet.split("").forEach(letter => {
        const btn = document.createElement("button");
        btn.innerText = letter;
        btn.classList.add("letter");
        btn.addEventListener("click", () => handleGuess(letter, btn));
        keyboard.appendChild(btn);
    });
}


function handleGuess(letter, btn) {
    btn.disabled = true;
    
    if (selectedWord.includes(letter)) {
        guessedLetters.push(letter);
    } else {
        mistakes++;
    }
    
    updateDisplay();
    checkGameStatus();
}


function updateDisplay() {
    const displayWord = selectedWord
        .split("")
        .map(letter => (guessedLetters.includes(letter) ? letter : "_"))
        .join(" ");
    
    wordDisplay.innerText = displayWord;
    hangmanStatus.innerText = `Errores: ${mistakes} / ${maxMistakes}`;
}


function checkGameStatus() {
    const isWon = selectedWord.split("").every(letter => guessedLetters.includes(letter));
    
    if (isWon) {
        message.innerText = "¡Felicidades! ¡Ganaste! 🎉";
        disableKeyboard();
    } else if (mistakes >= maxMistakes) {
        message.innerText = `Perdiste. La palabra era: ${selectedWord} 💀`;
        disableKeyboard();
    }
}

function disableKeyboard() {
    const buttons = document.querySelectorAll(".letter");
    buttons.forEach(btn => btn.disabled = true);
}

resetBtn.addEventListener("click", initGame);


initGame();