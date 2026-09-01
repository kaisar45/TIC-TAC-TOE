// ==========================================
// GAME VARIABLES
// ==========================================

const menuScreen = document.getElementById("menuScreen");
const gameScreen = document.getElementById("gameScreen");

const oneVsOneBtn = document.getElementById("oneVsOneBtn");
const aiBtn = document.getElementById("aiBtn");

const backBtn = document.getElementById("backBtn");
const restartBtn = document.getElementById("restartBtn");
const nextRoundBtn = document.getElementById("nextRoundBtn");

const boardElement = document.getElementById("board");

const cells = document.querySelectorAll(".cell");

const statusElement = document.getElementById("status");
const modeText = document.getElementById("modeText");

const resultElement = document.getElementById("result");
const resultTitle = document.getElementById("resultTitle");

const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");
const scoreDrawElement = document.getElementById("scoreDraw");

const playerXName = document.getElementById("playerXName");
const playerOName = document.getElementById("playerOName");


// ==========================================
// GAME STATE
// ==========================================

let board = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
];

let currentPlayer = "X";

let gameMode = "";

let gameOver = false;

let scores = {
    X: 0,
    O: 0,
    draw: 0
};


// ==========================================
// WINNING COMBINATIONS
// ==========================================

const winningCombinations = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// ==========================================
// START 1 VS 1
// ==========================================

oneVsOneBtn.addEventListener("click", function () {

    gameMode = "1v1";

    playerXName.textContent = "Player X";
    playerOName.textContent = "Player O";

    modeText.textContent = "👥 Player vs Player";

    startGame();

});


// ==========================================
// START HUMAN VS AI
// ==========================================

aiBtn.addEventListener("click", function () {

    gameMode = "ai";

    playerXName.textContent = "You";
    playerOName.textContent = "AI";

    modeText.textContent = "🤖 Human vs Unbeatable AI";

    startGame();

});


// ==========================================
// START GAME
// ==========================================

function startGame() {

    menuScreen.classList.remove("active");

    gameScreen.classList.add("active");

    resetBoard();

}


// ==========================================
// RESET BOARD
// ==========================================

function resetBoard() {

    board = [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];

    currentPlayer = "X";

    gameOver = false;

    resultElement.classList.add("hidden");

    cells.forEach(function (cell) {

        cell.textContent = "";

        cell.classList.remove("x");
        cell.classList.remove("o");
        cell.classList.remove("winner");

        cell.disabled = false;

    });

    updateStatus();

}


// ==========================================
// CELL CLICK
// ==========================================

cells.forEach(function (cell) {

    cell.addEventListener("click", function () {

        const index = Number(cell.dataset.index);

        // Don't allow moves after game ends
        if (gameOver) {
            return;
        }

        // Don't allow already occupied cells
        if (board[index] !== "") {
            return;
        }

        // In AI mode, human is X
        if (gameMode === "ai" && currentPlayer !== "X") {
            return;
        }

        makeMove(index, currentPlayer);


        // Check result
        const result = checkGameResult(board);

        if (result) {
            finishGame(result);
            return;
        }


        // Change player
        currentPlayer = currentPlayer === "X" ? "O" : "X";

        updateStatus();


        // AI turn
        if (gameMode === "ai" && currentPlayer === "O") {

            disableBoard();

            setTimeout(function () {

                const aiMove = getBestMove();

                makeMove(aiMove, "O");

                const aiResult = checkGameResult(board);

                if (aiResult) {

                    finishGame(aiResult);

                    return;

                }

                currentPlayer = "X";

                enableBoard();

                updateStatus();

            }, 400);

        }

    });

});


// ==========================================
// MAKE MOVE
// ==========================================

function makeMove(index, player) {

    board[index] = player;

    const cell = cells[index];

    cell.textContent = player;

    cell.classList.add(player.toLowerCase());

}


// ==========================================
// UPDATE STATUS
// ==========================================

function updateStatus() {

    if (gameMode === "1v1") {

        statusElement.textContent =
            `Player ${currentPlayer}'s turn`;

    } else {

        if (currentPlayer === "X") {

            statusElement.textContent =
                "Your turn ❌";

        } else {

            statusElement.textContent =
                "AI is thinking... 🤖";

        }

    }

}


// ==========================================
// CHECK GAME RESULT
// ==========================================

