/* ==========================================================================
   CHO EUNJEONG // ROOT&BRANCH STUDIO — INTERACTIVE ENGINE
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
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  };

  /* ========================================================================
     1. INTERACTIVE HOLOGRAPHIC GEOMETRIC SILHOUETTE CANVAS (HERO)
     ======================================================================== */
  function initHoloCanvas() {
    const canvas = document.getElementById('holoCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mx = 0.5, my = 0.48, tx = 0.5, ty = 0.48;
    let scrollFactor = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', e => {
      tx = e.clientX / Math.max(1, window.innerWidth);
      ty = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    window.addEventListener('scroll', () => {
      scrollFactor = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
    }, { passive: true });

    // Golden ratio icosahedron vertices & edges
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1,  phi, 0], [ 1,  phi, 0], [-1, -phi, 0], [ 1, -phi, 0],
      [0, -1,  phi], [0,  1,  phi], [0, -1, -phi], [0,  1, -phi],
      [ phi, 0, -1], [ phi, 0,  1], [-phi, 0, -1], [-phi, 0,  1]
    ].map(([x, y, z]) => {
      const l = Math.hypot(x, y, z);
      return [x / l, y / l, z / l];
    });

    const edges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i][0] - rawVerts[j][0],
          rawVerts[i][1] - rawVerts[j][1],
          rawVerts[i][2] - rawVerts[j][2]
        );
        if (d < 1.12) edges.push([i, j]);
      }
    }

    // Inner octahedron core
    const octVerts = [
      [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]
    ];
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];

    function rot3D([x, y, z], ax, ay, az) {
      // Rotate Y
      let x1 = x * Math.cos(ay) + z * Math.sin(ay);
      let z1 = -x * Math.sin(ay) + z * Math.cos(ay);
      // Rotate X
      let y2 = y * Math.cos(ax) - z1 * Math.sin(ax);
      let z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
      // Rotate Z
      let x3 = x1 * Math.cos(az) - y2 * Math.sin(az);
      let y3 = x1 * Math.sin(az) + y2 * Math.cos(az);
      return [x3, y3, z2];
    }

    function proj([x, y, z], cx, cy, scale) {
      const fov = 3.2;
      const p = fov / (fov + z);
      return [cx + x * scale * p, cy + y * scale * p, z, p];
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    function draw() {
      t += reducedMotion ? 0.001 : 0.008;
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;

      ctx.clearRect(0, 0, W, H);

      const cx = W * 0.5 + (mx - 0.5) * 48;
      const cy = H * 0.48 + (my - 0.5) * 34;
      const baseR = Math.min(W, H) * 0.27;

      // 1) DeepBook-inspired concentric radial tick arcs
      ctx.save();
      ctx.translate(W * 0.5, H * 0.5);
      for (let ring = 1; ring <= 4; ring++) {
        const rad = baseR * (0.85 + ring * 0.42);
        const ticks = 48 + ring * 18;
        for (let i = 0; i < ticks; i++) {
          const ang = (i / ticks) * Math.PI * 2 + t * (ring % 2 === 0 ? 0.06 : -0.04);
          const x1 = Math.cos(ang) * rad;
          const y1 = Math.sin(ang) * rad;
          const len = i % 6 === 0 ? 9 : 4;
          const x2 = Math.cos(ang) * (rad + len);
          const y2 = Math.sin(ang) * (rad + len);
          const pulse = Math.sin(ang * 3 - t * 2.2 + ring);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          if (pulse > 0.88) {
            ctx.strokeStyle = ring % 2 === 0 ? 'rgba(56, 242, 255, 0.72)' : 'rgba(168, 85, 247, 0.65)';
            ctx.lineWidth = 1.4;
          } else {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
            ctx.lineWidth = 1;
          }
          ctx.stroke();
        }
      }
      ctx.restore();

      // 2) Unbelievablycrap-inspired RGB-speckled dotted topographic wave floor
      const cols = Math.max(22, Math.floor(W / 38));
      const rows = 14;
      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1);
        const pyBase = H * (0.58 + v * 0.44);
        const spread = 0.55 + v * 0.95;
        for (let c = 0; c < cols; c++) {
          const u = (c / (cols - 1)) - 0.5;
          const px = W * 0.5 + u * W * spread + (mx - 0.5) * 30 * v;
          const wave = Math.sin(u * 9 + t * 1.4) * Math.cos(v * 6 - t * 0.9) * 16 * v;
          const py = pyBase + wave;
          const dist = Math.hypot(px - mx * W, py - my * H);
          const glow = Math.max(0, 1 - dist / 220);
          const alpha = 0.14 + v * 0.22 + glow * 0.55;
          const huePick = (c + r) % 7;
          if (glow > 0.25) {
            ctx.fillStyle = `rgba(56, 242, 255, ${alpha})`;
          } else if (huePick === 0) {
            ctx.fillStyle = `rgba(168, 85, 247, ${alpha * 0.9})`;
          } else if (huePick === 3) {
            ctx.fillStyle = `rgba(200, 245, 96, ${alpha * 0.65})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.55})`;
          }
          ctx.fillRect(px, py, 1.8 + glow * 1.5, 1.8 + glow * 1.5);
        }
      }

      // 3) Holographic Silhouette Halo + Horizontal Scanline Core
      const halo = ctx.createRadialGradient(cx, cy, baseR * 0.08, cx, cy, baseR * 1.35);
      halo.addColorStop(0, 'rgba(56, 242, 255, 0.22)');
      halo.addColorStop(0.38, 'rgba(168, 85, 247, 0.12)');
      halo.addColorStop(0.68, 'rgba(37, 99, 235, 0.06)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Horizontal halftone scanline silhouette disk
      ctx.save();
      const silR = baseR * 0.62;
      for (let sy = -silR; sy <= silR; sy += 5) {
        const halfW = Math.sqrt(Math.max(0, silR * silR - sy * sy));
        const shift = Math.sin(sy * 0.06 + t * 2.4) * 5;
        const norm = (sy + silR) / (silR * 2);
        ctx.strokeStyle = `rgba(56, 242, 255, ${0.06 + Math.sin(norm * Math.PI) * 0.12})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(cx - halfW + shift - 3, cy + sy);
        ctx.lineTo(cx + halfW + shift - 3, cy + sy);
        ctx.stroke();

        ctx.strokeStyle = `rgba(244, 114, 182, ${0.04 + Math.sin(norm * Math.PI) * 0.09})`;
        ctx.beginPath();
        ctx.moveTo(cx - halfW - shift + 3, cy + sy);
        ctx.lineTo(cx + halfW - shift + 3, cy + sy);
        ctx.stroke();
      }
      ctx.restore();

      // 4) Interactive 3D Chromatic-Aberrated Holographic Icosahedron
      const ax = (my - 0.5) * 1.3 + t * 0.38 + scrollFactor * 0.9;
      const ay = (mx - 0.5) * 1.8 + t * 0.55 + scrollFactor * 1.4;
      const az = t * 0.18;

      const channels = [
        { ox: -3.5, oy: 0, color: 'rgba(244, 114, 182, 0.42)', w: 1.1 },
        { ox: 3.5, oy: 0, color: 'rgba(56, 242, 255, 0.56)', w: 1.15 },
        { ox: 0, oy: 0, color: 'rgba(244, 246, 250, 0.72)', w: 1.2 }
      ];

      const projected = rawVerts.map(v => proj(rot3D(v, ax, ay, az), cx, cy, baseR));
      channels.forEach(ch => {
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = ch.w;
        ctx.beginPath();
        for (let i = 0; i < edges.length; i++) {
          const [a, b] = edges[i];
          const pa = projected[a], pb = projected[b];
          ctx.moveTo(pa[0] + ch.ox, pa[1] + ch.oy);
          ctx.lineTo(pb[0] + ch.ox, pb[1] + ch.oy);
        }
        ctx.stroke();
      });

      // Vertex registration pips
      projected.forEach(([px, py, pz]) => {
        const s = pz < 0 ? 3.5 : 2;
        ctx.fillStyle = pz < 0 ? '#38F2FF' : 'rgba(255,255,255,0.45)';
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
      });

      // Inner counter-rotating prism core
      const innerProj = octVerts.map(v => proj(rot3D(v, -ax * 1.3, -ay * 1.1, az * 2), cx, cy, baseR * 0.48));
      ctx.strokeStyle = 'rgba(200, 245, 96, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      octEdges.forEach(([a, b]) => {
        ctx.moveTo(innerProj[a][0], innerProj[a][1]);
        ctx.lineTo(innerProj[b][0], innerProj[b][1]);
      });
      ctx.stroke();

      // Tilted holographic orbital frame ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.2 + (mx - 0.5) * 0.5);
      ctx.scale(1, 0.34 + (my - 0.5) * 0.2);
      const ringGrad = ctx.createLinearGradient(-baseR * 1.25, 0, baseR * 1.25, 0);
      ringGrad.addColorStop(0, 'rgba(56, 242, 255, 0.08)');
      ringGrad.addColorStop(0.5, 'rgba(56, 242, 255, 0.72)');
      ringGrad.addColorStop(0.75, 'rgba(168, 85, 247, 0.65)');
      ringGrad.addColorStop(1, 'rgba(200, 245, 96, 0.12)');
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ========================================================================
     2. HUD TELEMETRY (CURSOR RADAR, SCROLL PROGRESS, KST CLOCK, SCRAMBLE)
     ======================================================================== */
  function initHUD() {
    const xEl = document.getElementById('hudX');
    const yEl = document.getElementById('hudY');
    const blip = document.getElementById('radarBlip');
    const scrollPct = document.getElementById('scrollPct');
    const scrollBar = document.getElementById('scrollBar');
    const clockEl = document.getElementById('kstClock');

    window.addEventListener('mousemove', e => {
      if (xEl) xEl.textContent = String(Math.round(e.clientX)).padStart(4, '0');
      if (yEl) yEl.textContent = String(Math.round(e.clientY)).padStart(4, '0');
      if (blip) {
        const px = Math.min(92, Math.max(8, (e.clientX / Math.max(1, window.innerWidth)) * 100));
        const py = Math.min(92, Math.max(8, (e.clientY / Math.max(1, window.innerHeight)) * 100));
        blip.style.left = px + '%';
        blip.style.top = py + '%';
      }
    }, { passive: true });

    const sectionIds = ['hero', 'featured', 'archive', 'contact'];
    const dockLinks = [...document.querySelectorAll('.dock-item[data-sec]')];
    const topLinks = [...document.querySelectorAll('.pill-link[data-sec]')];

    function updateScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
      if (scrollPct) scrollPct.textContent = String(pct).padStart(3, '0') + '%';
      if (scrollBar) scrollBar.style.width = pct + '%';

      let cur = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = id;
      }
      dockLinks.forEach(a => a.classList.toggle('active', a.dataset.sec === cur));
      topLinks.forEach(a => a.classList.toggle('active', a.dataset.sec === cur));
    }
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    updateScroll();

    function tickClock() {
      if (!clockEl) return;
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).format(now);
      clockEl.textContent = 'KST ' + fmt;
    }
    tickClock();
    setInterval(tickClock, 1000);

    // DeepBook-style scramble + numeric counter reveal on KPI tiles
    const chars = '+-><%=/[]^#0123456789';
    const kpiSection = document.getElementById('kpiMatrix');
    if (kpiSection && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          kpiSection.querySelectorAll('[data-scramble]').forEach(el => {
            const finalTxt = el.dataset.scramble;
            let iter = 0;
            const timer = setInterval(() => {
              el.textContent = finalTxt.split('').map((ch, idx) => {
                if (ch === ' ' || idx < iter) return ch;
                return chars[Math.floor(Math.random() * chars.length)];
              }).join('');
              iter += 0.65;
              if (iter >= finalTxt.length) {
                el.textContent = finalTxt;
                clearInterval(timer);
              }
            }, 26);
          });
          io.disconnect();
        });
      }, { threshold: 0.25 });
      io.observe(kpiSection);
    }
  }

  /* ========================================================================
     3. SPRITE CONTACT SHEET HELPER (ZERO-STRETCH PIXEL-EXACT POSITIONING)
     ======================================================================== */
  function buildVideoFrames(videoId, targetCount) {
    const m = SB_MANIFEST[videoId];
    if (!m) return [];
    const total = m.totalFrames;
    const count = Math.min(targetCount, total);
    const startF = total > count + 4 ? 1 : 0;
    const endF = total > count + 4 ? total - 2 : total - 1;
    const perSheet = 9; // YouTube L3 sheets are 3x3 (except last sheet rows may be < 3)
    const frames = [];

    for (let i = 0; i < count; i++) {
      const fIdx = count === 1
        ? startF
        : Math.round(startF + (endF - startF) * (i / (count - 1)));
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
        cap: `FRAME ${String(i + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')} · ${fmtTime(sec)}`
      });
    }
    return frames;
  }

  function buildLamboHDFrames() {
    const hs = FEATURED_FILM.hdSheet;
    return hs.frames.map((f, i) => {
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
        cap: `${String(i + 1).padStart(2, '0')} // ${f.cap}`
      };
    });
  }

  /* ========================================================================
     4. RENDER FEATURED CASE STUDY (LAMBORGHINI REVUELTO x RICHARD MILLE)
     ======================================================================== */
  const LIGHTBOX_DECKS = {};

  function renderFeatured() {
    const root = document.getElementById('featuredMount');
    if (!root) return;
    const f = FEATURED_FILM;
    const hdFrames = buildLamboHDFrames();
    LIGHTBOX_DECKS['lambo_sheet'] = {
      title: `${f.titleKo} — ${f.titleEn}`,
      videoId: f.id,
      url: f.url,
      items: hdFrames
    };
    LIGHTBOX_DECKS['lambo_hero'] = {
      title: `${f.titleKo} — HERO & PROCESS STILLS`,
      videoId: f.id,
      url: f.url,
      items: [
        ...f.heroStills.map(s => ({ type: 'img', src: s.src, tc: s.tc, sec: 0, cap: s.label })),
        ...f.process.concepts.map(c => ({ type: 'img', src: c.src, tc: c.tag, sec: 0, cap: `${c.title} — ${c.desc}` })),
        ...f.process.ideas.map(c => ({ type: 'img', src: c.src, tc: c.tag, sec: 0, cap: `${c.title} — ${c.desc}` })),
        ...f.process.transitions.map(t => ({ type: 'img', src: t.src, tc: t.tc, sec: 29, cap: `${t.title} — ${t.desc}` }))
      ]
    };

    const sheetHTML = hdFrames.map((fr, idx) => `
      <div class="sheet-cell"
           role="button" tabindex="0"
           style="background-image:url('${fr.file}');background-size:${fr.bgSize};background-position:${fr.bgPos};"
           data-deck="lambo_sheet" data-idx="${idx}"
           data-hover-target="lamboLiveTc"
           data-hover-text="TC ${esc(fr.tc)} // ${esc(fr.cap)}">
        <span class="sheet-cell__tc">${esc(fr.tc)}</span>
        <span class="sheet-cell__cap">${esc(fr.cap)}</span>
      </div>
    `).join('');

    const gradingHTML = f.colorGrading.map((g, gi) => `
      <article class="grading-card">
        <div class="ba-wrap" data-ba>
          <img src="${g.before}" alt="${esc(g.title)} 원본 렌더" loading="lazy">
          <div class="ba-after"><img src="${g.after}" alt="${esc(g.title)} 완성 영상 스틸" loading="lazy"></div>
          <div class="ba-divider"></div>
          <div class="ba-knob">◀▶</div>
          <span class="ba-tag ba-tag--l">RAW RENDER</span>
          <span class="ba-tag ba-tag--r">GRADED · ${g.tc}</span>
          <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="${esc(g.title)} 컬러 그레이딩 비교">
        </div>
        <div class="grading-info">
          <h4>0${gi + 1} // ${esc(g.title)}</h4>
          <p>${esc(g.note)}</p>
        </div>
      </article>
    `).join('');

    const p = f.process;
    const processHTML = `
      <div class="process-body">
        <div>
          <p class="process-row-title">01 // CONCEPT VISUALIZATION (VEHICLE × TIMEPIECE)</p>
          <div class="process-2col">
            ${p.concepts.map((c, i) => `
              <figure class="proc-card" style="margin:0">
                <img src="${c.src}" alt="${esc(c.title)}" loading="lazy" data-deck="lambo_hero" data-idx="${2 + i}">
                <figcaption class="proc-card__txt">
                  <small>${esc(c.tag)}</small>
                  <h5>${esc(c.title)}</h5>
                  <p>${esc(c.desc)}</p>
                </figcaption>
              </figure>
            `).join('')}
          </div>
        </div>

        <div>
          <p class="process-row-title">02 // IDEA NOTES · REFERENCE · EXPLODED 3D · CAMERA PATH</p>
          <div class="process-4col">
            ${p.ideas.map((c, i) => `
              <figure class="proc-card" style="margin:0">
                <img src="${c.src}" alt="${esc(c.title)}" loading="lazy" data-deck="lambo_hero" data-idx="${4 + i}">
                <figcaption class="proc-card__txt">
                  <small>${esc(c.tag)}</small>
                  <h5>${esc(c.title)}</h5>
                  <p>${esc(c.desc)}</p>
                </figcaption>
              </figure>
            `).join('')}
          </div>
        </div>

        <div>
          <p class="process-row-title">03 // MATCH-CUT TRANSITION &amp; AI SOUND DESIGN</p>
          <div class="process-3col" style="margin-bottom:14px">
            ${p.transitions.map((tr, i) => `
              <figure class="proc-card" style="margin:0">
                <img src="${tr.src}" alt="${esc(tr.title)}" loading="lazy" data-deck="lambo_hero" data-idx="${8 + i}">
                <figcaption class="proc-card__txt">
                  <small>TC ${esc(tr.tc)}</small>
                  <h5>${esc(tr.title)}</h5>
                  <p>${esc(tr.desc)}</p>
                </figcaption>
              </figure>
            `).join('')}
          </div>
          <div class="process-2col">
            ${p.sound.map(s => `
              <div class="proc-card">
                <div class="proc-card__txt">
                  <small>${esc(s.tool)} · ${esc(s.role)}</small>
                  <p style="margin-top:6px">${esc(s.desc)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    root.innerHTML = `
      <div class="featured-grid frame-box">
        <div class="featured-visuals">
          ${f.heroStills.map((s, i) => `
            <figure class="featured-still" data-deck="lambo_hero" data-idx="${i}">
              <img src="${s.src}" alt="${esc(s.label)}">
              <figcaption><span>${esc(s.label)}</span><span>TC ${esc(s.tc)}</span></figcaption>
            </figure>
          `).join('')}
        </div>
        <div class="featured-meta">
          <div>
            <div class="work-module__kicker" style="--work-accent:var(--holo-lime)">
              <span class="work-module__idx">${f.index}</span>
              <span>FLAGSHIP CONCEPT FILM · 3D &amp; AI BRAND COLLAB</span>
            </div>
            <h3>${esc(f.titleKo)}</h3>
            <p class="en-sub">${esc(f.titleEn)}</p>
            <p class="desc">${esc(f.summary)}</p>
          </div>
          <div class="spec-table">
            <div class="spec-cell"><small>DURATION</small><strong>${f.duration}</strong></div>
            <div class="spec-cell"><small>RESOLUTION</small><strong>${f.resolution} · ${f.fps}</strong></div>
            <div class="spec-cell"><small>STORYBOARD</small><strong>52 SHOTS / 24F HD SHEET</strong></div>
            <div class="spec-cell"><small>RELEASE</small><strong>${f.date}</strong></div>
          </div>
          <div class="tool-tags">${f.tools.map(t => `<span class="tool-tag">${esc(t)}</span>`).join('')}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn-frame btn-frame--primary" data-play-yt="${f.id}" data-play-title="${esc(f.titleKo)}" data-play-url="${f.url}">
              <span>WATCH FILM INLINE</span>
              <span class="btn-frame__arrow"><span>▶</span></span>
            </button>
            <a class="btn-frame" href="${f.url}" target="_blank" rel="noopener noreferrer">
              <span>YOUTUBE</span>
              <span class="btn-frame__arrow"><span>↗</span></span>
            </a>
          </div>
        </div>
      </div>

      <div class="tab-bar">
        <div class="tab-group" role="tablist">
          <button class="tab-btn active" data-tab="sheet" role="tab" aria-selected="true">CONTACT SHEET · 24F HD</button>
          <button class="tab-btn" data-tab="grading" role="tab" aria-selected="false">COLOR GRADING · BEFORE / AFTER</button>
          <button class="tab-btn" data-tab="process" role="tab" aria-selected="false">CONCEPT · 3D · SOUND REPORT</button>
        </div>
        <div class="tab-live-tc" id="lamboLiveTc">HOVER ANY FRAME TO INSPECT // 24 HD STILLS</div>
      </div>

      <div class="tab-panel active" data-panel="sheet">
        <div class="sheet-grid sheet-grid--4">${sheetHTML}</div>
      </div>
      <div class="tab-panel" data-panel="grading">
        <div class="grading-list">${gradingHTML}</div>
      </div>
      <div class="tab-panel" data-panel="process">
        ${processHTML}
      </div>
    `;

    // Wire Case Study Tabs
    const tabBtns = root.querySelectorAll('.tab-btn');
    const panels = root.querySelectorAll('.tab-panel');
    const liveTc = document.getElementById('lamboLiveTc');
    const tabHints = {
      sheet: 'HOVER ANY FRAME TO INSPECT // 24 HD STILLS',
      grading: 'DRAG SLIDERS LEFT / RIGHT // RAW vs GRADED',
      process: 'CLICK ANY VISUAL TO ZOOM // PRODUCTION REPORT'
    };
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.tab;
        tabBtns.forEach(b => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        panels.forEach(p => p.classList.toggle('active', p.dataset.panel === key));
        if (liveTc && tabHints[key]) liveTc.textContent = tabHints[key];
      });
    });

    // Wire Before/After Color Grading Sliders
    root.querySelectorAll('[data-ba]').forEach(wrap => {
      const range = wrap.querySelector('.ba-range');
      const after = wrap.querySelector('.ba-after');
      const div = wrap.querySelector('.ba-divider');
      const knob = wrap.querySelector('.ba-knob');
      const sync = val => {
        after.style.clipPath = `inset(0 0 0 ${val}%)`;
        div.style.left = val + '%';
        knob.style.left = val + '%';
      };
      range.addEventListener('input', () => sync(range.value));
      sync(50);
    });
  }

  /* ========================================================================
     5. RENDER CONTACT SHEET ARCHIVE (ALL 7 WORKS WITH DENSITY TOGGLE)
     ======================================================================== */
  function renderSheetCells(work, count) {
    const frames = buildVideoFrames(work.id, count);
    const deckKey = `work_${work.id}`;
    LIGHTBOX_DECKS[deckKey] = {
      title: `${work.index} // ${work.titleKo}`,
      videoId: work.id,
      url: work.url,
      items: frames
    };
    const cls = work.ratio === '9:16' ? 'sheet-cell sheet-cell--vertical' : 'sheet-cell';
    return frames.map((fr, idx) => `
      <div class="${cls}"
           role="button" tabindex="0"
           style="background-image:url('${fr.file}');background-size:${fr.bgSize};background-position:${fr.bgPos};"
           data-deck="${deckKey}" data-idx="${idx}"
           data-hover-target="readout_${work.id}"
           data-hover-text="TC ${fr.tc} · FRAME ${String(idx + 1).padStart(2, '0')} / ${String(frames.length).padStart(2, '0')} — 클릭하여 확대">
        <span class="sheet-cell__tc">${fr.tc}</span>
      </div>
    `).join('');
  }

  function renderArchive() {
    const stack = document.getElementById('archiveStack');
    if (!stack) return;

    stack.innerHTML = PORTFOLIO_WORKS.map(w => {
      const gridClass = w.gridCols === 6 ? 'sheet-grid sheet-grid--6' : 'sheet-grid sheet-grid--4';
      const totalAvail = SB_MANIFEST[w.id] ? SB_MANIFEST[w.id].totalFrames : w.defaultFrames;

      // Optional Poster + HD Key Stills for Cinematic Trailers
      let cinemaBlock = '';
      if (w.poster && w.keyStills) {
        const stillDeck = `stills_${w.id}`;
        LIGHTBOX_DECKS[stillDeck] = {
          title: `${w.titleKo} — POSTER & HD STILLS`,
          videoId: w.id,
          url: w.url,
          items: [
            { type: 'img', src: w.poster, tc: 'POSTER', sec: 0, cap: `${w.titleEn} — Official Poster` },
            ...w.keyStills.map((s, i) => ({ type: 'img', src: s.src, tc: `STILL 0${i + 1}`, sec: 0, cap: s.cap }))
          ]
        };
        cinemaBlock = `
          <div class="cinema-showcase">
            <div class="cinema-poster">
              <img src="${w.poster}" alt="${esc(w.posterAlt || w.titleKo)}" loading="lazy" data-deck="${stillDeck}" data-idx="0">
              <span>OFFICIAL KEY POSTER // CLICK TO ZOOM</span>
            </div>
            <div class="cinema-stills">
              ${w.keyStills.map((s, si) => `
                <figure class="cinema-still" data-deck="${stillDeck}" data-idx="${si + 1}">
                  <img src="${s.src}" alt="${esc(s.cap)}" loading="lazy">
                  <figcaption>${esc(s.cap)}</figcaption>
                </figure>
              `).join('')}
            </div>
          </div>
        `;
      }

      return `
        <article class="work-module frame-box" id="work-${w.id}" data-cat="${w.category}" style="--work-accent:${w.accent}">
          <header class="work-module__top">
            <div>
              <div class="work-module__kicker">
                <span class="work-module__idx">${w.index}</span>
                <span>${esc(w.badge)}</span>
                <span>·</span>
                <span>${w.duration}</span>
                <span>·</span>
                <span>${w.ratio}</span>
              </div>
              <h3 class="work-module__title">${esc(w.titleKo)}</h3>
              <p class="work-module__en">${esc(w.titleEn)}</p>
              <p class="work-module__desc">${esc(w.desc)}</p>
              <div class="tool-tags" style="margin-top:12px">
                ${w.tools.map(t => `<span class="tool-tag">${esc(t)}</span>`).join('')}
              </div>
            </div>
            <div class="work-module__actions">
              <div class="density-toggle" data-density="${w.id}">
                <button class="active" data-count="${w.defaultFrames}">${w.defaultFrames}F SHEET</button>
                <button data-count="${Math.min(w.fullFrames, totalAvail)}">DEEP ${Math.min(w.fullFrames, totalAvail)}F</button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn-frame" data-play-yt="${w.id}" data-play-title="${esc(w.titleKo)}" data-play-url="${w.url}">
                  <span>PLAY</span>
                  <span class="btn-frame__arrow"><span>▶</span></span>
                </button>
                <a class="btn-frame" href="${w.url}" target="_blank" rel="noopener noreferrer">
                  <span>YT</span>
                  <span class="btn-frame__arrow"><span>↗</span></span>
                </a>
              </div>
            </div>
          </header>

          ${cinemaBlock}

          <div class="${gridClass}" id="grid_${w.id}">
            ${renderSheetCells(w, w.defaultFrames)}
          </div>

          <footer class="work-module__foot">
            <span>CONTACT SHEET // ${totalAvail} SOURCE FRAMES INDEXED · NO PLAYBACK REQUIRED</span>
            <span class="live-readout" id="readout_${w.id}">HOVER FRAME TO SCRUB TIMECODE</span>
          </footer>
        </article>
      `;
    }).join('');

    // Wire density toggle buttons
    stack.querySelectorAll('[data-density]').forEach(group => {
      const id = group.dataset.density;
      const work = PORTFOLIO_WORKS.find(w => w.id === id);
      const grid = document.getElementById('grid_' + id);
      group.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const cnt = Number(btn.dataset.count);
          group.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
          grid.innerHTML = renderSheetCells(work, cnt);
        });
      });
    });

    // Wire Category Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const featuredSec = document.getElementById('featured');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        if (featuredSec) {
          featuredSec.style.display = (f === 'all' || f === 'brand') ? '' : 'none';
        }
        stack.querySelectorAll('.work-module').forEach(mod => {
          mod.classList.toggle('hidden', f !== 'all' && mod.dataset.cat !== f);
        });
      });
    });
  }

  /* ========================================================================
     6. TACTICAL LIGHTBOX (FRAME INSPECTOR + INLINE YOUTUBE PLAYER)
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

    let activeDeck = null;
    let activeIdx = 0;
    let videoMode = false;

    function renderStage() {
      if (!activeDeck) return;
      const item = activeDeck.items[activeIdx];
      lbTitle.textContent = activeDeck.title;
      lbExtLink.href = activeDeck.url;

      if (videoMode) {
        const startParam = item && item.sec ? `&start=${item.sec}` : '';
        lbStage.innerHTML = `
          <iframe class="lb-yt"
            src="https://www.youtube.com/embed/${activeDeck.videoId}?autoplay=1&rel=0${startParam}"
            title="${esc(activeDeck.title)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen></iframe>
        `;
        lbPlayBtn.textContent = 'FRAME VIEW';
        lbCap.textContent = `PLAYING INLINE // ${activeDeck.title}`;
        lbCount.textContent = 'YOUTUBE STREAM';
        lbPrev.style.display = 'none';
        lbNext.style.display = 'none';
        lbStrip.style.display = 'none';
        return;
      }

      lbPrev.style.display = activeDeck.items.length > 1 ? 'grid' : 'none';
      lbNext.style.display = activeDeck.items.length > 1 ? 'grid' : 'none';
      lbStrip.style.display = activeDeck.items.length > 1 ? 'flex' : 'none';
      lbPlayBtn.textContent = item.sec ? `▶ PLAY FROM ${item.tc}` : '▶ PLAY VIDEO';

      if (item.type === 'sprite') {
        const vCls = item.isShorts ? 'lb-sprite-frame lb-sprite-frame--vertical' : 'lb-sprite-frame';
        lbStage.innerHTML = `<div class="${vCls}" style="background-image:url('${item.file}');background-size:${item.bgSize};background-position:${item.bgPos};"></div>`;
      } else {
        lbStage.innerHTML = `<img class="lb-img" src="${item.src}" alt="${esc(item.cap)}">`;
      }

      lbCap.textContent = item.cap || '';
      lbCount.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(activeDeck.items.length).padStart(2, '0')} · ${item.tc || ''}`;

      lbStrip.innerHTML = activeDeck.items.map((it, i) =>
        `<button class="lb-strip__dot${i === activeIdx ? ' active' : ''}" data-jump="${i}">${esc(it.tc || String(i + 1).padStart(2, '0'))}</button>`
      ).join('');
      const activeDot = lbStrip.querySelector('.active');
      if (activeDot) activeDot.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    function openDeck(deckKey, idx) {
      const deck = LIGHTBOX_DECKS[deckKey];
      if (!deck) return;
      activeDeck = deck;
      activeIdx = (idx + deck.items.length) % deck.items.length;
      videoMode = false;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      renderStage();
    }

    function openDirectVideo(videoId, title, url) {
      activeDeck = {
        title,
        videoId,
        url,
        items: [{ type: 'video', sec: 0, tc: '00:00', cap: title }]
      };
      activeIdx = 0;
      videoMode = true;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      renderStage();
    }

    function close() {
      lb.classList.remove('open');
      lbStage.innerHTML = '';
      document.body.style.overflow = '';
      activeDeck = null;
      videoMode = false;
    }

    // Event delegation for contact sheet cells, stills, and inline play buttons
    document.addEventListener('click', e => {
      const playTrigger = e.target.closest('[data-play-yt]');
      if (playTrigger) {
        openDirectVideo(playTrigger.dataset.playYt, playTrigger.dataset.playTitle, playTrigger.dataset.playUrl);
        return;
      }
      const deckTrigger = e.target.closest('[data-deck]');
      if (deckTrigger) {
        openDeck(deckTrigger.dataset.deck, Number(deckTrigger.dataset.idx || 0));
        return;
      }
      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn && activeDeck) {
        activeIdx = Number(jumpBtn.dataset.jump);
        videoMode = false;
        renderStage();
      }
    });

    // Hover live timecode readout delegation
    document.addEventListener('mouseover', e => {
      const cell = e.target.closest('[data-hover-target]');
      if (!cell) return;
      const target = document.getElementById(cell.dataset.hoverTarget);
      if (target) target.textContent = cell.dataset.hoverText;
    });

    // Keyboard support for cells + lightbox
    document.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const focused = document.activeElement;
        if (focused && focused.dataset && focused.dataset.deck) {
          e.preventDefault();
          openDeck(focused.dataset.deck, Number(focused.dataset.idx || 0));
          return;
        }
      }
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (!videoMode && activeDeck && activeDeck.items.length > 1) {
        if (e.key === 'ArrowLeft') {
          activeIdx = (activeIdx - 1 + activeDeck.items.length) % activeDeck.items.length;
          renderStage();
        } else if (e.key === 'ArrowRight') {
          activeIdx = (activeIdx + 1) % activeDeck.items.length;
          renderStage();
        }
      }
    });

    lbPrev.addEventListener('click', () => {
      if (!activeDeck) return;
      activeIdx = (activeIdx - 1 + activeDeck.items.length) % activeDeck.items.length;
      renderStage();
    });
    lbNext.addEventListener('click', () => {
      if (!activeDeck) return;
      activeIdx = (activeIdx + 1) % activeDeck.items.length;
      renderStage();
    });
    lbPlayBtn.addEventListener('click', () => {
      if (!activeDeck) return;
      if (activeDeck.items[0].type === 'video') { close(); return; }
      videoMode = !videoMode;
      renderStage();
    });
    lbClose.addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  renderFeatured();
  renderArchive();
  initLightbox();
  initHUD();
  initHoloCanvas();
})();
