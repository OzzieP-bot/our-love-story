/* ============================================
   💕 Adriana's Love Game - JavaScript 💕
   Scene Management & Animations
   ============================================ */

// Game State
const game = {
    currentScene: 1,
    totalScenes: 9,
    isTransitioning: false,
    particleInterval: null
};

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initGame();
});

function initGame() {
    // Start floating hearts
    startParticles();
    
    // Add click handler for scene transitions
    document.getElementById('game-container').addEventListener('click', handleClick);
    
    // Add replay button handler
    document.getElementById('replay').addEventListener('click', (e) => {
        e.stopPropagation();
        restartGame();
    });
    
    // Trigger scene-specific animations for scene 1
    triggerSceneAnimations(1);
}

/* ============================================
   Scene Management
   ============================================ */

function handleClick(e) {
    // Don't transition if clicking replay button
    if (e.target.id === 'replay') return;
    
    // Don't transition if already transitioning
    if (game.isTransitioning) return;
    
    // If on last scene, do nothing (use replay button)
    if (game.currentScene === game.totalScenes) return;
    
    // Transition to next scene
    goToScene(game.currentScene + 1);
}

function goToScene(sceneNumber) {
    if (sceneNumber < 1 || sceneNumber > game.totalScenes) return;
    if (game.isTransitioning) return;
    
    game.isTransitioning = true;
    
    // Hide current scene
    const currentSceneEl = document.getElementById(`scene-${game.currentScene}`);
    currentSceneEl.classList.remove('active');
    
    // Show new scene after a brief delay
    setTimeout(() => {
        const newSceneEl = document.getElementById(`scene-${sceneNumber}`);
        newSceneEl.classList.add('active');
        game.currentScene = sceneNumber;
        
        // Trigger scene-specific animations
        triggerSceneAnimations(sceneNumber);
        
        game.isTransitioning = false;
    }, 400);
}

function restartGame() {
    // Reset to scene 1
    const allScenes = document.querySelectorAll('.scene');
    allScenes.forEach(scene => scene.classList.remove('active'));
    
    game.currentScene = 1;
    
    setTimeout(() => {
        document.getElementById('scene-1').classList.add('active');
        triggerSceneAnimations(1);
        
        // Reset shooting star animation
        const shootingStar = document.getElementById('brownie-intro');
        shootingStar.style.animation = 'none';
        setTimeout(() => {
            shootingStar.style.animation = '';
        }, 10);
    }, 400);
}

/* ============================================
   Scene-Specific Animations
   ============================================ */

function triggerSceneAnimations(sceneNumber) {
    switch(sceneNumber) {
        case 1:
            // Welcome scene - shooting star already in CSS
            break;
        case 3:
            // Heart explosion
            createHeartExplosion();
            break;
        case 4:
            // Brownie star animation
            animateBrownie();
            break;
        case 6:
            // Flying hearts for funny scene
            createFlyingHearts('scene6-hearts');
            break;
        case 9:
            // Grand finale confetti and hearts
            createConfetti();
            createMegaHearts();
            break;
    }
}

/* ============================================
   Particle Systems
   ============================================ */

function startParticles() {
    // Create floating hearts periodically
    game.particleInterval = setInterval(() => {
        if (Math.random() > 0.3) {
            createFloatingHeart();
        }
        if (Math.random() > 0.7) {
            createSparkle();
        }
    }, 500);
}

function createFloatingHeart() {
    const particles = document.getElementById('particles');
    const heart = document.createElement('div');
    heart.className = 'particle';
    heart.innerHTML = getRandomHeart();
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-50px';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.5;
    
    particles.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 4000);
}

function createSparkle() {
    const particles = document.getElementById('particles');
    const sparkle = document.createElement('div');
    sparkle.className = 'particle';
    sparkle.innerHTML = '✨';
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.bottom = '-50px';
    sparkle.style.fontSize = (Math.random() * 15 + 10) + 'px';
    
    particles.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 4000);
}

function getRandomHeart() {
    const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '💘', '💞'];
    return hearts[Math.floor(Math.random() * hearts.length)];
}

/* ============================================
   Scene 3: Heart Explosion
   ============================================ */

