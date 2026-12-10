var c = document.getElementById("canva");
var $ = c.getContext("2d");

function revolve() {
    const width = 300;
    const height = 150;
    const cx = width / 2;
    const cy = height / 2;

    const sunRadius = 50;
    const a = 100;
    const b = 28;
    const tilt = -0.15;
    const planetBase = 12;

    $.clearRect(0, 0, width, height);

    const time = new Date();
    const t = time.getSeconds() + time.getMilliseconds() / 1000;
    const angle = 2 * t * (Math.PI / 30);

    const ex = a * Math.cos(angle);
    const ey = b * Math.sin(angle);
    const x = cx + ex * Math.cos(tilt) - ey * Math.sin(tilt);
    const y = cy + ex * Math.sin(tilt) + ey * Math.cos(tilt);

    const depth = Math.sin(angle);
    const planetRadius = planetBase * (1 + 0.0 * depth);

    const drawSun = () => {
        $.beginPath();
        $.arc(cx, cy, sunRadius, 0, Math.PI * 2, true);
        $.fillStyle = "#EE6C4D";
        $.fill();
    };

    const drawPlanet = () => {
        $.beginPath();
        $.arc(x, y, planetRadius, 0, Math.PI * 2, true);
        $.fillStyle = "#2274A5";
        $.fill();
    };

    if (depth < 0) {
        drawPlanet();
        drawSun();
    } else {
        drawSun();
        drawPlanet();
    }

    window.requestAnimationFrame(revolve);
}

function effects() {
    var canvas = document.getElementById('fx');
    var ctx = canvas.getContext('2d');
    var W, H, parts = [], last = 0;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var COLORS = ['#2a9d8f', '#2a9d8f', '#f26a1b', '#9aa5a3'];

    function rnd(a, b) { return a + Math.random() * (b - a); }
        
    function spawn(p, initial) {
        p.x = p.bx = rnd(0, W);
        p.y = initial ? rnd(0, H) : -10;
        p.size = rnd(3, 6);
        p.vy = rnd(0.2, 0.6);
        p.vx = -rnd(0.1, 0.35);
        p.amp = rnd(10, 30);
        p.freq = rnd(0.5, 1.2);
        p.phase = rnd(0, 6.28);
        p.base = rnd(0.25, 0.5);
        p.color = COLORS[(Math.random() * COLORS.length) | 0];
        return p;
    }

    function resize() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth; H = window.innerHeight;
        canvas.width = W * dpr; canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var n = Math.min(70, Math.round((W * H) / 22000));
        parts = [];
        for (var i = 0; i < n; i++) parts.push(spawn({}, true));
    }

    function draw(t) {
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < parts.length; i++) {
            var p = parts[i];
            var a = p.base;
            var x = p.bx + Math.sin(t * p.freq + p.phase) * p.amp;
            ctx.globalAlpha = Math.max(0, a);
            ctx.fillStyle = p.color;
            
            ctx.beginPath();
            ctx.arc(x, p.y, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function tick(ms) {
        var dt = Math.min((ms - last) / 16.67, 3);
        last = ms;
        for (var i = 0; i < parts.length; i++) {
            var p = parts[i];
            p.y += p.vy * dt;
            p.bx += p.vx * dt;
            if (p.y > H + 12 || p.bx > W + 40) spawn(p, false);
        }
        draw(ms / 1000);
        requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    resize();
    if (reduce) { draw(0); } else { last = performance.now(); requestAnimationFrame(tick); }
}

effects();
revolve();
