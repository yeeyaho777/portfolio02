/* ==========================================================================
   CHO EUNJEONG // ROOT.N.BRANCH STUDIO — v3 ENGINE
   1. Book of Shapes Generative Void (Wavy Lines Converging + Hiding Squares)
      + 10-Fold Holographic Kaleidoscope (Poster Mode)
   2. AlignCanvas-Inspired 3D Vinyl Crate Ring Carousel (Mouse Flick · Drag · Hover Levitation)
   3. Contact Sheet Showcase + Production Details + Poster Proposal Deck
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

    // Real Optical Halftone Photo Kaleidoscope Source
    // Pre-converts uploaded image into a high-contrast graphic HALFTONE dot screen texture once on load!
    const kaleidImg = new Image();
    let halftoneTex = null;

    function buildHalftoneTexture(img) {
      const tw = 640;
      const th = Math.round(tw * (img.height / img.width));
      const sample = document.createElement('canvas');
      sample.width = tw;
      sample.height = th;
      const sctx = sample.getContext('2d', { willReadFrequently: true });
      sctx.drawImage(img, 0, 0, tw, th);
      const pixels = sctx.getImageData(0, 0, tw, th).data;

      const out = document.createElement('canvas');
      out.width = tw;
      out.height = th;
      const octx = out.getContext('2d');

      // Graphic printmaker halftone dot screen (angled 28° organic dot raster + crisp dark-toned contrast)
      const step = 6;
      for (let y = 0; y < th; y += step) {
        const rowShift = ((y / step) % 2) * (step * 0.5);
        for (let x = 0; x < tw; x += step) {
          const sx = Math.min(tw - 1, Math.floor(x + rowShift));
          const idx = (y * tw + sx) * 4;
          const a = pixels[idx + 3] / 255;
          if (a < 0.15) continue;
          const lum = (pixels[idx] * 0.299 + pixels[idx + 1] * 0.587 + pixels[idx + 2] * 0.114) / 255;
          // Boost contrast so dramatic light/shadow folds become crisp abstract halftone contours
          const c = Math.max(0, Math.min(1, (lum - 0.14) * 1.32));
          const rad = Math.pow(c, 0.85) * (step * 0.56);
          if (rad < 0.55) continue;
          octx.fillStyle = `rgba(242, 246, 250, ${(0.22 + c * 0.78) * a})`;
          octx.beginPath();
          octx.arc(x + rowShift, y, rad, 0, Math.PI * 2);
          octx.fill();
        }
      }
      return out;
    }

    kaleidImg.onload = () => { halftoneTex = buildHalftoneTexture(kaleidImg); };
    kaleidImg.src = 'assets/posters/kaleid_source.png';

    // Offscreen square buffer for complex 3-tier multi-angle optical mirror kaleidoscope
    const kSize = 800;
    const kBuf = document.createElement('canvas');
    kBuf.width = kSize;
    kBuf.height = kSize;
    const kctx = kBuf.getContext('2d');

    function drawMirrorRing(ctx2d, tex, cx, cy, R, segments, baseRot, imgAng1, imgAng2, panX, panY, zoom, alpha) {
      const slice = (Math.PI * 2) / segments;
      const wedgeHalf = slice * 0.5 + 0.014;
      const iw = tex.width * zoom;
      const ih = tex.height * zoom;

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(baseRot);

      // Clip entire tier to crisp geometric aperture
      ctx2d.beginPath();
      ctx2d.arc(0, 0, R, 0, Math.PI * 2);
      ctx2d.closePath();
      ctx2d.clip();

      for (let i = 0; i < segments; i++) {
        ctx2d.save();
        ctx2d.rotate(i * slice);

        // Narrow optical mirror wedge clip
        ctx2d.beginPath();
        ctx2d.moveTo(0, 0);
        ctx2d.arc(0, 0, R, -wedgeHalf, wedgeHalf);
        ctx2d.closePath();
        ctx2d.clip();

        // Alternate optical mirror flip
        if (i % 2 === 1) ctx2d.scale(1, -1);

        // Deeply zoomed Layer A (abstracted halftone folds — unrecognizable original!)
        ctx2d.save();
        ctx2d.translate(R * 0.28 + panX, panY);
        ctx2d.rotate(imgAng1);
        ctx2d.globalAlpha = alpha;
        ctx2d.drawImage(tex, -iw * 0.5, -ih * 0.5, iw, ih);
        ctx2d.restore();

        // Deeply zoomed counter-angled Layer B (sculptural prism interference)
        ctx2d.save();
        ctx2d.translate(R * 0.52 - panX * 0.7, -panY * 0.8);
        ctx2d.rotate(imgAng2);
        ctx2d.globalAlpha = alpha * 0.65;
        ctx2d.drawImage(tex, -iw * 0.58, -ih * 0.58, iw * 1.16, ih * 1.16);
        ctx2d.restore();

        // Fine crystalline mirror seam line
        ctx2d.beginPath();
        ctx2d.moveTo(0, 0);
        ctx2d.lineTo(R, 0);
        ctx2d.strokeStyle = 'rgba(236, 241, 246, 0.09)';
        ctx2d.lineWidth = 0.7;
        ctx2d.stroke();

        ctx2d.restore();
      }
      ctx2d.restore();
    }

    function drawKaleidoscope(t) {
      const cx = W * 0.5;
      const cy = H * 0.5;
      const drawSize = Math.min(Math.max(W, H) * 1.04, 1280);

      if (halftoneTex) {
        const half = kSize * 0.5;
        const R = half;
        kctx.clearRect(0, 0, kSize, kSize);

        // Mouse angle + scroll drive multi-harmonic mirror rotation & deep texture pan
        const a1 = t * 0.22 + (mx - 0.5) * 3.1 + scrollY * 0.0016;
        const a2 = -t * 0.17 + (my - 0.5) * 2.8 - scrollY * 0.0013 + 1.4;
        const pX = (mx - 0.5) * (R * 0.68) + Math.cos(t * 0.31) * (R * 0.22);
        const pY = (my - 0.5) * (R * 0.68) + Math.sin(t * 0.27) * (R * 0.22);

        // Tier 1: Outer 16-fold narrow mirror rosette (deep 2.6x zoom into halftone texture)
        drawMirrorRing(kctx, halftoneTex, half, half, R, 16,
          t * 0.06 + scrollY * 0.0004, a1, a2, pX, pY, 2.55, 0.92);

        // Tier 2: Mid 12-fold counter-rotating prism ring (3.1x zoom, intersecting angles!)
        kctx.save();
        kctx.globalCompositeOperation = 'screen';
        drawMirrorRing(kctx, halftoneTex, half, half, R * 0.64, 12,
          -t * 0.09 - scrollY * 0.0006 + (mx - 0.5) * 0.5, a2 * 1.15, -a1 * 0.9, -pY * 0.85, pX * 0.85, 3.1, 0.72);

        // Tier 3: Inner 8-fold diamond prism core (3.6x extreme macro halftone sculpture)
        drawMirrorRing(kctx, halftoneTex, half, half, R * 0.32, 8,
          t * 0.14 + (my - 0.5) * 0.8, -a1 * 1.35 + 0.7, a2 * 1.25, pX * 0.55, -pY * 0.55, 3.6, 0.82);
        kctx.restore();

        // Delicate concentric geometric facet rings marking the 3 optical mirror chambers
        kctx.save();
        kctx.strokeStyle = 'rgba(236, 241, 246, 0.12)';
        kctx.lineWidth = 0.8;
        [R * 0.32, R * 0.64, R * 0.94].forEach(rad => {
          kctx.beginPath();
          kctx.arc(half, half, rad, 0, Math.PI * 2);
          kctx.stroke();
        });
        kctx.restore();

        // Holographic silver-mint-sky-pink/lilac glaze ONLY onto halftone dots (source-atop)
        kctx.save();
        kctx.globalCompositeOperation = 'source-atop';
        const tintGrad = kctx.createLinearGradient(0, 0, kSize, kSize);
        tintGrad.addColorStop(0.0, 'rgba(236, 241, 246, 0.82)');
        tintGrad.addColorStop(0.32, 'rgba(167, 240, 196, 0.88)');
        tintGrad.addColorStop(0.65, 'rgba(166, 221, 248, 0.86)');
        tintGrad.addColorStop(1.0, 'rgba(223, 178, 242, 0.90)');
        kctx.fillStyle = tintGrad;
        kctx.fillRect(0, 0, kSize, kSize);

        // Smooth radial optical aperture vignette
        kctx.globalCompositeOperation = 'destination-in';
        const mask = kctx.createRadialGradient(half, half, R * 0.1, half, half, R * 0.98);
        mask.addColorStop(0.0, 'rgba(0,0,0,1)');
        mask.addColorStop(0.66, 'rgba(0,0,0,0.88)');
        mask.addColorStop(1.0, 'rgba(0,0,0,0)');
        kctx.fillStyle = mask;
        kctx.fillRect(0, 0, kSize, kSize);
        kctx.restore();

        // Composite onto obsidian void canvas
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(scrollY * 0.00035 + (mx - 0.5) * 0.14);
        ctx.globalAlpha = 0.48;
        ctx.drawImage(kBuf, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
        ctx.restore();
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

    let angle = 0;          // current rotation angle (radians)
    let vel = 0.0022;       // current angular velocity
    const baseSpeed = 0.0022;
    let targetAngle = null; // when snapping to a clicked work
    let isDragging = false;
    let dragStartX = 0;
    let dragMoved = false;
    let lastMouseX = null;
    let hoveredIdx = -1;

    function updateReadout(idx) {
      const w = ALL_WORKS[idx];
      if (!w || !readout) return;
      readout.innerHTML = `
        <small>${w.index} // ${esc(w.catLabel)} · ${esc(w.duration)}</small>
        <strong>${esc(w.titleKo)} <span style="color:var(--text-dim);font-weight:400;font-size:0.75em">— ${esc(w.titleEn)}</span></strong>
      `;
    }

    function syncSelectedClasses() {
      cards.forEach(c => c.classList.toggle('selected', c.dataset.workId === selectedWorkId));
      railBtns.forEach(b => b.classList.toggle('active', b.dataset.workId === selectedWorkId));
    }

    snapRingToIndex = (idx) => {
      // Compute shortest angular delta so card idx faces front (angle + idx*stepRad === 0 mod 2pi)
      const desired = -idx * stepRad;
      const diff = Math.atan2(Math.sin(desired - angle), Math.cos(desired - angle));
      targetAngle = angle + diff;
      vel = 0;
      updateReadout(idx);
      syncSelectedClasses();
    };

    // Mouse flick impulse ("휘리릭!") when sweeping across the 3D ring
    viewport.addEventListener('mousemove', e => {
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        dragStartX = e.clientX;
        if (Math.abs(dx) > 2) dragMoved = true;
        angle += dx * 0.0052;
        vel = dx * 0.0042;
        targetAngle = null;
        return;
      }
      if (lastMouseX !== null && hoveredIdx === -1) {
        const dx = e.clientX - lastMouseX;
        // Inject responsive kinetic spin when user flicks cursor across the ring
        if (Math.abs(dx) > 4) {
          vel += Math.max(-0.045, Math.min(0.045, dx * 0.00058));
          targetAngle = null;
        }
      }
      lastMouseX = e.clientX;
    }, { passive: true });

    viewport.addEventListener('mouseleave', () => {
      lastMouseX = null;
      hoveredIdx = -1;
      isDragging = false;
      viewport.classList.remove('dragging');
    });

    // Pointer Drag support (mouse & touch)
    viewport.addEventListener('pointerdown', e => {
      isDragging = true;
      dragStartX = e.clientX;
      dragMoved = false;
      targetAngle = null;
      viewport.classList.add('dragging');
    });
    window.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove('dragging');
    });

    // Horizontal trackpad / shift+wheel spin
    viewport.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        vel += Math.max(-0.035, Math.min(0.035, -d * 0.00025));
        targetAngle = null;
      }
    }, { passive: false });

    // Card hover levitation + click to inspect
    cards.forEach((card, idx) => {
      card.addEventListener('mouseenter', () => {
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
        selectWork(btn.dataset.workId, true);
        snapRingToIndex(idx);
      });
    });

    // 60fps 3D Vinyl Crate positioning loop
    function animateRing() {
      requestAnimationFrame(animateRing);
      if (activeMode !== 'video') return;

      if (targetAngle !== null) {
        const diff = targetAngle - angle;
        angle += diff * 0.1;
        if (Math.abs(diff) < 0.001) {
          angle = targetAngle;
          targetAngle = null;
        }
      } else if (!isDragging) {
        const targetVel = hoveredIdx !== -1 ? baseSpeed * 0.12 : baseSpeed;
        vel += (targetVel - vel) * (hoveredIdx !== -1 ? 0.12 : 0.035);
        angle += vel;
      }

      const vw = viewport.clientWidth || 1200;
      const rx = Math.min(430, vw * 0.34);
      const rz = Math.min(280, vw * 0.22);

      let frontIdx = 0;
      let maxZ = -Infinity;

      for (let i = 0; i < N; i++) {
        const a = angle + i * stepRad;
        const x = Math.sin(a) * rx;
        const z = Math.cos(a) * rz; // +rz is front, -rz is back
        const y = -Math.cos(a) * 16; // gentle elliptical tilt

        // Vinyl Crate angled orientation: tangent-tilted cards turning to face viewer in front
        const rotY = (a * 180) / Math.PI;
        const depthNorm = (z + rz) / (2 * rz); // 0 (back) .. 1 (front)
        const scale = 0.72 + depthNorm * 0.34;
        const opacity = 0.36 + depthNorm * 0.64;

        const card = cards[i];
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        card.style.zIndex = String(hoveredIdx === i ? 999 : Math.round(depthNorm * 100));
        card.style.opacity = String(hoveredIdx === i ? 1 : opacity.toFixed(3));

        if (z > maxZ) { maxZ = z; frontIdx = i; }
      }

      if (hoveredIdx === -1 && Math.abs(vel) > 0.006) {
        updateReadout(frontIdx);
      }
    }
    updateReadout(0);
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
            <span class="idx-chip">SELECTED // ${w.index} OF 08</span>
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
    const wm = document.getElementById('whisperMode');

    if (vh) vh.classList.toggle('active', mode === 'video');
    if (vd) vd.classList.toggle('active', mode === 'video');
    if (vp) vp.classList.toggle('active', mode === 'poster');
    if (wm) wm.innerHTML = mode === 'poster' ? 'MODE // <b>POSTER KALEIDOSCOPE</b>' : 'MODE // <b>VIDEO 3D RING</b>';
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
     INIT
     ======================================================================== */
  initGenerativeVoid();
  initVinylCrateCarousel();
  renderActiveStage();
  renderPosterShowcase();
  renderPosterStage();
  initLightbox();
})();
