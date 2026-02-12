console.log('Hello!');
const box = document.getElementById('box');
const container = document.querySelector('.container');
const bounceCountA = document.getElementById('bounceCount');
const resetBtn = document.getElementById('resetBtn');

let posX = 275;
let posY = 175;
let velocityX = 2;
let velocityY = 2;
let bounceCount = 0;
let animationId;

function getBounds(){
return {
    width: container.clientWidth,
    height: container.clientHeight,
    boxSize: box.clientWidth,
}
}

function update(){
    const {width, height, boxSize} = getBounds();

    posX += velocityX;
    posY += velocityY;

    if (posX <= 0 || posX + boxSize >= width){
        velocityX *= -1;
        bounceCount++;
    }

        if (posY <= 0 || posY + boxSize >= height){
        velocityY *= -1;
        bounceCount++;
    }
    box.style.left = posX + 'px';
    box.style.top = posY + 'px';
    bounceCountA.textContent = bounceCount;

    animationId = requestAnimationFrame(update);
}

    function resetGame(){
        cancelAnimationFrame(animationId);
        posX = 275;
        posY = 175;
        velocityX = 2;
        velocityY = 2;
        bounceCount = 0;
        bounceCountA.textContent = 0;
        update();
    }

    update();
resetBtn.addEventListener('click', resetGame);





