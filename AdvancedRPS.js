

let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    loses : 0,
    ties : 0
};

/*
if(!score){
score = {
    wins: 0,
    loses : 0,
    ties : 0
}
}
*/
updateScore();

document.querySelector('.rock-button').addEventListener('click',()=>{
    playGame('Rock'); 
})

document.querySelector('.paper-button').addEventListener('click',()=>{
    playGame('paper'); 
})

document.querySelector('.scissors-button').addEventListener('click',()=>{
    playGame('scissors'); 
})

document.body.addEventListener('keydown',(event)=>{
    if(event.key === 'r'){
        playGame('Rock')
    }
    else if(event.key === 'p'){
        playGame('paper')
    }
    else if(event.key === 's'){
        playGame('scissors')
    }else if(event.key === 'Backspace'){
        document.querySelector('.confirm-reset').innerHTML = `Are you sure you want to reset the score? <button class='confirm-yes'>Yes</button>
        <button class='confirm-no'>No</button>`
        confirmYes=document.querySelector('.confirm-yes');
        confirmNo=document.querySelector('.confirm-no');
        confirmYes.addEventListener('click',()=>{
        score.wins = 0;
        score.loses = 0;
        score.ties = 0;
        localStorage.removeItem('score');
        updateScore()
        document.querySelector('.confirm-reset').innerHTML = ''
        })
        confirmNo.addEventListener('click',()=>{
        document.querySelector('.confirm-reset').innerHTML = ''
        })
        /*document.body.addEventListener('keydown',(event)=>{
            if(event.key === 'y'){
                confirmYes=document.querySelector('.confirm-yes');
                confirmYes.addEventListener('click',()=>{
                score.wins = 0;
                score.loses = 0;
                score.ties = 0;
                localStorage.removeItem('score');
                updateScore()
                document.querySelector('.confirm-reset').innerHTML = ''
                })
            }else if(event.key === 'n'){
                confirmNo=document.querySelector('.confirm-no');
                 document.querySelector('.confirm-reset').innerHTML = ''
            }
        })*/

    
    }else if(event.key === 'a'){
        autoPlay();
    }
})

function playGame(playerMove){
const computerMove = pickComputerMove();
let result = '';
if (playerMove === 'Rock'){
    if(computerMove=== 'Rock'){
        result = 'Tie'
    }else if(computerMove === 'paper'){
        result = 'You lose'
    }else if(computerMove === 'scissors'){
        result = 'You win'
    }

}else if(playerMove=== 'scissors'){
    if(computerMove=== 'scissors'){
        result = 'Tie'
    }else if(computerMove=== 'Rock'){
        result = 'You lose'
    }else if(computerMove=== 'paper'){
        result = 'You win'
    }
}else if(playerMove === 'paper'){
    if(computerMove=== 'paper'){
        result = 'Tie'
    }else if(computerMove === 'scissors'){
        result = 'You lose'
    }else if(computerMove === 'Rock'){
        result = 'You win'
    }
}


if (result === 'You win'){
score.wins += 1;
}else if(result === 'You lose'){
score.loses += 1;
}else if(result === 'Tie'){
score.ties +=1;
}

localStorage.setItem('score', JSON.stringify(score));

updateScore();

document.querySelector('.result').innerHTML = result;

document.querySelector('.Moves').innerHTML = `You 
<img src="${playerMove}.png" class="move-icon">
<img src="${computerMove}.png" class="move-icon">
Computer `;

/*
if((score.loses + score.wins + score.ties) === 10){
    if((score.wins) >(score.loses+score.ties)){
        alert('You won');
        score.wins = 0;
        score.loses = 0;
        score.ties = 0;
        updateScore();
    }else if(score.loses > (score.wins + score.ties)){
        alert('You lost');
        score.wins = 0;
        score.loses = 0;
        score.ties = 0;
        updateScore();
    }else if((score.ties) > (score.wins + score.loses)){
        alert('It is a Tie');
        score.wins = 0;
        score.loses = 0;
        score.ties = 0;
        updateScore();
    }

}*/

}
ResetButton = document.querySelector('.reset-button')
ResetButton.addEventListener('click',()=>{
     document.querySelector('.confirm-reset').innerHTML = `Are you sure you want to reset the score? <button class='confirm-yes'>Yes</button>
    <button class='confirm-no'>No</button>`
    confirmYes=document.querySelector('.confirm-yes');
    confirmNo=document.querySelector('.confirm-no');
    confirmYes.addEventListener('click',()=>{
        score.wins = 0;
        score.loses = 0;
        score.ties = 0;
        localStorage.removeItem('score');
        updateScore()
        document.querySelector('.confirm-reset').innerHTML = ''
    })

    confirmNo.addEventListener('click',()=>{
        document.querySelector('.confirm-reset').innerHTML = ''
    })

    
})
function updateScore(){
document.querySelector('.Score').innerHTML = `Wins:${score.wins}, Loses:${score.loses}, Ties:${score.ties}`;
}

function pickComputerMove(){
    let computerMove = '';
    const randomNumber = Math.random();
    if (randomNumber >= 0 && randomNumber< 1/3 ){
    computerMove = 'Rock';
    }else if(randomNumber>= 1/3 && randomNumber < 2/3){
    computerMove = 'paper';
    }else if(randomNumber>=2/3 && randomNumber < 1 ){
    computerMove = 'scissors';
    }   
    return computerMove;
}


let isAutoPlaying = false;
let intervalId;
// For the function below. A regular function is better because it allows hoisting(callind a function before creating the function)
function autoPlay(){
    AutoPlay = document.querySelector('.Auto-Play');

    if (!isAutoPlaying){
        if(AutoPlay.innerText === 'Auto Play'){
            AutoPlay.innerHTML ='Stop Auto Play'
        }else if(AutoPlay.innerText === 'Stop Auto Play'){
            AutoPlay.innerHTML ='Auto Play'
        }
        intervalId = setInterval(()=> {
            const playerMove = pickComputerMove();
            playGame(playerMove)
        },1000);
    isAutoPlaying = true;
   }else{
    if(AutoPlay.innerText === 'Auto Play'){
        AutoPlay.innerHTML ='Stop Auto Play'
    }else if(AutoPlay.innerText === 'Stop Auto Play'){
        AutoPlay.innerHTML ='Auto Play'
    }
    clearInterval(intervalId)
    isAutoPlaying = false;
   }
}

AutoPlayButton = document.querySelector('.auto-play-button');
AutoPlayButton.addEventListener('click',()=>{
    autoPlay();
})
    
   

