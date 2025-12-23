const canvas = document.getElementById('tech-background');
const ctx = canvas.getContext('2d');

let particles = [];
let particleColor;
let lineColor;

function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function getThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    // Use the accent color for particles and a semi-transparent version for lines
    particleColor = styles.getPropertyValue('--accent-color').trim();
    // A little trick to convert hex to rgba for the lines
    const r = parseInt(particleColor.slice(1, 3), 16);
    const g = parseInt(particleColor.slice(3, 5), 16);
    const b = parseInt(particleColor.slice(5, 7), 16);
    lineColor = `rgba(${r}, ${g}, ${b}, 0.2)`;
}


class Particle {
    constructor(x, y, vx, vy) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.radius = 2;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.fill();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) {
            this.vx *= -1;
        }
        if (this.y < 0 || this.y > canvas.height) {
            this.vy *= -1;
        }
    }
}

function createParticles() {
    particles = [];
    const particleCount = Math.floor((canvas.width * canvas.height) / 10000); // Adjust density based on screen size
    for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const vx = (Math.random() - 0.5) * 0.5;
        const vy = (Math.random() - 0.5) * 0.5;
        particles.push(new Particle(x, y, vx, vy));
    }
}

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = lineColor;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    connectParticles();
    requestAnimationFrame(animate);
}


function init() {
    setCanvasSize();
    getThemeColors();
    createParticles();
    animate();
}

// Initial setup - wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    init();

    // Re-initialize on window resize
    window.addEventListener('resize', () => {
        setCanvasSize();
        getThemeColors(); 
        createParticles(); // Re-create particles for new screen size
    });

    // Re-initialize colors on theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        // We need a slight delay for the CSS variables to update
        setTimeout(getThemeColors, 100);
    });
});
