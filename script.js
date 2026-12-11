const STORE_STYLES = {
    ym: {
        className: "shop-btn--ym",
        icon: `<svg class="shop-btn__icon" viewBox="0 0 46 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="11" fill="#FC3F1D"/>
                <path d="M13.6 6.2H11.8C9.6 6.2 8.4 7.4 8.4 9.2C8.4 10.6 9.1 11.5 10.4 12.1L8.1 17.8H10.3L12.4 12.5H13.6V17.8H15.6V6.2H13.6ZM13.6 10.9H12.2C11.1 10.9 10.4 10.3 10.4 9.2C10.4 8.1 11.1 7.6 12.2 7.6H13.6V10.9Z" fill="white"/>
                <circle cx="33" cy="12" r="11" fill="#FC3F1D"/>
                <path d="M26.5 16.5L28.5 7.5L33 12.5L37.5 7.5L39.5 16.5" stroke="#FFCC00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
               </svg>`
    },
    wb: {
        className: "shop-btn--wb",
        icon: `<svg class="shop-btn__icon" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6L6.8 18L10.5 9.5L14.2 18L18 6M20 6V18H23.5C25 18 26 17.1 26 15.8C26 14.6 25.2 13.8 24.1 13.6C25 13.3 25.6 12.5 25.6 11.5C25.6 10.2 24.6 9.4 23.2 9.4H20" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
               </svg>`
    }
};

const items = [
    {
        title: "Ушаночка",
        note: "",
        image: "images/ei.png",
        links: [
            { url: "https://www.wildberries.ru/catalog/283170387/detail.aspx", label: "Wildberries" }
        ]
    },
    {
        title: "Наушнички",
        note: "",
        image: "images/ei2.png",
        links: [
            { url: "https://market.yandex.ru/cc/Bk57dF", label: "Яндекс Маркет" }
        ]
    },
    {
        title: "Микрофон",
        note: "",
        image: "images/ei3.png",
        zoom: true,
        links: [
            { url: "https://market.yandex.ru/cc/Bk5EvM", label: "Яндекс Маркет" }
        ]
    },
    {
        title: "Вентиляторы",
        note: "",
        image: "images/ei4.png",
        zoom: true,
        links: [
            { url: "https://market.yandex.ru/cc/Bk5RFu", label: "Яндекс Маркет" }
        ]
    },
    {
        title: "Книги",
        note: "",
        image: "images/ei5.png",
        links: [
            { url: "https://market.yandex.ru/cc/BnY2cf", label: "Яндекс Маркет" },
            { url: "https://market.yandex.ru/cc/BnY3Sc", label: "Яндекс Маркет" },
            { url: "https://market.yandex.ru/cc/BnY4ec", label: "Яндекс Маркет" }
        ]
    },
    {
        title: "шапка бини",
        note: "",
        image: "images/ei6.png",
        links: [
            { url: "https://market.yandex.ru/cc/BnYvNH", label: "Яндекс Маркет" }
        ]
    },
    {
        title: "конструктор",
        note: "",
        image: "images/ei7.png",
        links: [
            { url: "https://www.wildberries.ru/catalog/365048309/detail.aspx", label: "Wildberries" }
        ]
    }
];

function getStore(url) {
    if (url.includes("wildberries.ru")) return STORE_STYLES.wb;
    if (url.includes("market.yandex.ru")) return STORE_STYLES.ym;
    return { className: "shop-btn--ym", icon: "" };
}

const listEl = document.getElementById("wishlist-list");

if (listEl) {
    listEl.innerHTML = items.map((item, index) => {
        const isReverse = index % 2 === 1;
        const buttonsHTML = item.links.map(link => {
            const store = getStore(link.url);
            return `
                <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="shop-btn ${store.className}">
                    ${store.icon}
                    <span>${link.label}</span>
                </a>
            `;
        }).join("");

        const noteHTML = item.note ? `<p class="row__note">${item.note}</p>` : "";
        const imgClass = `row__img ${item.zoom ? "row__img--zoom" : ""}`;

        return `
            <article class="row ${isReverse ? "row--reverse" : ""}">
                <div class="row__media">
                    <img src="${item.image}" alt="${item.title}" class="${imgClass}">
                </div>
                <div class="row__content">
                    <h2 class="row__title">${item.title}</h2>
                    ${noteHTML}
                    <div class="row__buttons">${buttonsHTML}</div>
                </div>
            </article>
        `;
    }).join("");
}

