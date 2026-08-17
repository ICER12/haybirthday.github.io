const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');

let W, H;
function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// ===== КОНФЕТТИ =====
const pieces = [];
const COLORS = ['#ff6b6b', '#feca57', '#48dbfb', '#1dd1a1', '#a29bfe', '#fd79a8', '#ff9ff3', '#ffd93d'];

class Confetti {
    constructor() {
        this.x = Math.random() * W;
        this.y = Math.random() * H - H;
        this.w = Math.random() * 10 + 5;
        this.h = Math.random() * 6 + 3;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.vy = Math.random() * 3 + 2;
        this.vx = (Math.random() - 0.5) * 2;
        this.rotation = 0;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    }

    update() {
        this.y += this.vy;
        this.x += this.vx + Math.sin(this.y * 0.01) * 0.3;
        this.rotation += this.rotationSpeed;

        if (this.y > H + 20) {
            this.y = -20;
            this.x = Math.random() * W;
            this.vy = Math.random() * 3 + 2;
            this.vx = (Math.random() - 0.5) * 2;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 8;
        ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
        ctx.restore();
    }
}

// ===== ПАДАЮЩИЕ ФОТОГРАФИИ (ИЗ ИНТЕРНЕТА) =====
// Здесь используются готовые ссылки на случайные фото.
const photoFiles = [
    'https://i.ibb.co/bM3yjt6Q/photo-2026-08-17-17-28-09.jpg',
    'https://i.ibb.co/xSyt687v/photo-2026-08-17-17-41-15.jpg',
    'https://i.ibb.co/m59NQL85/photo-2026-08-17-17-41-18.jpg',
    'https://i.ibb.co/F45Kdjsw/photo-2026-08-17-17-41-21.jpg',
    'https://i.ibb.co/PvHJDntR/photo-2026-08-17-17-41-25.jpg',
    'https://i.ibb.co/0RQmMsKn/photo-2026-08-17-17-41-27.jpg',
    'https://i.ibb.co/GvBh9BhR/photo-2026-08-17-17-41-29.jpg',
    'https://i.ibb.co/Z1tL0rCW/photo-2026-08-17-17-41-32.jpg'
];
const loadedPhotos = [];

class FallingPhoto {
    constructor() {
        this.x = Math.random() * W;
        this.y = Math.random() * H - H - 100;
        this.size = Math.random() * 40 + 35; 
        this.img = loadedPhotos.length > 0 ? loadedPhotos[Math.floor(Math.random() * loadedPhotos.length)] : null;
        this.vy = Math.random() * 2 + 1.5;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.rotation = 0;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;
    }

    update() {
        this.y += this.vy;
        this.x += this.vx + Math.sin(this.y * 0.01) * 0.2;
        this.rotation += this.rotationSpeed;

        if (this.y > H + 20) {
            this.y = -20 - this.size;
            this.x = Math.random() * W;
            this.vy = Math.random() * 2 + 1.5;
            this.vx = (Math.random() - 0.5) * 1.5;
            if (loadedPhotos.length > 0) {
                this.img = loadedPhotos[Math.floor(Math.random() * loadedPhotos.length)];
            }
        }
    }

    draw() {
        if (!this.img || !this.img.complete || this.img.naturalHeight === 0) return;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.shadowColor = 'rgba(0,0,0,0.4)';
        ctx.shadowBlur = 15;
        ctx.drawImage(this.img, -this.size / 2, -this.size / 2, this.size, this.size);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 3;
        ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

// ===== ЗАПУСК =====
function init() {
    // Создаём конфетти
    for (let i = 0; i < 120; i++) {
        pieces.push(new Confetti());
    }

    // Загружаем фото из ссылок
    let loaded = 0;
    photoFiles.forEach((file) => {
        const img = new Image();
        img.crossOrigin = "Anonymous"; // Нужно для картинок из интернета
        img.src = file;
        img.onload = () => {
            loadedPhotos.push(img);
            loaded++;
            if (loaded === photoFiles.length) {
                for (let i = 0; i < 15; i++) {
                    pieces.push(new FallingPhoto());
                }
                animate();
            }
        };
        img.onerror = () => {
            loaded++;
            if (loaded === photoFiles.length) {
                for (let i = 0; i < 15; i++) {
                    pieces.push(new FallingPhoto());
                }
                animate();
            }
        };
    });
}

function animate() {
    ctx.clearRect(0, 0, W, H);
    pieces.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();