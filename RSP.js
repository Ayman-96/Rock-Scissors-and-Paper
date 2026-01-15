const result = JSON.parse(localStorage.getItem("result")) || {
  wins: 0,
  losses: 0,
  draw: 0,
}; // The score was saved as JSON String so we gotta convert it back to an object
//if it couldnt find valuee for 'result' then we gave JS a default value, it prevents error ALso usefull for localStrorage.removeItem()
updateScoreElement(); // function for updating the score directly without need to refresh

let computerMove = "";

function computerChoose() {
  const randomMove = Math.random();
  if (randomMove < 0.33333) {
    computerMove = "Rock";
  } else if (randomMove > 0.33333 && randomMove < 0.6666) {
    computerMove = "Paper";
  } else {
    computerMove = "Scissors";
  }
}
// User choose
document.querySelector(".rock").addEventListener("click", () => {
  // cant directy here write computerChoose(); cuz
  userMove = "Rock"; // it(computerChoose(); ) runs the function , not creaing
  computerChoose();
  compareMoves(userMove, computerMove);
});
document.querySelector(".paper").addEventListener("click", () => {
  // cant directy here write computerChoose(); cuz
  userMove = "Paper"; // it(computerChoose(); ) runs the function , not creaing
  computerChoose();
  compareMoves(userMove, computerMove);
});
document.querySelector(".scissors").addEventListener("click", () => {
  // cant directy here write computerChoose(); cuz
  userMove = "Scissors"; // it(computerChoose(); ) runs the function , not creaing
  computerChoose();
  compareMoves(userMove, computerMove);
});
// choosing by clicking keys
document.body.addEventListener("keydown", (event) => {
  if (event.key === "r") {
    userMove = "Rock"; // it(computerChoose(); ) runs the function , not creaing
    computerChoose();
    compareMoves(userMove, computerMove);
  } else if (event.key === "p") {
    userMove = "Paper"; // it(computerChoose(); ) runs the function , not creaing
    computerChoose();
    compareMoves(userMove, computerMove);
  } else if (event.key === "s") {
    userMove = "Scissors"; // it(computerChoose(); ) runs the function , not creaing
    computerChoose();
    compareMoves(userMove, computerMove);
  } else if (event.key === "a") {
    autoPlay();
  } else if (event.key === "Backspace") {
    resetGame();
  }
});

function compareMoves(userMove, computerMove) {
  // the game starts from here. (the moves are picked now).
  if (userMove === computerMove) {
    //DRAW CODE
    result.draw++;
    movesElement(userMove, computerMove);
    let winner = "tie";
    winConditionElement(winner);
  } else if (
    //WINING CONDITION CODE
    (userMove === "Rock" && computerMove === "Scissors") ||
    (userMove === "Paper" && computerMove === "Rock") ||
    (userMove === "Scissors" && computerMove === "Paper")
  ) {
    result.wins++;
    movesElement(userMove, computerMove);
    let winner = "won";
    winConditionElement(winner);
  } else {
    //LOSING CONDITION CODE
    result.losses++;
    movesElement(userMove, computerMove);
    let winner = "lose";
    winConditionElement(winner);
  }
  localStorage.setItem("result", JSON.stringify(result)); //using JSON.stringify Cuz local storage only works with 'Strings'.
  updateScoreElement();
}
function updateScoreElement() {
  document.querySelector(
    ".js-score"
  ).innerHTML = `Wins: ${result.wins}, Losses: ${result.losses}, Draw: ${result.draw}`;
}
function movesElement(userMove, compareMoves) {
  document.querySelector(
    ".js-moves"
  ).innerHTML = `[ You : {${userMove}} - {${computerMove}} : Bot ]`;
}
function winConditionElement(winner) {
  let result = winner === "won" ? "You Won" : "You Lose";
  if (winner === "tie") {
    result = "Draw";
  }
  document.querySelector(".js-result").innerHTML = result;
  return result;
}
document.querySelector(".auto-play").addEventListener("click", function () {
  autoPlay(this);
});
let isAutoPlaying = false; // for first time
let intervalID; // put it outside cuz if inside function : its id always changes.
function autoPlay() {
  // same code as computerMover but for user auto
  if (!isAutoPlaying) {
    // TRUE
    this.innerText === "Auto Play"
      ? (this.innerText = "Stop")
      : (this.innerText = "Auto Play");

    intervalID = setInterval(function () {
      const autoUser = Math.random();
      if (autoUser < 0.33333) {
        userMove = "Rock";
      } else if (autoUser > 0.33333 && autoUser < 0.6666) {
        userMove = "Paper";
      } else {
        userMove = "Scissors";
      }

      computerChoose(); // let computer choose its move
      compareMoves(userMove, computerMove);
    }, 1000);
    isAutoPlaying = true; // so next time onclick it to stop : !isAutoPlaying = false.
  } else {
    clearInterval(intervalID);
    isAutoPlaying = false;
  }
}
//document.querySelector('.Reset').addEventListener('click',()=>{resetGame()});
function resetGame() {
  result.wins = 0;
  result.losses = 0;
  result.draw = 0;
  localStorage.setItem("result", JSON.stringify(result));
  updateScoreElement();
  document.querySelector(".js-result").innerHTML = "";
  document.querySelector(".js-moves").innerHTML = "";
  alert("Results Reseted to 0 Successfully.");
}
document.querySelector(".Reset").addEventListener("click", () => {
  document.querySelector(".ask").innerHTML = "Do You Want to Reset?";
  document.querySelector(".yes-button").innerHTML = "Yes";
  document.querySelector(".yes-button").addEventListener("click", () => {
    resetGame();
    document.querySelector(".yes-button").innerHTML = "";
    document.querySelector(".no-button").innerHTML = "";
    document.querySelector(".ask").innerHTML = "";
  });
  document.querySelector(".no-button").innerHTML = "No";
  document.querySelector(".no-button").addEventListener("click", () => {
    document.querySelector(".no-button").innerHTML = "Stays";
    document.querySelector(".yes-button").innerHTML = "";
    document.querySelector(".ask").innerHTML = "";
    setInterval(() => {
      document.querySelector(".no-button").innerHTML = "";
    }, 2000);
  });
});
//Test Git Update.
