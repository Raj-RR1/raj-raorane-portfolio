const canvas = document.getElementById('tech-background');
const ctx = canvas.getContext('2d');

let particles = [];
let colors = [];

function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function getThemeColors() {
    const isDark = document.body.dataset.theme !== 'light';
    colors = isDark
        ? ['rgba(124,111,255,0.7)', 'rgba(0,212,255,0.6)', 'rgba(255,45,120,0.5)']
        : ['rgba(91,80,232,0.5)',  'rgba(0,153,204,0.45)', 'rgba(232,25,79,0.4)'];
}

class Particle {
    constructor() {
        this.reset(true);
    }

    reset(initial) {
        this.x  = Math.random() * canvas.width;
        this.y  = initial ? Math.random() * canvas.height : Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 1.5 + 0.8;
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height)  this.vy *= -1;
    }
}

function createParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 9000), 140);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function connectParticles() {
    const maxDist = 110;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < maxDist) {
                const alpha = (1 - dist / maxDist) * 0.18;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = particles[i].color.replace(/[\d.]+\)$/, `${alpha})`);
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
}

function init() {
    setCanvasSize();
    getThemeColors();
    createParticles();
    animate();
}

document.addEventListener('DOMContentLoaded', () => {
    init();

    window.addEventListener('resize', () => {
        setCanvasSize();
        getThemeColors();
        createParticles();
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
        setTimeout(() => {
            getThemeColors();
            particles.forEach(p => {
                p.color = colors[Math.floor(Math.random() * colors.length)];
            });
        }, 50);
    });
});
