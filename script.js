/// 1. Get the User choice
/// 2. Generate random Computer choice
/// 3. Compare choices and determine winner of the round
/// 4. do it for five rounds



/// GET PLAYER CHOICE BY PROMPT AND CONVERT STRING TO LOWER CASE
function getHumanChoice(){

    const promptChoice = prompt('What is your choice? : \nRock\nPaper\nScissors');
    let playChoice = promptChoice.toLowerCase();

    if (playChoice === 'rock' || playChoice === 'paper' || playChoice === 'scissors'){
            return playChoice;
    }

    else{
          return `invalid`;
    }

}

/// GET COMPUTER CHOICE RANDOMLY
function getComputerChoice(){

    const ranChoice = Math.floor(Math.random() * 3);
    if (ranChoice === 0){

        return "rock";
    }
    else if (ranChoice === 1){
        return "paper";
    }
    else{
        return "scissors";
    }
}



// 5 round game function
function playGame(){
    
    let rounds = 1;
    let playWin = 0;
    let compWin = 0;

// COMPARE PLAYER CHOICE AND COMPUTER CHOICE TO DETERMINE ROUND WINNER
    function playRound(playChoice,compChoice){



        if ((playChoice === "rock" && compChoice ==="scissors") || (playChoice ==="paper" && compChoice === "rock") || (playChoice === "scissors" && compChoice === "paper")){
            alert(`ROUND ${rounds} : Player\nPLAYER ${playChoice} | COMPUTER ${compChoice}`);

            return playWin ++;
        }

        else if (playChoice===compChoice){
            alert(`ROUND ${rounds} DRAW\nPLAYER ${playChoice} | COMPUTER ${compChoice}`);
            return;
        }

        else if (playChoice === `invalid`){
            alert(`Invalid input, please try again!\nPLAYER ${playChoice} | COMPUTER ${compChoice}`);

            return `invalid`;
        }

        else{
            alert(`ROUND ${rounds} Winner : Computer\nPLAYER ${playChoice} | COMPUTER ${compChoice}`);
            return compWin ++;
        }
    }

    for (rounds; rounds < 6; rounds ++){
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice,computerChoice);

    }


    if (playWin > compWin){
        alert(`GAME WINNER PLAYER\nSCORE:\nPlayer = ${playWin}\nComputer = ${compWin}`);
    }

    else if (playWin < compWin){
        alert(`GAME WINNER COMPUTER\nSCORE:\nPlayer = ${playWin}\nComputer = ${compWin}`);
    }

    else{
        alert(`GAME IS A TIE\nSCORE:\nPlayer = ${playWin}\nComputer = ${compWin}`);

    }

}

playGame();

