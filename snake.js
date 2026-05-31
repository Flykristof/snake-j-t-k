const canvas = document.getElementById("game-board");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 600;

const gridSize = 25;
const tileCount = canvas.width / gridSize;

let snake = [{ x: 12, y: 12 }];
let food = { x: 5, y: 5 };

let dx = 0;
let dy = 0;
let score = 0;
let gameSpeed = 90;
let gameOver = false;

const scoreContainer = document.createElement("div");
scoreContainer.id = "score-container";
scoreContainer.innerText = "PONTOK: 0";
document.body.insertBefore(scoreContainer, canvas);

function main() {
    if (gameOver) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#ff0055";
        ctx.font = "bold 40px 'Segoe UI'";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ff0055";
        ctx.fillText("JÁTÉK VÉGE", canvas.width / 2 - 120, canvas.height / 2 - 20);

        ctx.fillStyle = "#ffffff";
        ctx.font = "20px 'Segoe UI'";
        ctx.shadowBlur = 0;
        ctx.fillText("Nyomd meg az F5-öt az újraindításhoz!", canvas.width / 2 - 160, canvas.height / 2 + 30);
        return;
    }

    setTimeout(function onTick() {
        clearCanvas();
        drawFood();
        moveSnake();
        drawSnake();
        checkGameOver();
        main();
    }, gameSpeed);
}

function clearCanvas() {
    ctx.fillStyle = "#161b22";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    for (let i = 0; i < tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * gridSize, 0);
        ctx.lineTo(i * gridSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * gridSize);
        ctx.lineTo(canvas.width, i * gridSize);
        ctx.stroke();
    }
}

function drawSnake() {
    snake.forEach((part, index) => {
        const isHead = index === 0;
        
        if (isHead) {
            ctx.fillStyle = "#00ffcc";
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#00ffcc";
        } else {
            ctx.fillStyle = "#00aa88";
            ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.roundRect(part.x * gridSize + 1, part.y * gridSize + 1, gridSize - 2, gridSize - 2, 5);
        ctx.fill();

        if (isHead) {
            ctx.fillStyle = "#000000";
            ctx.shadowBlur = 0;
            ctx.fillRect(part.x * gridSize + 6, part.y * gridSize + 6, 4, 4);
            ctx.fillRect(part.x * gridSize + 14, part.y * gridSize + 6, 4, 4);
        }
    });
}

function moveSnake() {
    if (dx === 0 && dy === 0) return;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    if (snake[0].x === food.x && snake[0].y === food.y) {
        score += 10;
        scoreContainer.innerText = `PONTOK: ${score}`;
        generateFood();
    } else {
        snake.pop();
    }
}

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    const keyPressed = event.keyCode;
    const goingUp = dy === -1;
    const goingDown = dy === 1;
    const goingRight = dx === 1;
    const goingLeft = dx === -1;

    if (keyPressed === 37 && !goingRight) { dx = -1; dy = 0; }
    if (keyPressed === 38 && !goingDown)  { dx = 0; dy = -1; }
    if (keyPressed === 39 && !goingLeft)  { dx = 1; dy = 0; }
    if (keyPressed === 40 && !goingUp)    { dx = 0; dy = 1; }
}

function drawFood() {
    ctx.fillStyle = "#ff0055";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff0055";
    
    ctx.beginPath();
    ctx.arc(food.x * gridSize + gridSize/2, food.y * gridSize + gridSize/2, gridSize/2 - 2, 0, 2 * Math.PI);
    ctx.fill();
    ctx.shadowBlur = 0;
}

function generateFood() {
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);

    snake.forEach(part => {
        if (part.x === food.x && part.y === food.y) generateFood();
    });
}

function checkGameOver() {
    if (snake[0].x < 0 || snake[0].x >= tileCount || snake[0].y < 0 || snake[0].y >= tileCount) {
        gameOver = true;
    }
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            gameOver = true;
        }
    }
}

main();