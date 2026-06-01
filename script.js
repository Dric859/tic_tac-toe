/*
-----------------------------------------
GAME STATE
-----------------------------------------

This array represents the board.

Indexes:

0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8

Initially all squares are empty.
*/
let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

/*
Current player starts as X
*/
let currentPlayer = "X";

/*
Game is active until someone wins.
*/
let gameActive = true;

/*
Get references to HTML elements.
*/
const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const restartButton = document.getElementById("restart");

/*
-----------------------------------------
WINNING COMBINATIONS
-----------------------------------------

Each array represents
a possible winning line.
*/
const winningCombinations = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

/*
-----------------------------------------
HANDLE CLICK
-----------------------------------------
*/
function handleCellClick(event) {

    // Which square was clicked?
    const index = event.target.dataset.index;

    // Ignore if already used
    if (board[index] !== "") {
        return;
    }

    // Ignore if game ended
    if (!gameActive) {
        return;
    }

    // Store move in array
    board[index] = currentPlayer;

    // Update screen
    event.target.textContent = currentPlayer;

    // Check winner
    checkWinner();
}

/*
-----------------------------------------
CHECK FOR WINNER
-----------------------------------------
*/
function checkWinner() {

    /*
        Loop through every winning pattern.
    */
    for (let combo of winningCombinations) {

        const a = combo[0];
        const b = combo[1];
        const c = combo[2];

        /*
            Example:

            combo = [0,1,2]

            board[0]
            board[1]
            board[2]
        */

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            status.textContent =
                `Player ${currentPlayer} Wins!`;

            gameActive = false;

            return;
        }
    }

    /*
        Check for draw.

        every() returns true if ALL
        elements satisfy condition.
    */
    const draw = board.every(
        square => square !== ""
    );

    if (draw) {

        status.textContent = "Draw!";

        gameActive = false;

        return;
    }

    /*
        No winner yet.
        Change players.
    */
    currentPlayer =
        currentPlayer === "X"
        ? "O"
        : "X";

    status.textContent =
        `Player ${currentPlayer}'s Turn`;
}

/*
-----------------------------------------
RESTART GAME
-----------------------------------------
*/
function restartGame() {

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    currentPlayer = "X";

    gameActive = true;

    status.textContent =
        "Player X's Turn";

    /*
        Clear board visually.
    */
    cells.forEach(cell => {
        cell.textContent = "";
    });
}

/*
-----------------------------------------
EVENT LISTENERS
-----------------------------------------

Attach click event
to every square.
*/
cells.forEach(cell => {
    cell.addEventListener(
        "click",
        handleCellClick
    );
});

/*
Restart button.
*/
restartButton.addEventListener(
    "click",
    restartGame
);