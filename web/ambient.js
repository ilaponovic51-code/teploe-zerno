(() => {
  // Настройки огоньков и блоков, от которых они отскакивают.
  const settings = {
    count: 54,
    minSpeed: 18,
    maxSpeed: 40,
    obstacles: ".hero, .card, .picker-section, table"
  };

  const canvas = document.querySelector(".ambient-sparks");
  const context = canvas?.getContext("2d");
  if (!context) return;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const sparks = [];
  let obstacles = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastTime = 0;
  let needsLayout = true;

  function invalidateLayout() {
    needsLayout = true;
  }

  function readLayout() {
    needsLayout = false;
    const nextWidth = document.documentElement.clientWidth;
    const nextHeight = window.innerHeight;
    if (width !== nextWidth || height !== nextHeight) {
      width = nextWidth;
      height = nextHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(settings.count, Math.max(20, Math.round(width * height / 14000)));
      sparks.splice(count);
      while (sparks.length < count) sparks.push(makeSpark());
    }

    obstacles = [...document.querySelectorAll(settings.obstacles)]
      .map(block => block.getBoundingClientRect())
      .filter(rect => rect.width && rect.height && rect.right > -6
        && rect.left < width + 6 && rect.bottom > -6 && rect.top < height + 6);
  }

  function makeSpark() {
    const direction = Math.random() * Math.PI * 2;
    const speed = settings.minSpeed + Math.random() * (settings.maxSpeed - settings.minSpeed);
    return {
      x: Math.random() * width, y: Math.random() * height,
      vx: Math.cos(direction) * speed, vy: Math.sin(direction) * speed,
      radius: 2.3 + Math.random() * 1.6, phase: Math.random() * Math.PI * 2
    };
  }

  function expanded(rect, padding) {
    return {
      left: rect.left - padding, right: rect.right + padding,
      top: rect.top - padding, bottom: rect.bottom + padding
    };
  }

  function inside(x, y, rect) {
    return x > rect.left && x < rect.right && y > rect.top && y < rect.bottom;
  }

  function fits(x, y, margin, boxes) {
    return x >= margin && x <= width - margin && y >= margin && y <= height - margin
      && !boxes.some(box => inside(x, y, box));
  }

  function recover(spark, boxes, margin) {
    const { x, y } = spark;
    const blocked = boxes.filter(box => inside(x, y, box));
    if (blocked.length) {
      // При скролле или смене меню карточка может оказаться прямо на огоньке.
      const exits = blocked.flatMap(box => [
        { x: box.left, y, axis: "vx", sign: -1 },
        { x: box.right, y, axis: "vx", sign: 1 },
        { x, y: box.top, axis: "vy", sign: -1 },
        { x, y: box.bottom, axis: "vy", sign: 1 }
      ]);
      exits.sort((a, b) => Math.abs(a.x - x) + Math.abs(a.y - y) - Math.abs(b.x - x) - Math.abs(b.y - y));
      const edge = exits.find(exit => fits(exit.x, exit.y, margin, boxes));
      if (edge) {
        spark.x = edge.x;
        spark.y = edge.y;
        spark[edge.axis] = edge.sign * Math.max(settings.minSpeed * .45, Math.abs(spark[edge.axis]));
        return true;
      }
    }
    for (let attempt = 0; attempt < 12; attempt++) {
      const nextX = margin + Math.random() * (width - margin * 2);
      const nextY = margin + Math.random() * (height - margin * 2);
      if (!fits(nextX, nextY, margin, boxes)) continue;
      spark.x = nextX;
      spark.y = nextY;
      return true;
    }
    return false;
  }

  function advance(spark, boxes, dt) {
    const margin = spark.radius;
    if (!fits(spark.x, spark.y, margin, boxes) && !recover(spark, boxes, margin)) return false;

    let nextX = spark.x + spark.vx * dt;
    if (nextX < margin || nextX > width - margin) {
      nextX = Math.max(margin, Math.min(width - margin, nextX));
      spark.vx *= -1;
    }
    for (const box of boxes) {
      if (!inside(nextX, spark.y, box)) continue;
      nextX = spark.vx > 0 ? box.left : box.right;
      spark.vx *= -1;
      break;
    }
    spark.x = nextX;

    let nextY = spark.y + spark.vy * dt;
    if (nextY < margin || nextY > height - margin) {
      nextY = Math.max(margin, Math.min(height - margin, nextY));
      spark.vy *= -1;
    }
    for (const box of boxes) {
      if (!inside(spark.x, nextY, box)) continue;
      nextY = spark.vy > 0 ? box.top : box.bottom;
      spark.vy *= -1;
      break;
    }
    spark.y = nextY;

    return fits(spark.x, spark.y, margin, boxes);
  }

  function drawSpark(spark, time) {
    const light = .55 + .3 * Math.sin(time * .0017 + spark.phase);
    context.globalAlpha = light;
    context.fillStyle = "#efb06f";
    context.shadowColor = "#f3ac66";
    context.shadowBlur = 4;
    context.beginPath();
    context.arc(spark.x, spark.y, spark.radius * .52, 0, Math.PI * 2);
    context.fill();
  }

  function tick(time) {
    if (needsLayout) readLayout();
    const dt = Math.min((time - (lastTime || time)) / 1000, .033);
    lastTime = time;
    context.clearRect(0, 0, width, height);
    for (const spark of sparks) {
      const boxes = obstacles.map(rect => expanded(rect, spark.radius + 3));
      if (advance(spark, boxes, dt)) drawSpark(spark, time);
    }
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    lastTime = 0;
    canvas.hidden = reducedMotion.matches;
    if (!reducedMotion.matches) {
      invalidateLayout();
      frame = requestAnimationFrame(tick);
    }
  }

  window.addEventListener("resize", invalidateLayout);
  window.addEventListener("scroll", invalidateLayout, { passive: true });
  const resize = new ResizeObserver(invalidateLayout);
  resize.observe(document.querySelector("main"));
  resize.observe(document.querySelector("#menu-items"));
  const menuChanges = new MutationObserver(invalidateLayout);
  menuChanges.observe(document.querySelector("#menu-items"), { childList: true });
  reducedMotion.addEventListener("change", updateMotion);
  updateMotion();
})();
