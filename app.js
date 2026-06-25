const player = document.getElementById("player");
const rock = document.getElementById("rock");
const scoreElement = document.getElementById("score");
const startBtn = document.getElementById("startBtn");
const game = document.getElementById("game");

let jumping = false;
let score = 0;
let speed = 5;
let gameRunning = false;

function jump() {
    if (jumping || !gameRunning) return;

    jumping = true;

    let up = 0;

    const jumpUp = setInterval(() => {
        up += 5;
        player.style.bottom = up + "px";

        if (up >= 100) {
            clearInterval(jumpUp);

            const jumpDown = setInterval(() => {
                up -= 5;
                player.style.bottom = up + "px";

                if (up <= 0) {
                    clearInterval(jumpDown);
                    player.style.bottom = "0px";
                    jumping = false;
                }
            }, 20);
        }
    }, 20);
}

function startGame() {
    score = 0;
    speed = 5;
    gameRunning = true;

    scoreElement.textContent = "Punkte: 0";
    rock.style.right = "-50px";

    startBtn.disabled = true;
}

document.addEventListener("keydown", e => {
    if (e.code === "Space") {
        jump();
    }
});

game.addEventListener("touchstart", jump);
game.addEventListener("click", jump);

startBtn.addEventListener("click", startGame);

setInterval(() => {
    if (!gameRunning) return;

    let rockPos = parseInt(rock.style.right || "-50");

    rockPos += speed;
    rock.style.right = rockPos + "px";

    const playerBottom = parseInt(player.style.bottom || "0");

    if (
        rockPos > 340 &&
        rockPos < 390 &&
        playerBottom < 40
    ) {
        alert("Game Over!\nPunkte: " + score);

        gameRunning = false;
        startBtn.disabled = false;
        return;
    }

    if (rockPos > 520) {
        rockPos = -50;
        rock.style.right = "-50px";

        score++;
        scoreElement.textContent = "Punkte: " + score;

        speed += 0.2;
    }
}, 20);

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js");
    });
}