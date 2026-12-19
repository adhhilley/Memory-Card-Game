
const symbols = ["A", "B", "C", "D", "E", "F", "G", "H"];

let first = null;
let second = null;
let lock = false;

let moves = 0;
let matched = 0;
let seconds = 0;
let timer = null;

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const timeEl = document.getElementById("time");
const bestEl = document.getElementById("best");
const messageEl = document.getElementById("message");

let best = localStorage.getItem("memoryBest");

if (best !== null) {
    bestEl.textContent = best;
}

// Shuffle cards
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}

// Start or restart game
function startGame() {

    clearInterval(timer);
    timer = null;

    first = null;
    second = null;
    lock = false;

    moves = 0;
    matched = 0;
    seconds = 0;

    movesEl.textContent = 0;
    timeEl.textContent = 0;
    messageEl.textContent = "";

    board.innerHTML = "";

    const cards = shuffle(symbols.concat(symbols));

    cards.forEach(function(symbol) {

        const card = document.createElement("div");

        card.className = "card";
        card.textContent = "?";

        card.addEventListener("click", function() {
            flip(card, symbol);
        });

        board.appendChild(card);

    });
}

// Flip card
function flip(card, symbol) {

    if (lock) return;

    if (
        card.classList.contains("open") ||
        card.classList.contains("done")
    ) {
        return;
    }

    // Start timer on first click
    if (timer === null) {

        timer = setInterval(function() {

            seconds++;

            timeEl.textContent = seconds;

        }, 1000);

    }

    card.classList.add("open");
    card.textContent = symbol;

    if (first === null) {

        first = {
            card: card,
            symbol: symbol
        };

        return;
    }

    second = {
        card: card,
        symbol: symbol
    };

    moves++;

    movesEl.textContent = moves;

    // Check matching cards
    if (first.symbol === second.symbol) {

        first.card.classList.add("done");
        second.card.classList.add("done");

        first = null;
        second = null;

        matched++;

        if (matched === symbols.length) {
            gameWon();
        }

    } else {

        lock = true;

        setTimeout(function() {

            first.card.classList.remove("open");
            second.card.classList.remove("open");

            first.card.textContent = "?";
            second.card.textContent = "?";

            first = null;
            second = null;

            lock = false;

        }, 800);

    }

}

// Winning function
function gameWon() {

    clearInterval(timer);
    timer = null;

    if (best === null || moves < Number(best)) {

        best = moves;

        localStorage.setItem("memoryBest", best);

        bestEl.textContent = best;

    }

    messageEl.textContent =
        "Congratulations! You won in " +
        moves + " moves and " + seconds + " seconds!";

}

// Restart button
document.getElementById("restartBtn").addEventListener(
    "click",
    startGame
);

// Start game automatically
startGame();
