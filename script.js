// DEFINE INSTANT CONSTANTS FOR THE GAME
let symbols = ['X', 'O'];
let counter = 0;

// DEFINE FUNCTIONS
// Define function to reset and clear the game board
function resetGameBoard() {
  let squares = document.querySelectorAll(".squares");
  for (let i = 0; i < squares.length; i++) {
    squares[i].checked = false;
    squares[i].removeAttribute("disabled");
    squares[i].dataset.checked = "false";
    squares[i].dataset.order = "";
    if (squares[i].classList.length > 1) {
      for (let j = 1; j<squares[i].classList.length; j++) {
        squares[i].classList.remove(squares[i].classList[j]);
      }
    }
  }
  counter = 0;
  let gameBoard = document.querySelector("#game-board");
  gameBoard.style.zIndex = "1";
}

// Define function to start and choose game mode
function chooseGameMode() {
  let gameMode = document.querySelector("#game-mode");
  gameMode.classList.remove("hidden");
  gameMode.style.zIndex = "1";
  let startingPage = document.querySelector("#starting-page");
  startingPage.classList.add("hidden");
  startingPage.style.zIndex = "-1";
};

// Define function for classic game mode
function classic() {
  resetGameBoard();
  let gameBoard = document.querySelector("#game-board");
  gameBoard.dataset.gameMode = "classic";
  gameBoard.classList.remove("hidden");
  gameBoard.style.zIndex = "1";
  let gameMode = document.querySelector("#game-mode");
  gameMode.classList.add("hidden");
  gameMode.style.zIndex = "-1";
}

// Define function for modern game mode
function modern() {
  resetGameBoard();
  let gameBoard = document.querySelector("#game-board");
  gameBoard.dataset.gameMode = "modern";
  gameBoard.classList.remove("hidden");
  gameBoard.style.zIndex = "1";
  let gameMode = document.querySelector("#game-mode");
  gameMode.classList.add("hidden");
  gameMode.style.zIndex = "-1";
}

// Define function to back to menu from game mode choosing
function closeGameMode() {
  let gameMode = document.querySelector("#game-mode");
  gameMode.classList.add("hidden");
  gameMode.style.zIndex = "-1";
  let startingPage = document.querySelector("#starting-page");
  startingPage.classList.remove("hidden");
  startingPage.style.zIndex = "1";
}

// Define function to open the setting menu
function openSetting() {
  let setting = document.querySelector("#setting");
  setting.classList.remove("hidden");
  setting.style.zIndex = "1";
};

// Define function to close the setting menu
function closeSetting() {
  let setting = document.querySelector("#setting");
  setting.classList.add("hidden");
  setting.style.zIndex = "-1";
  // let startingPage = document.querySelector("#starting-page");
  // startingPage.style.zIndex = "1";
}

// Define function to close the game board
function closeGameBoard() {
  let gameBoard = document.querySelector("#game-board");
  gameBoard.classList.add("hidden");
  gameBoard.style.zIndex = "-1";
  let startingPage = document.querySelector("#starting-page");
  startingPage.classList.remove("hidden");
  startingPage.style.zIndex = "1";
  let modal = document.querySelector("[data-modal]");
  modal.close();
  closeSetting();
}

// Define function to check if the game is over
function checkWin() {
  let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for(let i=0; i<winningCombinations.length; i++) {
    let [a, b, c] = winningCombinations[i];
    if (squares[a].classList.toString() === squares[b].classList.toString() && squares[b].classList.toString() === squares[c].classList.toString() && squares[a].dataset.checked === "true" && squares[b].dataset.checked === "true" && squares[c].dataset.checked === "true") {
      if (squares[a].classList.contains('O')) {
        return [true, 'O'];
      }
      return [true, 'X'];
    }
  }
  let draw = true;
  for (let i=0; i<squares.length; i++) {
    if (squares[i].dataset.checked === "false") {
      draw = draw && false;
    }
  }
  if (draw) {
    return ["end", "Draw"]
  }
  return [false, null];
};

