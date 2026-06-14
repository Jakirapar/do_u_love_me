const noBtn = document.getElementById('noBtn');
const messageDiv = document.getElementById('message');

let moveCount = 0;

document.getElementById('yesBtn').addEventListener('click', () => {
  messageDiv.innerHTML = "<h3>❤️ I knew you loved me! ❤️</h3>";
});

noBtn.addEventListener('mouseenter', () => {
  moveButton();
});

noBtn.addEventListener('click', () => {
  moveButton();
  moveCount++;
  if (moveCount >= 10) {
    messageDiv.innerHTML = "<h3>Haha! You can't escape! 😜</h3>";
    noBtn.disabled = true;
  } else {
    showFunnyMessage();
  }
});

function moveButton() {
  const container = document.querySelector('.buttons-container');
  const maxX = container.offsetWidth - noBtn.offsetWidth;
  const maxY = container.offsetHeight - noBtn.offsetHeight;

  const randX = Math.random() * maxX;
  const randY = Math.random() * maxY;

  noBtn.style.position = 'absolute';
  noBtn.style.left = randX + 'px';
  noBtn.style.top = randY + 'px';
}

function showFunnyMessage() {
  const messages = [
    "Try again! 💖",
    "Nope! 🙃",
    "Come on, click Yes! 😘",
    "Not this time! 💕",
    "Are you scared? 😜",
    "Keep trying! ❤️",
  ];
  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  messageDiv.innerHTML = `<h3>${randomMsg}</h3>`;
}