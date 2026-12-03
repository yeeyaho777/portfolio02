/* ==========================================================================
   JO EUN JUNG // ROOT.N.BRANCH STUDIO — v3 ENGINE
   1. Book of Shapes Generative Void (Wavy Lines Converging + Hiding Squares)
      + 10-Fold Holographic Kaleidoscope (Poster Mode)
   2. AlignCanvas-Inspired 3D Vinyl Crate Ring Carousel (Mouse Flick · Drag · Hover Levitation)
   3. Contact Sheet Showcase + Production Details + Poster Proposal Deck
   4. Interactive Media Art Portraits (Head-Lid Mind Vortex + 2.5D Dolly-Zoom Studio)
   ========================================================================== */
(function () {
  'use strict';

  const esc = s => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const fmtTime = sec => {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };

  let activeMode = 'video';
  let selectedWorkId = ALL_WORKS[0].id;
  let detailsOpen = false;
  let densityDeep = false;
  let selectedPosterId = POSTER_WORKS[0].id;
  let activeSlideIdx = 0;
  let showAllSlides = false;
  const LIGHTBOX_DECKS = {};

  /* ========================================================================
     1. TOAST & EMAIL COPY + MARGIN COORDINATES
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-copy-email]');
    if (!btn) return;
    const email = btn.dataset.copyEmail;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast('이메일 복사 완료 · ' + email)).catch(() => {});
    } else {
      showToast(email);
    }
  });

  /* ========================================================================
     2. FULL-VIEWPORT METAPHYSICAL GENERATIVE BACKGROUND CANVAS
        Video Mode:  Book of Shapes — Hiding Squares + Wavy Lines Converging
        Poster Mode: 10-Fold Interactive Holographic Kaleidoscope
     ======================================================================== */
  function initGenerativeVoid() {
    const canvas = document.getElementById('bgEnsemble');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const coordEl = document.getElementById('whisperCoords');

    let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mx = 0.5, my = 0.45, tx = 0.5, ty = 0.45;
    let scrollY = 0;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', e => {
      tx = e.clientX / Math.max(1, W);
      ty = e.clientY / Math.max(1, H);
      if (coordEl) {
        coordEl.textContent = `X ${String(Math.round(e.clientX)).padStart(4, '0')} / Y ${String(Math.round(e.clientY)).padStart(4, '0')}`;
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      scrollY = window.scrollY;
    }, { passive: true });

    // Smooth organic 2D noise helper for Hiding Squares
    function fieldNoise(x, y, t) {
      return (
        Math.sin(x * 0.42 + t * 0.7) * Math.cos(y * 0.38 - t * 0.5) +
        Math.sin((x + y) * 0.25 + t * 0.45) * 0.55 +
        Math.cos((x - y) * 0.31 - t * 0.35) * 0.45
      ) / 2.0; // approx -1..1
    }

    function drawHidingSquares(t) {
      // Positioned gracefully in the open upper-left / left-margin void (like Book of Shapes)
      const cols = W > 900 ? 15 : 10;
      const rows = W > 900 ? 15 : 10;
      const cell = W > 900 ? 22 : 18;
      const ox = W * 0.055;
      const oy = H * 0.16 - Math.min(80, scrollY * 0.04);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const n = fieldNoise(c, r, t);
          const bx = ox + c * cell;
          const by = oy + r * cell;
          const dist = Math.hypot(bx - mx * W, by - my * H);
          const prox = Math.max(0, 1 - dist / 240);

          // Noise-driven scale + subtle cursor breathing
          const norm = Math.max(0, Math.min(1, (n + 1) * 0.5 + prox * 0.35));
          const sz = Math.max(1.4, norm * (cell * 0.56));
          const driftX = Math.sin(r * 0.4 + t) * 4 * (1 - norm);
          const driftY = Math.cos(c * 0.4 - t) * 4 * (1 - norm);

          // Subtle holographic pearl tinting (Silver -> Mint -> Sky -> Lilac)
          const alpha = 0.045 + norm * 0.13 + prox * 0.16;
          if (prox > 0.25) {
            ctx.fillStyle = `rgba(167, 240, 196, ${alpha})`; // mint glow near cursor
          } else if ((c + r) % 7 === 0) {
            ctx.fillStyle = `rgba(223, 178, 242, ${alpha * 0.9})`; // lilac whisper
          } else if ((c + r) % 5 === 0) {
            ctx.fillStyle = `rgba(166, 221, 248, ${alpha * 0.85})`; // sky whisper
          } else {
            ctx.fillStyle = `rgba(232, 238, 244, ${alpha * 0.72})`; // silver
          }
          ctx.fillRect(bx + driftX - sz * 0.5, by + driftY - sz * 0.5, sz, sz);
        }
      }
    }

    function drawWavyLinesConverging(t) {
      // Signature Book of Shapes "Wavy Lines Converging" sweeping across the right/center-bottom void
      const lineCount = W > 900 ? 34 : 22;
      const startX = W * 0.24;
      const endX = W * 0.96;
      const spanX = endX - startX;
      const topY = H * 0.17;
      const bandH = H * 0.68;
      const steps = 84;

      const cursorWaveX = mx;
      const cursorAmp = (my - 0.5) * 95;

      for (let i = 0; i < lineCount; i++) {
        const frac = i / (lineCount - 1); // 0..1
        const baseY = topY + frac * bandH;

        // Holographic silver -> mint -> sky -> pink-lavender gradient across the line ensemble
        const grad = ctx.createLinearGradient(startX, baseY, endX, baseY - 80);
        grad.addColorStop(0.0, `rgba(232, 238, 245, ${0.06 + (1 - Math.abs(frac - 0.5) * 2) * 0.07})`);
        grad.addColorStop(0.35, `rgba(167, 240, 196, ${0.14 + Math.sin(frac * Math.PI) * 0.14})`);
        grad.addColorStop(0.68, `rgba(166, 221, 248, ${0.15 + Math.sin(frac * Math.PI) * 0.14})`);
        grad.addColorStop(1.0, `rgba(223, 178, 242, ${0.16 + Math.sin(frac * Math.PI) * 0.14})`);

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps; // 0 (calm straight left) -> 1 (sculpted converging right)
          const x = startX + u * spanX;

          // Smooth envelope: flat on the left, waves & converges organically toward the right
          const env = Math.pow(Math.max(0, (u - 0.12) / 0.88), 1.65);

          // Converging ribbon bundles (creates the exact sculpted interference moiré from Book of Shapes!)
          const bundleShift = Math.sin(u * 5.2 - t * 0.9 + frac * 1.15) * 44 * env;
          const convergePull = Math.sin(frac * Math.PI * 3.0 + u * 3.4 - t * 0.55) * 26 * env;
          const lift = -u * u * 72 * (0.45 + 0.55 * Math.sin(frac * Math.PI));

          // Cursor ripple interaction
          const dx = (x / W) - cursorWaveX;
          const ripple = Math.exp(-dx * dx * 18) * cursorAmp * env * Math.sin(frac * Math.PI);

          const y = baseY + bundleShift + convergePull + lift + ripple - (scrollY * 0.03 * env);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
    }

    // Clean Single-Layer 10-Fold Optical Photo Kaleidoscope (faithful to user's reference!)
    // Smooth deeply-zoomed monochrome photo + crisp 10-fold mirror symmetry + ultra-fine 5px screen dot mesh
    const kaleidImg = new Image();
    let kaleidMono = null;

    kaleidImg.onload = () => {
      // Pre-render smooth monochrome contrast version once (no chunky circles!)
      const c = document.createElement('canvas');
      c.width = kaleidImg.width;
      c.height = kaleidImg.height;
      const g = c.getContext('2d');
      g.filter = 'grayscale(100%) contrast(1.08) brightness(0.92)';
      g.drawImage(kaleidImg, 0, 0);
      kaleidMono = c;
    };
    kaleidImg.src = 'assets/posters/kaleid_source.png';

    // Pre-build an ultra-fine 5x5px editorial halftone screen dot pattern (1px dots, zero trypophobia!)
    let dotPattern = null;
    {
      const dp = document.createElement('canvas');
      dp.width = 5;
      dp.height = 5;
      const dctx = dp.getContext('2d');
      dctx.fillStyle = 'rgba(186, 232, 206, 0.16)';
      dctx.fillRect(0, 0, 1, 1);
      dotPattern = ctx.createPattern(dp, 'repeat');
    }

    const kSize = 900;
    const kBuf = document.createElement('canvas');
    kBuf.width = kSize;
    kBuf.height = kSize;
    const kctx = kBuf.getContext('2d');

    function drawKaleidoscope(t) {
      const cx = W * 0.5;
      const cy = H * 0.52;
      const drawSize = Math.max(W, H) * 1.18;

      if (kaleidMono) {
        const half = kSize * 0.5;
        const R = half;
        const segments = 10; // Single clean 10-fold (5 mirrored pairs) — NO messy multi-tier stacking!
        const slice = (Math.PI * 2) / segments;
        const wedgeHalf = slice * 0.5 + 0.01;

        kctx.clearRect(0, 0, kSize, kSize);

        // Focus zoom deep into the sculptural lower-mid region (hands, ceramic bowl, kimono & apron folds)
        // so the face stays outside the mirror wedge while organic curves form a dramatic 5-pointed mandala!
        const zoom = 2.05;
        const iw = kaleidMono.width * zoom;
        const ih = kaleidMono.height * zoom;

        const imgAngle = t * 0.11 + (mx - 0.5) * 0.85 + scrollY * 0.0007;
        const offsetX = R * 0.36 + (mx - 0.5) * 65 + Math.cos(t * 0.22) * 24;
        const offsetY = -R * 0.26 + (my - 0.5) * 55 + Math.sin(t * 0.18) * 20;

        for (let i = 0; i < segments; i++) {
          kctx.save();
          kctx.translate(half, half);
          kctx.rotate(i * slice);

          kctx.beginPath();
          kctx.moveTo(0, 0);
          kctx.arc(0, 0, R, -wedgeHalf, wedgeHalf);
          kctx.closePath();
          kctx.clip();

          if (i % 2 === 1) kctx.scale(1, -1);

          // Single crisp smooth monochrome photo layer — clean symmetry, zero muddy center overlap
          kctx.translate(offsetX, offsetY);
          kctx.rotate(imgAngle);
          kctx.drawImage(kaleidMono, -iw * 0.5, -ih * 0.58, iw, ih);
          kctx.restore();
        }

        // Subtle cool silver-sage-mint holographic glaze ONLY on drawn pixels
        kctx.save();
        kctx.globalCompositeOperation = 'source-atop';
        const tint = kctx.createLinearGradient(0, 0, kSize, kSize);
        tint.addColorStop(0.0, 'rgba(218, 228, 236, 0.16)');
        tint.addColorStop(0.45, 'rgba(167, 240, 196, 0.20)');
        tint.addColorStop(0.75, 'rgba(166, 221, 248, 0.16)');
        tint.addColorStop(1.0, 'rgba(223, 178, 242, 0.18)');
        kctx.fillStyle = tint;
        kctx.fillRect(0, 0, kSize, kSize);

        // Soft top/bottom & outer radial fade into obsidian void
        kctx.globalCompositeOperation = 'destination-in';
        const mask = kctx.createRadialGradient(half, half, R * 0.18, half, half, R * 0.98);
        mask.addColorStop(0.0, 'rgba(0,0,0,0.95)');
        mask.addColorStop(0.72, 'rgba(0,0,0,0.82)');
        mask.addColorStop(1.0, 'rgba(0,0,0,0)');
        kctx.fillStyle = mask;
        kctx.fillRect(0, 0, kSize, kSize);
        kctx.restore();

        // Draw clean mirrored kaleidoscope onto main void canvas (subtle calm opacity)
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(scrollY * 0.00035 + (mx - 0.5) * 0.08);
        ctx.globalAlpha = 0.24;
        ctx.drawImage(kBuf, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
        ctx.restore();

        // Whisper-fine 5x5px editorial halftone screen dot overlay (just like reference screenshot!)
        if (dotPattern) {
          ctx.save();
          ctx.fillStyle = dotPattern;
          ctx.fillRect(0, 0, W, H);
          ctx.restore();
        }
      }
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    function loop() {
      t += reduced ? 0.001 : 0.009;
      mx += (tx - mx) * 0.055;
      my += (ty - my) * 0.055;

      ctx.clearRect(0, 0, W, H);

      if (activeMode === 'poster') {
        drawKaleidoscope(t);
      } else {
        drawHidingSquares(t);
        drawWavyLinesConverging(t);
      }

      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ========================================================================
     3. ALIGNCANVAS-INSPIRED 3D VINYL CRATE INTERACTIVE RING CAROUSEL
        - Smooth continuous orbital rotation
        - Mouse flick across viewport boosts angular velocity ("휘리릭!")
        - Drag-to-spin with inertial momentum
        - Hover slows ring & levitates + scales the hovered video card
        - Click card -> springs to front & opens Contact Sheet below
     ======================================================================== */
  let snapRingToIndex = () => {};

  function initVinylCrateCarousel() {
    const viewport = document.getElementById('crateViewport');
    const scene = document.getElementById('crateScene');
    const readout = document.getElementById('crateReadout');
    const rail = document.getElementById('crateRail');
    if (!viewport || !scene) return;

    const N = ALL_WORKS.length;
    const stepRad = (Math.PI * 2) / N;

    scene.innerHTML = ALL_WORKS.map((w, i) => `
      <div class="crate-card${w.id === selectedWorkId ? ' selected' : ''}" data-idx="${i}" data-work-id="${w.id}" role="button" tabindex="0" aria-label="${esc(w.titleKo)} 선택">
        <div class="crate-card__inner">
          <img class="crate-card__img" src="${w.thumb}" alt="${esc(w.titleKo)}" draggable="false">
          <div class="crate-card__meta">
            <div style="min-width:0">
              <div class="crate-card__idx">${w.index}</div>
              <div class="crate-card__name">${esc(w.titleKo)}</div>
            </div>
            <span class="crate-card__dur">${esc(w.duration)}</span>
          </div>
        </div>
      </div>
    `).join('');

    if (rail) {
      rail.innerHTML = ALL_WORKS.map((w, i) => `
        <button class="rail-btn${w.id === selectedWorkId ? ' active' : ''}" data-rail-idx="${i}" data-work-id="${w.id}">
          <span class="rail-num">${w.index}</span>
          <span>${esc(w.titleKo)}</span>
        </button>
      `).join('');
    }

    const cards = [...scene.querySelectorAll('.crate-card')];
    const railBtns = rail ? [...rail.querySelectorAll('.rail-btn')] : [];
    const prevArrow = document.getElementById('cratePrev');
    const nextArrow = document.getElementById('crateNext');
    const mobilePrev = document.getElementById('crateMobilePrev');
    const mobileNext = document.getElementById('crateMobileNext');
    const mobileCount = document.getElementById('crateMobileCount');
    const mobileDotsWrap = document.getElementById('crateMobileDots');
    const hintEl = document.getElementById('crateHint');

    if (mobileDotsWrap) {
      mobileDotsWrap.innerHTML = ALL_WORKS.map((_, i) =>
        `<span class="crate-dock-dot${i === 0 ? ' active' : ''}" data-dot-idx="${i}"></span>`
      ).join('');
    }
    const mobileDots = mobileDotsWrap ? [...mobileDotsWrap.querySelectorAll('.crate-dock-dot')] : [];

    const isMobileDeck = () => window.innerWidth <= 768;

    let angle = 0;          // current rotation angle (radians)
    let vel = 0.0010;       // gentle, calm angular velocity (desktop ring)
    const baseSpeed = 0.0010;
    let targetAngle = null; // smooth spring snap when stepping or clicking
    let currentFrontIdx = 0;
    let isDragging = false;
    let dragAxis = null;    // 'x' | 'y' | null (prevents fighting vertical touch scroll)
    let dragStartX = 0;
    let dragStartY = 0;
    let dragLastX = 0;
    let dragAccumX = 0;
    let dragLastVelX = 0;
    let dragLastTs = 0;
    let dragMoved = false;
    let lastMouseX = null;
    let hoveredIdx = -1;
    let lastModeMobile = isMobileDeck();

    function syncHintText() {
      if (!hintEl) return;
      hintEl.textContent = isMobileDeck()
        ? 'SWIPE LEFT / RIGHT TO BROWSE · TAP CENTER CARD FOR CONTACT SHEET'
        : 'USE ARROWS OR DRAG TO BROWSE · HOVER TO ELEVATE · CLICK FOR CONTACT SHEET';
    }
    syncHintText();
    window.addEventListener('resize', () => {
      syncHintText();
      const nowMobile = isMobileDeck();
      if (nowMobile && !lastModeMobile) {
        snapRingToIndex(currentFrontIdx);
      }
      lastModeMobile = nowMobile;
    });

    function updateReadout(idx) {
      const w = ALL_WORKS[idx];
      if (!w) return;
      if (readout) {
        readout.innerHTML = `
          <small>${w.index} // ${esc(w.catLabel)} · ${esc(w.duration)}</small>
          <strong>${esc(w.titleKo)} <span style="color:var(--text-dim);font-weight:400;font-size:0.75em">— ${esc(w.titleEn)}</span></strong>
        `;
      }
      if (mobileCount) {
        mobileCount.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
      }
      mobileDots.forEach((d, di) => d.classList.toggle('active', di === idx));
    }

    function syncSelectedClasses() {
      cards.forEach(c => c.classList.toggle('selected', c.dataset.workId === selectedWorkId));
      railBtns.forEach(b => {
        const active = b.dataset.workId === selectedWorkId;
        b.classList.toggle('active', active);
        if (active && isMobileDeck()) {
          b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    }

    snapRingToIndex = (idx) => {
      currentFrontIdx = ((idx % N) + N) % N;
      const desired = -currentFrontIdx * stepRad;
      const diff = Math.atan2(Math.sin(desired - angle), Math.cos(desired - angle));
      targetAngle = angle + diff;
      vel = 0;
      updateReadout(currentFrontIdx);
      syncSelectedClasses();
    };

    function stepRing(delta) {
      const nextIdx = ((currentFrontIdx + delta) % N + N) % N;
      selectWork(ALL_WORKS[nextIdx].id, false);
      snapRingToIndex(nextIdx);
    }

    [prevArrow, mobilePrev].forEach(btn => {
      if (!btn) return;
      btn.addEventListener('pointerdown', e => e.stopPropagation());
      btn.addEventListener('click', e => { e.stopPropagation(); stepRing(-1); });
    });
    [nextArrow, mobileNext].forEach(btn => {
      if (!btn) return;
      btn.addEventListener('pointerdown', e => e.stopPropagation());
      btn.addEventListener('click', e => { e.stopPropagation(); stepRing(1); });
    });

    // Keyboard Left/Right arrow stepping when Lightbox is closed and Video mode is active
    document.addEventListener('keydown', e => {
      const lb = document.getElementById('lightbox');
      if ((lb && lb.classList.contains('open')) || activeMode !== 'video') return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft') stepRing(-1);
      if (e.key === 'ArrowRight') stepRing(1);
    });

    // Desktop gentle cursor-flick impulse (mouse only, never triggers on mobile touch)
    viewport.addEventListener('mousemove', e => {
      if (isDragging || isMobileDeck()) return;
      if (lastMouseX !== null && hoveredIdx === -1) {
        const dx = e.clientX - lastMouseX;
        if (Math.abs(dx) > 8) {
          vel += Math.max(-0.012, Math.min(0.012, dx * 0.00014));
          vel = Math.max(-0.018, Math.min(0.018, vel));
          targetAngle = null;
        }
      }
      lastMouseX = e.clientX;
    }, { passive: true });

    viewport.addEventListener('mouseleave', () => {
      lastMouseX = null;
      hoveredIdx = -1;
    });

    // Unified Pointer Drag & Touch Swipe (works seamlessly on Desktop Mouse + Mobile Touch!)
    viewport.addEventListener('pointerdown', e => {
      if (e.target.closest('.crate-arrow')) return;
      isDragging = true;
      dragAxis = null;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragLastX = e.clientX;
      dragAccumX = 0;
      dragLastVelX = 0;
      dragLastTs = performance.now();
      dragMoved = false;
      targetAngle = null;
      viewport.classList.add('dragging');
    });

    window.addEventListener('pointermove', e => {
      if (!isDragging) return;
      const totalDx = e.clientX - dragStartX;
      const totalDy = e.clientY - dragStartY;

      if (!dragAxis) {
        if (Math.abs(totalDx) < 5 && Math.abs(totalDy) < 5) return;
        if (Math.abs(totalDy) > Math.abs(totalDx) * 1.15) {
          // User is scrolling vertically on phone — yield immediately to native page scroll!
          isDragging = false;
          dragAxis = 'y';
          viewport.classList.remove('dragging');
          if (isMobileDeck()) snapRingToIndex(currentFrontIdx);
          return;
        }
        dragAxis = 'x';
      }

      const now = performance.now();
      const dt = Math.max(8, now - dragLastTs);
      const dx = e.clientX - dragLastX;
      dragLastX = e.clientX;
      dragLastTs = now;
      dragAccumX += dx;
      dragLastVelX = dx / dt; // px/ms
      if (Math.abs(totalDx) > 5) dragMoved = true;

      if (isMobileDeck()) {
        const vw = Math.max(220, viewport.clientWidth || 360);
        angle += (dx / (vw * 0.56)) * stepRad;
        vel = 0;
      } else {
        angle += dx * 0.0030;
        vel = Math.max(-0.018, Math.min(0.018, dx * 0.0016));
      }
      targetAngle = null;
    }, { passive: true });

    function endPointerDrag() {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove('dragging');

      if (isMobileDeck() && dragAxis === 'x') {
        // Magnetic snap to nearest card (or next/prev card on quick thumb flick!)
        const rawPos = -angle / stepRad;
        let snapped = Math.round(rawPos);
        if (Math.abs(dragAccumX) < (viewport.clientWidth * 0.28)) {
          if (dragLastVelX < -0.32 || dragAccumX < -42) snapped = Math.floor(rawPos) + 1;
          else if (dragLastVelX > 0.32 || dragAccumX > 42) snapped = Math.ceil(rawPos) - 1;
        }
        const finalIdx = ((snapped % N) + N) % N;
        selectWork(ALL_WORKS[finalIdx].id, false);
        snapRingToIndex(finalIdx);
      }
      dragAxis = null;
    }
    window.addEventListener('pointerup', endPointerDrag);
    window.addEventListener('pointercancel', endPointerDrag);

    // Gentle horizontal trackpad / shift+wheel spin
    viewport.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        vel += Math.max(-0.012, Math.min(0.012, -d * 0.00012));
        vel = Math.max(-0.018, Math.min(0.018, vel));
        targetAngle = null;
      }
    }, { passive: false });

    // Card interactions (desktop hover levitation + smart mobile tap)
    cards.forEach((card, idx) => {
      card.addEventListener('mouseenter', () => {
        if (isMobileDeck()) return;
        hoveredIdx = idx;
        card.classList.add('hovered');
        updateReadout(idx);
      });
      card.addEventListener('mouseleave', () => {
        if (hoveredIdx === idx) hoveredIdx = -1;
        card.classList.remove('hovered');
      });
      card.addEventListener('click', () => {
        if (dragMoved) return;
        const id = card.dataset.workId;
        if (isMobileDeck() && idx !== currentFrontIdx) {
          // First tap on a peeking side card glides it cleanly to center focus!
          selectWork(id, false);
          snapRingToIndex(idx);
          return;
        }
        selectWork(id, true);
        snapRingToIndex(idx);
      });
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectWork(card.dataset.workId, true);
          snapRingToIndex(idx);
        }
      });
    });

    railBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        selectWork(btn.dataset.workId, !isMobileDeck());
        snapRingToIndex(idx);
      });
    });

    // 60fps Dual-Mode 3D Renderer:
    // - Desktop (> 768px): Full 360° 3D Vinyl Crate Orbital Ring
    // - Mobile (<= 768px): Sculptural 3D Perspective Coverflow-Arc (zero back-wall overlap!)
    function animateRing() {
      requestAnimationFrame(animateRing);
      if (activeMode !== 'video') return;

      const mobile = isMobileDeck();

      if (targetAngle !== null) {
        const diff = targetAngle - angle;
        angle += diff * (mobile ? 0.16 : 0.11);
        if (Math.abs(diff) < 0.0008) {
          angle = targetAngle;
          targetAngle = null;
          vel = 0;
        }
      } else if (!isDragging) {
        if (mobile) {
          // Stay calmly magnetically locked on the active card on mobile
          vel *= 0.85;
          angle += vel;
        } else {
          const targetVel = hoveredIdx !== -1 ? 0 : baseSpeed;
          vel += (targetVel - vel) * (hoveredIdx !== -1 ? 0.14 : 0.055);
          angle += vel;
        }
      }

      const vw = viewport.clientWidth || (mobile ? 375 : 1280);

      if (mobile) {
        const pos = -angle / stepRad;
        let closestIdx = 0;
        let minAbs = Infinity;

        for (let i = 0; i < N; i++) {
          let delta = ((i - pos) % N + N) % N;
          if (delta > N * 0.5) delta -= N;
          const absD = Math.abs(delta);
          const sign = delta < 0 ? -1 : 1;

          if (absD < minAbs) { minAbs = absD; closestIdx = i; }

          const card = cards[i];
          if (absD > 2.35) {
            card.style.opacity = '0';
            card.style.pointerEvents = 'none';
            card.classList.remove('is-front');
            continue;
          }

          const spread = vw * 0.56;
          const x = absD <= 1
            ? delta * spread
            : sign * (spread + (absD - 1) * vw * 0.26);
          const z = -Math.pow(absD, 1.12) * 145;
          const y = Math.min(24, absD * absD * 6) - (absD < 0.5 ? (0.5 - absD) * 10 : 0);
          const rotY = Math.max(-50, Math.min(50, -delta * 34));
          const scale = Math.max(0.56, 1.0 - absD * 0.21);
          const opacity = Math.max(0, 1.0 - absD * 0.44);

          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          card.style.zIndex = String(Math.round(500 - absD * 100));
          card.style.opacity = opacity.toFixed(3);
          card.style.pointerEvents = absD <= 1.65 ? 'auto' : 'none';
          card.classList.toggle('is-front', absD < 0.42);
        }

        if (targetAngle === null && closestIdx !== currentFrontIdx) {
          currentFrontIdx = closestIdx;
          updateReadout(closestIdx);
        }
        return;
      }

      // Desktop 360° 3D Vinyl Crate Ring
      const rx = Math.min(540, vw * 0.40);
      const rz = Math.min(340, vw * 0.26);

      let frontIdx = 0;
      let maxZ = -Infinity;

      for (let i = 0; i < N; i++) {
        const a = angle + i * stepRad;
        const x = Math.sin(a) * rx;
        const z = Math.cos(a) * rz;
        const y = -Math.cos(a) * 14;

        const rotY = (a * 180) / Math.PI;
        const depthNorm = (z + rz) / (2 * rz);
        const scale = 0.68 + depthNorm * 0.34;
        const opacity = 0.32 + depthNorm * 0.68;

        const card = cards[i];
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        card.style.zIndex = String(hoveredIdx === i ? 999 : Math.round(depthNorm * 100));
        card.style.opacity = String(hoveredIdx === i ? 1 : opacity.toFixed(3));
        card.style.pointerEvents = 'auto';
        card.classList.remove('is-front');

        if (z > maxZ) { maxZ = z; frontIdx = i; }
      }

      if (targetAngle === null) currentFrontIdx = frontIdx;
      if (hoveredIdx === -1 && targetAngle === null && Math.abs(vel) > 0.0025) {
        updateReadout(frontIdx);
      }
    }
    updateReadout(0);
    if (isMobileDeck()) snapRingToIndex(0);
    requestAnimationFrame(animateRing);
  }

  /* ========================================================================
     4. CONTACT SHEET BUILDER + ACTIVE WORK STAGE (OPEN VOID LAYOUT)
     ======================================================================== */
  function buildWorkFrames(work, targetCount) {
    if (work.hdSheet) {
      const hs = work.hdSheet;
      const base = hs.frames.map((f, i) => {
        const col = i % hs.cols;
        const row = Math.floor(i / hs.cols);
        const bx = (col / (hs.cols - 1)) * 100;
        const by = (row / (hs.rows - 1)) * 100;
        return {
          type: 'sprite',
          file: hs.file,
          bgSize: `${hs.cols * 100}% ${hs.rows * 100}%`,
          bgPos: `${bx.toFixed(4)}% ${by.toFixed(4)}%`,
          isShorts: false,
          sec: f.sec,
          tc: f.tc,
          cap: `${String(i + 1).padStart(2, '0')} · ${f.cap}`
        };
      });
      const extras = (hs.extraFrames || []).map((f, ei) => ({
        type: 'sprite',
        file: f.file,
        bgSize: f.bgSize,
        bgPos: f.bgPos,
        isShorts: false,
        sec: f.sec,
        tc: f.tc,
        cap: `${String(base.length + ei + 1).padStart(2, '0')} · ${f.cap}`
      }));
      return base.concat(extras);
    }

    const m = SB_MANIFEST[work.id];
    if (!m) return [];
    const startF = m.startFrame != null ? m.startFrame : 1;
    const endF = m.maxFrame != null ? m.maxFrame : (m.totalFrames - 2);
    const span = Math.max(1, endF - startF + 1);
    const count = Math.min(targetCount, span);
    const perSheet = 9;
    const frames = [];

    for (let i = 0; i < count; i++) {
      const fIdx = count === 1 ? startF : Math.round(startF + (endF - startF) * (i / (count - 1)));
      const sheetIdx = Math.min(m.sheets.length - 1, Math.floor(fIdx / perSheet));
      const sheet = m.sheets[sheetIdx];
      const localIdx = Math.min(sheet.cols * sheet.rows - 1, fIdx % perSheet);
      const col = localIdx % sheet.cols;
      const row = Math.floor(localIdx / sheet.cols);

      const bgPosX = sheet.cols > 1 ? (col / (sheet.cols - 1)) * 100 : 0;
      const bgPosY = sheet.rows > 1 ? (row / (sheet.rows - 1)) * 100 : 0;
      const sec = m.intervalMs > 0
        ? Math.round((fIdx * m.intervalMs) / 1000)
        : Math.round((m.lengthSec * i) / Math.max(1, count - 1));

      frames.push({
        type: 'sprite',
        file: sheet.file,
        bgSize: `${sheet.cols * 100}% ${sheet.rows * 100}%`,
        bgPos: `${bgPosX.toFixed(4)}% ${bgPosY.toFixed(4)}%`,
        isShorts: m.isShorts,
        sec,
        tc: fmtTime(sec),
        cap: `${work.titleKo} · ${fmtTime(sec)} (${i + 1}/${count})`
      });
    }
    return frames;
  }

  function renderDetailsDrawerContent(w) {
    const pointsHTML = (w.storyPoints || []).map(pt => `
      <article class="story-card">
        <span class="story-card__tag">${esc(pt.label)}</span>
        <h4>${esc(pt.title)}</h4>
        <p>${esc(pt.body)}</p>
      </article>
    `).join('');

    let extraHTML = '';

    if (w.storyType === 'lamborghini') {
      const deckKey = 'lambo_process';
      LIGHTBOX_DECKS[deckKey] = {
        title: `${w.titleKo} — 제작 리포트 이미지`,
        videoId: w.id,
        url: w.url,
        items: [
          ...w.process.concepts.map(c => ({ type: 'img', src: c.src, tc: c.tag, sec: 0, cap: `${c.title} — ${c.desc}` })),
          ...w.process.ideas.map(c => ({ type: 'img', src: c.src, tc: c.tag, sec: 0, cap: `${c.title} — ${c.desc}` })),
          ...w.process.transitions.map(t => ({ type: 'img', src: t.src, tc: t.tc, sec: 29, cap: `${t.title} — ${t.desc}` }))
        ]
      };
      extraHTML = `
        <p class="sub-heading">COLOR GRADING · 원본 렌더 vs 완성 영상 비교 (슬라이더를 좌우로 드래그)</p>
        <div class="grading-grid">
          ${w.colorGrading.map((g, gi) => `
            <article class="grading-card">
              <div class="ba-wrap" data-ba>
                <img src="${g.before}" alt="${esc(g.title)} 원본 렌더" loading="lazy">
                <div class="ba-after"><img src="${g.after}" alt="${esc(g.title)} 완성 영상" loading="lazy"></div>
                <div class="ba-divider"></div>
                <div class="ba-knob">◀▶</div>
                <span class="ba-tag ba-tag--l">RAW RENDER</span>
                <span class="ba-tag ba-tag--r">GRADED · ${g.tc}</span>
                <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="${esc(g.title)} 비교">
              </div>
              <div class="grading-card__txt"><h5>0${gi + 1}. ${esc(g.title)}</h5><p>${esc(g.note)}</p></div>
            </article>
          `).join('')}
        </div>
        <p class="sub-heading">CONCEPT &amp; EXPLODED 3D ARCHITECTURE</p>
        <div class="media-grid-2" style="margin-bottom:16px">
          ${w.process.concepts.map((c, i) => `
            <figure class="media-card">
              <img src="${c.src}" alt="${esc(c.title)}" loading="lazy" data-deck="${deckKey}" data-idx="${i}">
              <figcaption><small>${esc(c.tag)}</small><h5>${esc(c.title)}</h5><p>${esc(c.desc)}</p></figcaption>
            </figure>
          `).join('')}
        </div>
        <div class="media-grid-4" style="margin-bottom:16px">
          ${w.process.ideas.map((c, i) => `
            <figure class="media-card">
              <img src="${c.src}" alt="${esc(c.title)}" loading="lazy" data-deck="${deckKey}" data-idx="${2 + i}">
              <figcaption><small>${esc(c.tag)}</small><h5>${esc(c.title)}</h5><p>${esc(c.desc)}</p></figcaption>
            </figure>
          `).join('')}
        </div>
        <p class="sub-heading">MATCH-CUT TRANSITION · 교량 사선 → 시계 분침 (00:29.26 – 00:30.63)</p>
        <div class="media-grid-3">
          ${w.process.transitions.map((t, i) => `
            <figure class="media-card">
              <img src="${t.src}" alt="${esc(t.title)}" loading="lazy" data-deck="${deckKey}" data-idx="${6 + i}">
              <figcaption><small>TC ${esc(t.tc)}</small><h5>${esc(t.title)}</h5><p>${esc(t.desc)}</p></figcaption>
            </figure>
          `).join('')}
        </div>
      `;
    }

    if (w.storyType === 'perseus_sound' && w.soundReport) {
      const sr = w.soundReport;
      const stillDeck = `stills_${w.id}`;
      LIGHTBOX_DECKS[stillDeck] = {
        title: `${w.titleKo} — 포스터 & 주요 스틸`,
        videoId: w.id,
        url: w.url,
        items: [
          { type: 'img', src: w.poster, tc: 'POSTER', sec: 0, cap: `${w.titleKo} 공식 키 포스터` },
          ...w.keyStills.map((s, i) => ({ type: 'img', src: s.src, tc: `STILL 0${i + 1}`, sec: 0, cap: s.cap }))
        ]
      };
      extraHTML = `
        <p class="sub-heading">SOUND QUALITY ANALYSIS · AI 생성 원본 vs 페르세우스 직접 제작 사운드 비교</p>
        <div class="sound-hero">
          <div class="score-card">
            <small>AI 생성 원본 (편집 전)</small>
            <div class="score-card__num" style="color:var(--text-dim)">${sr.aiScore}<span style="font-size:16px;font-weight:400"> / 100</span></div>
            <p>평면 모노 · 강약 변화 부족 · 이질적 효과음</p>
          </div>
          <div class="score-card score-card--highlight">
            <small>페르세우스 직접 제작본 (74.6초)</small>
            <div class="score-card__num holo-text">${sr.customScore}<span style="font-size:16px;font-weight:400"> / 100</span></div>
            <p>AI 원본 대비 +26점 향상 · 공간감·강약 대폭 개선</p>
          </div>
          <div class="score-card">
            <small>리미터(-1.5dB) 마스터링 최적화 시</small>
            <div class="score-card__num" style="color:var(--holo-mint)">${sr.optimizedScore}<span style="font-size:16px;font-weight:400"> / 100</span></div>
            <p>시네마틱 완성 기준(70점+) 상회 잠재력</p>
          </div>
        </div>
        <div class="sound-metrics">
          ${sr.metrics.map(mt => `
            <div class="metric-row">
              <div class="metric-row__top"><strong>${esc(mt.name)}</strong><span>만점 ${mt.max}점</span></div>
              <div class="bar-pair">
                <div class="bar-line">
                  <span>AI 원본</span>
                  <div class="bar-track"><div class="bar-fill--ai" style="width:${Math.round((mt.ai / mt.max) * 100)}%"></div></div>
                  <span style="text-align:right">${mt.ai}점 · ${esc(mt.aiVal)}</span>
                </div>
                <div class="bar-line">
                  <span style="color:var(--holo-silver)">제작본</span>
                  <div class="bar-track"><div class="bar-fill--custom" style="width:${Math.round((mt.custom / mt.max) * 100)}%"></div></div>
                  <span style="text-align:right;color:var(--holo-mint)">${mt.custom}점 · ${esc(mt.customVal)}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <p class="sub-heading">DYNAMIC NARRATIVE ARC · 74.6초 사운드 기승전결 곡선</p>
        <div class="arc-grid">
          ${sr.arc.map(a => `<div class="arc-step"><small>${esc(a.time)}s</small><h5>${esc(a.phase)}</h5><p>${esc(a.desc)}</p></div>`).join('')}
        </div>
        <p class="sub-heading">KEY CINEMATIC STILLS</p>
        <div class="media-grid-3">
          ${w.keyStills.map((s, si) => `
            <figure class="media-card">
              <img src="${s.src}" alt="${esc(s.cap)}" loading="lazy" data-deck="${stillDeck}" data-idx="${si + 1}">
              <figcaption><small>STILL 0${si + 1}</small><h5>${esc(s.cap)}</h5></figcaption>
            </figure>
          `).join('')}
        </div>
      `;
    }

    if (w.storyType === 'clytemnestra' && w.lyrics) {
      const stillDeck = `stills_${w.id}`;
      LIGHTBOX_DECKS[stillDeck] = {
        title: `${w.titleKo} — 포스터 & 주요 스틸`,
        videoId: w.id,
        url: w.url,
        items: [
          { type: 'img', src: w.poster, tc: 'POSTER', sec: 0, cap: `${w.titleKo} 공식 키 포스터` },
          ...w.keyStills.map((s, i) => ({ type: 'img', src: s.src, tc: `STILL 0${i + 1}`, sec: 0, cap: s.cap }))
        ]
      };
      extraHTML = `
        <p class="sub-heading">KEY CINEMATIC STILLS</p>
        <div class="media-grid-3">
          ${w.keyStills.map((s, si) => `
            <figure class="media-card">
              <img src="${s.src}" alt="${esc(s.cap)}" loading="lazy" data-deck="${stillDeck}" data-idx="${si + 1}">
              <figcaption><small>STILL 0${si + 1}</small><h5>${esc(s.cap)}</h5></figcaption>
            </figure>
          `).join('')}
        </div>
        <p class="sub-heading">ORIGINAL LYRICS &amp; NARRATIVE HIGHLIGHTS</p>
        <div class="lyrics-grid">
          ${w.lyrics.map(ly => `<div class="lyric-card"><small>${esc(ly.section)}</small><p class="en">${esc(ly.en)}</p><p class="ko">${esc(ly.ko)}</p></div>`).join('')}
        </div>
        ${w.commentary ? `
          <p class="sub-heading">DIRECTOR'S COMMENTARY · 작품 해설본 영상</p>
          <a class="commentary-card" href="${w.commentary.url}" target="_blank" rel="noopener noreferrer">
            <div class="commentary-card__thumb">
              <img src="${w.commentary.thumb}" alt="${esc(w.commentary.title)}" loading="lazy">
              <span class="commentary-card__badge">${esc(w.commentary.badge)}</span>
              <span class="commentary-card__play">▶ YouTube ↗</span>
            </div>
            <div class="commentary-card__body">
              <small>${esc(w.commentary.kicker)}</small>
              <h4>${esc(w.commentary.title)}</h4>
              <p>${esc(w.commentary.desc)}</p>
              <span class="pill-btn pill-btn--holo commentary-card__cta">
                <span>해설본 영상 보러가기 ↗</span>
                <span class="mono-sub">/ COMMENTARY</span>
              </span>
            </div>
          </a>
        ` : ''}
      `;
    }

    return `
      <div class="details-header">
        <div>
          <h3>제작 이야기 · Production Notes</h3>
          <p>${esc(w.titleKo)} 작업에서 집중한 연출·편집·사운드 포인트를 정리했습니다.</p>
        </div>
        <button class="quiet-btn" id="closeDetailsBtn">접기 ↑</button>
      </div>
      <div class="story-grid">${pointsHTML}</div>
      ${extraHTML}
    `;
  }

  function renderActiveStage() {
    const mount = document.getElementById('stageMount');
    if (!mount) return;
    const wIdx = ALL_WORKS.findIndex(x => x.id === selectedWorkId);
    const w = ALL_WORKS[wIdx >= 0 ? wIdx : 0];

    const isHD = Boolean(w.hdSheet);
    const frameCount = isHD ? 28 : (densityDeep ? w.fullFrames : w.defaultFrames);
    const frames = buildWorkFrames(w, frameCount);
    const deckKey = `stage_${w.id}`;
    LIGHTBOX_DECKS[deckKey] = { title: `${w.index} · ${w.titleKo}`, videoId: w.id, url: w.url, items: frames };

    const gridCols = isHD ? 4 : w.gridCols;
    const gridClass = gridCols === 6 ? 'sheet-grid sheet-grid--6' : 'sheet-grid sheet-grid--4';
    const cellClass = w.ratio === '9:16' ? 'sheet-cell sheet-cell--vertical' : 'sheet-cell';

    const previewHTML = w.secondaryThumb
      ? `<div class="stage-preview stage-preview--split" data-play-yt="${w.id}" data-play-title="${esc(w.titleKo)}" data-play-url="${w.url}">
           <img src="${w.thumb}" alt="${esc(w.titleKo)}">
           <img src="${w.secondaryThumb}" alt="${esc(w.titleKo)} 시계 정면">
           <span class="stage-preview__play">▶ 영상 바로 재생</span>
         </div>`
      : `<div class="stage-preview" data-play-yt="${w.id}" data-play-title="${esc(w.titleKo)}" data-play-url="${w.url}">
           <img src="${w.thumb}" alt="${esc(w.titleKo)}">
           <span class="stage-preview__play">▶ 영상 바로 재생</span>
         </div>`;

    const densityHTML = isHD
      ? `<span class="sheet-live" id="stageLiveTc">${frames.length}F HD STORYBOARD · 엔딩 텍스트 모션 포함</span>`
      : `
        <span class="sheet-live" id="stageLiveTc">프레임 클릭 시 확대 &amp; 구간 재생</span>
        <div class="density-pills" role="group" aria-label="프레임 밀도">
          <button class="${!densityDeep ? 'active' : ''}" data-set-density="normal">${w.defaultFrames}F 기본</button>
          <button class="${densityDeep ? 'active' : ''}" data-set-density="deep">${w.fullFrames}F 상세</button>
        </div>
      `;

    mount.innerHTML = `
      <div class="detail-frame">
        <div class="stage-topbar">
          <div class="stage-crumb">
            <span class="idx-chip">SELECTED // ${w.index} OF ${String(ALL_WORKS.length).padStart(2, '0')}</span>
            <span>·</span>
            <span>${esc(w.catLabel)}</span>
            <span>·</span>
            <span>${esc(w.specs)}</span>
          </div>
          <div class="stage-nav">
            <button class="quiet-btn" id="prevWorkBtn">← 이전 작품</button>
            <button class="quiet-btn" id="nextWorkBtn">다음 작품 →</button>
          </div>
        </div>

        <div class="stage-hero">
          <div>
            <h2 class="stage-title">${esc(w.titleKo)}</h2>
            <p class="stage-en">${esc(w.titleEn)}</p>
            <p class="stage-summary">${esc(w.summary)}</p>
            <div class="stage-specs">
              <span class="spec-chip">${esc(w.duration)}</span>
              <span class="spec-chip">${esc(w.ratio)}</span>
              ${w.tools.map(t => `<span class="spec-chip">${esc(t)}</span>`).join('')}
            </div>
            <div class="stage-actions">
              <button class="pill-btn pill-btn--holo" id="toggleDetailsBtn" aria-expanded="${detailsOpen}">
                <span>${detailsOpen ? '제작 이야기 접기 ↑' : '제작 이야기 · 상세 보기 ↗'}</span>
                <span class="mono-sub">/ DETAILS</span>
              </button>
              <button class="pill-btn pill-btn--ghost" data-play-yt="${w.id}" data-play-title="${esc(w.titleKo)}" data-play-url="${w.url}">
                <span>영상 재생 ▶</span>
              </button>
              <a class="pill-btn pill-btn--ghost" href="${w.url}" target="_blank" rel="noopener noreferrer">
                <span>YouTube ↗</span>
              </a>
              ${w.shortsUrl ? `
                <a class="pill-btn pill-btn--ghost" href="${w.shortsUrl}" target="_blank" rel="noopener noreferrer">
                  <span>${esc(w.shortsLabel || '숏츠 버전 ↗')}</span>
                </a>
              ` : ''}
              ${w.commentary ? `
                <a class="pill-btn pill-btn--ghost" href="${w.commentary.url}" target="_blank" rel="noopener noreferrer">
                  <span>해설본 영상 ↗</span>
                </a>
              ` : ''}
            </div>
          </div>
          ${previewHTML}
        </div>

        <div class="sheet-block">
          <div class="sheet-block__head">
            <h3 class="sheet-block__title">
              <span>FRAME CONTACT SHEET</span>
              <small>${frames.length} CUTS · 재생 없이 전체 분위기 한눈에 보기</small>
            </h3>
            <div class="sheet-controls">${densityHTML}</div>
          </div>
          <div class="${gridClass}">
            ${frames.map((fr, idx) => `
              <div class="${cellClass}"
                   role="button" tabindex="0"
                   style="background-image:url('${fr.file}');background-size:${fr.bgSize};background-position:${fr.bgPos};"
                   data-deck="${deckKey}" data-idx="${idx}"
                   data-hover-tc="TC ${esc(fr.tc)} · ${esc(fr.cap)}">
                <span class="sheet-cell__tc">${esc(fr.tc)}</span>
                ${w.hdSheet ? `<span class="sheet-cell__cap">${esc(fr.cap)}</span>` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="details-drawer${detailsOpen ? ' open' : ''}" id="detailsDrawer">
          ${renderDetailsDrawerContent(w)}
        </div>
      </div>
    `;

    document.getElementById('prevWorkBtn').addEventListener('click', () => {
      const nextIdx = (wIdx - 1 + ALL_WORKS.length) % ALL_WORKS.length;
      selectWork(ALL_WORKS[nextIdx].id, false);
      snapRingToIndex(nextIdx);
    });
    document.getElementById('nextWorkBtn').addEventListener('click', () => {
      const nextIdx = (wIdx + 1) % ALL_WORKS.length;
      selectWork(ALL_WORKS[nextIdx].id, false);
      snapRingToIndex(nextIdx);
    });

    const toggleBtn = document.getElementById('toggleDetailsBtn');
    const drawer = document.getElementById('detailsDrawer');
    toggleBtn.addEventListener('click', () => {
      detailsOpen = !detailsOpen;
      drawer.classList.toggle('open', detailsOpen);
      toggleBtn.setAttribute('aria-expanded', String(detailsOpen));
      toggleBtn.querySelector('span:first-child').textContent = detailsOpen ? '제작 이야기 접기 ↑' : '제작 이야기 · 상세 보기 ↗';
      if (detailsOpen) setTimeout(() => drawer.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    });
    const closeDetailsBtn = document.getElementById('closeDetailsBtn');
    if (closeDetailsBtn) {
      closeDetailsBtn.addEventListener('click', () => {
        detailsOpen = false;
        drawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.querySelector('span:first-child').textContent = '제작 이야기 · 상세 보기 ↗';
      });
    }

    mount.querySelectorAll('[data-set-density]').forEach(btn => {
      btn.addEventListener('click', () => {
        densityDeep = btn.dataset.setDensity === 'deep';
        renderActiveStage();
      });
    });

    mount.querySelectorAll('[data-ba]').forEach(wrap => {
      const range = wrap.querySelector('.ba-range');
      const after = wrap.querySelector('.ba-after');
      const div = wrap.querySelector('.ba-divider');
      const knob = wrap.querySelector('.ba-knob');
      const sync = v => {
        after.style.clipPath = `inset(0 0 0 ${v}%)`;
        div.style.left = v + '%';
        knob.style.left = v + '%';
      };
      range.addEventListener('input', () => sync(range.value));
      sync(50);
    });
  }

  function selectWork(id, shouldScroll) {
    selectedWorkId = id;
    densityDeep = false;
    detailsOpen = false;
    renderActiveStage();
    if (shouldScroll) {
      const sec = document.getElementById('viewVideoDetail');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.addEventListener('mouseover', e => {
    const cell = e.target.closest('[data-hover-tc]');
    if (!cell) return;
    const live = document.getElementById('stageLiveTc');
    if (live) live.textContent = cell.dataset.hoverTc;
  });

  /* ========================================================================
     5. POSTER DESIGN TAB & INTERACTIVE PROPOSAL VIEWER
     ======================================================================== */
  function setPortfolioMode(mode) {
    activeMode = mode;
    document.querySelectorAll('.mode-tab[data-switch-mode]').forEach(btn => {
      const on = btn.dataset.switchMode === mode;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    const vh = document.getElementById('viewVideoHero');
    const vd = document.getElementById('viewVideoDetail');
    const vp = document.getElementById('viewPoster');
    const va = document.getElementById('viewAbout');
    const wm = document.getElementById('whisperMode');

    if (vh) vh.classList.toggle('active', mode === 'video');
    if (vd) vd.classList.toggle('active', mode === 'video');
    if (vp) vp.classList.toggle('active', mode === 'poster');
    if (va) va.classList.toggle('active', mode === 'about');
    if (wm) {
      if (mode === 'poster') wm.innerHTML = 'MODE // <b>POSTER KALEIDOSCOPE</b>';
      else if (mode === 'about') wm.innerHTML = 'MODE // <b>ABOUT &amp; MEDIA ART</b>';
      else wm.innerHTML = 'MODE // <b>VIDEO 3D RING</b>';
    }
    if (mode === 'about' && typeof window.__resizeMediaArt === 'function') {
      requestAnimationFrame(() => window.__resizeMediaArt());
    }
  }

  function renderPosterShowcase() {
    const grid = document.getElementById('posterShowcase');
    if (!grid) return;

    LIGHTBOX_DECKS['posters_full'] = {
      title: '포스터 디자인 원본 보기',
      videoId: null,
      url: null,
      items: POSTER_WORKS.map(p => ({
        type: 'img', src: p.image, tc: `${p.index} · ${p.catLabel}`, sec: 0,
        cap: `${p.titleKo} (${p.titleEn}) — ${p.tagline}`
      }))
    };

    grid.innerHTML = POSTER_WORKS.map((p, idx) => {
      const isSelected = p.id === selectedPosterId;
      return `
        <article class="poster-card${isSelected ? ' selected' : ''}">
          <div class="poster-card__frame" data-deck="posters_full" data-idx="${idx}" title="클릭하여 원본 확대">
            <img src="${p.image}" alt="${esc(p.titleKo)} 포스터">
          </div>
          <div class="poster-card__top">
            <span>POSTER ${p.index}</span>
            <span>${esc(p.catLabel)}</span>
          </div>
          <h3>${esc(p.titleKo)}</h3>
          <p class="poster-card__tag">${esc(p.tagline)}</p>
          <p class="poster-card__desc">${esc(p.summary)}</p>
          <div class="poster-card__tools">
            ${p.tools.map(t => `<span class="spec-chip">${esc(t.name)}</span>`).join('')}
          </div>
          <div class="poster-card__actions">
            <button class="pill-btn pill-btn--holo" data-select-poster="${p.id}">
              <span>기획 포트폴리오 넘겨보기 ↗</span>
              <span class="mono-sub">/ PROPOSAL</span>
            </button>
            <button class="pill-btn pill-btn--ghost" data-deck="posters_full" data-idx="${idx}">
              <span>원본 확대 🔍</span>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderPosterStage() {
    const mount = document.getElementById('posterStage');
    if (!mount) return;
    const pIdx = POSTER_WORKS.findIndex(x => x.id === selectedPosterId);
    const p = POSTER_WORKS[pIdx >= 0 ? pIdx : 0];
    const total = p.slides.length;
    const slide = p.slides[activeSlideIdx] || p.slides[0];

    const renderSlideHTML = sl => `
      <div class="proposal-slide">
        <div class="proposal-slide__head">
          <div>
            <div class="proposal-slide__num">SLIDE ${sl.num} // ${esc(sl.chapter)}</div>
            <h3 class="proposal-slide__title">${esc(sl.headline)}</h3>
          </div>
          <p class="proposal-slide__lead">${esc(sl.lead)}</p>
        </div>
        <div class="story-grid" style="margin-bottom:0">
          ${sl.cards.map(c => `<article class="story-card"><span class="story-card__tag">${esc(c.tag)}</span><h4>${esc(c.title)}</h4><p>${esc(c.body)}</p></article>`).join('')}
        </div>
      </div>
    `;

    mount.innerHTML = `
      <div class="proposal-stage">
        <div class="stage-topbar">
          <div class="stage-crumb">
            <span class="idx-chip">POSTER ${p.index} OF 02</span>
            <span>·</span>
            <span>${esc(p.titleKo)} 기획 포트폴리오</span>
          </div>
          <div class="stage-nav">
            <button class="quiet-btn" id="toggleAllSlidesBtn">${showAllSlides ? '슬라이드 넘겨보기' : '전체 6장 한눈에 보기'}</button>
            <button class="quiet-btn" data-select-poster="${POSTER_WORKS[(pIdx + 1) % POSTER_WORKS.length].id}">다음 포스터 →</button>
          </div>
        </div>

        ${!showAllSlides ? `
          <div class="proposal-chapters" role="tablist">
            ${p.slides.map((sl, i) => `<button class="chapter-pill${i === activeSlideIdx ? ' active' : ''}" data-poster-slide="${i}">${sl.num} · ${esc(sl.chapter)}</button>`).join('')}
          </div>
          ${renderSlideHTML(slide)}
          <div class="proposal-foot">
            <div class="proposal-pager">
              <button class="quiet-btn" id="prevSlideBtn">← 이전 장</button>
              <span class="proposal-counter">${String(activeSlideIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
              <button class="quiet-btn" id="nextSlideBtn">다음 장 →</button>
            </div>
            <button class="pill-btn pill-btn--ghost" data-deck="posters_full" data-idx="${pIdx}"><span>완성 포스터 크게 보기 🔍</span></button>
          </div>
        ` : p.slides.map(renderSlideHTML).join('')}
      </div>
    `;

    const allBtn = document.getElementById('toggleAllSlidesBtn');
    if (allBtn) allBtn.addEventListener('click', () => { showAllSlides = !showAllSlides; renderPosterStage(); });
    const prevS = document.getElementById('prevSlideBtn');
    const nextS = document.getElementById('nextSlideBtn');
    if (prevS) prevS.addEventListener('click', () => { activeSlideIdx = (activeSlideIdx - 1 + total) % total; renderPosterStage(); });
    if (nextS) nextS.addEventListener('click', () => { activeSlideIdx = (activeSlideIdx + 1) % total; renderPosterStage(); });
  }

  document.addEventListener('click', e => {
    const mBtn = e.target.closest('[data-switch-mode]');
    if (mBtn) { setPortfolioMode(mBtn.dataset.switchMode); return; }
    const pBtn = e.target.closest('[data-select-poster]');
    if (pBtn) {
      selectedPosterId = pBtn.dataset.selectPoster;
      activeSlideIdx = 0;
      showAllSlides = false;
      renderPosterShowcase();
      renderPosterStage();
      const st = document.getElementById('posterStage');
      if (st) st.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const sBtn = e.target.closest('[data-poster-slide]');
    if (sBtn) { activeSlideIdx = Number(sBtn.dataset.posterSlide); renderPosterStage(); }
  });

  /* ========================================================================
     6. LIGHTBOX (FRAME ZOOM + TIMESTAMP YOUTUBE PLAY)
     ======================================================================== */
  function initLightbox() {
    const lb = document.getElementById('lightbox');
    const lbTitle = document.getElementById('lbTitle');
    const lbStage = document.getElementById('lbStage');
    const lbCap = document.getElementById('lbCap');
    const lbCount = document.getElementById('lbCount');
    const lbStrip = document.getElementById('lbStrip');
    const lbPlayBtn = document.getElementById('lbPlayBtn');
    const lbExtLink = document.getElementById('lbExtLink');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');
    const lbClose = document.getElementById('lbClose');

    let activeDeck = null, activeIdx = 0, videoMode = false;

    function renderStage() {
      if (!activeDeck) return;
      const item = activeDeck.items[activeIdx];
      lbTitle.textContent = activeDeck.title;
      const hasVideo = Boolean(activeDeck.videoId);
      lbPlayBtn.style.display = hasVideo ? '' : 'none';
      lbExtLink.style.display = activeDeck.url ? '' : 'none';
      if (activeDeck.url) lbExtLink.href = activeDeck.url;

      if (videoMode && hasVideo) {
        const startParam = item && item.sec ? `&start=${item.sec}` : '';
        lbStage.innerHTML = `<iframe class="lb-yt" src="https://www.youtube.com/embed/${activeDeck.videoId}?autoplay=1&rel=0${startParam}" title="${esc(activeDeck.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        lbPlayBtn.textContent = '프레임 보기';
        lbCap.textContent = activeDeck.title;
        lbCount.textContent = 'YOUTUBE PLAY';
        lbPrev.style.display = 'none'; lbNext.style.display = 'none'; lbStrip.style.display = 'none';
        return;
      }

      lbPrev.style.display = activeDeck.items.length > 1 ? 'grid' : 'none';
      lbNext.style.display = activeDeck.items.length > 1 ? 'grid' : 'none';
      lbStrip.style.display = activeDeck.items.length > 1 ? 'flex' : 'none';
      lbPlayBtn.textContent = item.sec ? `▶ ${item.tc}부터 재생` : '▶ 영상 재생';

      if (item.type === 'sprite') {
        const cls = item.isShorts ? 'lb-sprite-frame lb-sprite-frame--vertical' : 'lb-sprite-frame';
        lbStage.innerHTML = `<div class="${cls}" style="background-image:url('${item.file}');background-size:${item.bgSize};background-position:${item.bgPos};"></div>`;
      } else {
        lbStage.innerHTML = `<img class="lb-img" src="${item.src}" alt="${esc(item.cap)}">`;
      }

      lbCap.textContent = item.cap || '';
      lbCount.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(activeDeck.items.length).padStart(2, '0')} · ${item.tc || ''}`;
      lbStrip.innerHTML = activeDeck.items.map((it, i) =>
        `<button class="lb-strip__dot${i === activeIdx ? ' active' : ''}" data-jump="${i}">${esc(it.tc || String(i + 1).padStart(2, '0'))}</button>`
      ).join('');
      const act = lbStrip.querySelector('.active');
      if (act) act.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    function openDeck(key, idx) {
      const deck = LIGHTBOX_DECKS[key];
      if (!deck) return;
      activeDeck = deck; activeIdx = (idx + deck.items.length) % deck.items.length; videoMode = false;
      lb.classList.add('open'); document.body.style.overflow = 'hidden'; renderStage();
    }

    function openDirectVideo(videoId, title, url) {
      activeDeck = { title, videoId, url, items: [{ type: 'video', sec: 0, tc: '00:00', cap: title }] };
      activeIdx = 0; videoMode = true;
      lb.classList.add('open'); document.body.style.overflow = 'hidden'; renderStage();
    }

    function close() {
      lb.classList.remove('open'); lbStage.innerHTML = ''; document.body.style.overflow = '';
      activeDeck = null; videoMode = false;
    }

    document.addEventListener('click', e => {
      const p = e.target.closest('[data-play-yt]');
      if (p) { openDirectVideo(p.dataset.playYt, p.dataset.playTitle, p.dataset.playUrl); return; }
      const d = e.target.closest('[data-deck]');
      if (d) { openDeck(d.dataset.deck, Number(d.dataset.idx || 0)); return; }
      const j = e.target.closest('[data-jump]');
      if (j && activeDeck) { activeIdx = Number(j.dataset.jump); videoMode = false; renderStage(); }
    });

    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (!videoMode && activeDeck && activeDeck.items.length > 1) {
        if (e.key === 'ArrowLeft') { activeIdx = (activeIdx - 1 + activeDeck.items.length) % activeDeck.items.length; renderStage(); }
        if (e.key === 'ArrowRight') { activeIdx = (activeIdx + 1) % activeDeck.items.length; renderStage(); }
      }
    });

    lbPrev.addEventListener('click', () => { if (!activeDeck) return; activeIdx = (activeIdx - 1 + activeDeck.items.length) % activeDeck.items.length; renderStage(); });
    lbNext.addEventListener('click', () => { if (!activeDeck) return; activeIdx = (activeIdx + 1) % activeDeck.items.length; renderStage(); });
    lbPlayBtn.addEventListener('click', () => {
      if (!activeDeck) return;
      if (activeDeck.items[0].type === 'video') { close(); return; }
      videoMode = !videoMode; renderStage();
    });
    lbClose.addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
  }

  /* ========================================================================
     7. INTERACTIVE MEDIA ART #1: FRAMELESS MIND BURST (ABOUT TAB CENTERPIECE)
        Neutral -> Surprised + Cranium Lid Hinges Open -> Holographic Vortex
        with Floating Workflow/QC Chips -> 6 Info Nodes Unfurl Sequentially
        with Curved Vector Leader Lines -> Click to Re-Absorb & Close!
     ======================================================================== */
  function initMindVortexArt() {
    const arena = document.getElementById('mindBurstArena');
    const stage = document.getElementById('mindVortexStage');
    const canvas = document.getElementById('mindVortexCanvas');
    const leaderSvg = document.getElementById('mindLeaderSvg');
    const stateTag = document.getElementById('vortexStateTag');
    const triggerBtn = document.getElementById('vortexTriggerBtn');
    const holdBtn = document.getElementById('vortexHoldBtn');
    if (!arena || !stage || !canvas) return;

    const nodes = [...arena.querySelectorAll('.mind-node')];
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 380, H = 530;

    function updateLeaderLines() {
      if (!leaderSvg || window.innerWidth <= 1080) {
        if (leaderSvg) leaderSvg.innerHTML = '';
        return;
      }
      const aW = arena.offsetWidth;
      const aH = arena.offsetHeight;
      if (aW < 40 || stage.offsetWidth < 40) return;

      const cx = stage.offsetLeft + stage.offsetWidth * 0.5;
      const cy = stage.offsetTop + stage.offsetHeight * 0.34; // Open vortex bowl center

      const paths = [];
      const dots = [];
      nodes.forEach((node, idx) => {
        const col = node.parentElement;
        const nLeft = (col ? col.offsetLeft : 0) + node.offsetLeft;
        const nTop  = (col ? col.offsetTop : 0) + node.offsetTop;
        const isLeft = node.dataset.side === 'left';
        const tx = isLeft ? (nLeft + node.offsetWidth) : nLeft;
        const ty = nTop + node.offsetHeight * 0.5;
        const sx = cx + (isLeft ? -stage.offsetWidth * 0.28 : stage.offsetWidth * 0.28);
        const sy = cy + ((idx % 3) - 1) * 30;
        const c1x = sx + (tx - sx) * 0.45;
        const c2x = sx + (tx - sx) * 0.62;
        const delayMs = parseInt(node.style.getPropertyValue('--stagger') || '0', 10);
        const stroke = isLeft ? 'url(#mindGradL)' : 'url(#mindGradR)';

        paths.push(`<path class="mind-leader-path" style="transition-delay:${delayMs}ms" d="M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${sy.toFixed(1)}, ${c2x.toFixed(1)} ${ty.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="${stroke}" />`);
        dots.push(`<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="2.8" fill="${isLeft ? '#A7F0C4' : '#A6DDF8'}" opacity="${arena.classList.contains('is-open') ? '0.9' : '0'}" />`);
      });

      leaderSvg.setAttribute('viewBox', `0 0 ${aW.toFixed(1)} ${aH.toFixed(1)}`);
      leaderSvg.innerHTML = `
        <defs>
          <linearGradient id="mindGradL" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#A7F0C4" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#EDF1F6" stop-opacity="0.28"/>
          </linearGradient>
          <linearGradient id="mindGradR" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#A6DDF8" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#DFB2F2" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        ${paths.join('')}
        ${dots.join('')}
      `;
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      W = rect.width;
      H = rect.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateLeaderLines();
    }
    window.__resizeMediaArt = resize;
    resize();
    window.addEventListener('resize', resize);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize).observe(stage);
      new ResizeObserver(updateLeaderLines).observe(arena);
    }

    // Load portrait faces + transparent wireframe funnel
    const imgNeutral = new Image();
    imgNeutral.src = 'assets/portrait/face_neutral.png';
    const imgSurprised = new Image();
    imgSurprised.src = 'assets/portrait/face_surprised.png';
    const imgVortex = new Image();
    let vortexTinted = null;
    imgVortex.onload = () => {
      const c = document.createElement('canvas');
      c.width = imgVortex.width;
      c.height = imgVortex.height;
      const g = c.getContext('2d');
      g.drawImage(imgVortex, 0, 0);
      g.globalCompositeOperation = 'source-atop';
      const grad = g.createLinearGradient(0, 0, c.width, c.height);
      grad.addColorStop(0.0,  '#EDF1F6');
      grad.addColorStop(0.32, '#A7F0C4');
      grad.addColorStop(0.68, '#A6DDF8');
      grad.addColorStop(1.0,  '#DFB2F2');
      g.fillStyle = grad;
      g.fillRect(0, 0, c.width, c.height);
      vortexTinted = c;
    };
    imgVortex.src = 'assets/portrait/vortex.png';

    // Orbiting holographic workflow & GameDex QC data chips inside the wireframe vortex!
    const vortexChips = [
      { text: '97.4 PASS',  accent: '#A7F0C4' },
      { text: '01 이해',     accent: '#EDF1F6' },
      { text: 'LUMETRI 18', accent: '#A6DDF8' },
      { text: '02 설계',     accent: '#DFB2F2' },
      { text: '-15.7 LUFS', accent: '#A7F0C4' },
      { text: '0 ERRORS',   accent: '#A6DDF8' },
      { text: '04 편집',     accent: '#EDF1F6' },
      { text: 'AI × QC',    accent: '#DFB2F2' }
    ].map((item, idx, arr) => ({
      ...item,
      angleOff: (idx / arr.length) * Math.PI * 2,
      ringTier: idx % 2 === 0 ? 0.92 : 0.62,
      yTier: idx % 2 === 0 ? -0.15 : 0.12,
      bobPhase: idx * 1.15
    }));

    // Subtle holographic energy motes rising & spiralling inside the funnel
    const motes = Array.from({ length: 32 }, (_, i) => ({
      phase: (i / 32) * Math.PI * 2,
      speed: 0.72 + (i % 5) * 0.16,
      radiusMul: 0.24 + (i % 7) * 0.11,
      heightOff: (i % 9) / 9,
      size: 1.2 + (i % 3) * 0.7,
      color: i % 3 === 0 ? '#A7F0C4' : (i % 3 === 1 ? '#A6DDF8' : '#DFB2F2')
    }));

    const clamp01 = v => Math.max(0, Math.min(1, v));
    const smoothstep = (e0, e1, x) => {
      const t = clamp01((x - e0) / Math.max(0.0001, e1 - e0));
      return t * t * (3 - 2 * t);
    };
    const easeOutBack = t => {
      const c1 = 1.45;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    // Choreography clock (11.6s cycle) — KEEP READABLE defaults ON so visitors can read unfurled cards!
    const CYCLE = 11.6;
    let cycleT = 1.15;
    let orbitAngle = 0;
    let keepReadable = true;
    let manualClosed = false;
    let arenaHovered = false;
    let nodesOpen = false;
    let pointerX = 0.5, pointerY = 0.5;
    let smoothPX = 0.5, smoothPY = 0.5;
    let pointerIn = false;
    let lastTs = performance.now();

    function setNodesOpen(open) {
      if (nodesOpen === open) return;
      nodesOpen = open;
      arena.classList.toggle('is-open', open);
      updateLeaderLines();
    }

    function toggleOpenClose() {
      if (nodesOpen || (cycleT >= 2.2 && cycleT <= 7.8)) {
        // Trigger dramatic inward suction & close!
        manualClosed = true;
        cycleT = 8.05;
      } else {
        // Trigger surprise & radial eruption!
        manualClosed = false;
        cycleT = 1.65;
      }
    }

    if (triggerBtn) {
      triggerBtn.addEventListener('click', e => {
        e.stopPropagation();
        toggleOpenClose();
      });
    }
    if (holdBtn) {
      holdBtn.addEventListener('click', e => {
        e.stopPropagation();
        keepReadable = !keepReadable;
        holdBtn.classList.toggle('active', keepReadable);
        holdBtn.setAttribute('aria-pressed', String(keepReadable));
        holdBtn.textContent = keepReadable ? 'KEEP READABLE' : 'AUTO LOOP';
        if (!keepReadable) manualClosed = false;
        if (keepReadable && !nodesOpen) {
          manualClosed = false;
          cycleT = 1.75;
        }
      });
    }

    arena.addEventListener('mouseenter', () => { arenaHovered = true; });
    arena.addEventListener('mouseleave', () => { arenaHovered = false; });

    // Clicking any right-side QC node smoothly scrolls to the full GameDex QC infographic
    nodes.forEach(n => {
      if (!n.hasAttribute('data-jump-qc')) return;
      n.addEventListener('click', () => {
        const target = document.getElementById('qcInfographicBlock');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    stage.addEventListener('mousemove', e => {
      const r = stage.getBoundingClientRect();
      pointerX = clamp01((e.clientX - r.left) / Math.max(1, r.width));
      pointerY = clamp01((e.clientY - r.top) / Math.max(1, r.height));
      pointerIn = true;
    }, { passive: true });
    stage.addEventListener('mouseleave', () => { pointerIn = false; });
    stage.addEventListener('click', toggleOpenClose);
    stage.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleOpenClose();
      }
    });

    function drawDataChip(chip, cx, cy, scale, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `600 ${Math.max(8, Math.round(10.5 * scale))}px "JetBrains Mono", monospace`;
      const tw = ctx.measureText(chip.text).width;
      const padX = 9 * scale;
      const w = tw + padX * 2;
      const h = 22 * scale;
      const r = h * 0.5;
      const x = cx - w * 0.5;
      const y = cy - h * 0.5;

      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();

      ctx.fillStyle = 'rgba(6, 8, 12, 0.84)';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = chip.accent;
      ctx.stroke();

      ctx.fillStyle = chip.accent;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(chip.text, cx, cy + 0.5);
      ctx.restore();
    }

    function drawFaceSliced(drawLower, headX, headY, headW, headH, surpriseMix, lidOpen) {
      const readyN = imgNeutral.complete && imgNeutral.naturalWidth > 0;
      const readyS = imgSurprised.complete && imgSurprised.naturalWidth > 0;
      if (!readyN && !readyS) return;

      const seamY = headY + headH * 0.272;
      const seamDip = headH * 0.022;

      ctx.save();
      if (drawLower) {
        ctx.beginPath();
        ctx.moveTo(headX - 40, seamY - seamDip * 0.5);
        ctx.quadraticCurveTo(headX + headW * 0.5, seamY + seamDip * 1.4, headX + headW + 40, seamY - seamDip * 0.5);
        ctx.lineTo(headX + headW + 40, headY + headH + 40);
        ctx.lineTo(headX - 40, headY + headH + 40);
        ctx.closePath();
        ctx.clip();
      } else {
        const pivotX = headX + headW * 0.77;
        const pivotY = seamY + headH * 0.005;
        const liftX = headW * 0.08 * lidOpen;
        const liftY = -headH * 0.04 * lidOpen;
        const tilt = 1.38 * lidOpen;

        ctx.translate(pivotX + liftX, pivotY + liftY);
        ctx.rotate(tilt);
        ctx.translate(-pivotX, -pivotY);

        ctx.beginPath();
        ctx.moveTo(headX - 40, headY - 40);
        ctx.lineTo(headX + headW + 40, headY - 40);
        ctx.lineTo(headX + headW + 40, seamY - seamDip * 0.5);
        ctx.quadraticCurveTo(headX + headW * 0.5, seamY + seamDip * 1.4, headX - 40, seamY - seamDip * 0.5);
        ctx.closePath();
        ctx.clip();
      }

      if (readyN && surpriseMix < 0.999) {
        ctx.globalAlpha = 1 - surpriseMix;
        ctx.drawImage(imgNeutral, headX, headY, headW, headH);
      }
      if (readyS && surpriseMix > 0.001) {
        ctx.globalAlpha = surpriseMix;
        ctx.drawImage(imgSurprised, headX, headY, headW, headH);
      }
      ctx.restore();

      if (!drawLower && lidOpen > 0.03) {
        const pivotX = headX + headW * 0.77;
        const pivotY = seamY + headH * 0.005;
        const liftX = headW * 0.08 * lidOpen;
        const liftY = -headH * 0.04 * lidOpen;
        const tilt = 1.38 * lidOpen;
        ctx.save();
        ctx.translate(pivotX + liftX, pivotY + liftY);
        ctx.rotate(tilt);
        ctx.translate(-pivotX, -pivotY);
        ctx.beginPath();
        ctx.ellipse(headX + headW * 0.495, seamY + seamDip * 0.45, headW * 0.27, headH * 0.034, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(18, 9, 28, ${(0.92 * lidOpen).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(167, 240, 196, ${(0.52 * lidOpen).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }
    }

    function frame(ts) {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (activeMode !== 'about') return;
      if (W < 20 || H < 20) { resize(); return; }

      const targetPX = pointerIn ? pointerX : 0.5;
      const targetPY = pointerIn ? pointerY : 0.5;
      smoothPX += (targetPX - smoothPX) * 0.08;
      smoothPY += (targetPY - smoothPY) * 0.08;
      const dx = smoothPX - 0.5;
      const dy = smoothPY - 0.5;

      // Advance choreography clock with smart readability holds
      if (manualClosed && cycleT > 10.2) {
        // Stay calmly closed until user clicks head to open again
        cycleT = 0.4;
      } else if ((keepReadable || arenaHovered) && !manualClosed && cycleT >= 4.2 && cycleT <= 7.4) {
        // Hold gracefully open while reading workflow & QC nodes
      } else if (!manualClosed || cycleT >= 8.0) {
        cycleT = (cycleT + dt) % CYCLE;
      }

      const surpriseIn  = smoothstep(1.60, 2.08, cycleT);
      const surpriseOut = 1 - smoothstep(9.20, 9.80, cycleT);
      const surpriseMix = clamp01(surpriseIn * surpriseOut);

      const lidOpenRaw = smoothstep(1.78, 2.70, cycleT);
      const lidClose   = 1 - smoothstep(8.80, 9.55, cycleT);
      const lidOpen    = cycleT < 5.0
        ? clamp01(easeOutBack(lidOpenRaw)) * lidClose
        : clamp01(lidOpenRaw * lidClose);

      const vortexIn   = smoothstep(2.25, 3.20, cycleT);
      const vortexOut  = 1 - smoothstep(8.15, 9.05, cycleT);
      const vortexBloom = clamp01(vortexIn * vortexOut);

      const spreadIn   = smoothstep(2.45, 3.45, cycleT);
      const spreadOut  = 1 - smoothstep(7.90, 8.85, cycleT);
      const orbitSpread = clamp01(spreadIn * spreadOut);

      // Sync the 6 radial workflow/QC nodes & SVG leader lines cleanly with the vortex bloom
      setNodesOpen(vortexBloom > 0.48 && cycleT < 8.02);

      if (stateTag) {
        if (nodesOpen && (keepReadable || arenaHovered)) stateTag.textContent = 'STATE · MIND OPEN';
        else if (cycleT < 1.60 || cycleT > 9.80) stateTag.textContent = 'STATE · NEUTRAL';
        else if (cycleT < 3.25) stateTag.textContent = 'STATE · ERUPTING ↑';
        else if (cycleT < 7.90) stateTag.textContent = 'STATE · MIND OPEN';
        else stateTag.textContent = 'STATE · RE-ABSORBING ↓';
      }

      const suctionBoost = cycleT > 7.8 && cycleT < 9.1 ? 2.4 : (cycleT > 2.2 && cycleT < 3.3 ? 1.55 : 1.0);
      orbitAngle += dt * 0.72 * suctionBoost * (arenaHovered ? 0.45 : 1.0);

      ctx.clearRect(0, 0, W, H);

      const breathe = Math.sin(ts * 0.0018) * 3.2;
      const headH = Math.min(H * 0.46, W * 0.62, 232);
      const headW = headH * (640 / 680);
      const headCX = W * 0.5 + dx * 12;
      const headBottomY = H * 0.91 + breathe + dy * 5;
      const headY = headBottomY - headH;
      const headX = headCX - headW * 0.5;
      const cavityX = headCX;
      const cavityY = headY + headH * 0.278;

      // Soft ambient obsidian-violet glow straight on the open void
      const halo = ctx.createRadialGradient(headCX, headY + headH * 0.32, headW * 0.1, headCX, headY + headH * 0.28, headW * 1.15);
      halo.addColorStop(0, `rgba(167, 240, 196, ${(0.04 + vortexBloom * 0.10).toFixed(3)})`);
      halo.addColorStop(0.5, `rgba(223, 178, 242, ${(0.03 + vortexBloom * 0.08).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(3, 4, 5, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      // 1. Lower Head
      drawFaceSliced(true, headX, headY, headW, headH, surpriseMix, lidOpen);

      // 2. Open Cranium Cavity & Rising Light Mist
      if (lidOpen > 0.02) {
        const cavRX = headW * 0.268;
        const cavRY = headH * 0.046 * Math.min(1, lidOpen * 1.25);

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cavityX, cavityY, cavRX, cavRY, 0, 0, Math.PI * 2);
        const cavGrad = ctx.createRadialGradient(cavityX, cavityY, 2, cavityX, cavityY, cavRX * 1.1);
        cavGrad.addColorStop(0, '#160c24');
        cavGrad.addColorStop(0.65, '#090410');
        cavGrad.addColorStop(1, '#2d1844');
        ctx.fillStyle = cavGrad;
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = `rgba(167, 240, 196, ${(0.58 * lidOpen).toFixed(3)})`;
        ctx.stroke();

        const beamH = H * 0.46 * vortexBloom;
        if (beamH > 4) {
          const beam = ctx.createLinearGradient(cavityX, cavityY, cavityX, cavityY - beamH);
          beam.addColorStop(0, `rgba(167, 240, 196, ${(0.28 * vortexBloom).toFixed(3)})`);
          beam.addColorStop(0.45, `rgba(166, 221, 248, ${(0.12 * vortexBloom).toFixed(3)})`);
          beam.addColorStop(1, 'rgba(223, 178, 242, 0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(cavityX - cavRX * 0.65, cavityY);
          ctx.lineTo(cavityX - cavRX * 2.15, cavityY - beamH);
          ctx.lineTo(cavityX + cavRX * 2.15, cavityY - beamH);
          ctx.lineTo(cavityX + cavRX * 0.65, cavityY);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Hinged Cranium Lid (swings open right)
      drawFaceSliced(false, headX, headY, headW, headH, surpriseMix, lidOpen);

      // 4. Holographic Wireframe Funnel + Swirling Workflow/QC Chips
      if (vortexBloom > 0.01) {
        const maxVW = Math.min(W * 0.94, 345);
        const vW = maxVW * (0.24 + 0.76 * vortexBloom);
        const vH = vW * (249 / 383);
        const vTiltX = dx * 20;
        const vTiltY = dy * 10;

        const vBottomY = cavityY + 2 - (1 - vortexBloom) * 14;
        const vCenterX = cavityX + vTiltX * 0.65;
        const vTopY = vBottomY - vH;
        const bowlCY = vTopY + vH * 0.39 + vTiltY * 0.35;

        const projected = vortexChips.map(chip => {
          const a = orbitAngle + chip.angleOff + (1 - orbitSpread) * 2.8;
          const rx = vW * 0.42 * chip.ringTier * orbitSpread;
          const ry = vH * 0.25 * chip.ringTier * orbitSpread;
          const depth = Math.sin(a);
          const bob = Math.sin(ts * 0.0024 + chip.bobPhase) * 4 * orbitSpread;

          const targetX = vCenterX + Math.cos(a) * rx;
          const targetY = bowlCY + depth * ry + chip.yTier * vH * 0.40 + bob;
          const px = cavityX + (targetX - cavityX) * orbitSpread;
          const py = cavityY + (targetY - cavityY) * orbitSpread;
          const scale = (0.72 + (depth + 1) * 0.22) * orbitSpread;
          const alpha = clamp01((0.36 + (depth + 1) * 0.36) * orbitSpread);
          return { chip, px, py, scale, depth, alpha };
        });

        // Back chips
        projected
          .filter(p => p.depth < 0)
          .sort((a, b) => a.depth - b.depth)
          .forEach(p => drawDataChip(p.chip, p.px, p.py, p.scale, p.alpha * 0.78));

        // Wireframe Funnel Shape
        const vSrc = vortexTinted || (imgVortex.complete && imgVortex.naturalWidth ? imgVortex : null);
        if (vSrc) {
          ctx.save();
          ctx.translate(vCenterX, vBottomY);
          ctx.rotate(dx * 0.12);
          ctx.globalAlpha = 0.88 * vortexBloom;
          ctx.shadowColor = 'rgba(167, 240, 196, 0.35)';
          ctx.shadowBlur = 14;
          ctx.drawImage(vSrc, -vW * 0.5, -vH, vW, vH);
          ctx.restore();
        }

        // Swirling energy motes
        ctx.save();
        motes.forEach(m => {
          const prog = ((ts * 0.00035 * m.speed + m.heightOff) % 1);
          const ang = orbitAngle * 1.45 * m.speed + m.phase;
          const rX = (vW * 0.07 + vW * 0.40 * Math.pow(prog, 0.82)) * m.radiusMul * 1.45 * vortexBloom;
          const rY = rX * 0.34;
          const x = vCenterX + Math.cos(ang) * rX;
          const y = cavityY - prog * vH * 0.88 + Math.sin(ang) * rY;
          ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.72 * vortexBloom;
          ctx.fillStyle = m.color;
          ctx.beginPath();
          ctx.arc(x, y, m.size, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();

        // Front chips
        projected
          .filter(p => p.depth >= 0)
          .sort((a, b) => a.depth - b.depth)
          .forEach(p => drawDataChip(p.chip, p.px, p.py, p.scale, p.alpha));
      }
    }
    requestAnimationFrame(frame);
  }

  /* ========================================================================
     8. INTERACTIVE MEDIA ART #2: 2.5D LIVING DOLLY-ZOOM STUDIO PORTRAIT
        6 Transparent Depth Planes -> Continuous Spatial Dolly Breathing
        + Interactive 3D Mouse Parallax + Optional Optical Rack Focus
     ======================================================================== */
  function initDollyPortraitArt() {
    const stage = document.getElementById('dollyStage');
    const world = document.getElementById('dollyWorld');
    const sheen = document.getElementById('dollySheen');
    const focalTag = document.getElementById('dollyFocalTag');
    const depthFill = document.getElementById('dollyDepthFill');
    const autoBtn = document.getElementById('dollyAutoBtn');
    const focusBtn = document.getElementById('dollyFocusBtn');
    if (!stage || !world) return;

    const layers = [...world.querySelectorAll('.dolly-layer')].map(el => ({
      el,
      depth: parseFloat(el.dataset.depth || '0.5'),
      ox: parseFloat(el.dataset.ox || '0'),
      oy: parseFloat(el.dataset.oy || '0')
    }));

    let autoDolly = true;
    let rackFocus = false;
    let zoomBoost = false;
    let targetMX = 0, targetMY = 0; // -1..1
    let smoothMX = 0, smoothMY = 0;
    let pointerIn = false;
    let smoothDolly = 0.25;
    let t = 0;
    let lastTs = performance.now();

    if (autoBtn) {
      autoBtn.addEventListener('click', e => {
        e.stopPropagation();
        autoDolly = !autoDolly;
        autoBtn.classList.toggle('active', autoDolly);
        autoBtn.setAttribute('aria-pressed', String(autoDolly));
      });
    }
    if (focusBtn) {
      focusBtn.addEventListener('click', e => {
        e.stopPropagation();
        rackFocus = !rackFocus;
        focusBtn.classList.toggle('active', rackFocus);
        focusBtn.setAttribute('aria-pressed', String(rackFocus));
      });
    }

    stage.addEventListener('mousemove', e => {
      const r = stage.getBoundingClientRect();
      targetMX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      targetMY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      pointerIn = true;
    }, { passive: true });

    stage.addEventListener('mouseleave', () => {
      pointerIn = false;
      targetMX = 0;
      targetMY = 0;
    });

    stage.addEventListener('click', () => {
      zoomBoost = !zoomBoost;
    });
    stage.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        zoomBoost = !zoomBoost;
      }
    });

    function animateDolly(ts) {
      requestAnimationFrame(animateDolly);
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (activeMode !== 'about') return;

      t += dt;
      smoothMX += (targetMX - smoothMX) * 0.065;
      smoothMY += (targetMY - smoothMY) * 0.065;

      // Living camera breathing wave (0 -> 1 -> 0 over ~13s) + optional click close-up push
      const autoWave = autoDolly ? (0.5 - 0.5 * Math.cos(t * 0.48)) : 0.35;
      const desiredDolly = Math.min(1.22, autoWave * 0.85 + (zoomBoost ? 0.38 : 0.0));
      smoothDolly += (desiredDolly - smoothDolly) * 0.045;

      // Combine interactive cursor orbit + gentle organic gimbal micro-drift
      const camX = smoothMX * 0.85 + Math.sin(t * 0.55) * (pointerIn ? 0.12 : 0.34);
      const camY = smoothMY * 0.75 + Math.cos(t * 0.41) * (pointerIn ? 0.09 : 0.24);

      // Subtle 3D world camera tilt
      world.style.transform = `rotateY(${(camX * 5.2).toFixed(2)}deg) rotateX(${(-camY * 4.0).toFixed(2)}deg)`;

      // Focal plane for Rack Focus mode (cursor X sweeps focus from back wall 0.1 -> subject 1.05)
      const focusPlane = rackFocus ? (0.12 + ((smoothMX + 1) * 0.5) * 0.96) : 1.04;

      for (const L of layers) {
        // Differential scale creates authentic optical camera dolly-in / dolly-out!
        const scale = 1.01 + smoothDolly * (0.04 + L.depth * 0.175);
        // Differential lateral expansion + 3D parallax
        const tx = L.ox * smoothDolly * 1.15 - camX * (L.depth - 0.35) * 28;
        const ty = L.oy * smoothDolly * 0.95 - camY * (L.depth - 0.35) * 20;

        L.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

        if (rackFocus) {
          const blurPx = Math.max(0, Math.abs(L.depth - focusPlane) * 4.4 - 0.55);
          L.el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        } else {
          // Subtle cinema depth-of-field softening on deepest room backplate during dolly push-in
          const bgBlur = L.depth < 0.2 ? smoothDolly * 1.65 : 0;
          L.el.style.filter = bgBlur > 0.1 ? `blur(${bgBlur.toFixed(2)}px)` : 'none';
        }
      }

      if (sheen) {
        const sx = 50 + camX * 32;
        const sy = 38 + camY * 26;
        sheen.style.setProperty('--sx', sx.toFixed(1) + '%');
        sheen.style.setProperty('--sy', sy.toFixed(1) + '%');
      }
      if (focalTag) {
        if (rackFocus) {
          focalTag.textContent = focusPlane < 0.45 ? 'FOCUS · BG ROOM' : (focusPlane < 0.78 ? 'FOCUS · MID STUDIO' : 'FOCUS · SUBJECT');
        } else {
          const mm = Math.round(35 + smoothDolly * 32);
          focalTag.textContent = `LENS · ${mm}mm${zoomBoost ? ' [CLOSE]' : ''}`;
        }
      }
      if (depthFill) {
        depthFill.style.width = `${Math.min(100, Math.max(6, smoothDolly * 82)).toFixed(1)}%`;
      }
    }
    requestAnimationFrame(animateDolly);
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  initGenerativeVoid();
  initVinylCrateCarousel();
  renderActiveStage();
  renderPosterShowcase();
  renderPosterStage();
  initLightbox();
  initMindVortexArt();
  initDollyPortraitArt();
})();
