const levels = [
{
    answer: "SMILE",
    clue: "Something I always hope to MAKE YOU."
},
{
    answer: "HOUSE",
    clue: "What the next level is about."
},
{
    answer: "DREAM",
    clue: "Something we keep building together."
},
{
    answer: "PORCH",
    clue: "The most important place in this reality I have chosen."
}
];

let currentLevel =
Number(localStorage.getItem("puzzleLevel")) || 0;

const board = document.getElementById("board");
const clueText = document.getElementById("clue-text");
const message = document.getElementById("message");
const input = document.getElementById("guess-input");
const button = document.getElementById("guess-btn");
const levelNumber =
document.getElementById("level-number");

let attempts = [];

function initLevel() {

    if (currentLevel >= levels.length) {
        document
            .getElementById("game-screen")
            .classList.add("hidden");

        document
            .getElementById("final-screen")
            .classList.remove("hidden");

        return;
    }

    attempts = [];

    board.innerHTML = "";

    clueText.textContent =
        levels[currentLevel].clue;

    levelNumber.textContent =
        currentLevel + 1;

    message.textContent = "";
}

function evaluateGuess(guess, answer) {

    const result = [];

    for (let i = 0; i < guess.length; i++) {

        if (guess[i] === answer[i]) {
            result.push("correct");
        } else if (answer.includes(guess[i])) {
            result.push("present");
        } else {
            result.push("absent");
        }
    }

    return result;
}

function addRow(guess, feedback) {

    const row = document.createElement("div");
    row.className = "row";

    for (let i = 0; i < guess.length; i++) {

        const tile =
            document.createElement("div");

        tile.className =
            `tile ${feedback[i]}`;

        tile.textContent = guess[i];

        row.appendChild(tile);
    }

    board.appendChild(row);
}

function submitGuess() {

    const answer =
        levels[currentLevel].answer;

    const guess =
        input.value.trim().toUpperCase();

    if (guess.length !== 5) {
        message.textContent =
            "Use exactly 5 letters.";
        return;
    }

    const feedback =
        evaluateGuess(guess, answer);

    addRow(guess, feedback);

    attempts.push(guess);

    input.value = "";

    if (guess === answer) {

        if (currentLevel < levels.length - 1) {

            message.textContent =
                "Correct! Next clue unlocked ❤️";

            currentLevel++;

            localStorage.setItem(
                "puzzleLevel",
                currentLevel
            );

            setTimeout(initLevel, 2000);

        } else {

            currentLevel++;

            localStorage.setItem(
                "puzzleLevel",
                currentLevel
            );

            setTimeout(initLevel, 1500);
        }
    }

    if (attempts.length >= 6 &&
        guess !== answer) {

        message.textContent =
            "Try again tomorrow? Just kidding 😄";

        attempts = [];
    }
}

button.addEventListener(
    "click",
    submitGuess
);

input.addEventListener(
    "keydown",
    (e) => {
        if (e.key === "Enter") {
            submitGuess();
        }
    }
);

initLevel();