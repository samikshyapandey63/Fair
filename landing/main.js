// Story texts for Captain Deepak
const storyTexts = [
  "Greetings, Space Cadet! I'm Captain Deepak, your guide through the galaxy...",
  "The cosmos is under attack! Enemy ships are invading our star systems!",
  "Only YOU have the skills to pilot our advanced starfighter and save humanity.",
  "Answer questions to defeat bosses, dodge enemies, and become a legend!",
  "Are you ready to begin your C Cosmos journey? The universe needs you!",
];

// Configuration
const TYPING_SPEED = 40;
const PAUSE_BETWEEN = 1200;

// State
let currentTextIndex = 0;
let currentCharIndex = 0;
let storyComplete = false;
let isTyping = true;

// DOM Elements
const starfieldEl = document.getElementById('starfield');
const characterEl = document.getElementById('character');
const typewriterContainerEl = document.getElementById('typewriter-container');
const typewriterTextEl = document.getElementById('typewriter-text');
const buttonContainerEl = document.getElementById('button-container');
const startBtn = document.getElementById('start-btn');
const skipBtn = document.getElementById('skip-btn');
const gameContainerEl = document.getElementById('game-container');
const closeGameBtn = document.getElementById('close-game-btn');
const gameIframe = document.getElementById('game-iframe');

// Generate star field
function createStars() {
  for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${Math.random() * 2 + 1}px`;
    star.style.height = star.style.width;
    star.style.animationDelay = `${Math.random() * 3}s`;
    star.style.animationDuration = `${Math.random() * 2 + 2}s`;
    starfieldEl.appendChild(star);
  }
}

// Typewriter effect
function typeNextCharacter() {
  if (storyComplete) return;

  if (currentTextIndex >= storyTexts.length) {
    completeStory();
    return;
  }

  const currentText = storyTexts[currentTextIndex];

  if (isTyping) {
    if (currentCharIndex < currentText.length) {
      typewriterTextEl.textContent = currentText.slice(0, currentCharIndex + 1);
      currentCharIndex++;
      setTimeout(typeNextCharacter, TYPING_SPEED);
    } else {
      // Finished typing current text, pause before next
      isTyping = false;
      setTimeout(typeNextCharacter, PAUSE_BETWEEN);
    }
  } else {
    // Move to next text
    currentTextIndex++;
    currentCharIndex = 0;
    isTyping = true;
    typeNextCharacter();
  }
}

function completeStory() {
  storyComplete = true;
  buttonContainerEl.classList.remove('hidden');
  buttonContainerEl.classList.add('visible');
  skipBtn.classList.add('hidden');
}

function skipIntro() {
  storyComplete = true;
  typewriterTextEl.textContent = storyTexts[storyTexts.length - 1];
  completeStory();
}

function startGame() {
  gameIframe.src = 'game/index.html';
  gameContainerEl.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeGame() {
  gameContainerEl.classList.add('hidden');
  gameIframe.src = '';
  document.body.style.overflow = '';
}

// Initialize
function init() {
  createStars();

  // Show character after delay
  setTimeout(() => {
    characterEl.classList.remove('hidden');
    characterEl.classList.add('visible');
    
    // Show typewriter container and skip button
    typewriterContainerEl.classList.remove('hidden');
    typewriterContainerEl.classList.add('visible');
    skipBtn.classList.remove('hidden');
    
    // Show button container but keep it invisible until story complete
    buttonContainerEl.classList.remove('hidden');
    
    // Start typewriter
    setTimeout(typeNextCharacter, 500);
  }, 500);
}

// Event listeners
startBtn.addEventListener('click', startGame);
skipBtn.addEventListener('click', skipIntro);
closeGameBtn.addEventListener('click', closeGame);

// Start
init();
