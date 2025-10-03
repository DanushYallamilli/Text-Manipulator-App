// --- Constants and State ---
const ORIGINAL_TEXT = 'Hello World! 👋';
const RANDOM_MESSAGES = [
    'JavaScript is fun! ✨',
    'Keep on coding! 💻',
    'This is a random message. 🎲',
    'Building cool things. 🚀',
    'Welcome to the app! 🌟'
];

// --- DOM Element References ---
const mainText = document.getElementById('main-text');
const textInput = document.getElementById('custom-text-input');
const updateBtn = document.getElementById('update-btn');
const randomBtn = document.getElementById('random-btn');
const colorBtn = document.getElementById('color-btn');
const revertBtn = document.getElementById('revert-btn');

// --- Functions ---

/**
 * Updates the main text with a slide-out, slide-in animation.
 * This function orchestrates the CSS classes that trigger the animations.
 */
function updateMainText(newText) {
    // 1. Add the 'text-out' class to trigger the slide-out animation
    mainText.classList.add('text-out');

    // 2. Wait for the slide-out animation (300ms) to finish
    setTimeout(() => {
        // 3. Change the text content while it's invisible
        mainText.textContent = newText;
        
        // 4. Remove the slide-out class and add the slide-in class
        mainText.classList.remove('text-out');
        mainText.classList.add('text-in');
        
        // 5. Clean up the slide-in class after it finishes so it can run again
        setTimeout(() => {
            mainText.classList.remove('text-in');
        }, 300);

    }, 300);
}

/**
 * Generates a random hexadecimal color code.
 * @returns {string} A random color like '#1a2b3c'.
 */
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// --- Event Listeners ---
updateBtn.addEventListener('click', () => {
    const newText = textInput.value;
    if (newText.trim() !== '') {
        updateMainText(newText);
        textInput.value = '';
    } else {
        updateMainText('Please enter some text!');
    }
});

randomBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * RANDOM_MESSAGES.length);
    const randomMessage = RANDOM_MESSAGES[randomIndex];
    updateMainText(randomMessage);
});

colorBtn.addEventListener('click', () => {
    mainText.style.color = getRandomColor();
});

revertBtn.addEventListener('click', () => {
    updateMainText(ORIGINAL_TEXT);
    mainText.style.color = '#222';
});

textInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        updateBtn.click();
    }
});