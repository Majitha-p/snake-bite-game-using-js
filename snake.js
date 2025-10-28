// 1.variable declaratiom
var cvs = document.getElementById("canvas").getContext("2d");
var sPossX = 80;
var sPossY = 80;
var nPossX = 0;
var nPossY = 0;
var fPossX =140;
var fPossY =140;
var snakeTale =[];
var snakeSize = 1;
var score = 0;
var gameStatus = "Ready";
//2. onload ft
window.onload = function(){
    document.addEventListener("keydown", inputControl);
    
    game = setInterval(mainGame, 200);

}


// 3. main game ft
function mainGame(){

    document.getElementById("game-status").innerHTML = gameStatus;

    // update score
    document.getElementById("score").innerHTML = score;

    //move snake
    sPossX += nPossX;
    sPossY += nPossY;

    // control snake movement
    if(sPossX > 400){
        sPossX = 0;
    }
    if(sPossX < 0){
        sPossX = 400;
    }
    if(sPossY > 400){
        sPossY = 0;
    }
    if(sPossY < 0){
        sPossY = 400;
    }
    

    
    // game area

    // bgcolor
    cvs.fillStyle = "black";
    cvs.fillRect(0, 0, 400, 400);
    // grid line
    for (var cl=0; cl<400; cl+=20){
        cvs.moveTo(cl, 0);
        cvs.lineTo(cl,400);
    }
    for (var rl=0; rl<400; rl+=20){
        cvs.moveTo(0, rl);
        cvs.lineTo(400,rl);
    }
    cvs.strokeStyle= "gray";

    cvs.stroke();

    //sname
    cvs.fillStyle= "yellow";
    //cvs.fillRect(sPossX, sPossY, 20, 20);
    for(var i =0; i<snakeTale.length; i++){
        cvs.fillRect(
            snakeTale[i].x, snakeTale[i].y, 20,20
        );

        // game over (snake touch its tail)
        if(sPossX == snakeTale[i].x && sPossY == snakeTale[i].y && snakeSize > 1){
            clearInterval(game);
            gameStatus = "Game Over";
            document.getElementById("game-status").innerHTML = gameStatus;
        }
    }

    // frout
    cvs.fillStyle= "red";
    cvs.fillRect(fPossX, fPossY, 20, 20);

    // if snake eats frout
    if(sPossX == fPossX && sPossY == fPossY){
        snakeSize++;
        score +=10;
        fPossX = Math.floor(Math.random()*20)*20;
        fPossY = Math.floor(Math.random()*20)*20;
    }

    snakeTale.push({x: sPossX, y: sPossY});
    while(snakeTale.length > snakeSize){
        snakeTale.shift();
    }
    



}


//4. input control ft
function inputControl(e){
    console.log(e.keyCode);
    console.log(e.key);
    
    switch (e.keyCode) {
        case 38:
            //up
            nPossY += -20;
            nPossX = 0;
            break;
        case 40:
            //down
            nPossY += 20;
            nPossX = 0;
            break;
        case 39:
            //right
            nPossX += 20;
            nPossY = 0;
            break;
        case 37:
            //left
            nPossX += -20;
            nPossY = 0;
            break;
    
        default:
            break;
    }
    if(e.keyCode == 37 || e.keyCode === 38 || e.keyCode == 39 || e.keyCode == 40){
        gameStatus = "Game Started";
        document.getElementById("game-status").innerHTML = gameStatus;
    }
}