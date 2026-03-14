 let score=JSON.parse(localStorage.getItem
    ('score')) || {
          wins: 0,
            losses: 0,
            ties: 0
    };
   updateScoreElement();
    // or
    /*
    if(score ===null){//!score
        score={
            wins: 0,
            losses: 0,
            ties: 0
        }
    }
        */

    // console.log(localStorage.getItem('score'));// json


    let isAutoPlaying=false;
    let intervalId;
    // const autoPlay=()=>{
      
    // };
    function autoPlay(){
        if(!isAutoPlaying){
            intervalId=setInterval(() => {
            const playerMove= pickComputerMove();
            playGame(playerMove);
            },1000);
            isAutoPlaying=true;
        }else {
            clearInterval(intervalId);
            isAutoPlaying=false
        }

    }

    function playGame(playerMove){
        console.log(pickComputerMove());
        const computerMove=pickComputerMove();
        // console.log(computerMove);
        let result='';
        if (playerMove=== 'scissors'){
            if(computerMove === 'rock'){
            result='you lose.';
            } else if (computerMove === 'paper'){
                result='you win.';
            }else if(computerMove === 'scissors'){
                result='Tie.';
            }

        } else if(playerMove=== 'paper'){
            
            if(computerMove === 'rock'){
                result='you win.';
            } else if (computerMove === 'paper'){
                result='tie.';
            }else if(computerMove === 'scissors'){
                result='you lose.';
            }
            
        } else if (playerMove==='rock'){
        if(computerMove === 'rock'){
                result='Tie.';
            } else if (computerMove === 'paper'){
                result='you lose.';
            }else if(computerMove === 'scissors'){
                result='you win.';
            }
        }
        if (result === 'you win.'){
            score.wins += 1;
        }else if(result=== 'you lose.'){
            score.losses +=1;
        }else if(result=== 'Tie.'){
            score.ties+=1;
        }
        
        localStorage.setItem('score',JSON.stringify(score));
        
        //  document.querySelector('.js-score')
        //      .innerHTML=`wins: ${score.wins}, losses: 
        //       ${score.losses}, Ties: ${score.ties}`;

    updateScoreElement();

    document.querySelector('.js-result').innerHTML=result;
    document.querySelector('.js-moves').innerHTML=`
         you 
        <img src="images/${playerMove}-emoji.png" alt="" class="move-icon">
        <img src="images/${computerMove}-emoji.png" alt="" class="move-icon">
        computer`;
   
    }
    function updateScoreElement(){
     document.querySelector('.js-score')
      .innerHTML=`wins: ${score.wins}, losses: ${score.losses}, Ties: ${score.ties}`;

    }
    function pickComputerMove(){
        let computerMove='';
        const randomNumber=Math.random();

        if(randomNumber >= 0 && randomNumber < 1/3){
            computerMove='rock';

        }else if(randomNumber >=1/3 && randomNumber < 2/3){
            computerMove='paper';

        }else if(randomNumber >=2/3 && randomNumber < 1){
            computerMove='scissors';
        }
        // return 5;
        // return 'rock';
        // return; // undefind
        // after return nothing is not run
        // console.log('aftern return');
        return computerMove;

        

    }