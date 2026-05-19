// script.js

const greetButton = document.getElementById('greetButton');
const greetingMessage = document.getElementById('greetingMessage');

if (greetButton && greetingMessage) {
  greetButton.addEventListener('click', () => {
    greetingMessage.textContent = 'Hi there! Thanks for visiting my website.';
    greetingMessage.classList.remove('hidden');
  });
}
