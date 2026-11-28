/// 1. Get the User choice
/// 2. Generate random Computer choice
/// 3. Compare choices and determine winner of the round
/// 4. do it for five rounds



/// GET PLAYER CHOICE BY PROMPT AND CONVERT STRING TO LOWER CASE
function playerChoice(){

    const promptChoice = prompt('What is your choice? : \nRock\nPaper\nScissors');

    let playChoice = promptChoice.toLowerCase();
    return playChoice;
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


function choiceCompare(playChoice,compChoice){


    /// Player Wins
    // Player = Rock     comp = Scissors
    // Player = Paper    comp = Rock
    // Player = Scissors comp = Paper


    // 

    playerWin = 0;
    compWin = 0;

    if ((playChoice === "rock" && compChoice == "scissors") ||
        (playChoice === "rock" && compChoice == "scissors") ||
        (playChoice === "rock" && compChoice == "scissors")){

            prompt(`Winner : Player`)
            return playerWin = 1, compWin = 0;
        }

    
    else if (playChoice === compChoice){
        prompt(`It's a Draw!`)
        return playWin = 0, compWin = 0;
    }

    else{
        prompt(`Winner : Computer`)
        return playWin = 0, compWin =1;
    }
    

}

let player = console.log(playerChoice());
let computer = console.log(computerChoice());



console.log()