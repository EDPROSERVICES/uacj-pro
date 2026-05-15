(function () {
  function setupCanvas(canvas) {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);
    return { ctx, width: rect.width, height: rect.height };
  }

  function drawLineChart(canvas, series) {
    if (!Array.isArray(series) || series.length < 2) return;
    const { ctx, width, height } = setupCanvas(canvas);
    const padding = 28;
    const max = Math.max(...series) + 8;
    const min = Math.min(...series) - 8;
    let progress = 0;

    function frame() {
      progress = Math.min(progress + 0.025, 1);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      for (let y = padding; y < height - padding; y += 42) {
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
      }

      const points = series.map((value, index) => ({
        x: padding + index * ((width - padding * 2) / (series.length - 1)),
        y: height - padding - ((value - min) / (max - min)) * (height - padding * 2)
      }));

      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, "#001633");
      gradient.addColorStop(0.38, "#0a66c2");
      gradient.addColorStop(0.68, "#f8df7b");
      gradient.addColorStop(1, "#b8820b");
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();

      const visible = Math.max(2, Math.ceil(points.length * progress));
      points.slice(0, visible).forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();

      points.slice(0, visible).forEach((point) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#f8df7b";
        ctx.shadowBlur = 18;
        ctx.shadowColor = "#f8df7b";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      if (progress < 1) requestAnimationFrame(frame);
    }

    frame();
  }

  function drawBarChart(canvas, series) {
    const { ctx, width, height } = setupCanvas(canvas);
    const padding = 28;
    const gap = 12;
    const barWidth = (width - padding * 2 - gap * (series.length - 1)) / series.length;
    const max = Math.max(...series);
    let progress = 0;

    function frame() {
      progress = Math.min(progress + 0.03, 1);
      ctx.clearRect(0, 0, width, height);
      series.forEach((value, index) => {
        const x = padding + index * (barWidth + gap);
        const barHeight = ((value / max) * (height - padding * 2)) * progress;
        const y = height - padding - barHeight;
        const gradient = ctx.createLinearGradient(0, y, 0, height);
        gradient.addColorStop(0, "#fff3a6");
        gradient.addColorStop(0.42, "#f8df7b");
        gradient.addColorStop(0.72, "#0a66c2");
        gradient.addColorStop(1, "#001633");
        ctx.fillStyle = gradient;
        ctx.shadowBlur = 20;
        ctx.shadowColor = "rgba(248, 223, 123, 0.38)";
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 8);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      if (progress < 1) requestAnimationFrame(frame);
    }

    frame();
  }

  function drawDonut(canvas, value) {
    const { ctx, width, height } = setupCanvas(canvas);
    const radius = Math.min(width, height) / 2 - 18;
    const cx = width / 2;
    const cy = height / 2;
    let progress = 0;

    function frame() {
      progress = Math.min(progress + 0.025, 1);
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 16;
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#f8df7b";
      ctx.shadowBlur = 22;
      ctx.shadowColor = "#f8df7b";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * value * progress);
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text-primary");
      ctx.font = "800 30px Aptos, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${Math.round(value * 100 * progress)}%`, cx, cy + 10);

      if (progress < 1) requestAnimationFrame(frame);
    }

    frame();
  }

  function initCharts() {
    document.querySelectorAll("[data-chart]").forEach((canvas) => {
      const chart = canvas.dataset.chart;
      if (chart === "line") drawLineChart(canvas, window.CampusData.progressSeries || []);
      if (chart === "retention") drawLineChart(canvas, window.CampusData.retentionSeries);
      if (chart === "bar") drawBarChart(canvas, window.CampusData.departmentHealth);
      if (chart === "donut") drawDonut(canvas, Number(canvas.dataset.value || 0.72));
    });
  }

  window.CampusCharts = {
    drawDonut,
    initCharts
  };

  document.addEventListener("DOMContentLoaded", initCharts);
  window.addEventListener("resize", () => {
    window.clearTimeout(window.__campusChartTimer);
    window.__campusChartTimer = window.setTimeout(initCharts, 220);
  });
})();
