const themeButton = document.getElementById('themeButton');

let darkMode = true;

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    darkMode = !darkMode;

    if (darkMode) {
        themeButton.textContent = 'Change Theme';
    } else {
        themeButton.textContent = 'Back to Dark Mode';
    }
});

// Floating title animation
const title = document.querySelector('h1');

let position = 0;
let direction = 1;

function animateTitle() {
    position += 0.2 * direction;

    if (position > 10 || position < -10) {
        direction *= -1;
    }

    title.style.transform = `translateY(${position}px)`;

    requestAnimationFrame(animateTitle);
}

animateTitle();