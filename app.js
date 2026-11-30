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
     2. LIQUID-PEARL & DICHROIC GLASS HOLOGRAPHIC HERO CANVAS (NO HARSH RGB)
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
        coordEl.textContent = `LIGHT ANGLE · ${String(Math.round(tx * 180)).padStart(3, '0')}° / ${String(Math.round(ty * 90)).padStart(2, '0')}°`;
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      scrollFactor = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
    }, { passive: true });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    // Soft silver micro-particle field
    const stars = Array.from({ length: 64 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.7 + (i % 3) * 0.45,
      p: i * 0.6
    }));

    function drawOrganicRibbon(cx, cy, rx, ry, rot, phase, strokeStyle, lineWidth) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.beginPath();
      const steps = 120;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const wobble = 1 + Math.sin(a * 3 + phase) * 0.065 + Math.cos(a * 2 - phase * 0.7) * 0.045;
        const x = Math.cos(a) * rx * wobble;
        const y = Math.sin(a) * ry * wobble;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.restore();
    }

    function frame() {
      t += reduced ? 0.001 : 0.0055;
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;

      ctx.clearRect(0, 0, W, H);

      const cx = W * 0.5 + (mx - 0.5) * 56;
      const cy = H * 0.48 + (my - 0.5) * 38;
      const R = Math.min(W, H) * 0.34;

      // 1) Whisper-quiet pearlescent ambient aura (liquid silver + ice + opal, low saturation)
      const g1 = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.2, R * 0.05, cx, cy, R * 1.65);
      g1.addColorStop(0, 'rgba(218, 232, 246, 0.13)');
      g1.addColorStop(0.32, 'rgba(213, 206, 236, 0.08)');
      g1.addColorStop(0.62, 'rgba(198, 227, 215, 0.045)');
      g1.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      // 2) Subtle cursor specular light reflection
      const lx = mx * W, ly = my * H;
      const gCursor = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.min(W, H) * 0.36);
      gCursor.addColorStop(0, 'rgba(236, 242, 250, 0.065)');
      gCursor.addColorStop(0.5, 'rgba(215, 208, 236, 0.025)');
      gCursor.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = gCursor;
      ctx.fillRect(0, 0, W, H);

      // 3) Subtle silver floating dust
      stars.forEach(s => {
        const sx = s.x * W + (mx - 0.5) * 18;
        const sy = s.y * H + (my - 0.5) * 14;
        const a = 0.12 + Math.sin(t * 2 + s.p) * 0.08;
        ctx.fillStyle = `rgba(224, 232, 244, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 4) Central organic translucent holographic silhouette sphere (smooth frosted glass + fine silk lines)
      const silR = R * 0.72;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, silR, 0, Math.PI * 2);
      const silGrad = ctx.createLinearGradient(cx - silR, cy - silR, cx + silR, cy + silR);
      silGrad.addColorStop(0, 'rgba(232, 240, 249, 0.075)');
      silGrad.addColorStop(0.45, 'rgba(213, 206, 236, 0.045)');
      silGrad.addColorStop(0.8, 'rgba(198, 227, 215, 0.055)');
      silGrad.addColorStop(1, 'rgba(5, 5, 7, 0.01)');
      ctx.fillStyle = silGrad;
      ctx.fill();

      // Delicate pearl-silver horizontal silk silhouette lines inside orb
      ctx.clip();
      for (let sy = -silR; sy <= silR; sy += 7) {
        const wave = Math.sin(sy * 0.035 + t * 1.6 + mx * 2) * 10;
        const fade = Math.sin(((sy + silR) / (silR * 2)) * Math.PI);
        ctx.strokeStyle = `rgba(226, 234, 246, ${fade * 0.08})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - silR, cy + sy + wave * 0.25);
        ctx.quadraticCurveTo(cx + wave, cy + sy - wave * 0.25, cx + silR, cy + sy + wave * 0.25);
        ctx.stroke();
      }
      ctx.restore();

      // 5) Nested Dichroic Liquid-Chrome Contour Ribbons (smooth, modern, interactive)
      const ribbonCount = 5;
      for (let i = 0; i < ribbonCount; i++) {
        const frac = i / (ribbonCount - 1);
        const rx = R * (0.72 + frac * 0.56);
        const ry = R * (0.36 + (1 - frac) * 0.34);
        const rot = t * (i % 2 === 0 ? 0.24 : -0.18) + (mx - 0.5) * (0.45 + frac * 0.4) + scrollFactor * 0.5 + i * 0.52;
        const grad = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
        grad.addColorStop(0, `rgba(238, 243, 250, ${0.32 - frac * 0.14})`);
        grad.addColorStop(0.32, `rgba(199, 221, 240, ${0.26 - frac * 0.1})`);
        grad.addColorStop(0.62, `rgba(216, 208, 238, ${0.28 - frac * 0.12})`);
        grad.addColorStop(0.85, `rgba(197, 226, 215, ${0.24 - frac * 0.1})`);
        grad.addColorStop(1, `rgba(234, 224, 232, ${0.14})`);
        drawOrganicRibbon(cx, cy, rx, ry, rot, t * 1.4 + i * 1.2, grad, 1.35 - frac * 0.12);
      }

      // 6) Precision silver hairline calibration arc around the sculpture
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.1 + (my - 0.5) * 0.25);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.setLineDash([2, 10]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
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
          cap: `${String(i + 1).padStart(2, '0')} · ${f.cap}`
        };
      });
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
      ? `<span class="sheet-live" id="stageLiveTc">24F HD STORYBOARD · 프레임에 마우스를 올려 보세요</span>`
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
     INIT
     ======================================================================== */
  initSocialCopy();
  initPearlHoloCanvas();
  renderPanelGrid();
  renderActiveStage();
  initSelectors();
  initLightbox();
})();
