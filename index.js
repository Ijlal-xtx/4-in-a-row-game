const gameContainer = document.querySelector(".gameContainer");
const feedbackElement = document.querySelector(".feedback");
const RestartButton = document.querySelector(".restart-btn");
function displayGameBoard() {
  for (let i = 0; i < 42; i++) {
    const box = document.createElement("div");
    box.className = "box";

    gameContainer.appendChild(box);
  }
}
displayGameBoard();

let player1Turn = true;
let player2Turn = false;
let player1Won = false;
let player2Won = false;
let draw = false;
const cells = document.querySelectorAll(".box");
cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (player1Turn && cell.textContent === "") {
      cell.textContent = "🔴";
      player1Turn = false;
      player2Turn = true;
      giveFeedback();
      checkWinCondition();
    } else if (player2Turn && cell.textContent === "") {
      cell.textContent = "🔵";
      player1Turn = true;
      player2Turn = false;
      giveFeedback();
      checkWinCondition();
    }
  });
});
const winPatterns = [
  // Horizontal
  [0, 1, 2, 3],
  [1, 2, 3, 4],
  [2, 3, 4, 5],
  [3, 4, 5, 6],
  [7, 8, 9, 10],
  [8, 9, 10, 11],
  [9, 10, 11, 12],
  [10, 11, 12, 13],
  [14, 15, 16, 17],
  [15, 16, 17, 18],
  [16, 17, 18, 19],
  [17, 18, 19, 20],
  [21, 22, 23, 24],
  [22, 23, 24, 25],
  [23, 24, 25, 26],
  [24, 25, 26, 27],
  [28, 29, 30, 31],
  [29, 30, 31, 32],
  [30, 31, 32, 33],
  [31, 32, 33, 34],
  [35, 36, 37, 38],
  [36, 37, 38, 39],
  [37, 38, 39, 40],
  [38, 39, 40, 41],

  // Vertical
  [0, 7, 14, 21],
  [7, 14, 21, 28],
  [14, 21, 28, 35],
  [1, 8, 15, 22],
  [8, 15, 22, 29],
  [15, 22, 29, 36],
  [2, 9, 16, 23],
  [9, 16, 23, 30],
  [16, 23, 30, 37],
  [3, 10, 17, 24],
  [10, 17, 24, 31],
  [17, 24, 31, 38],
  [4, 11, 18, 25],
  [11, 18, 25, 32],
  [18, 25, 32, 39],
  [5, 12, 19, 26],
  [12, 19, 26, 33],
  [19, 26, 33, 40],
  [6, 13, 20, 27],
  [13, 20, 27, 34],
  [20, 27, 34, 41],

  // Diagonal down-right "\"
  [0, 8, 16, 24],
  [1, 9, 17, 25],
  [2, 10, 18, 26],
  [3, 11, 19, 27],
  [7, 15, 23, 31],
  [8, 16, 24, 32],
  [9, 17, 25, 33],
  [10, 18, 26, 34],
  [14, 22, 30, 38],
  [15, 23, 31, 39],
  [16, 24, 32, 40],
  [17, 25, 33, 41],

  // Diagonal down-left "/"
  [3, 9, 15, 21],
  [4, 10, 16, 22],
  [5, 11, 17, 23],
  [6, 12, 18, 24],
  [10, 16, 22, 28],
  [11, 17, 23, 29],
  [12, 18, 24, 30],
  [13, 19, 25, 31],
  [17, 23, 29, 35],
  [18, 24, 30, 36],
  [19, 25, 31, 37],
  [20, 26, 32, 38],
];

function checkWinCondition() {
  let options = Array.from(cells).map((cell) => cell.textContent);
  for (let i = 0; i < winPatterns.length; i++) {
    let a = options[winPatterns[i][0]];
    let b = options[winPatterns[i][1]];
    let c = options[winPatterns[i][2]];
    let d = options[winPatterns[i][3]];
    if (a === b && b === c && c === d && a === "🔴") {
      player1Won = true;
      player1Turn = false;
      player2Turn = false;

      cells[winPatterns[i][0]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      cells[winPatterns[i][1]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      cells[winPatterns[i][2]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      cells[winPatterns[i][3]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      giveFeedback();
      return;
    } else if (a === b && b === c && c === d && a === "🔵") {
      player2Won = true;
      player1Turn = false;
      player2Turn = false;
      cells[winPatterns[i][0]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      cells[winPatterns[i][1]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      cells[winPatterns[i][2]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      cells[winPatterns[i][3]].style.setProperty(
        "background-color",
        "green",
        "important"
      );
      giveFeedback();
      return;
    }
  }
  if (!options.includes("")) {
    draw = true;
    player1Turn = false;
    player2Turn = false;
    giveFeedback();
    return;
  }
}
function giveFeedback() {
  if (draw) {
    feedbackElement.textContent = "Draw";
    document.body.style.backgroundColor = "magenta";
  } else if (player1Won) {
    feedbackElement.textContent = "🔴 Wins";
    document.body.style.backgroundColor = "crimson";
  } else if (player2Won) {
    feedbackElement.textContent = "🔵 Wins";
    document.body.style.backgroundColor = "blue";
  } else if (player1Turn) {
    feedbackElement.textContent = "🔴's Turn";
    document.body.style.backgroundColor = "crimson";
  } else if (player2Turn) {
    feedbackElement.textContent = "🔵's Turn";
    document.body.style.backgroundColor = "blue";
  }
}

RestartButton.addEventListener("click", () => {
  player1Turn = true;
  player2Turn = false;
  player1Won = false;
  player2Won = false;
  draw = false;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.style.backgroundColor = 'rgb(136, 136, 136)';
  });
  giveFeedback();
});
giveFeedback();