// Гирлянда: на ПК плавно мерцает, на мобилке (< 640px) горит ровно без анимации
(function initGarland() {
    let canvas = document.getElementById("garland-canvas");
    if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "garland-canvas";
        canvas.setAttribute("aria-hidden", "true");
        document.body.prepend(canvas);
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    const colors = [
        { fill: "#FF4757", glow: "rgba(255, 71, 87, 0.55)" },
        { fill: "#FFD166", glow: "rgba(255, 209, 102, 0.55)" },
        { fill: "#2EE59D", glow: "rgba(46, 229, 157, 0.52)" },
        { fill: "#FF70E1", glow: "rgba(255, 112, 225, 0.52)" }
    ];

    let viewW = 0;
    let viewH = 0;
    let segments = [];
    let bulbs = [];
    let rafId = null;

    function cubicPoint(t, p0, p1, p2, p3) {
        const mt = 1 - t;
        return (
            mt * mt * mt * p0 +
            3 * mt * mt * t * p1 +
            3 * mt * t * t * p2 +
            t * t * t * p3
        );
    }

    function cubicTangent(t, p0, p1, p2, p3) {
        const mt = 1 - t;
        return (
            3 * mt * mt * (p1 - p0) +
            6 * mt * t * (p2 - p1) +
            3 * t * t * (p3 - p2)
        );
    }

    function buildGeometry() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        viewW = Math.max(rect.width, 320);
        viewH = Math.max(rect.height, 80);

        canvas.width = Math.round(viewW * dpr);
        canvas.height = Math.round(viewH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const isMobile = viewW < 640;
        const targetSegWidth = isMobile ? 135 : 230;
        const segCount = Math.max(2, Math.round(viewW / targetSegWidth));
        const baseSegW = viewW / segCount;

        segments = [];
        bulbs = [];

        let cursorX = 0;
        let lastColor = -1;
        let bulbIndex = 0;

        for (let i = 0; i < segCount; i++) {
            const wFactor = i % 2 === 0 ? 1.06 : 0.94;
            const x0 = cursorX;
            const x3 = i === segCount - 1 ? viewW : Math.min(viewW, x0 + baseSegW * wFactor);
            const dx = x3 - x0;

            const y0 = 8 + ((i % 2) * 3);
            const y3 = 8 + (((i + 1) % 2) * 3);
            const sag = (isMobile ? 28 : 42) + ((i * 11) % 16);

            const x1 = x0 + dx * 0.25;
            const y1 = y0 + sag * 0.85;
            const x2 = x0 + dx * 0.75;
            const y2 = y3 + sag;

            segments.push({ x0, y0, x1, y1, x2, y2, x3, y3 });

            const tPositions = isMobile
                ? (i % 2 === 0 ? [0.28, 0.72] : [0.5])
                : (i % 2 === 0 ? [0.22, 0.52, 0.82] : [0.32, 0.74]);

            tPositions.forEach((t, idx) => {
                const bx = cubicPoint(t, x0, x1, x2, x3);
                const by = cubicPoint(t, y0, y1, y2, y3);
                const tx = cubicTangent(t, x0, x1, x2, x3);
                const ty = cubicTangent(t, y0, y1, y2, y3);
                const angle = Math.atan2(ty, tx);

                let colorIdx = (i * 2 + idx + bulbIndex) % colors.length;
                if (colorIdx === lastColor) {
                    colorIdx = (colorIdx + 1) % colors.length;
                }
                lastColor = colorIdx;

                bulbs.push({
                    x: bx,
                    y: by,
                    angle,
                    color: colors[colorIdx],
                    phase: bulbIndex * 0.65,
                    sizeScale: idx % 2 === 0 ? 1 : 0.88
                });
                bulbIndex++;
            });

            cursorX = x3;
        }
    }

    function drawGarland(now = 0) {
        ctx.clearRect(0, 0, viewW, viewH);

        ctx.beginPath();
        segments.forEach((s, idx) => {
            if (idx === 0) ctx.moveTo(s.x0, s.y0);
            ctx.bezierCurveTo(s.x1, s.y1, s.x2, s.y2, s.x3, s.y3);
        });
        ctx.strokeStyle = "rgba(12, 34, 66, 0.52)";
        ctx.lineWidth = 2.2;
        ctx.stroke();

        const isMobile = viewW < 640;
        const baseScale = isMobile ? 0.78 : 1;
        const tSec = now * 0.0022;

        bulbs.forEach(b => {
            const pulse = isMobile ? 0.92 : (0.65 + 0.35 * Math.sin(tSec + b.phase));
            const s = baseScale * b.sizeScale;

            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.rotate(b.angle);
            ctx.scale(s, s);

            const glowRadius = 15 * pulse;
            const grad = ctx.createRadialGradient(0, 11, 1, 0, 11, glowRadius);
            grad.addColorStop(0, b.color.glow);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 11, glowRadius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#232B38";
            ctx.fillRect(-3, -1, 6, 4.5);

            ctx.globalAlpha = isMobile ? 0.95 : (0.7 + 0.3 * pulse);
            ctx.fillStyle = b.color.fill;
            ctx.beginPath();
            ctx.ellipse(0, 10.5, 4.6, 7.2, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        });

        if (!isMobile) {
            rafId = requestAnimationFrame(drawGarland);
        } else {
            rafId = null;
        }
    }

    function updateGarland() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        buildGeometry();
        drawGarland(performance.now());
    }

    updateGarland();
    window.addEventListener("resize", updateGarland);
})();

// Лёгкий падающий снег
const canvas = document.getElementById("snow-canvas");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const flakesCount = 55;
    const flakes = [];

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function createFlake(randomY = true) {
        return {
            x: Math.random() * width,
            y: randomY ? Math.random() * height : -10,
            radius: 1.5 + Math.random() * 3,
            speedY: 0.6 + Math.random() * 1.2,
            swaySpeed: 0.008 + Math.random() * 0.015,
            swayRange: 0.4 + Math.random() * 0.9,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.45 + Math.random() * 0.45
        };
    }

    resizeCanvas();
    for (let i = 0; i < flakesCount; i++) {
        flakes.push(createFlake(true));
    }

    window.addEventListener("resize", resizeCanvas);

    function drawSnow() {
        ctx.clearRect(0, 0, width, height);

        for (const flake of flakes) {
            flake.phase += flake.swaySpeed;
            flake.y += flake.speedY;
            flake.x += Math.sin(flake.phase) * flake.swayRange;

            if (flake.y - flake.radius > height) {
                Object.assign(flake, createFlake(false));
                flake.x = Math.random() * width;
            }
            if (flake.x > width + 10) flake.x = -10;
            if (flake.x < -10) flake.x = width + 10;

            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
            ctx.fill();
        }

        requestAnimationFrame(drawSnow);
    }

    drawSnow();
}