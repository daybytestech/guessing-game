const gameResult = document.querySelector(".game-result");
const player1 = document.querySelector(".player-1-result");
const player2 = document.querySelector(".player-2-result");

function startGame (){
    setTimeout(function(){   
        let generatedNumber1 = Math.floor(Math.random()*10)+1;
        let generatedNumber2 = Math.floor(Math.random()*10)+1;
        player1.innerText = generatedNumber1;
        player2.innerText = generatedNumber2; 
        if(player1.innerText > player2.innerText){
        gameResult.innerText = "Player One Wins 🥳 !!";
    }
        else if(player1.innerText == player2.innerText){
            gameResult.innerText = "Its a draw 😇 !!";
        }
    else{
        gameResult.innerText = "Player two Wins 🥳 !!";
    }
    }, 1000)

}