// Define function to handle the click event on the game board
function endGame(win, winner) {
  // console.log(win, winner);
  let message = document.querySelector("#message");
  if (win === "end") {
    message.innerText = "Draw!";
    squares.forEach(square => {
      square.setAttribute("disabled", true);
    });
    let modal = document.querySelector("[data-modal]");
    modal.showModal();
  } 
  else if (win) {
    message.innerText = winner + " won!";
    squares.forEach(square => {
      square.setAttribute("disabled", true);
      square.classList.remove("disappear");
    });
    let modal = document.querySelector("[data-modal]");
    modal.showModal();
  }
};


// SET UP EVENT LISTENERS
// Set up event listener for changing background color
let bgColor = document.querySelector("#bg-color");
bgColor.addEventListener("change", () => {
  document.documentElement.style.setProperty("--bg-color", bgColor.value);
})

// Set up event listener for changing text color
let textColor = document.querySelector("#text-color");
textColor.addEventListener("change", () => {
  document.documentElement.style.setProperty("--text-color", textColor.value);
})

// Set up event listener for changing layout color
let layoutColor = document.querySelector("#layout-color");
layoutColor.addEventListener("change", () => document.documentElement.style.setProperty("--layout-color", layoutColor.value));

// Set up event listener for changing O's color
let OColor = document.querySelector("#O-color");
OColor.addEventListener("change", () => document.documentElement.style.setProperty("--O-color", OColor.value));

// Set up event listener for changing O's background color
let OBgColor = document.querySelector("#O-bg-color");
OBgColor.addEventListener("change", () => document.documentElement.style.setProperty("--O-bg-color", OBgColor.value));

// Set up event listener for changing X's color
let XColor = document.querySelector("#X-color");
XColor.addEventListener("change", () => document.documentElement.style.setProperty("--X-color", XColor.value));

// Set up event listener for changing X's background color
let XBgColor = document.querySelector("#X-bg-color");
XBgColor.addEventListener("change", () => document.documentElement.style.setProperty("--X-bg-color", XBgColor.value));

// Set up event listener for the game board and to handle each move
let squares = document.querySelectorAll(".squares");
let gameBoard = document.querySelector("#game-board");
squares.forEach((square) => {
  square.addEventListener("click", (e) => {
    console.log(e.target.id);
    e.target.checked = false;
    e.target.dataset.checked = true;
    e.target.setAttribute("disabled", true);
    e.target.classList.add(symbols[counter % 2]);
    if (counter >= 5 && gameBoard.dataset.gameMode === "modern") {
      e.target.dataset.order = 5;
      let chosenSquares = document.querySelectorAll("[data-order]");
      for (let i=0; i<chosenSquares.length; i++) {
        if (chosenSquares[i].dataset.order === "disappear") {
          console.log(chosenSquares[i].classList);
          chosenSquares[i].dataset.order = "";
          chosenSquares[i].classList.remove(chosenSquares[i].classList[2]);
          chosenSquares[i].classList.remove(chosenSquares[i].classList[1]);
        }
        else if (chosenSquares[i].dataset.order === "0") {
          chosenSquares[i].dataset.order = "disappear";
          chosenSquares[i].classList.add("disappear");
          chosenSquares[i].checked = false;
          chosenSquares[i].removeAttribute("disabled");
          chosenSquares[i].dataset.checked = "false";
        }
        else if (chosenSquares[i].dataset.order !== "") {
          let order = parseInt(chosenSquares[i].dataset.order);
          order--;
          chosenSquares[i].dataset.order = order;
          if (chosenSquares[i].classList.contains("disappear")) {
            chosenSquares[i].classList.remove("disappear");
          }
        }
      }
    }
    else {
      e.target.dataset.order = counter;
    }
    counter++;
    let [win, winner] = checkWin();
    endGame(win, winner);
  });
})


