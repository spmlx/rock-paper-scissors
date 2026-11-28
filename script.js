/// 1. Get the User choice
/// 2. Generate random Computer choice
/// 3. Compare choices and determine winner of the round
/// 4. do it for five rounds



/// GET PLAYER CHOICE BY PROMPT AND CONVERT STRING TO LOWER CASE
function playerChoice(){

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
function computerChoice(){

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



// COMPARE PLAYER CHOICE AND COMPUTER CHOICE TO DETERMINE ROUND WINNER
function choiceCompare(playChoice,compChoice){


    /// Player Wins
    // Player = Rock     comp = Scissors
    // Player = Paper    comp = Rock
    // Player = Scissors comp = Paper

    // 
    let playWin = 0
    let compWin = 0

    if ((playChoice === "rock" && compChoice ==="scissors") || (playChoice ==="paper" && compChoice === "rock") || (playChoice === "scissors" && compChoice === "paper")){
            alert(`Winner : Player`)
            return playWin ++;
        }

    else if (playChoice===compChoice){
        alert(`It's a DRAW!`)   
        return;
    }

    else if (playChoice === `invalid`){
        alert(`Invalid input, please try again!`)
        return `invalid`;
    }

    else{
        alert(`Winner : Computer`)
        return compWin ++;

    }
    

}


let play1 = playerChoice();
let comp1 = computerChoice();


console.log(play1);
console.log(comp1);

let winner = choiceCompare(play1,comp1);

console.log(winner);