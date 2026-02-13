// Cute heart & flower emojis for floating
const cuteEmojis = ['💕', '💗', '💖', '🌸', '💝', '🩷', '✨', '🦋', '🌷', '💐'];
const isMobile = window.innerWidth <= 768;

// Create floating hearts
function createFloatingHeart() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = cuteEmojis[Math.floor(Math.random() * cuteEmojis.length)];

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDelay = Math.random() * 5 + 's';

    const size = isMobile ? (12 + Math.random() * 12) : (14 + Math.random() * 18);
    heart.style.fontSize = size + 'px';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Create hearts periodically (fewer on mobile)
setInterval(createFloatingHeart, isMobile ? 1000 : 600);

// Create initial hearts
for (let i = 0; i < (isMobile ? 5 : 8); i++) {
    setTimeout(createFloatingHeart, i * 250);
}

// Envelope opening
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');

envelope.addEventListener('click', function () {
    envelope.classList.add('opened');

    setTimeout(() => {
        letter.classList.add('visible');
    }, 400);

    // Hearts burst on open
    const burstCount = isMobile ? 8 : 15;
    for (let i = 0; i < burstCount; i++) {
        setTimeout(createFloatingHeart, i * 60);
    }
});

// Surprise button functionality
const surpriseBtn = document.getElementById('surpriseBtn');
const hiddenMessage = document.getElementById('hiddenMessage');

surpriseBtn.addEventListener('click', function () {
    hiddenMessage.classList.add('show');
    surpriseBtn.style.opacity = '0';
    surpriseBtn.style.transform = 'scale(0.8)';
    setTimeout(() => {
        surpriseBtn.style.display = 'none';
    }, 300);

    // Create burst of hearts
    const surpriseBurst = isMobile ? 12 : 25;
    for (let i = 0; i < surpriseBurst; i++) {
        setTimeout(createFloatingHeart, i * 40);
    }

    // Create confetti-like sparkles
    const sparkleCount = isMobile ? 15 : 30;
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => createSparkle(), i * 80);
    }
});

// Sparkle effect
function createSparkle() {
    const sparkle = document.createElement('div');
    const sparkleEmojis = ['✨', '💫', '⭐', '🌟'];
    sparkle.innerHTML = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
    sparkle.style.position = 'fixed';
    sparkle.style.left = (20 + Math.random() * 60) + 'vw';
    sparkle.style.top = (20 + Math.random() * 60) + 'vh';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.fontSize = (10 + Math.random() * 16) + 'px';
    sparkle.style.zIndex = '999';
    sparkle.style.transition = 'all 1.5s ease-out';
    sparkle.style.opacity = '1';
    document.body.appendChild(sparkle);

    requestAnimationFrame(() => {
        sparkle.style.transform = `translateY(-${50 + Math.random() * 100}px) rotate(${Math.random() * 360}deg) scale(0)`;
        sparkle.style.opacity = '0';
    });

    setTimeout(() => sparkle.remove(), 1500);
}

// Add sparkle effect on mouse move (more gentle)
document.addEventListener('mousemove', function (e) {
    if (Math.random() > 0.92) {
        const sparkle = document.createElement('div');
        const trailEmojis = ['💕', '✨', '🩷'];
        sparkle.innerHTML = trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.fontSize = '10px';
        sparkle.style.zIndex = '999';
        sparkle.style.transition = 'all 1s ease-out';
        sparkle.style.opacity = '0.8';
        document.body.appendChild(sparkle);

        requestAnimationFrame(() => {
            sparkle.style.transform = 'translateY(-30px) scale(0)';
            sparkle.style.opacity = '0';
        });

        setTimeout(() => sparkle.remove(), 1000);
    }
});

// Sweet console message
console.log('%c💕 For Vika, with love 💕', 'font-size: 24px; color: #ff6b81; font-weight: bold;');
