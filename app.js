/* ==========================================================================
   CHO EUNJEONG // ROOT & BRANCH STUDIO — v2 INTERACTIVE ENGINE
   Liquid-Pearl Hologram Canvas · Panel Selector · Contact Sheets · Story Details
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
     1. TOAST NOTIFICATION & EMAIL COPY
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

  function initSocialCopy() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-copy-email]');
      if (!btn) return;
      const email = btn.dataset.copyEmail;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast('이메일 주소가 복사되었습니다 · ' + email);
        }).catch(() => {});
      } else {
        showToast(email);
      }
    });
  }

  /* ========================================================================
     2. 3D GEOMETRIC HOLOGRAPHIC HERO CANVAS
        v1 Geometric Sculpture × Notefolio Silver / Mint / Sky / Pink-Lilac Palette
     ======================================================================== */
  function initPearlHoloCanvas() {
    const canvas = document.getElementById('holoCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const coordEl = document.getElementById('heroCoords');
    let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mx = 0.5, my = 0.48, tx = 0.5, ty = 0.48;
    let scrollFactor = 0;

    function resize() {
      const r = canvas.parentElement.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', e => {
      tx = e.clientX / Math.max(1, window.innerWidth);
      ty = e.clientY / Math.max(1, window.innerHeight);
      if (coordEl) {
        coordEl.textContent = `PRISM ANGLE · ${String(Math.round(tx * 180)).padStart(3, '0')}° / ${String(Math.round(ty * 90)).padStart(2, '0')}°`;
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      scrollFactor = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
    }, { passive: true });

    // Golden ratio icosahedron vertices & edges (from v1 geometric structure)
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

    // Inner octahedron prism core
    const octVerts = [
      [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]
    ];
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];

    function rot3D([x, y, z], ax, ay, az) {
      let x1 = x * Math.cos(ay) + z * Math.sin(ay);
      let z1 = -x * Math.sin(ay) + z * Math.cos(ay);
      let y2 = y * Math.cos(ax) - z1 * Math.sin(ax);
      let z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
      let x3 = x1 * Math.cos(az) - y2 * Math.sin(az);
      let y3 = x1 * Math.sin(az) + y2 * Math.cos(az);
      return [x3, y3, z2];
    }

    function proj([x, y, z], cx, cy, scale) {
      const fov = 3.2;
      const p = fov / (fov + z);
      return [cx + x * scale * p, cy + y * scale * p, z, p];
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    function frame() {
      t += reduced ? 0.001 : 0.007;
      mx += (tx - mx) * 0.065;
      my += (ty - my) * 0.065;

      ctx.clearRect(0, 0, W, H);

      const cx = W * 0.5 + (mx - 0.5) * 48;
      const cy = H * 0.48 + (my - 0.5) * 34;
      const baseR = Math.min(W, H) * 0.28;

      // 1) Concentric radial calibration tick arcs (Silver base + soft Mint / Sky / Pink-Lilac pulse)
      ctx.save();
      ctx.translate(W * 0.5, H * 0.5);
      for (let ring = 1; ring <= 4; ring++) {
        const rad = baseR * (0.88 + ring * 0.42);
        const ticks = 54 + ring * 18;
        for (let i = 0; i < ticks; i++) {
          const ang = (i / ticks) * Math.PI * 2 + t * (ring % 2 === 0 ? 0.05 : -0.035);
          const x1 = Math.cos(ang) * rad;
          const y1 = Math.sin(ang) * rad;
          const len = i % 6 === 0 ? 9 : 4;
          const x2 = Math.cos(ang) * (rad + len);
          const y2 = Math.sin(ang) * (rad + len);
          const pulse = Math.sin(ang * 3 - t * 1.9 + ring * 1.1);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          if (pulse > 0.84) {
            if (ring === 1 || ring === 3) ctx.strokeStyle = 'rgba(167, 240, 196, 0.58)'; // soft mint
            else if (ring === 2) ctx.strokeStyle = 'rgba(166, 221, 248, 0.56)';          // soft sky
            else ctx.strokeStyle = 'rgba(223, 178, 242, 0.56)';                           // soft pink-lilac
            ctx.lineWidth = 1.35;
          } else {
            ctx.strokeStyle = 'rgba(232, 238, 245, 0.1)';
            ctx.lineWidth = 1;
          }
          ctx.stroke();
        }
      }
      ctx.restore();

      // 2) Dotted topographic wave floor (Silver dust + subtle Mint / Sky / Lilac cursor glow)
      const cols = Math.max(24, Math.floor(W / 38));
      const rows = 13;
      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1);
        const pyBase = H * (0.58 + v * 0.44);
        const spread = 0.55 + v * 0.95;
        for (let c = 0; c < cols; c++) {
          const u = (c / (cols - 1)) - 0.5;
          const px = W * 0.5 + u * W * spread + (mx - 0.5) * 28 * v;
          const wave = Math.sin(u * 8.5 + t * 1.2) * Math.cos(v * 5.5 - t * 0.8) * 15 * v;
          const py = pyBase + wave;
          const dist = Math.hypot(px - mx * W, py - my * H);
          const glow = Math.max(0, 1 - dist / 240);
          const alpha = 0.11 + v * 0.18 + glow * 0.46;
          const pick = (c + r) % 9;
          if (glow > 0.35) {
            ctx.fillStyle = `rgba(167, 240, 196, ${alpha})`; // mint near cursor
          } else if (glow > 0.15) {
            ctx.fillStyle = `rgba(166, 221, 248, ${alpha})`; // sky halo
          } else if (pick === 0) {
            ctx.fillStyle = `rgba(223, 178, 242, ${alpha * 0.85})`; // soft pink-lilac speckle
          } else if (pick === 4) {
            ctx.fillStyle = `rgba(167, 240, 196, ${alpha * 0.7})`;  // soft mint speckle
          } else {
            ctx.fillStyle = `rgba(232, 238, 245, ${alpha * 0.5})`;  // silver
          }
          ctx.fillRect(px, py, 1.7 + glow * 1.3, 1.7 + glow * 1.3);
        }
      }

      // 3) Soft Notefolio-toned Holographic Glass Aura behind the 3D Sculpture
      const halo = ctx.createRadialGradient(cx + baseR * 0.18, cy - baseR * 0.12, baseR * 0.06, cx, cy, baseR * 1.48);
      halo.addColorStop(0, 'rgba(167, 240, 196, 0.16)');   // soft mint core
      halo.addColorStop(0.32, 'rgba(166, 221, 248, 0.10)'); // soft sky
      halo.addColorStop(0.62, 'rgba(223, 178, 242, 0.08)'); // soft pink-lavender
      halo.addColorStop(1, 'rgba(7, 9, 9, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // 4) Horizontal Halftone Silhouette Disk (Soft Mint × Pink-Lilac iridescent sheen)
      ctx.save();
      const silR = baseR * 0.62;
      for (let sy = -silR; sy <= silR; sy += 5.5) {
        const halfW = Math.sqrt(Math.max(0, silR * silR - sy * sy));
        const shift = Math.sin(sy * 0.055 + t * 2.0) * 4.5;
        const norm = (sy + silR) / (silR * 2);
        const fade = Math.sin(norm * Math.PI);

        ctx.strokeStyle = `rgba(167, 240, 196, ${0.035 + fade * 0.085})`; // mint sheen
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - halfW + shift - 2.5, cy + sy);
        ctx.lineTo(cx + halfW + shift - 2.5, cy + sy);
        ctx.stroke();

        ctx.strokeStyle = `rgba(223, 178, 242, ${0.03 + fade * 0.075})`; // pink-lilac sheen
        ctx.beginPath();
        ctx.moveTo(cx - halfW - shift + 2.5, cy + sy);
        ctx.lineTo(cx + halfW - shift + 2.5, cy + sy);
        ctx.stroke();
      }
      ctx.restore();

      // 5) Interactive 3D Holographic Icosahedron (Silver + Mint/Sky/Pink-Lilac refraction)
      const ax = (my - 0.5) * 1.35 + t * 0.36 + scrollFactor * 0.85;
      const ay = (mx - 0.5) * 1.85 + t * 0.52 + scrollFactor * 1.3;
      const az = t * 0.16;

      const projected = rawVerts.map(v => proj(rot3D(v, ax, ay, az), cx, cy, baseR));

      // Subtle holographic foil gradient across the 3D wireframe
      const wireGrad = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR);
      wireGrad.addColorStop(0, 'rgba(236, 239, 244, 0.78)');   // silver
      wireGrad.addColorStop(0.35, 'rgba(167, 240, 196, 0.76)'); // soft mint
      wireGrad.addColorStop(0.68, 'rgba(166, 221, 248, 0.76)'); // soft sky
      wireGrad.addColorStop(1, 'rgba(223, 178, 242, 0.78)');    // soft pink-lavender

      const layers = [
        { ox: -2.6, oy: 0.6, stroke: 'rgba(223, 178, 242, 0.34)', w: 1.0 }, // soft pink-lilac refraction
        { ox: 2.6, oy: -0.6, stroke: 'rgba(167, 240, 196, 0.38)', w: 1.0 }, // soft mint refraction
        { ox: 0, oy: 0, stroke: wireGrad, w: 1.3 }                          // main iridescent silver wire
      ];

      layers.forEach(ch => {
        ctx.strokeStyle = ch.stroke;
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

      // Vertex registration pips (Silver & Soft Mint)
      projected.forEach(([px, py, pz], idx) => {
        const s = pz < 0 ? 3.8 : 2.2;
        if (pz < 0) {
          ctx.fillStyle = idx % 3 === 0 ? '#A7F0C4' : (idx % 3 === 1 ? '#ECEFF4' : '#DFB2F2');
        } else {
          ctx.fillStyle = 'rgba(232, 238, 245, 0.38)';
        }
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
      });

      // 6) Inner counter-rotating Octahedron Prism Core (Soft Sky-Mint glow)
      const innerProj = octVerts.map(v => proj(rot3D(v, -ax * 1.28, -ay * 1.12, az * 1.8), cx, cy, baseR * 0.48));
      const coreGrad = ctx.createLinearGradient(cx - baseR * 0.5, cy - baseR * 0.5, cx + baseR * 0.5, cy + baseR * 0.5);
      coreGrad.addColorStop(0, 'rgba(167, 240, 196, 0.72)');
      coreGrad.addColorStop(0.5, 'rgba(236, 239, 244, 0.65)');
      coreGrad.addColorStop(1, 'rgba(166, 221, 248, 0.72)');
      ctx.strokeStyle = coreGrad;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      octEdges.forEach(([a, b]) => {
        ctx.moveTo(innerProj[a][0], innerProj[a][1]);
        ctx.lineTo(innerProj[b][0], innerProj[b][1]);
      });
      ctx.stroke();

      // 7) Tilted Holographic Orbital Ring (Notefolio Glass Ribbon Colors: Silver → Mint → Sky → Pink-Lilac)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.18 + (mx - 0.5) * 0.48);
      ctx.scale(1, 0.34 + (my - 0.5) * 0.2);
      const ringGrad = ctx.createLinearGradient(-baseR * 1.28, 0, baseR * 1.28, 0);
      ringGrad.addColorStop(0, 'rgba(236, 239, 244, 0.12)');
      ringGrad.addColorStop(0.28, 'rgba(167, 240, 196, 0.72)');
      ringGrad.addColorStop(0.56, 'rgba(166, 221, 248, 0.68)');
      ringGrad.addColorStop(0.82, 'rgba(223, 178, 242, 0.72)');
      ringGrad.addColorStop(1, 'rgba(236, 239, 244, 0.14)');
      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ========================================================================
     3. CONTACT SHEET FRAME BUILDER (TRIMMED OUTRO + ZERO STRETCH)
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
        cap: `${work.titleKo} · ${fmtTime(sec)} (${i + 1}/${count})`
      });
    }
    return frames;
  }

  /* ========================================================================
     4. PANEL SELECTOR & ACTIVE WORK STAGE STATE
     ======================================================================== */
  let selectedWorkId = ALL_WORKS[0].id;
  let currentFilter = 'all';
  let detailsOpen = false;
  let densityDeep = false;
  const LIGHTBOX_DECKS = {};

  function renderPanelGrid() {
    const grid = document.getElementById('panelGrid');
    if (!grid) return;

    grid.innerHTML = ALL_WORKS.map(w => {
      const isSelected = w.id === selectedWorkId;
      const isHidden = currentFilter !== 'all' && w.category !== currentFilter;
      return `
        <button class="work-panel${isSelected ? ' selected' : ''}${isHidden ? ' hidden' : ''}"
                data-select-work="${w.id}"
                aria-pressed="${isSelected}">
          <div class="work-panel__thumb">
            <img src="${w.thumb}" alt="${esc(w.titleKo)}" loading="lazy">
            <div class="work-panel__badges">
              <span class="mini-pill mini-pill--idx">${w.index}</span>
              <span class="mini-pill">${esc(w.duration)}</span>
            </div>
          </div>
          <div class="work-panel__body">
            <span class="work-panel__cat">${esc(w.catLabel)}</span>
            <h3 class="work-panel__title">${esc(w.titleKo)}</h3>
            <p class="work-panel__en">${esc(w.titleEn)}</p>
            <div class="work-panel__foot">
              <span>${w.ratio} · CONTACT SHEET</span>
              <span>${isSelected ? '열람 중 ●' : '선택 보기 →'}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');
  }

  function renderDetailsDrawerContent(w) {
    // 1. Common Creator Focus Points
    const pointsHTML = (w.storyPoints || []).map(pt => `
      <article class="story-card">
        <span class="story-card__tag">${esc(pt.label)}</span>
        <h4>${esc(pt.title)}</h4>
        <p>${esc(pt.body)}</p>
      </article>
    `).join('');

    let extraHTML = '';

    // 2. Lamborghini Special: Color Grading Sliders + Concept/Process Report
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
        <p class="sub-heading">COLOR GRADING · 원본 렌더 vs 완성 영상 비교 (슬라이더를 좌우로 드래그해 보세요)</p>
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
              <div class="grading-card__txt">
                <h5>0${gi + 1}. ${esc(g.title)}</h5>
                <p>${esc(g.note)}</p>
              </div>
            </article>
          `).join('')}
        </div>

        <p class="sub-heading">CONCEPT &amp; EXPLODED 3D ARCHITECTURE</p>
        <div class="media-grid-2" style="margin-bottom:18px">
          ${w.process.concepts.map((c, i) => `
            <figure class="media-card">
              <img src="${c.src}" alt="${esc(c.title)}" loading="lazy" data-deck="${deckKey}" data-idx="${i}">
              <figcaption><small>${esc(c.tag)}</small><h5>${esc(c.title)}</h5><p>${esc(c.desc)}</p></figcaption>
            </figure>
          `).join('')}
        </div>
        <div class="media-grid-4" style="margin-bottom:18px">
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

    // 3. Perseus Special: Sound Quality Comparison Engineering Report + HD Key Stills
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
            <div class="score-card__num" style="color:var(--text-dim)">${sr.aiScore}<span style="font-size:18px;font-weight:400"> / 100</span></div>
            <p>평면 모노 · 강약 변화 부족 · 이질적 효과음</p>
          </div>
          <div class="score-card score-card--highlight">
            <small>페르세우스 직접 제작본 (74.6초)</small>
            <div class="score-card__num holo-pearl">${sr.customScore}<span style="font-size:18px;font-weight:400"> / 100</span></div>
            <p>AI 원본 대비 +26점 향상 · 공간감·강약 대폭 개선</p>
          </div>
          <div class="score-card">
            <small>리미터(-1.5dB) 마스터링 최적화 시</small>
            <div class="score-card__num" style="color:var(--pearl-mint)">${sr.optimizedScore}<span style="font-size:18px;font-weight:400"> / 100</span></div>
            <p>시네마틱 완성 기준(70점+) 상회 잠재력</p>
          </div>
        </div>

        <div class="sound-metrics">
          ${sr.metrics.map(mt => `
            <div class="metric-row">
              <div class="metric-row__top">
                <strong>${esc(mt.name)}</strong>
                <span>만점 ${mt.max}점</span>
              </div>
              <div class="bar-pair">
                <div class="bar-line">
                  <span>AI 원본</span>
                  <div class="bar-track"><div class="bar-fill--ai" style="width:${Math.round((mt.ai / mt.max) * 100)}%"></div></div>
                  <span style="text-align:right">${mt.ai}점 · ${esc(mt.aiVal)}</span>
                </div>
                <div class="bar-line">
                  <span style="color:var(--pearl-white)">제작본</span>
                  <div class="bar-track"><div class="bar-fill--custom" style="width:${Math.round((mt.custom / mt.max) * 100)}%"></div></div>
                  <span style="text-align:right;color:var(--pearl-ice)">${mt.custom}점 · ${esc(mt.customVal)}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <p class="sub-heading">DYNAMIC NARRATIVE ARC · 74.6초 사운드 기승전결 곡선</p>
        <div class="arc-grid">
          ${sr.arc.map(a => `
            <div class="arc-step">
              <small>${esc(a.time)}s</small>
              <h5>${esc(a.phase)}</h5>
              <p>${esc(a.desc)}</p>
            </div>
          `).join('')}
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

    // 4. Clytemnestra Special: Key Stills + Original English/Korean Lyrics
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
          ${w.lyrics.map(ly => `
            <div class="lyric-card">
              <small>${esc(ly.section)}</small>
              <p class="en">${esc(ly.en)}</p>
              <p class="ko">${esc(ly.ko)}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="details-header">
        <div>
          <h3>제작 이야기 · Production Notes</h3>
          <p>${esc(w.titleKo)} 작업에서 특히 공들인 연출·편집·사운드 포인트를 정리했습니다.</p>
        </div>
        <button class="stage-nav-btn" id="closeDetailsBtn">상세 접기 ↑</button>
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
    const frameCount = isHD ? 24 : (densityDeep ? w.fullFrames : w.defaultFrames);
    const frames = buildWorkFrames(w, frameCount);
    const deckKey = `stage_${w.id}`;
    LIGHTBOX_DECKS[deckKey] = {
      title: `${w.index} · ${w.titleKo}`,
      videoId: w.id,
      url: w.url,
      items: frames
    };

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
      ? `<span class="sheet-live" id="stageLiveTc">${frames.length}F HD STORYBOARD · 엔딩 텍스트 모션 포함 · 프레임에 마우스를 올려 보세요</span>`
      : `
        <span class="sheet-live" id="stageLiveTc">프레임 클릭 시 확대 &amp; 해당 구간부터 재생</span>
        <div class="density-pills" role="group" aria-label="프레임 밀도">
          <button class="${!densityDeep ? 'active' : ''}" data-set-density="normal">${w.defaultFrames}F 기본</button>
          <button class="${densityDeep ? 'active' : ''}" data-set-density="deep">${w.fullFrames}F 상세</button>
        </div>
      `;

    mount.innerHTML = `
      <div class="stage-shell">
        <div class="stage-topbar">
          <div class="stage-crumb">
            <span class="idx-chip">${w.index} / 08</span>
            <span>${esc(w.catLabel)}</span>
            <span>·</span>
            <span>${esc(w.specs)}</span>
          </div>
          <div class="stage-nav">
            <button class="stage-nav-btn" id="prevWorkBtn">← 이전 작품</button>
            <button class="stage-nav-btn" id="nextWorkBtn">다음 작품 →</button>
          </div>
        </div>

        <div class="stage-hero">
          <div>
            <h2 class="stage-title">${esc(w.titleKo)}</h2>
            <p class="stage-en">${esc(w.titleEn)}</p>
            <p class="stage-summary">${esc(w.summary)}</p>
            <div class="stage-specs">
              <span class="spec-chip">러닝타임 ${esc(w.duration)}</span>
              <span class="spec-chip">화면비 ${esc(w.ratio)}</span>
              ${w.tools.map(t => `<span class="spec-chip">${esc(t)}</span>`).join('')}
            </div>
            <div class="stage-actions">
              <button class="pill-btn pill-btn--mint" id="toggleDetailsBtn" aria-expanded="${detailsOpen}">
                <span>${detailsOpen ? '제작 이야기 접기 ↑' : '제작 이야기 · 상세 보기 ↗'}</span>
                <span class="mono-sub">/ DETAILS</span>
              </button>
              <button class="pill-btn pill-btn--glass" data-play-yt="${w.id}" data-play-title="${esc(w.titleKo)}" data-play-url="${w.url}">
                <span>영상 재생 ▶</span>
              </button>
              <a class="pill-btn pill-btn--glass" href="${w.url}" target="_blank" rel="noopener noreferrer">
                <span>YouTube ↗</span>
              </a>
              ${w.shortsUrl ? `
                <a class="pill-btn pill-btn--glass" href="${w.shortsUrl}" target="_blank" rel="noopener noreferrer">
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
              <span>프레임 컨택트 시트</span>
              <small>${frames.length} FRAMES · 재생 없이 한눈에 전체 흐름 확인</small>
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

    // Wire Prev / Next Work
    document.getElementById('prevWorkBtn').addEventListener('click', () => {
      const nextIdx = (wIdx - 1 + ALL_WORKS.length) % ALL_WORKS.length;
      selectWork(ALL_WORKS[nextIdx].id, false);
    });
    document.getElementById('nextWorkBtn').addEventListener('click', () => {
      const nextIdx = (wIdx + 1) % ALL_WORKS.length;
      selectWork(ALL_WORKS[nextIdx].id, false);
    });

    // Wire Toggle Details Pill Button
    const toggleBtn = document.getElementById('toggleDetailsBtn');
    const drawer = document.getElementById('detailsDrawer');
    toggleBtn.addEventListener('click', () => {
      detailsOpen = !detailsOpen;
      drawer.classList.toggle('open', detailsOpen);
      toggleBtn.setAttribute('aria-expanded', String(detailsOpen));
      toggleBtn.querySelector('span:first-child').textContent = detailsOpen ? '제작 이야기 접기 ↑' : '제작 이야기 · 상세 보기 ↗';
      if (detailsOpen) {
        setTimeout(() => drawer.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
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

    // Wire Density Pills
    mount.querySelectorAll('[data-set-density]').forEach(btn => {
      btn.addEventListener('click', () => {
        densityDeep = btn.dataset.setDensity === 'deep';
        renderActiveStage();
      });
    });

    // Wire Before/After Sliders if present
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
    renderPanelGrid();
    renderActiveStage();
    if (shouldScroll) {
      const sec = document.getElementById('workStage');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function initSelectors() {
    document.addEventListener('click', e => {
      const card = e.target.closest('[data-select-work]');
      if (card) {
        selectWork(card.dataset.selectWork, true);
        return;
      }
      const fBtn = e.target.closest('[data-filter]');
      if (fBtn) {
        currentFilter = fBtn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === fBtn));
        renderPanelGrid();
        // If current selected work is hidden by filter, select first matching work
        const visible = ALL_WORKS.filter(w => currentFilter === 'all' || w.category === currentFilter);
        if (visible.length && !visible.some(w => w.id === selectedWorkId)) {
          selectWork(visible[0].id, false);
        }
      }
    });

    document.addEventListener('mouseover', e => {
      const cell = e.target.closest('[data-hover-tc]');
      if (!cell) return;
      const live = document.getElementById('stageLiveTc');
      if (live) live.textContent = cell.dataset.hoverTc;
    });
  }

  /* ========================================================================
     5. LIGHTBOX (ZOOMED FRAME + INLINE TIMESTAMP YOUTUBE PLAYER)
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
      const hasVideo = Boolean(activeDeck.videoId);
      lbPlayBtn.style.display = hasVideo ? '' : 'none';
      lbExtLink.style.display = activeDeck.url ? '' : 'none';
      if (activeDeck.url) lbExtLink.href = activeDeck.url;

      if (videoMode) {
        const startParam = item && item.sec ? `&start=${item.sec}` : '';
        lbStage.innerHTML = `
          <iframe class="lb-yt"
            src="https://www.youtube.com/embed/${activeDeck.videoId}?autoplay=1&rel=0${startParam}"
            title="${esc(activeDeck.title)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen></iframe>
        `;
        lbPlayBtn.textContent = '프레임 보기';
        lbCap.textContent = activeDeck.title;
        lbCount.textContent = 'YOUTUBE PLAY';
        lbPrev.style.display = 'none';
        lbNext.style.display = 'none';
        lbStrip.style.display = 'none';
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
      activeDeck = deck;
      activeIdx = (idx + deck.items.length) % deck.items.length;
      videoMode = false;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      renderStage();
    }

    function openDirectVideo(videoId, title, url) {
      activeDeck = { title, videoId, url, items: [{ type: 'video', sec: 0, tc: '00:00', cap: title }] };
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
      videoMode = !videoMode;
      renderStage();
    });
    lbClose.addEventListener('click', close);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
  }

  /* ========================================================================
     6. TOP-LEVEL MODE SWITCHER (VIDEO vs POSTER) + POSTER DESIGN & KALEIDOSCOPE
     ======================================================================== */
  let activeMode = 'video';
  let selectedPosterId = POSTER_WORKS[0].id;
  let activeSlideIdx = 0;
  let showAllSlides = false;
  let kaleidResizeFn = null;

  function setPortfolioMode(mode, scrollTargetId) {
    activeMode = mode;
    document.querySelectorAll('.mode-tab[data-switch-mode]').forEach(btn => {
      const on = btn.dataset.switchMode === mode;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    const vView = document.getElementById('viewVideo');
    const pView = document.getElementById('viewPoster');
    if (vView) vView.classList.toggle('active', mode === 'video');
    if (pView) pView.classList.toggle('active', mode === 'poster');

    if (mode === 'poster' && kaleidResizeFn) {
      requestAnimationFrame(() => kaleidResizeFn());
    }
    if (scrollTargetId) {
      const el = document.getElementById(scrollTargetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderPosterShowcase() {
    const grid = document.getElementById('posterShowcase');
    if (!grid) return;

    // Register full-size poster deck in lightbox
    LIGHTBOX_DECKS['posters_full'] = {
      title: '포스터 디자인 원본 보기',
      videoId: null,
      url: null,
      items: POSTER_WORKS.map(p => ({
        type: 'img',
        src: p.image,
        tc: `${p.index} · ${p.catLabel}`,
        sec: 0,
        cap: `${p.titleKo} (${p.titleEn}) — ${p.tagline}`
      }))
    };

    grid.innerHTML = POSTER_WORKS.map((p, idx) => {
      const isSelected = p.id === selectedPosterId;
      return `
        <article class="poster-card${isSelected ? ' selected' : ''}">
          <div class="poster-card__frame" data-deck="posters_full" data-idx="${idx}" title="클릭하여 원본 크기로 보기">
            <img src="${p.image}" alt="${esc(p.titleKo)} 포스터">
          </div>
          <div class="poster-card__top">
            <span class="mini-pill${isSelected ? ' mini-pill--idx' : ''}">${p.index}</span>
            <span class="poster-card__cat">${esc(p.catLabel)}</span>
          </div>
          <h3>${esc(p.titleKo)}</h3>
          <p class="poster-card__tag">${esc(p.tagline)}</p>
          <p class="poster-card__desc">${esc(p.summary)}</p>
          <div class="poster-card__tools">
            ${p.tools.map(t => `<span class="spec-chip">${esc(t.name)}</span>`).join('')}
          </div>
          <div class="poster-card__actions">
            <button class="pill-btn pill-btn--mint" data-select-poster="${p.id}">
              <span>기획 포트폴리오 넘겨보기 ↗</span>
              <span class="mono-sub">/ PROPOSAL</span>
            </button>
            <button class="pill-btn pill-btn--glass" data-deck="posters_full" data-idx="${idx}">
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
          ${sl.cards.map(c => `
            <article class="story-card">
              <span class="story-card__tag">${esc(c.tag)}</span>
              <h4>${esc(c.title)}</h4>
              <p>${esc(c.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>
    `;

    mount.innerHTML = `
      <div class="proposal-stage">
        <div class="stage-topbar">
          <div class="stage-crumb">
            <span class="idx-chip">POSTER ${p.index} / 02</span>
            <span>${esc(p.titleKo)} 기획 포트폴리오</span>
            <span>·</span>
            <span>${esc(p.date)}</span>
          </div>
          <div class="stage-nav">
            <button class="stage-nav-btn" id="toggleAllSlidesBtn">
              ${showAllSlides ? '슬라이드 넘겨보기' : '전체 6장 한눈에 보기'}
            </button>
            <button class="stage-nav-btn" data-select-poster="${POSTER_WORKS[(pIdx + 1) % POSTER_WORKS.length].id}">
              다음 포스터 →
            </button>
          </div>
        </div>

        ${!showAllSlides ? `
          <div class="proposal-chapters" role="tablist">
            ${p.slides.map((sl, i) => `
              <button class="chapter-pill${i === activeSlideIdx ? ' active' : ''}" data-poster-slide="${i}">
                ${sl.num} · ${esc(sl.chapter)}
              </button>
            `).join('')}
          </div>
          ${renderSlideHTML(slide)}
          <div class="proposal-foot">
            <div class="proposal-pager">
              <button class="stage-nav-btn" id="prevSlideBtn">← 이전 장</button>
              <span class="proposal-counter">${String(activeSlideIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
              <button class="stage-nav-btn" id="nextSlideBtn">다음 장 →</button>
            </div>
            <button class="pill-btn pill-btn--glass" data-deck="posters_full" data-idx="${pIdx}">
              <span>완성 포스터 크게 보기 🔍</span>
            </button>
          </div>
        ` : `
          ${p.slides.map(renderSlideHTML).join('')}
        `}
      </div>
    `;

    const allBtn = document.getElementById('toggleAllSlidesBtn');
    if (allBtn) {
      allBtn.addEventListener('click', () => {
        showAllSlides = !showAllSlides;
        renderPosterStage();
      });
    }
    const prevS = document.getElementById('prevSlideBtn');
    const nextS = document.getElementById('nextSlideBtn');
    if (prevS) prevS.addEventListener('click', () => { activeSlideIdx = (activeSlideIdx - 1 + total) % total; renderPosterStage(); });
    if (nextS) nextS.addEventListener('click', () => { activeSlideIdx = (activeSlideIdx + 1) % total; renderPosterStage(); });
  }

  /* Interactive 10-Fold Holographic Kaleidoscope Background (Mouse + Scroll Reactive) */
  function initKaleidoscopeCanvas() {
    const canvas = document.getElementById('kaleidCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
    let scrollRot = 0;

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      W = r.width; H = r.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    kaleidResizeFn = resize;
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', e => {
      tx = e.clientX / Math.max(1, window.innerWidth);
      ty = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    window.addEventListener('scroll', () => {
      scrollRot = (window.scrollY * 0.00045);
    }, { passive: true });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    function drawWedge(radius, phase, mX, mY) {
      // Crystal petal arcs & faceted kaleidoscope mirrors inside one wedge (mirrored 10x)
      const shapes = [
        { r: radius * (0.22 + mX * 0.08), a: phase * 0.8 + mY * 0.9, rx: radius * 0.14, ry: radius * 0.055, color: 'rgba(167, 240, 196, 0.42)' },
        { r: radius * (0.40 + mY * 0.08), a: -phase * 0.6 + mX * 1.1, rx: radius * 0.20, ry: radius * 0.07, color: 'rgba(166, 221, 248, 0.36)' },
        { r: radius * (0.58 - mX * 0.07), a: phase * 0.5 - mY * 0.8, rx: radius * 0.24, ry: radius * 0.08, color: 'rgba(223, 178, 242, 0.38)' },
        { r: radius * (0.76 + mY * 0.05), a: -phase * 0.35 + mX * 0.7, rx: radius * 0.18, ry: radius * 0.06, color: 'rgba(236, 239, 244, 0.28)' }
      ];

      shapes.forEach((s, idx) => {
        const px = Math.cos(s.a * 0.35) * s.r;
        const py = Math.sin(s.a * 0.35) * s.r * 0.55;

        // Faceted diamond / petal stroke
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(s.a + idx * 0.4);
        ctx.beginPath();
        ctx.ellipse(0, 0, s.rx, s.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Inner crystal facet line
        ctx.beginPath();
        ctx.moveTo(-s.rx, 0);
        ctx.lineTo(0, -s.ry * 0.9);
        ctx.lineTo(s.rx, 0);
        ctx.lineTo(0, s.ry * 0.9);
        ctx.closePath();
        ctx.fillStyle = s.color.replace(/0\.\d+\)/, '0.07)');
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Radial silver mirror axis hairline
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(radius * 0.92, 0);
      ctx.strokeStyle = 'rgba(236, 239, 244, 0.14)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    function renderKaleid() {
      requestAnimationFrame(renderKaleid);
      if (activeMode !== 'poster' || W < 10) return;

      t += reduced ? 0.0008 : 0.0045;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;

      ctx.clearRect(0, 0, W, H);
      const cx = W * 0.5 + (mx - 0.5) * 36;
      const cy = H * 0.42 + (my - 0.5) * 28;
      const radius = Math.hypot(W, H) * 0.54;

      // Soft central iridescent prism aura
      const aura = ctx.createRadialGradient(cx, cy, radius * 0.04, cx, cy, radius * 0.82);
      aura.addColorStop(0, 'rgba(167, 240, 196, 0.14)');
      aura.addColorStop(0.38, 'rgba(166, 221, 248, 0.08)');
      aura.addColorStop(0.7, 'rgba(223, 178, 242, 0.07)');
      aura.addColorStop(1, 'rgba(7, 9, 9, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      // 10-fold mirrored symmetry (5 pairs)
      const segments = 10;
      const slice = (Math.PI * 2) / segments;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.14 + scrollRot + (mx - 0.5) * 0.22);
      for (let i = 0; i < segments; i++) {
        ctx.save();
        ctx.rotate(i * slice);
        if (i % 2 === 1) ctx.scale(1, -1);
        drawWedge(radius, t, mx, my);
        ctx.restore();
      }
      ctx.restore();
    }
    requestAnimationFrame(renderKaleid);
  }

  function initModeAndPosterEvents() {
    document.addEventListener('click', e => {
      const mBtn = e.target.closest('[data-switch-mode]');
      if (mBtn) {
        setPortfolioMode(mBtn.dataset.switchMode, mBtn.dataset.scrollTo || null);
        return;
      }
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
      if (sBtn) {
        activeSlideIdx = Number(sBtn.dataset.posterSlide);
        renderPosterStage();
      }
    });
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  initSocialCopy();
  initPearlHoloCanvas();
  renderPanelGrid();
  renderActiveStage();
  renderPosterShowcase();
  renderPosterStage();
  initKaleidoscopeCanvas();
  initSelectors();
  initModeAndPosterEvents();
  initLightbox();
})();
