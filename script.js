// ANIMAGENT retro effects JS
(() => {
    const starsRoot = document.getElementById('stars');
    const trailRoot = document.getElementById('trail');
    const noiseCanvas = document.getElementById('noise');
    const ctx = noiseCanvas.getContext('2d');
    const counterEl = document.getElementById('counter');
    const btnEnter = document.getElementById('btn-enter');
    const btnDemo = document.getElementById('btn-demo');
    const btnGuest = document.getElementById('btn-guest');

    function resize() {
        noiseCanvas.width = window.innerWidth;
        noiseCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Starfield
    const starCount = Math.min(180, Math.floor(window.innerWidth / 8));
    const stars = [];
    for (let i = 0; i < starCount; i++) {
        const s = document.createElement('div');
        s.className = 'star';
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const size = Math.random() * 2 + 1;
        const o = 0.4 + Math.random() * 0.6;
        s.style.left = x + 'px';
        s.style.top = y + 'px';
        s.style.width = size + 'px';
        s.style.height = size + 'px';
        s.style.opacity = o.toFixed(2);
        starsRoot.appendChild(s);
        stars.push({ el: s, base: o });
    }
    setInterval(() => {
        for (let i = 0; i < stars.length; i++) {
            const t = stars[i];
            const jitter = (Math.random() - 0.5) * 0.35;
            let next = Math.max(0.15, Math.min(1, t.base + jitter));
            t.el.style.opacity = next.toFixed(2);
        }
    }, 180);

    // Cursor trail
    const trailPool = [];
    const poolSize = 18;
    for (let i = 0; i < poolSize; i++) {
        const dot = document.createElement('div');
        dot.style.position = 'absolute';
        dot.style.width = '8px';
        dot.style.height = '8px';
        dot.style.borderRadius = '50%';
        dot.style.background = 'radial-gradient(circle at 30% 30%, #ffffff, #99ffee)';
        dot.style.boxShadow = '0 0 10px #66ffee, 0 0 18px #33ffee';
        dot.style.opacity = '0';
        trailRoot.appendChild(dot);
        trailPool.push({ el: dot, x: 0, y: 0 });
    }
    let idx = 0;
    window.addEventListener('mousemove', (e) => {
        const dot = trailPool[idx];
        dot.x = e.clientX - 4;
        dot.y = e.clientY - 4;
        dot.el.style.transform = `translate(${dot.x}px, ${dot.y}px)`;
        dot.el.style.opacity = '1';
        setTimeout(() => { dot.el.style.opacity = '0'; }, 220);
        idx = (idx + 1) % poolSize;
    });

    // CRT noise
    function drawNoise() {
        const imageData = ctx.createImageData(noiseCanvas.width, noiseCanvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const v = (Math.random() * 255) | 0;
            data[i] = 10;      // R
            data[i + 1] = v;   // G
            data[i + 2] = 20;  // B
            data[i + 3] = 18;  // A
        }
        ctx.putImageData(imageData, 0, 0);
        requestAnimationFrame(drawNoise);
    }
    requestAnimationFrame(drawNoise);

    // Fake counter
    function pad(num, size) { return (Array(size).join('0') + num).slice(-size); }
    const key = 'animagent_visits';
    let count = parseInt(localStorage.getItem(key) || '0', 10) || 0;
    count += 1 + Math.floor(Math.random() * 3);
    localStorage.setItem(key, String(count));
    if (counterEl) counterEl.textContent = pad(count, 6);

    // Buttons
    function blip(msg) {
        const t = document.getElementById('ticker');
        if (!t) return;
        const line = document.createElement('div');
        line.textContent = `> ${msg}`;
        t.appendChild(line);
        t.scrollTop = t.scrollHeight;
    }
    if (btnEnter) btnEnter.addEventListener('click', () => blip('entering portal...'));
    if (btnDemo) btnDemo.addEventListener('click', () => blip('loading demo reel...'));
    if (btnGuest) btnGuest.addEventListener('click', () => blip('guestbook not found (2001).'));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            btnEnter && btnEnter.click();
        }
    });
})();
