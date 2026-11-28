/// 1. Get the User choice
/// 2. Generate random Computer choice
/// 3. Compare choices and determine winner of the round
/// 4. do it for five rounds


function playerChoice(){

    const promptChoice = prompt('What is your choice? : \nRock\nPaper\nScissors');

    let playChoice = promptChoice.toLowerCase();
    return playChoice;
}