function createHeartExplosion() {
    const container = document.getElementById('heart-explosion');
    container.innerHTML = '';
    
    const numHearts = 30;
    const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️'];
    
    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('div');
        heart.className = 'explosion-heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        
        // Random direction
        const angle = (Math.PI * 2 * i) / numHearts;
        const distance = 100 + Math.random() * 200;
        const tx = Math.cos(angle) * distance + 'px';
        const ty = Math.sin(angle) * distance + 'px';
        
        heart.style.setProperty('--tx', tx);
        heart.style.setProperty('--ty', ty);
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.animationDelay = (Math.random() * 0.5) + 's';
        
        container.appendChild(heart);
    }
    
    // Clean up after animation
    setTimeout(() => {
        container.innerHTML = '';
    }, 2500);
}

/* ============================================
   Scene 4: Brownie Animation
   ============================================ */

function animateBrownie() {
    const brownie = document.getElementById('brownie');
    // Brownie animations are handled in CSS, but we can add extra sparkles
    
    // Add occasional sparkle trail
    let sparkleCount = 0;
    const sparkleInterval = setInterval(() => {
        const sparkle = document.createElement('span');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.left = (Math.random() * 60 - 30) + 'px';
        sparkle.style.top = (Math.random() * 60 - 30) + 'px';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.opacity = '0';
        sparkle.style.animation = 'fadeIn 0.5s ease forwards, fadeOut 0.5s ease 0.5s forwards';
        brownie.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
        
        sparkleCount++;
        if (sparkleCount > 10) {
            clearInterval(sparkleInterval);
        }
    }, 500);
}

/* ============================================
   Scene 6: Flying Hearts
   ============================================ */

function createFlyingHearts(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.innerHTML = '💕';
            heart.style.position = 'absolute';
            heart.style.left = (Math.random() * 200 - 100) + 'px';
            heart.style.top = (Math.random() * 200 - 100) + 'px';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.animation = `floatUp ${3 + Math.random() * 2}s ease-out forwards`;
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 5000);
        }, i * 200);
    }
}

/* ============================================
   Scene 9: Confetti
   ============================================ */

function createConfetti() {
    const container = document.getElementById('confetti');
    container.innerHTML = '';
    
    const colors = ['#FF69B4', '#FFB6C1', '#FF1493', '#FFD700', '#FFF0F5', '#FFFFFF'];
    const numPieces = 100;
    
    for (let i = 0; i < numPieces; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = (Math.random() * 3) + 's';
        confetti.style.animationDuration = (3 + Math.random() * 2) + 's';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Vary the shape
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
            confetti.style.width = '8px';
            confetti.style.height = '8px';
        }
        
        container.appendChild(confetti);
    }
}

function createMegaHearts() {
    const container = document.getElementById('mega-hearts');
    container.innerHTML = '';
    
    const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '💘', '💞', '💍', '⭐'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'particle';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.animationDuration = (4 + Math.random() * 2) + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 6000);
        }, i * 300);
    }
    
    // Keep hearts coming
    const heartInterval = setInterval(() => {
        if (game.currentScene !== 9) {
            clearInterval(heartInterval);
            return;
        }
        
        const heart = document.createElement('div');
        heart.className = 'particle';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        heart.style.animationDuration = (4 + Math.random() * 2) + 's';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 6000);
    }, 500);
}

/* ============================================
   Utility: Add fadeOut animation to CSS
   ============================================ */

// Add fadeOut animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

/* ============================================
   Easter Egg: Konami Code for Extra Love
   ============================================ */

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            // Easter egg triggered!
            triggerEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function triggerEasterEgg() {
    // Create a burst of 50 hearts
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFloatingHeart();
        }, i * 50);
    }
    
    // Show a special message
    const msg = document.createElement('div');
    msg.innerHTML = '💕 EXTRA LOVE ACTIVATED! 💕';
    msg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #FF69B4, #FF1493);
        color: white;
        padding: 20px 40px;
        border-radius: 50px;
        font-size: 1.5rem;
        font-family: 'Quicksand', sans-serif;
        font-weight: 700;
        z-index: 1000;
        animation: pulse 0.5s ease infinite;
        box-shadow: 0 10px 40px rgba(255, 105, 180, 0.5);
    `;
    document.body.appendChild(msg);
    
    setTimeout(() => msg.remove(), 3000);
}

// Console message for developers (or curious Adriana!)
console.log('%c💕 Made with love for Adriana 💕', 'color: #FF69B4; font-size: 20px; font-weight: bold;');
console.log('%c- Osvaldo, your future husband 💍', 'color: #FF1493; font-size: 14px;');
