const generateButton = document.getElementById('generate-button');
const numbersContainer = document.getElementById('numbers-container');

generateButton.addEventListener('click', () => {
  numbersContainer.innerHTML = ''; // Clear previous numbers
  const lottoNumbers = new Set();
  while (lottoNumbers.size < 6) {
    lottoNumbers.add(Math.floor(Math.random() * 45) + 1);
  }

  const sortedNumbers = Array.from(lottoNumbers).sort((a, b) => a - b);
  
  sortedNumbers.forEach(number => {
    const ball = document.createElement('div');
    ball.classList.add('ball');
    ball.textContent = number;
    ball.style.backgroundColor = getRandomColor();
    numbersContainer.appendChild(ball);
  });
});

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
