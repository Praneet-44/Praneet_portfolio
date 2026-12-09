/**
 * Pre-Intro Sequence for Praneet K Portfolio (index.html).
 * 1. Reveals "PRANEET K" left-to-right + resume tagline & quick highlights.
 * 2. Drops Praneet's pixel character onto the top of the letters with a wave.
 * 3. Sweeps a dark curtain top-to-bottom and clears into the Pixel Studio Room.
 */
(function () {
  const overlay = document.getElementById("pre-intro");
  if (!overlay) return;

  const lettersWrap = document.getElementById("pre-intro-name");
  const contentEl = document.getElementById("pre-intro-content");
  const dropperEl = document.getElementById("pre-intro-dropper");
  const charCanvas = document.getElementById("pre-intro-char-canvas");
  const curtainEl = document.getElementById("pre-intro-curtain");
  const skipBtn = document.getElementById("pre-intro-skip");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = [];
  let finished = false;

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function finishIntro() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    document.body.classList.remove("is-intro-locked");
    overlay.remove();
    window.dispatchEvent(new CustomEvent("preintro:done"));
  }

  function buildWordmark() {
    const text = "PRANEET K";
    lettersWrap.innerHTML = "";
    const chars = [];
    for (const ch of text) {
      const span = document.createElement("span");
      if (ch === " ") {
        span.className = "intro-char is-space";
        span.innerHTML = "&nbsp;";
      } else {
        span.className = "intro-char";
        span.textContent = ch;
      }
      lettersWrap.appendChild(span);
      chars.push(span);
    }
    return chars;
  }

  function shouldSkipOnce() {
    let skip = false;
    if (window.location.search.includes("skipIntro=1")) {
      skip = true;
      if (window.history && typeof window.history.replaceState === "function") {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState(null, "", cleanUrl);
      }
    }
    try {
      if (window.sessionStorage.getItem("skipIntroOnce") === "1") {
        skip = true;
        window.sessionStorage.removeItem("skipIntroOnce");
      }
    } catch {}
    return skip;
  }

  function init() {
    if (shouldSkipOnce()) {
      finishIntro();
      return;
    }

    document.body.classList.add("is-intro-locked");
    const chars = buildWordmark();

    if (skipBtn) {
      skipBtn.addEventListener("click", finishIntro);
    }

    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") finishIntro();
      },
      { once: true }
    );

    if (reducedMotion) {
      // Static accessible reveal without motion, then enter studio cleanly
      chars.forEach((span) => span.classList.add("is-lit"));
      contentEl.classList.add("is-visible");
      dropperEl.classList.add("is-landed");
      if (typeof window.drawPraneetSprite === "function") {
        window.drawPraneetSprite(charCanvas, "wave", 3, false);
      }
      later(finishIntro, 6800);
      return;
    }

    if (typeof window.drawPraneetSprite === "function") {
      window.drawPraneetSprite(charCanvas, "idle", 3, false);
    }

    // 1. Left-to-right letter fill
    chars.forEach((span, idx) => {
      later(() => {
        span.classList.add("is-lit");
      }, 90 + idx * 85);
    });

    // 2. Show role & resume summary content beneath PRANEET K
    later(() => {
      contentEl.classList.add("is-visible");
    }, 520);

    // 3. Drop pixel character from top of screen onto PRANEET K
    later(() => {
      dropperEl.classList.add("is-landed");
    }, 820);

    // 4. Celebratory wave & natural idle/blink while visitor reads intro (+5s longer)
    later(() => {
      if (typeof window.drawPraneetSprite === "function") {
        window.drawPraneetSprite(charCanvas, "wave", 3, false);
      }
    }, 1420);

    later(() => {
      if (typeof window.drawPraneetSprite === "function") {
        window.drawPraneetSprite(charCanvas, "idle", 3, false);
      }
    }, 2600);

    later(() => {
      if (typeof window.drawPraneetSprite === "function") {
        window.drawPraneetSprite(charCanvas, "blink", 3, false);
      }
    }, 4100);

    later(() => {
      if (typeof window.drawPraneetSprite === "function") {
        window.drawPraneetSprite(charCanvas, "idle", 3, false);
      }
    }, 4280);

    later(() => {
      if (typeof window.drawPraneetSprite === "function") {
        window.drawPraneetSprite(charCanvas, "wave", 3, false);
      }
    }, 5800);

    // 5. Dark curtain sweeps down over the intro screen
    later(() => {
      curtainEl.classList.add("is-covering");
    }, 7050);

    // 6. Hide cream intro behind curtain & slide curtain down to reveal room
    later(() => {
      overlay.classList.add("is-revealing");
      curtainEl.classList.remove("is-covering");
      curtainEl.classList.add("is-clearing");
    }, 7560);

    // 7. Clean up overlay and wake up roaming character greeting
    later(finishIntro, 8150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
