//ELEMENTOS
const canvas = document.getElementById("game"); // 1. era getElement8yId e canva
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const startButton = document.getElementById("start");

const box = 20;
const canvasSize = 20; // 20 quadrados de 20px = 400px

//VARIAVEIS
let snake;
let food; // 2. era foof
let direction;
let score;
let game;

//INICIAR JOGO
startButton.addEventListener("click", startGame);

function startGame(){
    document.getElementById("menu").style.display="none";
    document.getElementById("gameArea").style.display="block";

    snake = [
        {x: 10, y: 10}
    ];

    direction = "RIGHT";
    score = 0;
    scoreText.innerHTML = score;

    createFood();

    if(game){
        clearInterval(game); // 3. era crearInterval
    }
    game = setInterval(draw, 120);
}

//CRIAR COMIDA
function createFood() {
    food = {
        x: Math.floor(Math.random() * canvasSize),
        y: Math.floor(Math.random() * canvasSize),
    };
}

//TECLADO
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if(key === "ArrowUp" && direction!== "DOWN")
        direction = "UP";

    if(key === "ArrowDown" && direction!== "UP") // 4. era KEY e ==
        direction = "DOWN"; // 5. era ===

    if(key === "ArrowLeft" && direction!== "RIGHT") // 6. era KEY
        direction = "LEFT";

    if(key === "ArrowRight" && direction!== "LEFT") // 7. era ArrowLight
        direction = "RIGHT";
});

//COLISAO
function collision(head, array){
    for (let i = 0; i < array.length; i++){
        if(head.x === array[i].x && head.y === array[i].y)
            return true;
    }
    return false; // 8. tava fora da função e escrito faalse
}

//DESENHAR
function draw() {
    //fundo
    ctx.fillStyle = "#0b1220"; // 9. era fillstyle
    ctx.fillRect(0, 0, canvas.width, canvas.height); // 10. faltava width

    //grade
    ctx.strokeStyle = "#182233";
    ctx.lineWidth = 1; // 11. faltava isso

    for (let i = 0; i <= canvas.width; i += box) { // 12. era i <= box
        ctx.beginPath(); // 13. era begin.Path
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height); // 14. era LineTo
        ctx.stroke();
    }

    for (let i = 0; i <= canvas.height; i += box) { // 15. era canvas.width
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }

    //COMIDA
    ctx.fillStyle = "#ff4444"; // 16. era Fillstyle
    ctx.beginPath(); // 17. era BeginPath
    ctx.arc(
        food.x * box + box/2,
        food.y * box + box/2, // 18. tava faltando isso
        box/2 - 2, // 19. raio
        0,
        Math.PI * 2 // 20. era Math.PI + 2
    );
    ctx.fill();

    //COBRA
    for(let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0? "#00ff99" : "#32cd32"; // 21. era fillstyle

        ctx.fillRect(
            snake[i].x * box + 1,
            snake[i].y * box + 1,
            box - 2,
            box - 2
        );
    }

    //CABECA
    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "UP") headY--;
    if (direction === "DOWN") headY++;
    if (direction === "LEFT") headX--;
    if (direction === "RIGHT") headX++;

    //PASSAR PELAS BORDAS
    if (headX < 0) headX = canvasSize - 1;
    if (headX >= canvasSize) headX = 0; // 22. era head
    if (headY < 0) headY = canvasSize - 1;
    if (headY >= canvasSize) headY = 0; // 23. era head

    //COMEU COMIDA?
    if (headX === food.x && headY === food.y) {
        score++;
        scoreText.innerHTML = score;
        createFood();
    } else {
        snake.pop();
    }

    const newHead = { x: headX, y: headY };

    //BATEU NO PROPRIO CORPO?
    if (collision(newHead, snake)) {
        clearInterval(game);
        setTimeout(() => { // 24. era setTmeout
            alert("💀 Game Over!\n\nPontuação: " + score);
            location.reload();
        }, 100);
        return;
    }

    snake.unshift(newHead); 
}