function checkGameResult(currentBoard) {

    // Check winning combinations

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            currentBoard[a] !== "" &&
            currentBoard[a] === currentBoard[b] &&
            currentBoard[a] === currentBoard[c]
        ) {

            return {
                winner: currentBoard[a],
                combination: combination
            };

        }

    }


    // Check draw

    if (!currentBoard.includes("")) {

        return {
            winner: "draw",
            combination: []
        };

    }


    // Game still running

    return null;

}


// ==========================================
// FINISH GAME
// ==========================================

function finishGame(result) {

    gameOver = true;

    disableBoard();


    if (result.winner === "draw") {

        scores.draw++;

        resultTitle.textContent = "🤝 It's a Draw!";

    } else {

        scores[result.winner]++;

        highlightWinner(result.combination);


        if (gameMode === "ai") {

            if (result.winner === "X") {

                resultTitle.textContent =
                    "🎉 You Win!";

            } else {

                resultTitle.textContent =
                    "🤖 AI Wins!";

            }

        } else {

            resultTitle.textContent =
                `🎉 Player ${result.winner} Wins!`;

        }

    }


    updateScoreboard();

    resultElement.classList.remove("hidden");

}


// ==========================================
// HIGHLIGHT WINNER
// ==========================================

function highlightWinner(combination) {

    combination.forEach(function (index) {

        cells[index].classList.add("winner");

    });

}


// ==========================================
// SCOREBOARD
// ==========================================

function updateScoreboard() {

    scoreXElement.textContent = scores.X;

    scoreOElement.textContent = scores.O;

    scoreDrawElement.textContent = scores.draw;

}


// ==========================================
// DISABLE BOARD
// ==========================================

function disableBoard() {

    cells.forEach(function (cell) {

        cell.disabled = true;

    });

}


// ==========================================
// ENABLE BOARD
// ==========================================

function enableBoard() {

    cells.forEach(function (cell, index) {

        if (board[index] === "") {

            cell.disabled = false;

        }

    });

}


// ==========================================
// NEXT ROUND
// ==========================================

nextRoundBtn.addEventListener("click", function () {

    resetBoard();

});


// ==========================================
// RESTART
// ==========================================

restartBtn.addEventListener("click", function () {

    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScoreboard();

    resetBoard();

});


// ==========================================
// BACK TO MENU
// ==========================================

backBtn.addEventListener("click", function () {

    gameScreen.classList.remove("active");

    menuScreen.classList.add("active");

});


// ======================================================
//                 UNBEATABLE AI
//                 MINIMAX ALGORITHM
// ======================================================


// ==========================================
// GET BEST MOVE
// ==========================================

function getBestMove() {

    let bestScore = -Infinity;

    let bestMove;


    // Check every empty cell

    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {

            // Try AI move

            board[i] = "O";


            // Calculate score

            let score = minimax(
                board,
                0,
                false
            );


            // Undo move

            board[i] = "";


            // Find highest score

            if (score > bestScore) {

                bestScore = score;

                bestMove = i;

            }

        }

    }


    return bestMove;

}


// ==========================================
// MINIMAX
// ==========================================

function minimax(currentBoard, depth, isMaximizing) {

    const result = checkGameResult(currentBoard);


    // Terminal state

    if (result !== null) {

        if (result.winner === "O") {

            return 10 - depth;

        }

        if (result.winner === "X") {

            return depth - 10;

        }

        if (result.winner === "draw") {

            return 0;

        }

    }


    // AI's turn
    // Maximize score

    if (isMaximizing) {

        let bestScore = -Infinity;


        for (let i = 0; i < currentBoard.length; i++) {

            if (currentBoard[i] === "") {

                currentBoard[i] = "O";


                const score = minimax(
                    currentBoard,
                    depth + 1,
                    false
                );


                currentBoard[i] = "";


                bestScore = Math.max(
                    bestScore,
                    score
                );

            }

        }


        return bestScore;

    }


    // Human's turn
    // Minimize score

    else {

        let bestScore = Infinity;


        for (let i = 0; i < currentBoard.length; i++) {

            if (currentBoard[i] === "") {

                currentBoard[i] = "X";


                const score = minimax(
                    currentBoard,
                    depth + 1,
                    true
                );


                currentBoard[i] = "";


                bestScore = Math.min(
                    bestScore,
                    score
                );

            }

        }


        return bestScore;

    }

}