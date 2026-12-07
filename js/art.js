/* =========================================================================
   Procedural Himalayan landscapes (SVG) — card art + hero ridges
   ========================================================================= */
(function () {
  function rng(seed) {
    let a = 0;
    for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) | 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // midpoint-displacement ridge → array of y values
  function ridge(r, n, base, amp, rough) {
    const size = (1 << n) + 1, y = new Array(size);
    y[0] = base + (r() - 0.5) * amp; y[size - 1] = base + (r() - 0.5) * amp;
    let step = size - 1, a = amp;
    while (step > 1) {
      const h = step / 2;
      for (let i = h; i < size; i += step) y[i] = (y[i - h] + y[i + h]) / 2 + (r() - 0.5) * a;
      a *= rough; step = h;
    }
    return y;
  }

  function path(ys, w, h) {
    const dx = w / (ys.length - 1);
    let d = `M0 ${h} L0 ${ys[0].toFixed(1)}`;
    for (let i = 1; i < ys.length; i++) d += ` L${(i * dx).toFixed(1)} ${ys[i].toFixed(1)}`;
    return d + ` L${w} ${h} Z`;
  }

  const PALETTES = {
    trek:      { sky: ["#0c1d3d", "#33416d", "#e79a55"], sun: "#ffd58a", layers: ["#4a5a86", "#2c3b66", "#1b2849", "#0e1830"], snow: true,  motif: "pines" },
    temple:    { sky: ["#1d1033", "#6a2c4f", "#f2994a"], sun: "#ffcf7a", layers: ["#7a3d5c", "#4f2445", "#331733", "#1c0d1f"], snow: true,  motif: "temple" },
    kashmir:   { sky: ["#10304f", "#3f7aa0", "#cfe6ef"], sun: "#fff7e0", layers: ["#7fa7bd", "#4b7c8c", "#2d5a5a", "#163a33"], snow: true,  motif: "pinesLake" },
    ladakh:    { sky: ["#0f2b5c", "#2f6fb0", "#f6d39a"], sun: "#fff0c9", layers: ["#c79a6b", "#a8774e", "#7d5538", "#4c3324"], snow: true,  motif: "lakeFlags" },
    himachal:  { sky: ["#13263f", "#4c7697", "#d5e7ef"], sun: "#ffffff", layers: ["#a9bfcf", "#5f7f96", "#36526a", "#1b2f3f"], snow: true,  motif: "pines" },
    river:     { sky: ["#0a2f3c", "#2f7b86", "#f4c98a"], sun: "#ffe0a3", layers: ["#4f8a7f", "#2f6a60", "#1d4a44", "#0f2c2a"], snow: false, motif: "river" },
    northeast: { sky: ["#18302a", "#4c7a62", "#f1e2b4"], sun: "#fff4d0", layers: ["#93b294", "#5f8a6d", "#3a6450", "#1c3a2e"], snow: true,  motif: "tea" }
  };

  function pine(x, y, s, c) {
    x = +x; y = +y;
    return `<path d="M${x} ${y - 22 * s} L${x - 7 * s} ${y - 8 * s} L${x - 3 * s} ${y - 8 * s} L${x - 9 * s} ${y + 2 * s} L${x + 9 * s} ${y + 2 * s} L${x + 3 * s} ${y - 8 * s} L${x + 7 * s} ${y - 8 * s} Z" fill="${c}"/>`;
  }

  function motif(kind, r, W, H, dark) {
    let g = "";
    if (kind === "pines" || kind === "pinesLake") {
      for (let i = 0; i < 14; i++) { const x = r() * W, s = 0.7 + r() * 0.9; g += pine(x.toFixed(1), H - 4 - r() * 10, s, dark); }
    }
    if (kind === "pinesLake") {
      g = `<rect x="0" y="${H - 34}" width="${W}" height="34" fill="url(#water)"/>` + g.replace(/fill="[^"]+"/g, `fill="${dark}"`);
      g += `<path d="M${W * 0.62} ${H - 22} q10 -6 24 0 l-4 5 h-16z" fill="${dark}"/>`; // shikara
    }
    if (kind === "lakeFlags") {
      g += `<rect x="0" y="${H - 38}" width="${W}" height="38" fill="url(#water)"/>`;
      const cols = ["#3b82c4", "#f4f4f4", "#d64545", "#3aa564", "#f2c94c"];
      const x0 = W * 0.06, x1 = W * 0.42, y0 = H * 0.52, y1 = H * 0.62;
      g += `<path d="M${x0} ${y0} Q${(x0 + x1) / 2} ${y1 + 14} ${x1} ${y1}" stroke="#fff6" stroke-width=".8" fill="none"/>`;
      for (let i = 1; i < 12; i++) {
        const t = i / 12, x = x0 + (x1 - x0) * t, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y1 + 14) + t * t * y1;
        g += `<rect x="${(x - 3).toFixed(1)}" y="${y.toFixed(1)}" width="6" height="8" fill="${cols[i % 5]}" opacity=".9"/>`;
      }
    }
    if (kind === "temple") {
      const x = W * 0.68, b = H - 6;
      g += `<g fill="${dark}"><path d="M${x - 34} ${b} v-24 h68 v24z"/><path d="M${x - 22} ${b - 24} L${x - 14} ${b - 62} Q${x} ${b - 84} ${x + 14} ${b - 62} L${x + 22} ${b - 24}z"/><rect x="${x - 1}" y="${b - 96}" width="2" height="16"/><path d="M${x + 1} ${b - 96} l12 4 -12 4z" fill="#f2994a"/><path d="M${x - 50} ${b} v-14 h16 v14z M${x + 34} ${b} v-14 h16 v14z"/></g>`;
      for (let i = 0; i < 6; i++) g += pine((r() * W * 0.45).toFixed(1), H - 4, 0.7 + r() * 0.6, dark);
    }
    if (kind === "river") {
      g += `<path d="M${W * 0.3} ${H} C${W * 0.45} ${H - 30} ${W * 0.4} ${H - 46} ${W * 0.55} ${H - 52} L${W * 0.6} ${H - 52} C${W * 0.52} ${H - 40} ${W * 0.62} ${H - 22} ${W * 0.8} ${H}z" fill="url(#water)"/>`;
      g += `<path d="M${W * 0.52} ${H - 60} h${W * 0.16}" stroke="#f6e7c8" stroke-width="1.4"/><path d="M${W * 0.54} ${H - 60} v-12 M${W * 0.66} ${H - 60} v-12" stroke="#f6e7c8" stroke-width="1.6"/><path d="M${W * 0.54} ${H - 72} Q${W * 0.6} ${H - 58} ${W * 0.66} ${H - 72}" stroke="#f6e7c8" fill="none" stroke-width=".8"/>`;
      for (let i = 0; i < 8; i++) { const x = r() < 0.5 ? r() * W * 0.28 : W * 0.82 + r() * W * 0.18; g += pine(x.toFixed(1), H - 2, 0.6 + r() * 0.7, dark); }
    }
    if (kind === "tea") {
      for (let i = 0; i < 5; i++) g += `<path d="M0 ${H - 8 - i * 9} Q${W / 2} ${H - 26 - i * 9} ${W} ${H - 10 - i * 9}" stroke="${dark}" stroke-opacity=".35" fill="none" stroke-width="3" stroke-dasharray="2 5"/>`;
    }
    return g;
  }

  let uid = 0;
  window.landscapeSVG = function (kind, seed, opts) {
    const p = PALETTES[kind] || PALETTES.trek, r = rng(seed + kind);
    const W = 400, H = 240, id = "ls" + uid++;
    const sunX = 60 + r() * 280, sunY = 50 + r() * 40;
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset=".55" stop-color="${p.sky[1]}"/><stop offset="1" stop-color="${p.sky[2]}"/></linearGradient>
        <radialGradient id="${id}g"><stop offset="0" stop-color="${p.sun}" stop-opacity=".9"/><stop offset=".25" stop-color="${p.sun}" stop-opacity=".35"/><stop offset="1" stop-color="${p.sun}" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc6e0"/><stop offset="1" stop-color="#1f5f8a"/></linearGradient>
        <linearGradient id="${id}n" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="150"><stop offset="0" stop-color="#ffffff"/><stop offset=".32" stop-color="#eef4fa"/><stop offset=".42" stop-color="${p.layers[0]}"/></linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#${id}s)"/>
      <circle cx="${sunX}" cy="${sunY}" r="90" fill="url(#${id}g)"/>
      <circle cx="${sunX}" cy="${sunY}" r="13" fill="${p.sun}"/>`;
    // birds
    for (let i = 0; i < 3; i++) { const bx = sunX - 60 + r() * 120, by = 25 + r() * 40, bs = 3 + r() * 3; s += `<path d="M${bx} ${by} q${bs} -${bs} ${bs * 2} 0 q${bs} -${bs} ${bs * 2} 0" stroke="${p.layers[3]}" stroke-opacity=".6" fill="none" stroke-width="1.2"/>`; }
    const bases = [118, 150, 182, 212], amps = [120, 80, 55, 30];
    p.layers.forEach((c, i) => {
      const ys = ridge(r, 6, bases[i], amps[i], 0.55 + i * 0.03);
      const fill = i === 0 && p.snow ? `url(#${id}n)` : c;
      s += `<path d="${path(ys, W, H)}" fill="${fill}"/>`;
      if (i === 0) s += `<path d="${path(ys, W, H)}" fill="${p.sky[2]}" opacity=".18"/>`;
    });
    s += motif(p.motif, r, W, H, p.layers[3]);
    s += `</svg>`;
    return s.replace(/url\(#water\)/g, `url(#${id}w)`);
  };

  /* hero: tall layered ridges for parallax */
  window.heroRidges = function (el) {
    const r = rng("panchkedar-himalaya"), W = 1600, H = 560;
    const cols = ["#33497e", "#22366a", "#16264d", "#0e1a38", "#081329"];
    const bases = [250, 330, 400, 455, 510], amps = [380, 240, 150, 90, 46], rough = [0.6, 0.58, 0.55, 0.52, 0.5];
    let html = "";
    cols.forEach((c, i) => {
      const ys = ridge(r, 8, bases[i], amps[i], rough[i]);
      const top = Math.min(...ys);
      let defs = "", fill = c;
      if (i < 2) {
        const gid = "hs" + i;
        defs = `<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="0" y1="${top}" x2="0" y2="${top + (i ? 90 : 170)}"><stop offset="0" stop-color="${i ? "#c9b48a" : "#f6ead0"}"/><stop offset=".45" stop-color="${i ? "#6b6f86" : "#cdb994"}" stop-opacity=".95"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>`;
        fill = `url(#${gid})`;
      }
      html += `<svg class="ridge" data-depth="${(0.5 - i * 0.1).toFixed(2)}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${defs}<path d="${path(ys, W, H)}" fill="${fill}"/></svg>`;
    });
    el.innerHTML = html;
  };

  window.heroStars = function (svg) {
    const r = rng("stars"); let s = "";
    for (let i = 0; i < 140; i++) {
      const x = (r() * 100).toFixed(2), y = (r() * 60).toFixed(2), rad = (r() * 1.1 + 0.2).toFixed(2), d = (2 + r() * 4).toFixed(1);
      s += `<circle cx="${x}%" cy="${y}%" r="${rad}" fill="#fff" style="animation-delay:-${d}s;animation-duration:${d}s"/>`;
    }
    svg.innerHTML = s;
  };
})();
