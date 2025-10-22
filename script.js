const wordEl = document.getElementById('word');
const wrongLettersEl = document.getElementById('wrong-letters');
const playAgainBtn = document.getElementById('play-button');
const popup = document.getElementById('popup-container');
const notification = document.getElementById('notification-container');
const finalMessage = document.getElementById('final-message');
const finalMessageRevealWord = document.getElementById('final-message-reveal-word');

// Score elements
const winsCountEl = document.getElementById('wins-count');
const lossesCountEl = document.getElementById('losses-count');
const totalGamesEl = document.getElementById('total-games');

const figureParts = document.querySelectorAll('.figure-part');

const words = [
  // Technology & Programming
  'application', 'programming', 'interface', 'wizard', 'algorithm', 'database', 'software', 'hardware',
  'javascript', 'python', 'html', 'css', 'react', 'nodejs', 'express', 'mongodb', 'mysql',
  'framework', 'library', 'compiler', 'debugger', 'terminal', 'console', 'repository', 'version',
  'control', 'deployment', 'server', 'client', 'api', 'rest', 'json', 'xml', 'http', 'https',
  
  // Animals
  'elephant', 'giraffe', 'kangaroo', 'penguin', 'dolphin', 'butterfly', 'dragonfly', 'hummingbird',
  'octopus', 'rhinoceros', 'hippopotamus', 'crocodile', 'alligator', 'cheetah', 'leopard', 'panther',
  'gorilla', 'chimpanzee', 'orangutan', 'zebra', 'flamingo', 'peacock', 'toucan', 'parrot',
  'shark', 'whale', 'seahorse', 'starfish', 'jellyfish', 'turtle', 'frog', 'salamander',
  
  // Food & Cooking
  'spaghetti', 'lasagna', 'pizza', 'hamburger', 'sandwich', 'chocolate', 'vanilla', 'strawberry',
  'blueberry', 'raspberry', 'pineapple', 'watermelon', 'cantaloupe', 'broccoli', 'cauliflower',
  'asparagus', 'mushroom', 'avocado', 'cucumber', 'eggplant', 'artichoke', 'zucchini', 'spinach',
  'restaurant', 'kitchen', 'chef', 'recipe', 'ingredient', 'seasoning', 'marinade', 'sauce',
  
  // Nature & Weather
  'mountain', 'volcano', 'waterfall', 'canyon', 'desert', 'forest', 'jungle', 'meadow',
  'rainbow', 'thunderstorm', 'hurricane', 'tornado', 'blizzard', 'snowstorm', 'lightning',
  'sunshine', 'sunset', 'sunrise', 'twilight', 'dawn', 'dusk', 'constellation', 'galaxy',
  'planet', 'comet', 'meteor', 'eclipse', 'aurora', 'borealis', 'crystal', 'diamond',
  
  // Sports & Activities
  'basketball', 'football', 'baseball', 'tennis', 'volleyball', 'badminton', 'hockey', 'soccer',
  'swimming', 'drowning', 'surfing', 'skiing', 'snowboarding', 'skateboarding', 'cycling',
  'running', 'jogging', 'marathon', 'gymnastics', 'wrestling', 'boxing', 'karate', 'judo',
  'yoga', 'pilates', 'meditation', 'hiking', 'camping', 'fishing', 'hunting', 'gardening',
  
  // Music & Entertainment
  'guitar', 'piano', 'violin', 'trumpet', 'saxophone', 'drum', 'microphone', 'speaker',
  'concert', 'symphony', 'orchestra', 'choir', 'singer', 'musician', 'composer', 'conductor',
  'theater', 'cinema', 'movie', 'documentary', 'animation', 'cartoon', 'comedy', 'drama',
  'romance', 'thriller', 'adventure', 'fantasy', 'science', 'fiction', 'mystery', 'horror',
  
  // Travel & Places
  'airplane', 'helicopter', 'submarine', 'cruise', 'yacht', 'motorcycle', 'scooter', 'truck',
  'hotel', 'motel', 'resort', 'vacation', 'journey', 'adventure', 'exploration', 'discovery',
  'museum', 'gallery', 'library', 'university', 'college', 'school', 'hospital', 'pharmacy',
  'market', 'shopping', 'mall', 'store', 'restaurant', 'cafe', 'bakery', 'supermarket',
  
  // Science & Education
  'chemistry', 'physics', 'biology', 'mathematics', 'geometry', 'algebra', 'calculus', 'statistics',
  'experiment', 'hypothesis', 'theory', 'research', 'discovery', 'invention', 'innovation',
  'microscope', 'telescope', 'laboratory', 'scientist', 'engineer', 'doctor', 'teacher', 'professor',
  'student', 'graduate', 'degree', 'certificate', 'diploma', 'scholarship', 'education', 'knowledge'
];

let selectedWord = words[Math.floor(Math.random() * words.length)];

let playable = true;

const correctLetters = [];
const wrongLetters = [];

