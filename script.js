let rafId = null;

    function drawGarland(now = 0) {
        ctx.clearRect(0, 0, viewW, viewH);

        // Плавный провод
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
            // На ПК — плавное мерцание, на мобилке — ровный свет без анимации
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