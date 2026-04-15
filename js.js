let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// 1. Start the game
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game is started");
        started = true;
        levelUp();
    }
});

// 2. Flash Animations
function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250); 
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 150); 
}

// 3. Level Up Logic
function levelUp() {
    userSeq = []; 
    level++;
    h2.innerText = `Level ${level}`;

    
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    
    
    gameSeq.push(randColor);
    console.log("Game Sequence:", gameSeq);

    btnFlash(randBtn);
}

// 4. Checking the User's Answer
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000); 
        }
    } else {
        // If they click the wrong color, game over
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to restart.`;
        
        document.querySelector("body").classList.add("game-over");
        setTimeout(function() {
            document.querySelector("body").classList.remove("game-over");
        }, 150);

        reset();
    }
}

// 5. Handling User Button Clicks
function btnPress() {
    let btn = this;
    userFlash(btn);

   
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// 6. Reset Game
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}