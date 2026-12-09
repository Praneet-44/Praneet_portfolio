/**
 * Pixel Studio Room + Scroll & PC-Click Zoom-to-Window Showcase (index.html).
 * Renders a crisp pixel-art room on a 360x210 virtual grid with animated ambient
 * details (drifting clouds, blinking laptop code, steaming coffee, ticking clock,
 * retro arcade screen) and synchronized interactive DOM hotspots.
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  const stage = document.getElementById("hero-scroll-stage");
  const roomCanvas = document.getElementById("room-canvas");
  const skyCanvas = document.getElementById("window-sky-canvas");
  const cameraEl = document.getElementById("room-camera");
  const hotspotsWrap = document.getElementById("room-hotspots");
  const showcaseLayer = document.getElementById("window-showcase-layer");
  const heroHud = document.getElementById("hero-hud");
  const roomLegend = document.getElementById("room-legend");

  if (!data || !stage || !roomCanvas || !cameraEl || !hotspotsWrap || !showcaseLayer) {
    return;
  }

  const VW = 360;
  const VH = 210;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Virtual bounding boxes on the 360x210 grid matching exact drawn object bounds
  const OBJECT_BOXES = [
    {
      id: "laptop",
      vx: 182,
      vy: 114,
      vw: 36,
      vh: 30,
      title: "WORK",
      sub: "Click to zoom into projects",
      action: "zoom-work"
    },
    {
      id: "notepad",
      vx: 212,
      vy: 149,
      vw: 25,
      vh: 22,
      title: "SKILLS",
      sub: "Tech stack & tools",
      href: "skills.html"
    },
    {
      id: "photo-frame",
      vx: 128,
      vy: 120,
      vw: 20,
      vh: 18,
      title: "ABOUT",
      sub: "Bio, education & certs",
      href: "about.html"
    },
    {
      id: "arcade",
      vx: 270,
      vy: 94,
      vw: 50,
      vh: 110,
      title: "CONTACT",
      sub: "Get in touch",
      href: "contact.html"
    },
    {
      id: "clock",
      vx: 266,
      vy: 62,
      vw: 20,
      vh: 20,
      title: "IST CLOCK",
      sub: "Indian Standard Time",
      type: "clock"
    }
  ];

  // Window coordinates on virtual grid (used as zoom focal point)
  const WINDOW_CENTER = { vx: 180, vy: 94 };

  const CLOUDS = [
    { x: 118, y: 66, w: 28, speed: 1.6 },
    { x: 162, y: 60, w: 34, speed: 1.1 },
    { x: 208, y: 71, w: 26, speed: 1.9 },
    { x: 140, y: 78, w: 22, speed: 1.35 }
  ];

  const SKYLINE = [
    { x: 112, w: 12, h: 24, c: "#8a4619" },
    { x: 124, w: 10, h: 32, c: "#783a14" },
    { x: 134, w: 15, h: 42, c: "#652e0f" },
    { x: 149, w: 11, h: 28, c: "#813f16" },
    { x: 160, w: 16, h: 48, c: "#58270c" },
    { x: 176, w: 12, h: 38, c: "#6e3312" },
    { x: 188, w: 14, h: 52, c: "#50230a" },
    { x: 202, w: 13, h: 34, c: "#783a14" },
    { x: 215, w: 16, h: 41, c: "#612c0e" },
    { x: 231, w: 17, h: 29, c: "#824017" }
  ];

  let proj = { scale: 1, offsetX: 0, offsetY: 0, width: 0, height: 0 };

  function updateProjection() {
    const rect = roomCanvas.getBoundingClientRect();
    const cw = rect.width;
    const ch = rect.height;
    const scale = Math.max(cw / VW, ch / VH);
    const drawnW = VW * scale;
    const drawnH = VH * scale;
    const offsetX = (cw - drawnW) / 2;
    const offsetY = (ch - drawnH) / 2;

    proj = { scale, offsetX, offsetY, width: cw, height: ch };

    // Position the camera transform-origin exactly on the sunset window center
    const originX = offsetX + WINDOW_CENTER.vx * scale;
    const originY = offsetY + WINDOW_CENTER.vy * scale;
    cameraEl.style.transformOrigin = `${originX}px ${originY}px`;

    // Sync hotspot buttons to exact virtual pixel regions
    hotspotsWrap.querySelectorAll(".room-hotspot").forEach((el) => {
      const box = OBJECT_BOXES.find((b) => b.id === el.dataset.id);
      if (!box) return;
      el.style.left = `${offsetX + box.vx * scale}px`;
      el.style.top = `${offsetY + box.vy * scale}px`;
      el.style.width = `${box.vw * scale}px`;
      el.style.height = `${box.vh * scale}px`;
    });
  }

  const PIXEL_ARROW_SVG = `
    <svg class="hotspot-arrow" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="0" width="4" height="5" fill="#18120c"/>
      <rect x="1" y="4" width="8" height="2" fill="#18120c"/>
      <rect x="2" y="6" width="6" height="1" fill="#18120c"/>
      <rect x="3" y="7" width="4" height="1" fill="#18120c"/>
      <rect x="4" y="8" width="2" height="1" fill="#18120c"/>
      <rect x="4" y="1" width="2" height="4" fill="#ffffff"/>
      <rect x="2" y="4" width="6" height="1" fill="#ffffff"/>
      <rect x="3" y="5" width="4" height="1" fill="#ffffff"/>
      <rect x="4" y="6" width="2" height="2" fill="#ffffff"/>
    </svg>
  `;

  const istTimeFmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });

  const istDateFmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  const istPartsFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  function getISTHourMin() {
    const parts = istPartsFmt.formatToParts(new Date());
    const hr = Number(parts.find((p) => p.type === "hour")?.value || 0);
    const min = Number(parts.find((p) => p.type === "minute")?.value || 0);
    return { hr, min };
  }

  function buildHotspots() {
    hotspotsWrap.innerHTML = "";
    let clockTimer = null;

    OBJECT_BOXES.forEach((box) => {
      if (box.type === "clock") {
        const clockEl = document.createElement("div");
        clockEl.className = "room-hotspot room-clock-hotspot";
        clockEl.style.display = "block";
        clockEl.dataset.id = box.id;
        clockEl.tabIndex = 0;
        clockEl.setAttribute("role", "img");
        clockEl.setAttribute("aria-label", "Studio wall clock — hover to view IST time and date");
        clockEl.innerHTML = `
          <div class="clock-popup" id="clock-ist-popup" role="status" aria-live="polite">
            <div class="clock-popup-zone">IST · UTC+5:30</div>
            <div class="clock-popup-time" id="clock-popup-time"></div>
            <div class="clock-popup-date" id="clock-popup-date"></div>
          </div>
        `;

        const popup = clockEl.querySelector("#clock-ist-popup");
        const timeEl = clockEl.querySelector("#clock-popup-time");
        const dateEl = clockEl.querySelector("#clock-popup-date");

        function updateClockText() {
          const now = new Date();
          timeEl.textContent = istTimeFmt.format(now);
          dateEl.textContent = istDateFmt.format(now);
        }

        function openClockPopup() {
          updateClockText();
          popup.classList.add("is-open");
          if (clockTimer) clearInterval(clockTimer);
          clockTimer = setInterval(updateClockText, 1000);
        }

        function closeClockPopup() {
          popup.classList.remove("is-open");
          if (clockTimer) {
            clearInterval(clockTimer);
            clockTimer = null;
          }
        }

        clockEl.addEventListener("mouseenter", openClockPopup);
        clockEl.addEventListener("mouseleave", closeClockPopup);
        clockEl.addEventListener("focus", openClockPopup);
        clockEl.addEventListener("blur", closeClockPopup);

        hotspotsWrap.appendChild(clockEl);
        return;
      }

      const isLink = Boolean(box.href);
      const el = document.createElement(isLink ? "a" : "button");
      el.className = "room-hotspot";
      el.style.display = "block";
      el.dataset.id = box.id;
      if (isLink) {
        el.href = box.href;
      } else {
        el.type = "button";
      }
      el.setAttribute("aria-label", `${box.title} — ${box.sub}`);
      el.innerHTML = `
        <span class="hotspot-indicator">
          <span class="hotspot-label">${box.title}</span>
          ${PIXEL_ARROW_SVG}
        </span>
      `;

      if (box.action === "zoom-work") {
        el.addEventListener("click", zoomToWorkWindow);
      }

      hotspotsWrap.appendChild(el);
    });
  }

  function drawSkyAndSkyline(ctx, x0, y0, w, h, tSec, fullViewport) {
    // Sunset gradient bands
    const grad = ctx.createLinearGradient(0, y0, 0, y0 + h);
    grad.addColorStop(0, "#f5c256");
    grad.addColorStop(0.55, "#ea9f3e");
    grad.addColorStop(1, "#cc7129");
    ctx.fillStyle = grad;
    ctx.fillRect(x0, y0, w, h);

    // Pixel clouds
    ctx.fillStyle = "rgba(155, 138, 158, 0.72)";
    if (fullViewport) {
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 75 + tSec * (2 + (i % 3))) % (w + 90)) - 60;
        const cy = y0 + 22 + (i % 3) * 18;
        ctx.fillRect(Math.floor(cx), cy, 42, 6);
        ctx.fillRect(Math.floor(cx) + 8, cy - 4, 24, 4);
      }
      // Full-screen skyline
      const barCount = Math.ceil(w / 14) + 1;
      for (let i = 0; i < barCount; i++) {
        const bh = 28 + ((i * 37) % 58);
        const bx = i * 14;
        ctx.fillStyle = i % 2 === 0 ? "#6c3111" : "#803d16";
        ctx.fillRect(bx, y0 + h - bh, 14, bh);
        if (i % 3 === 0) {
          ctx.fillStyle = "rgba(245, 194, 86, 0.45)";
          ctx.fillRect(bx + 4, y0 + h - bh + 8, 3, 4);
          ctx.fillRect(bx + 8, y0 + h - bh + 18, 3, 4);
        }
      }
      return;
    }

    CLOUDS.forEach((c) => {
      const span = w + 30;
      const rel = ((c.x - x0 + tSec * c.speed) % span) - 18;
      const cx = Math.floor(x0 + rel);
      ctx.fillRect(cx, c.y, c.w, 4);
      ctx.fillRect(cx + 5, c.y - 3, Math.max(8, c.w - 11), 3);
    });

    // Skyline inside window
    const bottom = y0 + h;
    SKYLINE.forEach((b, idx) => {
      ctx.fillStyle = b.c;
      ctx.fillRect(b.x, bottom - b.h, b.w, b.h);
      // Warm distant skyline windows
      ctx.fillStyle = "#f2b84b";
      if (idx % 2 === 0) {
        ctx.fillRect(b.x + 3, bottom - b.h + 5, 2, 2);
        ctx.fillRect(b.x + 7, bottom - b.h + 12, 2, 2);
      }
    });
    // Horizon base
    ctx.fillStyle = "#52240b";
    ctx.fillRect(x0, bottom - 8, w, 8);
  }

  function pxLine(ctx, x0, y0, x1, y1, color) {
    ctx.fillStyle = color;
    let dx = Math.abs(x1 - x0);
    let dy = Math.abs(y1 - y0);
    let sx = x0 < x1 ? 1 : -1;
    let sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let x = x0;
    let y = y0;
    while (true) {
      ctx.fillRect(x, y, 1, 1);
      if (x === x1 && y === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x += sx;
      }
      if (e2 < dx) {
        err += dx;
        y += sy;
      }
    }
  }

  function pxTrapezoid(ctx, topX0, topX1, topY, botX0, botX1, botY, fillColor, borderColor) {
    const height = botY - topY;
    for (let i = 0; i <= height; i++) {
      const t = height === 0 ? 0 : i / height;
      const xStart = Math.round(topX0 + (botX0 - topX0) * t);
      const xEnd = Math.round(topX1 + (botX1 - topX1) * t);
      const y = topY + i;
      ctx.fillStyle = fillColor;
      ctx.fillRect(xStart, y, xEnd - xStart + 1, 1);
      ctx.fillStyle = borderColor;
      if (i === 0 || i === height) {
        ctx.fillRect(xStart, y, xEnd - xStart + 1, 1);
      } else {
        ctx.fillRect(xStart, y, 1, 1);
        ctx.fillRect(xEnd, y, 1, 1);
      }
    }
  }

  function drawRoom(tMs) {
    const ctx = roomCanvas.getContext("2d");
    roomCanvas.width = VW;
    roomCanvas.height = VH;
    ctx.imageSmoothingEnabled = false;
    const tSec = reducedMotion ? 0 : tMs / 1000;

    // 1. Studio Wall & Floor
    ctx.fillStyle = "#7a421e";
    ctx.fillRect(0, 0, VW, 174);
    // Subtle warm wall ambient vignette
    ctx.fillStyle = "#693718";
    ctx.fillRect(0, 0, VW, 26);
    ctx.fillStyle = "#41210e";
    ctx.fillRect(0, 174, VW, 2);
    // Floor
    ctx.fillStyle = "#b89f85";
    ctx.fillRect(0, 176, VW, VH - 176);
    ctx.fillStyle = "#a38a71";
    ctx.fillRect(96, 176, 162, 14);
    ctx.fillRect(270, 176, 54, 16);

    // 2. Window Architectural Frame & Columns
    // Outer warm alcove
    ctx.fillStyle = "#22140c";
    ctx.fillRect(104, 42, 152, 102);
    ctx.fillStyle = "#b86b2d";
    ctx.fillRect(106, 44, 148, 98);

    // Pillars & Header Beam
    ctx.fillStyle = "#20140c";
    ctx.fillRect(92, 34, 176, 12); // lintel outline
    ctx.fillRect(98, 28, 12, 146); // left pillar outline
    ctx.fillRect(250, 28, 12, 146); // right pillar outline

    ctx.fillStyle = "#8a786b";
    ctx.fillRect(93, 35, 174, 10);
    ctx.fillRect(99, 29, 10, 144);
    ctx.fillRect(251, 29, 10, 144);
    ctx.fillStyle = "#6c5d52";
    ctx.fillRect(105, 45, 4, 128);
    ctx.fillRect(257, 45, 4, 128);

    // Inner Window Frame & Sunset Skyline
    ctx.fillStyle = "#20140c";
    ctx.fillRect(110, 50, 140, 88);
    ctx.fillStyle = "#f2b24c";
    ctx.fillRect(111, 51, 138, 86);
    ctx.save();
    ctx.beginPath();
    ctx.rect(112, 52, 136, 84);
    ctx.clip();
    drawSkyAndSkyline(ctx, 112, 52, 136, 84, tSec, false);
    ctx.restore();

    // 3. Wall Clock (Live Local Time!)
    ctx.fillStyle = "#20140c";
    ctx.fillRect(267, 63, 18, 18);
    ctx.fillStyle = "#c9854c";
    ctx.fillRect(268, 64, 16, 16);
    ctx.fillStyle = "#f4ead8";
    ctx.fillRect(270, 66, 12, 12);
    // 12, 3, 6, 9 tick marks
    ctx.fillStyle = "#8a786b";
    ctx.fillRect(275, 67, 1, 1);
    ctx.fillRect(280, 71, 1, 1);
    ctx.fillRect(275, 76, 1, 1);
    ctx.fillRect(271, 71, 1, 1);
    const { hr: istHr, min: istMin } = getISTHourMin();
    const minAng = ((istMin / 60) * Math.PI * 2) - Math.PI / 2;
    const hrAng = ((((istHr % 12) + istMin / 60) / 12) * Math.PI * 2) - Math.PI / 2;
    ctx.fillStyle = "#1c1510";
    ctx.fillRect(275, 71, 2, 2);
    for (let step = 1; step <= 4; step++) {
      ctx.fillRect(Math.round(275 + Math.cos(minAng) * step), Math.round(71 + Math.sin(minAng) * step), 1, 1);
    }
    for (let step = 1; step <= 3; step++) {
      ctx.fillRect(Math.round(275 + Math.cos(hrAng) * step), Math.round(71 + Math.sin(hrAng) * step), 1, 1);
    }

    // 4. Clean Perspective Oak Desk (100% integer pixel edges — zero blur)
    // Desk Legs (under desk)
    ctx.fillStyle = "#20140c";
    ctx.fillRect(102, 181, 11, 29);
    ctx.fillRect(236, 181, 11, 29);
    ctx.fillStyle = "#b87d2e";
    ctx.fillRect(103, 181, 9, 29);
    ctx.fillRect(237, 181, 9, 29);

    // Desk Top Surface (crisp integer trapezoid)
    pxTrapezoid(ctx, 116, 244, 138, 96, 257, 175, "#eeb354", "#20140c");

    // Desk Front Apron
    ctx.fillStyle = "#20140c";
    ctx.fillRect(96, 175, 162, 7);
    ctx.fillStyle = "#cc8e35";
    ctx.fillRect(97, 176, 160, 5);

    // 5. Standing Tabletop Photo Frame ("ABOUT") at back-left of desk
    // Tiny angled kickstand behind left edge
    ctx.fillStyle = "#20140c";
    ctx.fillRect(126, 134, 3, 4);
    // Outer frame border
    ctx.fillStyle = "#20140c";
    ctx.fillRect(128, 120, 20, 18);
    // Inner cream photo mat
    ctx.fillStyle = "#f4efe4";
    ctx.fillRect(129, 121, 18, 16);
    // Framed portrait backdrop & miniature pixel Praneet
    ctx.fillStyle = "#79a8be";
    ctx.fillRect(131, 123, 14, 12);
    ctx.fillStyle = "#e8ad52";
    ctx.fillRect(131, 123, 14, 6);
    // Portrait shoulders + head + glasses
    ctx.fillStyle = "#1b1a1d";
    ctx.fillRect(134, 131, 8, 4);
    ctx.fillStyle = "#cf936b";
    ctx.fillRect(136, 126, 4, 5);
    ctx.fillStyle = "#181412";
    ctx.fillRect(135, 124, 6, 3);
    ctx.fillRect(136, 127, 1, 1);
    ctx.fillRect(139, 127, 1, 1);

    // 6. Clean Laptop PC ("WORK") center-right on desk
    // Display housing
    ctx.fillStyle = "#20140c";
    ctx.fillRect(184, 114, 32, 22);
    ctx.fillStyle = "#4b515c";
    ctx.fillRect(185, 115, 30, 20);
    // Cool-slate clean screen
    ctx.fillStyle = "#9ec3d0";
    ctx.fillRect(186, 116, 28, 18);
    // Top window bar & left accent bar
    ctx.fillStyle = "#2a241f";
    ctx.fillRect(188, 118, 22, 2);
    ctx.fillRect(188, 121, 2, 11);
    // Warm orange "WORK" card inside screen
    ctx.fillStyle = "#e28a40";
    ctx.fillRect(192, 122, 18, 9);
    // Crisp pixel letters inside card
    ctx.fillStyle = "#1d1712";
    ctx.fillRect(194, 125, 2, 3);
    ctx.fillRect(197, 125, 2, 3);
    ctx.fillRect(201, 125, 2, 3);
    if (Math.floor(tSec * 2) % 2 === 0 || reducedMotion) {
      ctx.fillRect(205, 125, 2, 3);
    }
    // Crisp integer angled keyboard deck
    pxTrapezoid(ctx, 184, 215, 136, 182, 217, 144, "#5c626d", "#20140c");
    // Keyboard key rows
    ctx.fillStyle = "#d9d4cb";
    for (let kx = 186; kx <= 212; kx += 3) {
      ctx.fillRect(kx, 138, 2, 1);
      ctx.fillRect(kx, 140, 2, 1);
    }
    ctx.fillStyle = "#3c4149";
    ctx.fillRect(195, 142, 10, 1);

    // 7. Coffee Mug right of laptop + subtle pixel steam
    ctx.fillStyle = "#20140c";
    ctx.fillRect(222, 126, 8, 11);
    ctx.fillRect(230, 129, 3, 5);
    ctx.fillStyle = "#ba653b";
    ctx.fillRect(223, 127, 6, 9);
    ctx.fillStyle = "#4d2814";
    ctx.fillRect(223, 127, 6, 2);
    const steamOffset = Math.floor(tSec * 2.5) % 4;
    ctx.fillStyle = "rgba(255, 248, 232, 0.72)";
    ctx.fillRect(225, 122 - steamOffset, 1, 2);
    ctx.fillRect(227, 120 - ((steamOffset + 2) % 4), 1, 2);

    // 8. Crisp Pixel-Grid Tilted Notepad ("NOTE" / "SKILLS") on right side of desk
    // Drawn on exact integer pixels (zero canvas rotation blur)
    const noteSprite = [
      "...oooooooooooo..",
      "..obbbbbbbbbbbbo.",
      ".obbbbbbbbbbbbbo.",
      ".obssbbbbbbbbbbbo",
      ".obssbbttbbttbbbo",
      ".obssbbtbtbttbbbo",
      ".obssbbbbbbbbbbbo",
      ".obssbbttbbtbbbbo",
      ".obssbtttbbtttbbo",
      ".obssbbbbbbbbbbbo",
      ".obssbbttttttbbbo",
      "..obssbbbbbbbbbo.",
      "..obssbbbbbbbbbo.",
      "..obssbbbbbbbbbo.",
      "..obssbbbbbbbbbo.",
      "..oooooooooooooo."
    ];
    const noteColors = {
      ".": null,
      o: "#20140c",
      b: "#5b361f",
      s: "#3d2212",
      t: "#e8c48e"
    };
    const nx0 = 216;
    const ny0 = 152;
    for (let ny = 0; ny < noteSprite.length; ny++) {
      const row = noteSprite[ny];
      for (let nx = 0; nx < row.length; nx++) {
        const col = noteColors[row[nx]];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(nx0 + nx, ny0 + ny, 1, 1);
      }
    }

    // 9. Developer Character sitting cleanly at the desk + wired mouse
    const typeShift = !reducedMotion && Math.floor(tSec * 4) % 2 === 0 ? 1 : 0;
    // Left arm & resting hand
    ctx.fillStyle = "#20140c";
    ctx.fillRect(142, 148, 12, 11);
    ctx.fillStyle = "#3b4742";
    ctx.fillRect(143, 149, 10, 9);
    ctx.fillStyle = "#e2ad84";
    ctx.fillRect(146, 144, 5, 4);

    // Right arm reaching to wired mouse
    ctx.fillStyle = "#20140c";
    ctx.fillRect(184, 149, 16, 10);
    ctx.fillStyle = "#3b4742";
    ctx.fillRect(185, 150, 14, 8);
    // Mouse & stepped pixel cord from laptop
    ctx.fillStyle = "#20140c";
    ctx.fillRect(202, 150, 6, 5);
    ctx.fillStyle = "#555a64";
    ctx.fillRect(203, 151, 4, 3);
    ctx.fillStyle = "#e2ad84";
    ctx.fillRect(198, 151 + typeShift, 5, 4);
    pxLine(ctx, 216, 140, 219, 143, "#20140c");
    pxLine(ctx, 219, 143, 218, 147, "#20140c");
    pxLine(ctx, 218, 147, 208, 151, "#20140c");

    // Head / Dark Wavy Hair (seen from behind)
    ctx.fillStyle = "#181412";
    ctx.fillRect(157, 124, 21, 21);
    ctx.fillStyle = "#2d231d";
    ctx.fillRect(159, 126, 17, 7);
    ctx.fillRect(158, 134, 3, 5);
    ctx.fillRect(174, 134, 3, 5);

    // Ergonomic Pixel Studio Chair (contoured backrest, armrests, cylinder & caster base)
    // Chair armrests peeking cleanly beside backrest
    ctx.fillStyle = "#18120e";
    ctx.fillRect(146, 159, 4, 13);
    ctx.fillRect(184, 159, 4, 13);
    ctx.fillStyle = "#3c4149";
    ctx.fillRect(147, 160, 2, 11);
    ctx.fillRect(185, 160, 2, 11);

    // Contoured backrest with stepped rounded corners
    ctx.fillStyle = "#18120e";
    ctx.fillRect(152, 144, 30, 1);
    ctx.fillRect(150, 145, 34, 2);
    ctx.fillRect(149, 147, 36, 32);
    ctx.fillRect(150, 179, 34, 2);
    ctx.fillRect(152, 181, 30, 2);

    // Charcoal leather outer frame & padded inner cushion
    ctx.fillStyle = "#26252a";
    ctx.fillRect(152, 145, 30, 36);
    ctx.fillRect(150, 147, 34, 32);
    // Subtle inner cushion + lumbar highlight
    ctx.fillStyle = "#36353c";
    ctx.fillRect(153, 148, 28, 29);
    ctx.fillStyle = "#45434c";
    ctx.fillRect(155, 150, 24, 11);
    ctx.fillRect(155, 165, 24, 10);
    // Subtle stitched lumbar seam & warm amber studio accent
    ctx.fillStyle = "#222126";
    ctx.fillRect(153, 162, 28, 2);
    ctx.fillStyle = "#e09f34";
    ctx.fillRect(162, 146, 10, 1);

    // Seat underside, metallic gas lift cylinder & 5-star caster base
    ctx.fillStyle = "#18120e";
    ctx.fillRect(159, 183, 16, 3);
    ctx.fillStyle = "#3c4149";
    ctx.fillRect(160, 183, 14, 2);
    // Metallic cylinder
    ctx.fillStyle = "#18120e";
    ctx.fillRect(164, 186, 6, 12);
    ctx.fillStyle = "#4b515c";
    ctx.fillRect(165, 186, 4, 12);
    ctx.fillStyle = "#7a8290";
    ctx.fillRect(166, 186, 1, 12);
    // 5-star splayed base & wheels
    ctx.fillStyle = "#18120e";
    ctx.fillRect(161, 197, 12, 3);
    ctx.fillRect(155, 199, 24, 3);
    ctx.fillRect(151, 201, 32, 2);
    ctx.fillStyle = "#525864";
    ctx.fillRect(162, 198, 10, 2);
    ctx.fillRect(156, 200, 22, 1);
    // Caster wheels
    ctx.fillStyle = "#18120e";
    ctx.fillRect(151, 203, 3, 3);
    ctx.fillRect(165, 202, 4, 4);
    ctx.fillRect(180, 203, 3, 3);
    ctx.fillStyle = "#7a8290";
    ctx.fillRect(152, 204, 1, 1);
    ctx.fillRect(166, 203, 2, 2);
    ctx.fillRect(181, 204, 1, 1);

    // 10. Yellow Retro Arcade Cabinet ("CONTACT")
    const ax = 24;
    ctx.fillStyle = "#20140c";
    ctx.fillRect(246 + ax, 94, 50, 110);
    // Front & side cabinet body
    ctx.fillStyle = "#f2c14e";
    ctx.fillRect(247 + ax, 95, 22, 108);
    ctx.fillStyle = "#d89e2a";
    ctx.fillRect(269 + ax, 95, 26, 108);
    // Marquee
    ctx.fillStyle = "#20140c";
    ctx.fillRect(250 + ax, 99, 41, 14);
    ctx.fillStyle = "#f7d472";
    ctx.fillRect(251 + ax, 100, 39, 12);
    ctx.fillStyle = "#20140c";
    ctx.fillRect(255 + ax, 104, 31, 4);
    // Screen housing
    ctx.fillStyle = "#1b1d24";
    ctx.fillRect(251 + ax, 117, 39, 36);
    // Animated mini retro screen
    ctx.fillStyle = "#111622";
    ctx.fillRect(253 + ax, 119, 35, 32);
    const paddleX = 256 + ax + Math.floor((Math.sin(tSec * 2.8) * 0.5 + 0.5) * 20);
    const ballX = 256 + ax + Math.floor((Math.cos(tSec * 3.4) * 0.5 + 0.5) * 28);
    const ballY = 126 + Math.floor((Math.sin(tSec * 4.1) * 0.5 + 0.5) * 18);
    ctx.fillStyle = "#f5b73b";
    ctx.fillRect(256 + ax, 122, 28, 3);
    ctx.fillStyle = "#e85d3f";
    ctx.fillRect(256 + ax, 126, 28, 3);
    ctx.fillStyle = "#62b6db";
    ctx.fillRect(paddleX, 146, 9, 2);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(ballX, ballY, 2, 2);
    // Control deck & joystick
    ctx.fillStyle = "#c98b20";
    ctx.fillRect(247 + ax, 155, 48, 12);
    ctx.fillStyle = "#e85d3f";
    ctx.fillRect(258 + ax, 157, 3, 3);
    ctx.fillStyle = "#62b6db";
    ctx.fillRect(272 + ax, 159, 3, 2);
    ctx.fillRect(278 + ax, 159, 3, 2);
  }

  function drawWindowSkyBackdrop(tMs) {
    if (!skyCanvas) return;
    const ctx = skyCanvas.getContext("2d");
    const w = 420;
    const h = 240;
    if (skyCanvas.width !== w || skyCanvas.height !== h) {
      skyCanvas.width = w;
      skyCanvas.height = h;
    }
    const tSec = reducedMotion ? 0 : tMs / 1000;
    drawSkyAndSkyline(ctx, 0, 0, w, h, tSec, true);
  }

  function renderSelectedWorkProjects() {
    const grid = document.getElementById("window-work-grid");
    if (!grid || typeof window.createProjectCardHTML !== "function") return;
    grid.innerHTML = data.projects
      .map((project) => window.createProjectCardHTML(project, true))
      .join("");
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function updateScrollZoom() {
    const rect = stage.getBoundingClientRect();
    const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
    const scrolled = clamp01(-rect.top / maxScroll);

    // Phase 1 (0 -> 0.58): Room zooms right into the sunset window
    const zoomPhase = clamp01(scrolled / 0.58);
    const easedZoom = easeInOutCubic(zoomPhase);
    const scale = 1 + easedZoom * 2.25;
    const roomOpacity = 1 - clamp01((scrolled - 0.34) / 0.24);

    cameraEl.style.transform = `scale(${scale.toFixed(4)})`;
    cameraEl.style.opacity = roomOpacity.toFixed(3);
    hotspotsWrap.classList.toggle("is-disabled", scrolled >= 0.22);

    // Fade HUD & Legend out smoothly as we zoom into the window
    if (heroHud) {
      const hudFade = 1 - clamp01(scrolled / 0.25);
      heroHud.style.opacity = hudFade.toFixed(3);
      heroHud.style.transform = `translateY(${(-18 * (1 - hudFade)).toFixed(1)}px)`;
      heroHud.style.pointerEvents = hudFade > 0.15 ? "auto" : "none";
    }
    if (roomLegend) {
      roomLegend.style.opacity = (1 - clamp01(scrolled / 0.2)).toFixed(3);
    }

    // Phase 2 (0.36 -> 0.68): Selected Work Window Frame opens in front of skyline
    const winPhase = clamp01((scrolled - 0.34) / 0.32);
    const winEase = easeInOutCubic(winPhase);
    showcaseLayer.style.opacity = winEase.toFixed(3);
    showcaseLayer.style.transform = `scale(${(0.91 + winEase * 0.09).toFixed(4)})`;
    showcaseLayer.classList.toggle("is-interactive", scrolled >= 0.48);
  }

  function zoomToWorkWindow() {
    const targetY = stage.offsetTop + (stage.offsetHeight - window.innerHeight) * 0.85;
    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }

  function zoomBackToRoom() {
    window.scrollTo({
      top: stage.offsetTop,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }

  function init() {
    buildHotspots();
    renderSelectedWorkProjects();
    updateProjection();
    updateScrollZoom();

    const hudZoomBtn = document.getElementById("hud-zoom-work-btn");
    if (hudZoomBtn) hudZoomBtn.addEventListener("click", zoomToWorkWindow);

    const backToRoomBtn = document.getElementById("back-to-room-btn");
    if (backToRoomBtn) backToRoomBtn.addEventListener("click", zoomBackToRoom);

    window.addEventListener("load", () => {
      updateProjection();
      updateScrollZoom();
    });

    window.addEventListener("resize", () => {
      updateProjection();
      updateScrollZoom();
    });

    window.addEventListener("scroll", updateScrollZoom, { passive: true });

    function loop(now) {
      drawRoom(now);
      drawWindowSkyBackdrop(now);
      if (!reducedMotion) {
        requestAnimationFrame(loop);
      }
    }

    requestAnimationFrame(loop);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
