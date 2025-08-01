// Global variables
let declineAttempts = 0;
const declineButton = document.getElementById('declineBtn'); // Renamed for clarity

// Function to handle accepting the letter
function acceptBtn() {
    document.getElementById('successMessage').style.display = 'block';
    document.querySelector('.buttons').style.display = 'none';
    createHearts();
    window.location.href = 'letter.html'; // Redirect to letter.html on accept
}

// Function to move the decline button when hovered
function moveButton(event) { // Added event parameter
    declineAttempts++;
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 100 - 50;

    declineButton.style.transform = `translate(${randomX}px, ${randomY}px)`;

    const messages = [
        "No wait...",
        "Think again!",
        "Are you sure?",
        "Please accept!",
        "Don't leave me!",
        "I'll be sad 😢",
        "Pretty please?",
        "Accept instead!"
    ];

    if (declineAttempts <= messages.length) {
        declineButton.textContent = messages[declineAttempts - 1];
    }

    if (declineAttempts > 3) {
        declineButton.style.fontSize = Math.max(0.5, 1.1 - declineAttempts * 0.1) + 'em';
        declineButton.style.opacity = Math.max(0.3, 1 - declineAttempts * 0.1);
    }
}

// Function to handle decline attempts
function handleDecline() {
    alert("Nice try! But you can only accept! 💕");
    resetDeclineBtn();
}

// Function to reset the decline button
function resetDeclineBtn() {
    declineButton.style.transform = 'translate(0, 0)';
    declineButton.textContent = 'Decline';
    declineButton.style.fontSize = '1.1em';
    declineButton.style.opacity = '1';
    declineAttempts = 0;
}

// Function to create floating hearts animation
function createHearts() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 80 + 'vw'; // Improved randomness
            heart.style.top = Math.random() * 80 + 'vh'; // Random vertical start
            heart.style.fontSize = '2em';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.animation = 'floatUp 3s ease-out forwards';
            document.body.appendChild(heart);
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 200);
    }
}


// Add event listeners after the DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const acceptButton = document.getElementById('acceptBtn');
    acceptButton.addEventListener('click', acceptBtn);
    declineButton.addEventListener('mouseover', moveButton); // Added mouseover event
    declineButton.addEventListener('click', handleDecline); // Added click event
    console.log('Girlfriend\'s Day Card loaded successfully! 💕');
});

function backToHome() {
    window.location.href = 'index.html'; // Redirect to index.html
}