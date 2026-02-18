const generateBtn = document.getElementById('generate');
const lottoContainer = document.getElementById('lotto-container');

generateBtn.addEventListener('click', () => {
    lottoContainer.innerHTML = ''; // Clear previous sets

    for (let i = 0; i < 5; i++) {
        const lottoNumbers = generateLottoNumbers();
        renderLottoSet(lottoNumbers);
    }
});

function generateLottoNumbers() {
    const lottoNumbers = new Set();
    while (lottoNumbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        lottoNumbers.add(randomNumber);
    }
    return Array.from(lottoNumbers).sort((a, b) => a - b);
}

function renderLottoSet(numbers) {
    const setDiv = document.createElement('div');
    setDiv.className = 'lotto-set';

    numbers.forEach(number => {
        const numDiv = document.createElement('div');
        numDiv.className = 'number';
        numDiv.textContent = number;
        numDiv.style.backgroundColor = getColor(number);
        numDiv.style.color = 'white';
        setDiv.appendChild(numDiv);
    });

    lottoContainer.appendChild(setDiv);
}

function getColor(number) {
    if (number <= 10) {
        return '#f9c941'; // yellow
    } else if (number <= 20) {
        return '#3f88f4'; // blue
    } else if (number <= 30) {
        return '#f45a5a'; // red
    } else if (number <= 40) {
        return '#585858'; // gray
    } else {
        return '#4caf50'; // green
    }
}
