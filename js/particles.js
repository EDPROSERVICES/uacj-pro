(function () {
  function initParticles() {
    const canvas = document.querySelector("[data-particles]");
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animationsEnabled = window.CampusStore?.getPreferences?.().animations !== false;
    if (reducedMotion || !animationsEnabled) {
      canvas.hidden = true;
      return;
    }

    const ctx = canvas.getContext("2d");
    const particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    }

    function makeParticle() {
      const hues = [213, 258, 43];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: (Math.random() * 1.8 + 0.7) * window.devicePixelRatio,
        hue: hues[Math.floor(Math.random() * hues.length)]
      };
    }

    function seed() {
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        particles.push(makeParticle());
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        particle.x += particle.vx * window.devicePixelRatio;
        particle.y += particle.vy * window.devicePixelRatio;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 86%, 64%, 0.54)`;
        ctx.fill();

        for (let next = index + 1; next < particles.length; next += 1) {
          const other = particles[next];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 140 * window.devicePixelRatio) {
            const alpha = 0.16 - distance / (140 * window.devicePixelRatio) * 0.13;
            ctx.strokeStyle = `rgba(214, 180, 90, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    }

    resize();
    seed();
    draw();
    window.addEventListener("resize", () => {
      resize();
      seed();
    });
  }

  document.addEventListener("DOMContentLoaded", initParticles);
})();
