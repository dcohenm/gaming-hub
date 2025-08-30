function updateVisitorCount() {
    const visitorsElement = document.getElementById('visitors');
    
    const baseCount = 1247;
    const randomAddition = Math.floor(Math.random() * 50);
    const totalVisitors = baseCount + randomAddition;
    
    let current = 0;
    const increment = Math.ceil(totalVisitors / 50);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= totalVisitors) {
            current = totalVisitors;
            clearInterval(timer);
        }
        visitorsElement.textContent = current.toLocaleString();
    }, 30);
}

function addCardEffects() {
    const cards = document.querySelectorAll('.game-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            createParticles(card);
        });
    });
}

function createParticles(element) {
    const rect = element.getBoundingClientRect();
    const particleCount = 5;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #00ff41;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            animation: particle-float 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes particle-float {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-50px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {

    // Cache busting automático para desarrollo
    const isDev = window.location.hostname === 'deivc.lat';
    
    if (isDev) {
        const timestamp = new Date().getTime();
        const cssLink = document.querySelector('link[rel="stylesheet"]');
        if (cssLink) {
            cssLink.href = cssLink.href.split('?')[0] + '?v=' + timestamp;
        }
    }

    updateVisitorCount();
    addCardEffects();
    
    let konamiCode = [];
    const sequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; 
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > sequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === sequence.join(',')) {
            document.body.style.animation = 'rainbow 2s infinite';
            setTimeout(() => {
                document.body.style.animation = '';
                alert('🎉 ¡Easter egg encontrado! ¡Eres un verdadero gamer!');
            }, 2000);
        }
    });
});

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);