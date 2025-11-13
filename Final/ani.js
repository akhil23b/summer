  function startGame() {
    document.getElementById('roundModal').style.display = 'flex';
  }

  function startMatch(rounds) {
    alert(`Starting match with ${rounds} rounds!`);
    // Redirect or logic can be added here
    // Example: window.location.href = `game.html?rounds=${rounds}`;
  }
  let totalRounds = 0;
  let currentRound = 1;
  let userScore = 0;
  let compScore = 0;


    function startMatch(rounds) {
    totalRounds = rounds;
    document.getElementById('roundModal').style.display = 'none';
    document.getElementById('loader').style.display = 'flex';

    setTimeout(() => {
      document.getElementById('loader').style.display = 'none';
      
      
      document.getElementById('gameBoxWrapper').style.display = 'flex';

      updateScoreboard(); 
    }, 2000);
  }




  function playRound(userChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const compChoice = choices[Math.floor(Math.random() * 3)];

    const yourChoiceDiv = document.getElementById('yourChoice');
    const compChoiceDiv = document.getElementById('compChoice');

    // Clear previous images
    yourChoiceDiv.innerHTML = '';
    compChoiceDiv.innerHTML = '';

    // Create user image
    const playerImg = document.createElement('img');
    playerImg.src = `picture/${userChoice}.png`;
    playerImg.alt = userChoice;
    playerImg.style.opacity = 0;

    // Create bot image
    const compImg = document.createElement('img');
    compImg.src = `picture/${compChoice}.png`;
    compImg.alt = compChoice;
    compImg.style.opacity = 0;

    // Append to DOM
    yourChoiceDiv.appendChild(playerImg);
    compChoiceDiv.appendChild(compImg);

    // Trigger fade-in
    setTimeout(() => {
      playerImg.style.opacity = 1;
      compImg.style.opacity = 1;
    }, 100);

    // Result logic
    const result = getWinner(userChoice, compChoice);
    if (result === 'win') userScore++;
    else if (result === 'lose') compScore++;

    updateScoreboard();

    if (currentRound === totalRounds) {
      setTimeout(() => {
        alert(userScore > compScore ? "🎉 You Win!" : userScore < compScore ? "😢 You Lose!" : "🤝 It's a Tie!");
        location.reload();
      }, 1000);
    } else {
      currentRound++;
    }
  }



  function updateScoreboard() {
    document.getElementById('userScore').textContent = userScore;
    document.getElementById('compScore').textContent = compScore;
    document.getElementById('roundNum').textContent = currentRound;
  }

  function getWinner(user, comp) {
    if (user === comp) return 'tie';
    if (
      (user === 'rock' && comp === 'scissors') ||
      (user === 'paper' && comp === 'rock') ||
      (user === 'scissors' && comp === 'paper')
    ) return 'win';
    return 'lose';
  }

  function emoji(choice) {
    return choice === 'rock' ? '🪨' : choice === 'paper' ? '📄' : '✂️';
  }
