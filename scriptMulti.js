const player1 = document.querySelector('.player1');
const player2 = document.querySelector('.player2');
const choice1 = document.querySelectorAll('.choice1');
const choice2 = document.querySelectorAll('.choice2');

let player1Choice = '';

choice1.forEach(button => {
    button.addEventListener('click', () => {
        player1Choice = button.dataset.choice;
        
        player1.classList.add('hidden');
        player2.classList.remove('hidden');
    
    }
    );
});

choice2.forEach(button => {
    button.addEventListener('click', () => {
        const player2Choice = button.dataset.choice;
        player2.classList.add('hidden');
        judge(player1Choice, player2Choice);
    });
});

function judge(choice1, choice2) {
    if (choice1 === choice2) {
        alert('It\'s a tie!');
    }
    else if ((choice1 === 'rock' && choice2 === 'scissors') ||
             (choice1 === 'paper' && choice2 === 'rock') ||
             (choice1 === 'scissors' && choice2 === 'paper')) {
        alert('Player 1 wins!');
    } else {
        alert('Player 2 wins!');
    }
};   
