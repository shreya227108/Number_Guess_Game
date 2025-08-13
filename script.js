let secretNumber;
let attemptsLeft;
let score;

function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attemptsLeft = 7;
    score = 0;
    document.getElementById('message').textContent = "";
    document.getElementById('scoreBoard').textContent = `Attempts Left: ${attemptsLeft}`;
    document.getElementById('playAgainBtn').style.display = 'none';
    document.getElementById('guessInput').value = '';
}

function checkGuess() {
    const guess = Number(document.getElementById('guessInput').value);
    const messageEl = document.getElementById('message');

    if (!guess || guess < 1 || guess > 100) {
        messageEl.textContent = "⚠ Please enter a number between 1 and 100.";
        messageEl.style.color = "orange";
        return;
    }

    attemptsLeft--;
    if (guess === secretNumber) {
        score = attemptsLeft * 10;
        messageEl.textContent = `🎉 Correct! You scored ${score} points.`;
        messageEl.style.color = "green";
        endGame();
    } else if (guess > secretNumber) {
        messageEl.textContent = "📉 Too high!";
        messageEl.style.color = "red";
    } else {
        messageEl.textContent = "📈 Too low!";
        messageEl.style.color = "red";
    }

    document.getElementById('scoreBoard').textContent = `Attempts Left: ${attemptsLeft}`;

    if (attemptsLeft <= 0 && guess !== secretNumber) {
        messageEl.textContent = `😢 Out of attempts! The number was ${secretNumber}.`;
        messageEl.style.color = "red";
        endGame();
    }
}

function endGame() {
    document.getElementById('playAgainBtn').style.display = 'inline-block';
    document.getElementById('guessInput').value = '';
}

function restartGame() {
    initGame();
}

// Event Listeners
document.getElementById('submitBtn').addEventListener('click', checkGuess);
document.getElementById('playAgainBtn').addEventListener('click', restartGame);

// Start game on page load
initGame();