// Score tracking
let wins = 0;
let losses = 0;
let totalGames = 0;

// Load scores from localStorage
function loadScores() {
  wins = parseInt(localStorage.getItem('hangmanWins')) || 0;
  losses = parseInt(localStorage.getItem('hangmanLosses')) || 0;
  totalGames = parseInt(localStorage.getItem('hangmanTotalGames')) || 0;
  updateScoreDisplay();
}

// Save scores to localStorage
function saveScores() {
  localStorage.setItem('hangmanWins', wins);
  localStorage.setItem('hangmanLosses', losses);
  localStorage.setItem('hangmanTotalGames', totalGames);
}

// Update score display
function updateScoreDisplay() {
  winsCountEl.textContent = wins;
  lossesCountEl.textContent = losses;
  totalGamesEl.textContent = totalGames;
}

// Load scores when page loads
loadScores();

// Mobile-friendly input handling
function handleLetterInput(letter) {
  if (selectedWord.includes(letter)) {
    if (!correctLetters.includes(letter)) {
      correctLetters.push(letter);
      displayWord();
    } else {
      showNotification();
    }
  } else {
    if (!wrongLetters.includes(letter)) {
      wrongLetters.push(letter);
      updateWrongLettersEl();
    } else {
      showNotification();
    }
  }
}

// Show hidden word
function displayWord() {
	wordEl.innerHTML = `
    ${selectedWord
			.split('')
			.map(
				letter => `
          <span class="letter">
            ${correctLetters.includes(letter) ? letter : ''}
          </span>
        `
			)
			.join('')}
  `;

	const innerWord = wordEl.innerText.replace(/[ \n]/g, '');

	if (innerWord === selectedWord) {
		finalMessage.innerText = 'Congratulations! You won! 😃';
		finalMessageRevealWord.innerText = '';
		popup.style.display = 'flex';

		// Update scores for win
		wins++;
		totalGames++;
		saveScores();
		updateScoreDisplay();

		playable = false;
	}
}

// Update the wrong letters
function updateWrongLettersEl() {
	// Display wrong letters
	wrongLettersEl.innerHTML = `
    ${wrongLetters.length > 0 ? '<p>Wrong</p>' : ''}
    ${wrongLetters.map(letter => `<span>${letter}</span>`)}
  `;

	// Display parts
	figureParts.forEach((part, index) => {
		const errors = wrongLetters.length;

		if (index < errors) {
			part.style.display = 'block';
		} else {
			part.style.display = 'none';
		}
	});

	// Check if lost
	if (wrongLetters.length === figureParts.length) {
		finalMessage.innerText = 'Unfortunately you lost. 😕';
		finalMessageRevealWord.innerText = `The Word Was: ${selectedWord}`;
		popup.style.display = 'flex';

		// Update scores for loss
		losses++;
		totalGames++;
		saveScores();
		updateScoreDisplay();

		playable = false;
	}
}

// Show notification
function showNotification() {
	notification.classList.add('show');

	setTimeout(() => {
		notification.classList.remove('show');
	}, 2000);
}

// Input handling for both desktop and mobile
window.addEventListener('keydown', e => {
	if (playable) {
		if (e.keyCode >= 65 && e.keyCode <= 90) {
			const letter = e.key.toLowerCase();
			handleLetterInput(letter);
		}
	}
});

// Mobile input support
const mobileInput = document.getElementById('mobile-input');

// Handle input from mobile keyboard
mobileInput.addEventListener('input', e => {
	if (playable) {
		const input = e.target.value;
		if (input && input.length === 1 && /[a-zA-Z]/.test(input)) {
			const letter = input.toLowerCase();
			handleLetterInput(letter);
			e.target.value = ''; // Clear the input
		}
	}
});

// Handle keypress events for mobile
mobileInput.addEventListener('keypress', e => {
	if (playable) {
		const char = String.fromCharCode(e.which);
		if (/[a-zA-Z]/.test(char)) {
			const letter = char.toLowerCase();
			handleLetterInput(letter);
			e.target.value = ''; // Clear the input
		}
	}
});

// Focus mobile input when game starts
function focusMobileInput() {
	if (mobileInput && window.innerWidth <= 768) {
		mobileInput.focus();
	}
}

// Focus mobile input after each letter
const originalHandleLetterInput = handleLetterInput;
handleLetterInput = function(letter) {
	originalHandleLetterInput(letter);
	setTimeout(focusMobileInput, 100);
};

// Restart game and play again
playAgainBtn.addEventListener('click', () => {
	playable = true;

	//  Empty arrays
	correctLetters.splice(0);
	wrongLetters.splice(0);

	selectedWord = words[Math.floor(Math.random() * words.length)];

	displayWord();

	updateWrongLettersEl();

	// Focus mobile input for new game
	focusMobileInput();

	popup.style.display = 'none';
});

displayWord();

// Focus mobile input on page load
setTimeout(focusMobileInput, 500);