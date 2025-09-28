// Early 2000s Animation Website JavaScript
// Epic interactive effects for ANIMAGENT

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all the epic effects
    initMouseFollower();
    initColorCycler();
    initClickEffects();
    initTypingEffect();
    initFloatingParticles();
    initVisitorCounter();
});

// Mouse follower effect - classic 2000s cursor trail
function initMouseFollower() {
    const follower = document.createElement('div');
    follower.className = 'mouse-follower';
    follower.innerHTML = '⚡';
    document.body.appendChild(follower);

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        follower.style.left = followerX - 15 + 'px';
        follower.style.top = followerY - 15 + 'px';

        requestAnimationFrame(updateFollower);
    }

    updateFollower();
}

// Dynamic color cycling for elements
function initColorCycler() {
    const elements = document.querySelectorAll('.feature-card, .nav-link, .social-link');
    let colorIndex = 0;
    const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff6600', '#66ff00'];

    setInterval(() => {
        colorIndex = (colorIndex + 1) % colors.length;
        elements.forEach(element => {
            element.style.borderColor = colors[colorIndex];
        });
    }, 2000);
}

// Click effects - epic particle explosions
function initClickEffects() {
    document.addEventListener('click', (e) => {
        createParticleExplosion(e.clientX, e.clientY);
    });

    // Special effects for buttons
    const buttons = document.querySelectorAll('button, .nav-link, .social-link');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'bounce 0.5s ease';
            }, 10);

            // Play "click" sound effect (visual representation)
            showSoundEffect(this, 'CLICK!');
        });
    });
}

function createParticleExplosion(x, y) {
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.innerHTML = ['★', '⚡', '💫', '🌟', '✨'][Math.floor(Math.random() * 5)];
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.color = ['#ff00ff', '#00ffff', '#ffff00'][Math.floor(Math.random() * 3)];
        document.body.appendChild(particle);

        const angle = (Math.PI * 2 * i) / 10;
        const velocity = Math.random() * 100 + 50;

        let particleX = x;
        let particleY = y;

        function animateParticle() {
            particleX += Math.cos(angle) * 5;
            particleY += Math.sin(angle) * 5;

            particle.style.left = particleX + 'px';
            particle.style.top = particleY + 'px';
            particle.style.opacity = particle.style.opacity - 0.02;

            if (parseFloat(particle.style.opacity) > 0) {
                requestAnimationFrame(animateParticle);
            } else {
                particle.remove();
            }
        }

        animateParticle();
    }
}

// Typing effect for hero text
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';

    let i = 0;
    const typingInterval = setInterval(() => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typingInterval);
            // Add cursor blink effect
            heroTitle.classList.add('typing-cursor');
        }
    }, 100);
}

// Floating particles background effect
function initFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    document.body.appendChild(particleContainer);

    function createFloatingParticle() {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.innerHTML = ['⬛', '⬜', '▫️', '▪️'][Math.floor(Math.random() * 4)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particleContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 20000);
    }

    // Create new particles periodically
    setInterval(createFloatingParticle, 2000);
}

// Animated visitor counter
function initVisitorCounter() {
    const counterElement = document.querySelector('.blink');
    let visitorCount = 1337;

    setInterval(() => {
        visitorCount += Math.floor(Math.random() * 3);
        counterElement.textContent = `VISITORS: ${visitorCount} | LAST UPDATED: ${new Date().getFullYear()} | BEST VIEWED IN NETSCAPE 4.0`;
    }, 5000);
}

// Sound effect visual representation
function showSoundEffect(element, text) {
    const soundEffect = document.createElement('div');
    soundEffect.className = 'sound-effect';
    soundEffect.textContent = text;
    soundEffect.style.left = element.offsetLeft + element.offsetWidth / 2 + 'px';
    soundEffect.style.top = element.offsetTop + 'px';
    document.body.appendChild(soundEffect);

    setTimeout(() => {
        soundEffect.remove();
    }, 1000);
}

// Konami code easter egg (classic 2000s!)
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.code === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateKonamiMode();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateKonamiMode() {
    document.body.classList.add('konami-mode');
    const title = document.querySelector('.main-title');
    title.textContent = 'KONAMI MODE ACTIVATED!';
    title.style.color = '#ff0000';
    title.style.animation = 'shake 0.5s infinite';

    // Remove konami mode after 10 seconds
    setTimeout(() => {
        document.body.classList.remove('konami-mode');
        title.textContent = 'ANIMAGENT';
        title.style.color = '#000000';
        title.style.animation = '';
    }, 10000);
}

// CSS for dynamic elements
const style = document.createElement('style');
style.textContent = `
    .mouse-follower {
        position: fixed;
        pointer-events: none;
        font-size: 2rem;
        z-index: 9999;
        color: #ffff00;
        text-shadow: 2px 2px 0px #ff00ff;
        animation: followerPulse 1s ease-in-out infinite;
    }

    @keyframes followerPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }

    .particle {
        position: fixed;
        pointer-events: none;
        font-size: 1.5rem;
        z-index: 1000;
        opacity: 1;
        text-shadow: 1px 1px 0px #000000;
    }

    .typing-cursor::after {
        content: '|';
        animation: cursorBlink 1s infinite;
    }

    @keyframes cursorBlink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }

    .particle-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    }

    .floating-particle {
        position: absolute;
        color: rgba(255, 255, 255, 0.3);
        font-size: 0.8rem;
        animation: floatUp 20s linear infinite;
    }

    @keyframes floatUp {
        from { transform: translateY(100vh); }
        to { transform: translateY(-100px); }
    }

    .sound-effect {
        position: absolute;
        color: #ffff00;
        font-weight: bold;
        font-size: 1.2rem;
        text-shadow: 2px 2px 0px #ff00ff;
        animation: soundPop 1s ease-out;
        pointer-events: none;
        z-index: 1000;
    }

    @keyframes soundPop {
        0% { transform: scale(0); opacity: 1; }
        50% { transform: scale(1.2); }
        100% { transform: scale(0); opacity: 0; }
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }

    .konami-mode {
        animation: rainbowShift 0.5s linear infinite !important;
    }
`;
document.head.appendChild(style);
