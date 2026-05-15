(function () {
  function getPreferences() {
    return window.CampusStore?.getPreferences?.() || {};
  }

  function initStarField() {
    const canvas = document.querySelector("[data-particles]");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mediaQuery.matches || getPreferences().animations === false || getPreferences().animationLevel === "minima";
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let frame = 0;
    let hidden = false;
    const stars = [];
    const links = [];

    function isLightTheme() {
      return document.documentElement.dataset.theme === "light";
    }

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.floor(window.innerWidth * dpr);
      height = Math.floor(window.innerHeight * dpr);
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      seed();
    }

    function seed() {
      stars.length = 0;
      links.length = 0;
      const base = Math.max(34, Math.floor((window.innerWidth * window.innerHeight) / 18000));
      const count = reduced ? Math.min(base, 38) : Math.min(110, base);
      for (let index = 0; index < count; index += 1) {
        const large = index % 7 === 0;
        stars.push({
          x: rand(0, width),
          y: rand(0, height),
          r: (large ? rand(1.7, 3.6) : rand(0.6, 1.8)) * dpr,
          vx: rand(-0.08, 0.12) * dpr,
          vy: rand(0.04, 0.18) * dpr,
          phase: rand(0, Math.PI * 2),
          alpha: large ? rand(0.45, 0.9) : rand(0.16, 0.56),
          hue: index % 5 === 0 ? "gold" : index % 3 === 0 ? "cyan" : "white"
        });
      }

      for (let index = 0; index < Math.min(24, stars.length - 1); index += 1) {
        links.push([index, (index * 3 + 5) % stars.length]);
      }
    }

    function colorFor(star, alpha) {
      if (isLightTheme()) {
        if (star.hue === "gold") return `rgba(184, 131, 18, ${alpha})`;
        if (star.hue === "cyan") return `rgba(0, 119, 182, ${alpha})`;
        return `rgba(7, 20, 38, ${alpha})`;
      }
      if (star.hue === "gold") return `rgba(246, 210, 122, ${alpha})`;
      if (star.hue === "cyan") return `rgba(56, 189, 248, ${alpha})`;
      return `rgba(248, 250, 252, ${alpha})`;
    }

    function drawBackground() {
      const light = isLightTheme();
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = light ? "rgba(247, 250, 255, 0.2)" : "rgba(3, 7, 18, 0.66)";
      ctx.fillRect(0, 0, width, height);
    }

    function drawLinks(time) {
      ctx.save();
      links.forEach(([aIndex, bIndex]) => {
        const a = stars[aIndex];
        const b = stars[bIndex];
        if (!a || !b) return;
        const pulse = reduced ? 0.2 : 0.16 + Math.sin(time * 0.0007 + a.phase) * 0.08;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isLightTheme()
          ? `rgba(10, 77, 143, ${Math.max(0.05, pulse)})`
          : `rgba(214, 180, 90, ${Math.max(0.04, pulse)})`;
        ctx.lineWidth = 0.8 * dpr;
        ctx.stroke();
      });
      ctx.restore();
    }

    function drawStars(time) {
      stars.forEach((star) => {
        if (!reduced) {
          star.x += star.vx;
          star.y += star.vy;
          if (star.y > height + 20) star.y = -20;
          if (star.x < -20) star.x = width + 20;
          if (star.x > width + 20) star.x = -20;
        }

        const twinkle = reduced ? 0.82 : 0.72 + Math.sin(time * 0.0014 + star.phase) * 0.22;
        const alpha = Math.max(0.08, star.alpha * twinkle);
        const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.r * 5.2);
        glow.addColorStop(0, colorFor(star, alpha));
        glow.addColorStop(0.35, colorFor(star, alpha * 0.34));
        glow.addColorStop(1, colorFor(star, 0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r * 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = colorFor(star, Math.min(1, alpha + 0.1));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function draw(time) {
      drawBackground();
      drawLinks(time);
      drawStars(time);
      if (!reduced && !hidden) frame = requestAnimationFrame(draw);
    }

    document.addEventListener("visibilitychange", () => {
      hidden = document.hidden;
      if (!hidden && !reduced) frame = requestAnimationFrame(draw);
    });

    window.addEventListener("resize", () => {
      cancelAnimationFrame(frame);
      resize();
      draw(performance.now());
      if (!reduced && !hidden) frame = requestAnimationFrame(draw);
    });

    document.addEventListener("uacj:reduced-motion-change", (event) => {
      reduced = Boolean(event.detail?.enabled);
      cancelAnimationFrame(frame);
      draw(performance.now());
      if (!reduced && !hidden) frame = requestAnimationFrame(draw);
    });

    document.addEventListener("uacj:theme-change", () => {
      draw(performance.now());
    });

    resize();
    draw(performance.now());
    if (!reduced) frame = requestAnimationFrame(draw);
  }

  document.addEventListener("DOMContentLoaded", initStarField);
})();
