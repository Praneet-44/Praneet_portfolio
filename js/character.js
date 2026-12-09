/**
 * Pixel Avatar & Autonomous Roaming Pixel Character Engine.
 * Draws Praneet's pixel character on crisp pixel-art canvas + handles
 * roaming locomotion, idle blinking, click wave, and contextual speech bubbles.
 */
(function () {
  const PALETTE = {
    ".": null,
    o: "#13100e", // crisp dark outline
    h: "#181412", // dark hair
    H: "#2e2621", // hair highlight
    s: "#cf936b", // skin
    S: "#b37752", // skin shadow
    g: "#dce6f2", // glasses highlight
    G: "#3c424d", // glasses wire
    m: "#181412", // mustache / eyes
    j: "#1d1c1f", // dark jacket/hoodie
    J: "#333136", // jacket highlight
    w: "#f4efe6", // white collar/shirt
    y: "#f5b73b", // yellow accent pin
    p: "#23252c", // trousers
    P: "#16181d", // trouser shadow
    b: "#ece6da", // sneaker sole
    B: "#5a5047" // sneaker upper
  };

  // 16x16 compact pixel badge portrait for header
  const AVATAR_16 = [
    "....oooooooo....",
    "...ohhhhhhhho...",
    "..ohHHHHHHHHho..",
    "..ohhhhhhhhhho..",
    "..ohssssssssho..",
    "..osGGmGsGmGso..",
    "..osggssSsggso..",
    "...ossmmmmssso..",
    "...osssSSssso...",
    "....osssssso....",
    "...ojjwwwwjjo...",
    "..ojjJwyywJjjo..",
    "..ojjjwwwwjjjo..",
    "..ojjjjjjjjjjo..",
    "..oooooooooooo..",
    "................"
  ];

  // 18x24 full roaming character sprites (idle, walk1, walk2, wave)
  const SPRITE_IDLE = [
    ".....oooooooo.....",
    "....ohhhhhhhho....",
    "...ohHHHHHHHHho...",
    "...ohhhhhhhhhho...",
    "...ohssssssssho...",
    "...osGGmGsGmGso...",
    "...osggssSsggso...",
    "....osmmmmmmsso...",
    "....osssSSssso....",
    ".....osssssso.....",
    "...oojjwwwwjjoo...",
    "..ojjJjwyywjJjjo..",
    "..ojjjjwwwwjjjjo..",
    "..ojjjjjjjjjjjjo..",
    "..osojjjjjjjjoso..",
    "..oo.ojjjjjjo.oo..",
    ".....oppppppo.....",
    ".....oppPoppo.....",
    ".....oppPoppo.....",
    ".....opp..ppo.....",
    ".....opp..ppo.....",
    ".....oBB..BBo.....",
    ".....obb..bbo.....",
    ".....oooooooo....."
  ];

  const SPRITE_BLINK = SPRITE_IDLE.map((row, idx) =>
    idx === 5 ? "...osGGGssGGGso..." : row
  );

  const SPRITE_WALK_1 = [
    ".....oooooooo.....",
    "....ohhhhhhhho....",
    "...ohHHHHHHHHho...",
    "...ohhhhhhhhhho...",
    "...ohssssssssho...",
    "...osGGmGsGmGso...",
    "...osggssSsggso...",
    "....osmmmmmmsso...",
    "....osssSSssso....",
    ".....osssssso.....",
    "...oojjwwwwjjoo...",
    "..ojjJjwyywjJjjo..",
    "..ojjjjwwwwjjjjo..",
    "..osojjjjjjjjjo...",
    "..oo.ojjjjjjjjoo..",
    ".....ojjjjjjo.so..",
    ".....oppppppo.oo..",
    "....ooppPoppo.....",
    "...oppP..oppo.....",
    "...opp....oppo....",
    "..oBBo.....oppo...",
    "..obbo.....oBBo...",
    "..oooo.....obbo...",
    "...........oooo..."
  ];

  const SPRITE_WALK_2 = [
    ".....oooooooo.....",
    "....ohhhhhhhho....",
    "...ohHHHHHHHHho...",
    "...ohhhhhhhhhho...",
    "...ohssssssssho...",
    "...osGGmGsGmGso...",
    "...osggssSsggso...",
    "....osmmmmmmsso...",
    "....osssSSssso....",
    ".....osssssso.....",
    "...oojjwwwwjjoo...",
    "..ojjJjwyywjJjjo..",
    "..ojjjjwwwwjjjjo..",
    "...ojjjjjjjjjjoso.",
    "..oojjjjjjjjjo.oo.",
    "..os.ojjjjjjo.....",
    "..oo.oppppppo.....",
    ".....oppPoppoo....",
    ".....oppo..Pppo...",
    "....oppo....ppo...",
    "...oppo.....oBBo..",
    "...oBBo.....obbo..",
    "...obbo.....oooo..",
    "...oooo..........."
  ];

  const SPRITE_WAVE = [
    ".............oo...",
    ".....oooooooooo...",
    "....ohhhhhhhhsso..",
    "...ohHHHHHHHHjjo..",
    "...ohhhhhhhhhjjo..",
    "...ohssssssssjjo..",
    "...osGGmGsGmGjjo..",
    "...osggssSsggjjo..",
    "....osmmmmmmsjjo..",
    "....osssSSsssjjo..",
    ".....ossssssojjo..",
    "...oojjwwwwjjjjo..",
    "..ojjJjwyywjJjo...",
    "..ojjjjwwwwjjjo...",
    "..ojjjjjjjjjjjo...",
    "..osojjjjjjjjo....",
    "..oo.ojjjjjjo.....",
    ".....oppppppo.....",
    ".....oppPoppo.....",
    ".....opp..ppo.....",
    ".....opp..ppo.....",
    ".....oBB..BBo.....",
    ".....obb..bbo.....",
    ".....oooooooo....."
  ];

  function drawGrid(ctx, grid, scale, flipX) {
    const w = grid[0].length;
    const h = grid.length;
    ctx.clearRect(0, 0, w * scale, h * scale);
    for (let y = 0; y < h; y++) {
      const row = grid[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        const color = PALETTE[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        const drawX = flipX ? (w - 1 - x) * scale : x * scale;
        ctx.fillRect(drawX, y * scale, scale, scale);
      }
    }
  }

  window.drawPixelAvatar = function (canvas) {
    if (!canvas) return;
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    drawGrid(ctx, AVATAR_16, 1, false);
  };

  window.drawPraneetSprite = function (canvas, pose, scale, flipX) {
    if (!canvas) return;
    const map = {
      idle: SPRITE_IDLE,
      blink: SPRITE_BLINK,
      walk1: SPRITE_WALK_1,
      walk2: SPRITE_WALK_2,
      wave: SPRITE_WAVE
    };
    const grid = map[pose] || SPRITE_IDLE;
    const s = scale || 3;
    canvas.width = grid[0].length * s;
    canvas.height = grid.length * s;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    drawGrid(ctx, grid, s, Boolean(flipX));
  };

  function getContextualQuotes() {
    const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (page === "work.html") {
      return [
        "These are my 5 builds from the resume — image slots are ready whenever you drop screenshots in.",
        "Filter by React, Node.js, PostgreSQL, or Next.js to inspect each stack.",
        "Also completed a Front-End Development Internship at Live Stream Technologies (05/2026)."
      ];
    }
    if (page === "skills.html") {
      return [
        "From Java, C/C++, and JavaScript to React, Node.js, MongoDB, and Apache JMeter.",
        "I also work with AI Agents, modern web technologies, and AI Prompt Engineering."
      ];
    }
    if (page === "about.html") {
      return [
        "B.Sc. Information Technology student at Dr. N.G.P. Arts and Science College, Coimbatore.",
        "Scored 94% in Full Stack Java, 92% in Python for ML, and 90% in Linux Training!",
        "Presented a research paper on Cybersecurity Risks in Digital Transformation of Business."
      ];
    }
    if (page === "contact.html") {
      return [
        "Based in Coimbatore, Tamil Nadu — open to internships, full-stack roles, and collaborations!",
        "Send a message here or grab my resume directly."
      ];
    }
    return [
      "Hi, I'm Praneet K — a Full Stack Developer. Scroll down or touch the laptop to zoom into my work!",
      "Click the notepad for Skills, the photo frame for About, or the yellow arcade for Contact.",
      "I build with React, Node.js, Next.js, Supabase, PostgreSQL, and AI Prompt Engineering."
    ];
  }

  function initRoamingCharacter() {
    if (document.getElementById("pixel-walker-stage")) return;

    const stage = document.createElement("div");
    stage.id = "pixel-walker-stage";
    stage.className = "pixel-walker-stage";

    const quotes = getContextualQuotes();
    let quoteIdx = 0;

    stage.innerHTML = `
      <div class="pixel-walker" id="pixel-walker">
        <div class="pixel-bubble" id="pixel-bubble" role="status" aria-live="polite">
          <div class="pixel-bubble-head">
            <span class="pixel-bubble-title">Hi, I'm Praneet K</span>
            <button class="pixel-bubble-close" id="pixel-bubble-close" type="button" aria-label="Dismiss speech bubble">×</button>
          </div>
          <p class="pixel-bubble-text" id="pixel-bubble-text">${quotes[0]}</p>
          <div class="pixel-bubble-hint">Click character for next tip · Esc to close</div>
        </div>
        <button
          class="pixel-walker-btn"
          id="pixel-walker-btn"
          type="button"
          aria-label="Praneet pixel character — click to talk"
        >
          <canvas class="pixel-walker-canvas" id="pixel-walker-canvas" width="54" height="72"></canvas>
        </button>
      </div>
    `;

    document.body.appendChild(stage);

    const walker = document.getElementById("pixel-walker");
    const canvas = document.getElementById("pixel-walker-canvas");
    const btn = document.getElementById("pixel-walker-btn");
    const bubble = document.getElementById("pixel-bubble");
    const bubbleText = document.getElementById("pixel-bubble-text");
    const closeBtn = document.getElementById("pixel-bubble-close");

    const ctx = canvas.getContext("2d");
    const scale = 3;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isHome = (window.location.pathname.split("/").pop() || "index.html").toLowerCase() === "index.html";

    function getRoamRange() {
      const minX = 24;
      if (isHome) {
        const cw = window.innerWidth;
        const ch = window.innerHeight;
        const roomScale = Math.max(cw / 360, ch / 210);
        const offsetX = (cw - 360 * roomScale) / 2;
        const deskLeftX = offsetX + 96 * roomScale;
        const maxX = Math.max(minX + 18, Math.min(Math.floor(cw * 0.28), Math.floor(deskLeftX - 88)));
        const minY = -Math.min(115, Math.max(48, Math.floor(ch * 0.14)));
        return { minX, maxX, minY, maxY: 0 };
      }
      return {
        minX: 28,
        maxX: Math.max(90, window.innerWidth - 120),
        minY: -26,
        maxY: 0
      };
    }

    let posX = 36;
    let posY = -12;
    const initRange = getRoamRange();
    let targetX = Math.min(initRange.maxX, Math.max(initRange.minX, 110));
    let targetY = Math.max(initRange.minY, -36);
    let facingLeft = false;
    let state = "idle"; // idle | walk | wave
    let stateTimer = 1400;
    let frameTick = 0;
    let waveTimer = 0;
    let lastTime = performance.now();

    function clampBounds(x, y) {
      const { minX, maxX, minY, maxY } = getRoamRange();
      return {
        x: Math.min(Math.max(minX, x), maxX),
        y: Math.min(Math.max(minY, y), maxY)
      };
    }

    function updateBubbleAlignment() {
      const bubbleW = bubble.offsetWidth || 260;
      if (posX + bubbleW + 24 > window.innerWidth) {
        bubble.classList.add("align-right");
      } else {
        bubble.classList.remove("align-right");
      }
    }

    function pickNextDestination() {
      const { minX, maxX, minY, maxY } = getRoamRange();
      const spanX = Math.max(0, maxX - minX);
      const spanY = Math.max(0, maxY - minY);
      if (spanX < 18 && spanY < 24) {
        state = "idle";
        stateTimer = 2600;
        return;
      }
      const nextX = minX + Math.random() * spanX;
      const nextY = minY + Math.random() * spanY;
      const dist = Math.hypot(nextX - posX, nextY - posY);
      if (dist < 24) {
        state = "idle";
        stateTimer = 1400 + Math.random() * 1400;
      } else {
        const clamped = clampBounds(nextX, nextY);
        targetX = clamped.x;
        targetY = clamped.y;
        if (Math.abs(targetX - posX) > 4) {
          facingLeft = targetX < posX;
        }
        state = "walk";
      }
    }

    // Show greeting bubble briefly on home page after pre-intro finishes, auto-hide when scrolling into Work
    let autoOpened = false;
    function showHomeGreeting() {
      if (window.scrollY < 120) {
        bubble.classList.add("is-visible");
        autoOpened = true;
        updateBubbleAlignment();
      }
    }
    if (isHome) {
      if (document.getElementById("pre-intro")) {
        window.addEventListener("preintro:done", () => setTimeout(showHomeGreeting, 350), { once: true });
      } else {
        setTimeout(showHomeGreeting, 900);
      }

      window.addEventListener(
        "scroll",
        () => {
          if (autoOpened && window.scrollY > 140) {
            bubble.classList.remove("is-visible");
            autoOpened = false;
          }
        },
        { passive: true }
      );
    }

    btn.addEventListener("click", () => {
      autoOpened = false;
      if (bubble.classList.contains("is-visible")) {
        quoteIdx = (quoteIdx + 1) % quotes.length;
        bubbleText.textContent = quotes[quoteIdx];
      } else {
        bubble.classList.add("is-visible");
      }
      updateBubbleAlignment();
      state = "wave";
      waveTimer = 1100;
    });

    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      bubble.classList.remove("is-visible");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        bubble.classList.remove("is-visible");
      }
    });

    window.addEventListener("resize", () => {
      const clamped = clampBounds(posX, posY);
      posX = clamped.x;
      posY = clamped.y;
      walker.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
      updateBubbleAlignment();
    });

    function renderFrame(now) {
      const dt = Math.min(64, now - lastTime);
      lastTime = now;
      frameTick += dt;

      if (reducedMotion) {
        drawGrid(ctx, SPRITE_IDLE, scale, false);
        walker.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
        return;
      }

      let bobY = 0;

      if (state === "wave") {
        waveTimer -= dt;
        bobY = Math.round(Math.sin(frameTick / 260) * 1.5);
        drawGrid(ctx, SPRITE_WAVE, scale, facingLeft);
        if (waveTimer <= 0) {
          state = "idle";
          stateTimer = 1800;
        }
      } else if (state === "walk") {
        const speed = 0.055 * dt; // calm, gentle 2D stroll
        const dx = targetX - posX;
        const dy = targetY - posY;
        const dist = Math.hypot(dx, dy);
        if (dist <= speed + 1) {
          posX = targetX;
          posY = targetY;
          state = "idle";
          stateTimer = 1600 + Math.random() * 1800;
        } else {
          posX += (dx / dist) * speed;
          posY += (dy / dist) * speed;
          if (Math.abs(dx) > 2) {
            facingLeft = dx < 0;
          }
        }

        const walkPhase = Math.floor(frameTick / 160) % 4;
        bobY = walkPhase === 0 || walkPhase === 2 ? -2 : 0;
        const walkSprite =
          walkPhase === 0
            ? SPRITE_WALK_1
            : walkPhase === 2
            ? SPRITE_WALK_2
            : SPRITE_IDLE;
        drawGrid(ctx, walkSprite, scale, facingLeft);
      } else {
        stateTimer -= dt;
        bobY = Math.round(Math.sin(frameTick / 320) * 1.5);
        const blinkCycle = Math.floor(frameTick % 3600);
        const sprite = blinkCycle > 3430 ? SPRITE_BLINK : SPRITE_IDLE;
        drawGrid(ctx, sprite, scale, facingLeft);
        if (stateTimer <= 0) {
          pickNextDestination();
        }
      }

      walker.style.transform = `translate3d(${posX.toFixed(1)}px, ${(posY + bobY).toFixed(1)}px, 0)`;
      updateBubbleAlignment();
      requestAnimationFrame(renderFrame);
    }

    drawGrid(ctx, SPRITE_IDLE, scale, false);
    walker.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
    if (!reducedMotion) {
      requestAnimationFrame(renderFrame);
    }
  }

  document.addEventListener("DOMContentLoaded", initRoamingCharacter);
})();
