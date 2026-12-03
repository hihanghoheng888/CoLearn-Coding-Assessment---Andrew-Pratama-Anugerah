const player1 = document.querySelector('.player1');
const choice1 = document.querySelectorAll('.choice1');

let player1Choice = '';


choice1.forEach(button => {
    button.addEventListener('click', () => {
        player1Choice = button.dataset.choice;
        judge(player1Choice);
    });
});

function judge(choice1) {
    const computerChoice = getComputerChoice();
    if (choice1 === computerChoice) {
        alert('It\'s a tie!');
    }
    else if ((choice1 === 'rock' && computerChoice === 'scissors') ||
             (choice1 === 'paper' && computerChoice === 'rock') ||
             (choice1 === 'scissors' && computerChoice === 'paper')) {
        alert('You win!');
    } else {
        alert('Computer wins!');
    }
};

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}