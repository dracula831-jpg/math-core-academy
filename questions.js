// ==========================================================================
// 數理原力學院 — 108 課綱國小三～國一 2,500 題素養題庫引擎 (questions.js)
// 涵蓋 5 年級 × 5 大數學底層邏輯 × 各 100 題（含 SVG 圖解與邏輯追問）
// ==========================================================================
(function () {
  "use strict";

  // =========================================================================
  // 1. METADATA: 5 Grades x 5 Underlying Logics (108 課綱)
  // =========================================================================
  const GRADES = {
    g3: {
      id: "g3", name: "國小三年級", short: "國小三", stage: "第二學習階段 · 基礎建構",
      world: "奇幻度量島", icon: "🏝️",
      headline: "奇幻度量島：重新定義「1」與數線結構",
      desc: "從「點數具體物件」躍遷到「彈性單位量、同分母分數意義、乘除互逆與周長面積辨析」。",
      pillarFocus: [
        "複合單位對齊、重新定義「1盒」、同分母意義、數線標示",
        "乘除互逆、「多幾」與「幾倍」辨析、平分與包含除",
        "兩步驟併式打包、一維規律推理、天平逆運算、括號威力",
        "周長(一維)與面積(二維)辨析、缺角平移歸約、圓直徑結構",
        "破解「多/少」關鍵字陷阱、長條圖比較、時間非十進位換算"
      ]
    },
    g4: {
      id: "g4", name: "國小四年級", short: "國小四", stage: "第二學習階段 · 結構擴張",
      world: "結構工坊城", icon: "🏰",
      headline: "結構工坊城：等值擴張與圖形割補",
      desc: "掌握十進位小數與等值分數「切法變、總量不變」，建立四則規則與複合面積歸約思維。",
      pillarFocus: [
        "等值分數（切法變總量不變）、二位小數對齊、假帶分數轉換",
        "小數整數倍估算、和差倍線段圖、歸一比例、邊長縮放面積倍數",
        "去括號規則、連除等價結構、二維桌椅通則、周長反推公式",
        "角度與三角形內角和、L型割補歸約、四邊形包含關係、展開圖",
        "折線圖斜率變化趨勢、二維表反推、分小數數線翻譯、併式對應"
      ]
    },
    g5: {
      id: "g5", name: "國小五年級", short: "國小五", stage: "第三學習階段 · 比例分水嶺",
      world: "比例方舟號", icon: "🚀",
      headline: "比例方舟號：跨越加法差額，進入乘法與比例",
      desc: "突破五年級最大認知分水嶺：異分母單位對齊、因倍數結構、分配律拆組與多邊形切補歸約。",
      pillarFocus: [
        "異分母通分（為何分母不相加）、整數相除即分數、容器厚度容積",
        "GCD/LCM情境辨別、折數百分率、剩下的幾分之幾、乘小於1變小",
        "分配律結構拆組、簡易未知數平衡、質合數辨析、等價算式判斷",
        "平行四邊形斜邊陷阱、三角形為何÷2、梯形拼合、挖角表面積",
        "折線圖推論、基準量線段圖、面積模型對應分配律、核心說理檢核"
      ]
    },
    g6: {
      id: "g6", name: "國小六年級", short: "國小六", stage: "第三學習階段 · 維度與歸約",
      world: "維度星門站", icon: "🌌",
      headline: "維度星門站：基準量轉換、圓歸約與速率",
      desc: "徹底告別死背「倒過來乘」，用基準量「1」、比例尺面積平方與圓切拼長方形貫通小六核心。",
      pillarFocus: [
        "分數包含除意義、除小於1變大、基準量「1」互換、速率時間換算",
        "連打8折非6折、比例尺面積平方倍、正比辨析、加價後反推原價",
        "標準分解式結構、分數分配律壓縮、火柴棒通則公式、假設替換法",
        "圓切拼長方形歸約、扇形周長加半徑、柱體底面積×高、維度平方",
        "圓形圖雙向翻譯、距離時間行程圖斜率、基準線段圖、平均速率陷阱"
      ]
    },
    g7: {
      id: "g7", name: "國中一年級", short: "國中一", stage: "第四學習階段 · 從 R 躍遷至 A/F",
      world: "代數星穹塔", icon: "🔭",
      headline: "代數星穹塔：負數數線、代數式與坐標歸約",
      desc: "將國小 R（關係）正式升級為國中 A（代數）與 F（函數）：負號分配、正反比與坐標幾何。",
      pillarFocus: [
        "負數數線距離與大小、負負得正向量意義、指數律縮放、基準點0設",
        "比例式設k法、正反比與和定辨析、連比橋樑對齊、先漲後跌必虧",
        "負號分配律陷阱、等量公理移項、不等式乘負變號、二元解與變化率",
        "坐標點到軸距離陷阱、外接長方形補割面積、軸對稱變換、幾何代數化",
        "盈不足/年齡轉譯列式、平均數vs中位數抗極端值、直線象限、方案門檻"
      ]
    }
  };

  const PILLARS = [
    { id: "u", code: "U", icon: "📏", name: "單位量對齊", short: "單位量", tag: "N · 什麼是「1」？" },
    { id: "r", code: "R", icon: "⚖️", name: "乘法與比例思維", short: "比例思維", tag: "N/R · 縮放與相對關係" },
    { id: "a", code: "A", icon: "🧩", name: "規則與代數壓縮", short: "代數規則", tag: "R→A · 結構與通則" },
    { id: "g", code: "G", icon: "📐", name: "維度與歸約幾何", short: "維度歸約", tag: "S · 切補與維度綁定" },
    { id: "m", code: "M", icon: "🔄", name: "多重表徵翻譯", short: "表徵翻譯", tag: "D/R · 文字↔圖像↔符號" }
  ];

  // =========================================================================
  // 2. DETERMINISTIC RNG & MATH HELPERS
  // =========================================================================
  function makeRng(seedStr) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6D2B79F5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = b; b = a % b; a = t; }
    return a || 1;
  }

  function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }

  function simp(n, d) {
    const g = gcd(n, d);
    return [n / g, d / g];
  }

  function fmtFrac(n, d) {
    const [sn, sd] = simp(n, d);
    return sd === 1 ? `${sn}` : `${sn}/${sd}`;
  }

  function buildQuestion(id, grade, pillar, contextTag, scenario, prompt, svg, correctOpt, trapOpt, trapMsg, otherOpts, logic, whyQ, whyCorrect, whyWrongs, rng) {
    const opts = [{ text: String(correctOpt), isCorrect: true, isTrap: false }];
    const seen = new Set([String(correctOpt)]);

    if (trapOpt !== undefined && trapOpt !== null && !seen.has(String(trapOpt))) {
      opts.push({ text: String(trapOpt), isCorrect: false, isTrap: true });
      seen.add(String(trapOpt));
    }

    for (const o of otherOpts) {
      const s = String(o);
      if (!seen.has(s) && opts.length < 4) {
        opts.push({ text: s, isCorrect: false, isTrap: false });
        seen.add(s);
      }
    }

    const strAns = String(correctOpt);
    const fracMatch = strAns.match(/^(-?\d+)\/(\d+)(.*)$/);
    const decMatch = !fracMatch && strAns.match(/^(-?\d+\.\d+)(.*)$/);
    const intMatch = !fracMatch && !decMatch && strAns.match(/^(-?\d+)(.*)$/);
    let pad = 1;
    while (opts.length < 4) {
      let cand = "";
      if (fracMatch) {
        const n = parseInt(fracMatch[1], 10), d = parseInt(fracMatch[2], 10), suf = fracMatch[3];
        const delta = pad % 2 === 1 ? Math.ceil(pad / 2) : -Math.ceil(pad / 2);
        const nn = n + delta > 0 ? n + delta : n + pad + 1;
        cand = `${nn}/${d}${suf}`;
      } else if (decMatch) {
        const v = parseFloat(decMatch[1]), suf = decMatch[2];
        const decimals = (decMatch[1].split(".")[1] || "").length;
        const step = decimals >= 2 ? 0.05 : 0.2;
        const delta = pad % 2 === 1 ? step * Math.ceil(pad / 2) : -step * Math.ceil(pad / 2);
        const nv = v >= 0 && v + delta <= 0 ? v + step * (pad + 1) : v + delta;
        cand = `${nv.toFixed(decimals)}${suf}`;
      } else if (intMatch) {
        const v = parseInt(intMatch[1], 10), suf = intMatch[2];
        const step = (Math.abs(v) >= 100 && v % 10 === 0) ? 10 : (Math.abs(v) >= 20 && v % 5 === 0) ? 5 : (Math.abs(v) >= 10 ? 2 : 1);
        const delta = pad % 2 === 1 ? step * Math.ceil(pad / 2) : -step * Math.ceil(pad / 2);
        const nv = (v > 0 && v + delta <= 0) ? v + step * (pad + 1) : v + delta;
        cand = `${nv}${suf}`;
      } else {
        const fallbacks = ["以上皆非", "無法由題目直接判斷", "兩者條件無法比較", "需要補充更多數據"];
        cand = fallbacks[(pad - 1) % fallbacks.length];
      }
      if (!seen.has(cand)) {
        opts.push({ text: cand, isCorrect: false, isTrap: false });
        seen.add(cand);
      }
      pad++;
    }

    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }

    const answerIndex = opts.findIndex(o => o.isCorrect);
    const trapIndex = opts.findIndex(o => o.isTrap);

    let why = null;
    if (whyQ && whyCorrect && whyWrongs && whyWrongs.length >= 2) {
      const wOpts = [{ text: whyCorrect, ok: true }, ...whyWrongs.slice(0, 2).map(t => ({ text: t, ok: false }))];
      for (let i = wOpts.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [wOpts[i], wOpts[j]] = [wOpts[j], wOpts[i]];
      }
      why = { q: whyQ, options: wOpts };
    }

    return {
      id, grade, pillar, contextTag, scenario, prompt, svg,
      options: opts.map(o => o.text),
      answerIndex,
      trapIndex,
      trapMsg: trapMsg || "這是一個常見的死背口訣陷阱，記得先回到生活情境的數量結構喔！",
      logic,
      why
    };
  }

  // =========================================================================
  // 3. CRISP SVG VISUAL GENERATORS
  // =========================================================================
  function svgBar(total, filled, label, color = "#0d9488") {
    const w = 320, cellW = w / total;
    let cells = "";
    for (let i = 0; i < total; i++) {
      cells += `<rect x="${20 + i * cellW}" y="18" width="${cellW}" height="28" fill="${i < filled ? color : '#ffffff'}" fill-opacity="${i < filled ? '0.82' : '1'}" stroke="#334155" stroke-width="1.5"/>`;
    }
    return `<svg viewBox="0 0 360 72" width="360" height="72">${cells}<text x="180" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${label}</text></svg>`;
  }

  function svgDualBars(d1, n1, d2, n2, title) {
    const w = 280;
    const drawRow = (y, d, n, col, txt) => {
      let s = `<text x="14" y="${y + 16}" font-size="12" font-weight="800" fill="#334155">${txt}</text>`;
      const cw = w / d;
      for (let i = 0; i < d; i++) {
        s += `<rect x="${56 + i * cw}" y="${y}" width="${cw}" height="22" fill="${i < n ? col : '#fff'}" fill-opacity="0.82" stroke="#334155" stroke-width="1.3"/>`;
      }
      return s;
    };
    return `<svg viewBox="0 0 360 88" width="360" height="88">
      ${drawRow(12, d1, n1, "#0d9488", `${n1}/${d1}`)}
      ${drawRow(42, d2, n2, "#f59e0b", `${n2}/${d2}`)}
      <text x="180" y="81" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">${title}</text>
    </svg>`;
  }

  function svgNumberLine(min, max, step, markVal, markLabel, subDiv = 1) {
    const x0 = 32, x1 = 328, y = 44;
    const span = max - min;
    let ticks = `<line x1="${x0 - 12}" y1="${y}" x2="${x1 + 14}" y2="${y}" stroke="#334155" stroke-width="2.2"/>`;
    ticks += `<polygon points="${x1 + 14},${y - 4} ${x1 + 22},${y} ${x1 + 14},${y + 4}" fill="#334155"/>`;
    const count = Math.round(span / step);
    for (let i = 0; i <= count; i++) {
      const val = min + i * step;
      const x = x0 + (i / count) * (x1 - x0);
      ticks += `<line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}" stroke="#334155" stroke-width="2"/>`;
      ticks += `<text x="${x}" y="${y + 22}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${Number(val.toFixed(2))}</text>`;
      if (subDiv > 1 && i < count) {
        for (let s = 1; s < subDiv; s++) {
          const sx = x + (s / subDiv) * ((x1 - x0) / count);
          ticks += `<line x1="${sx}" y1="${y - 4}" x2="${sx}" y2="${y + 4}" stroke="#94a3b8" stroke-width="1.3"/>`;
        }
      }
    }
    if (markVal !== null && markVal !== undefined) {
      const mx = x0 + ((markVal - min) / span) * (x1 - x0);
      ticks += `<circle cx="${mx}" cy="${y}" r="5.5" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>`;
      ticks += `<text x="${mx}" y="${y - 14}" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">${markLabel}</text>`;
    }
    return `<svg viewBox="0 0 360 76" width="360" height="76">${ticks}</svg>`;
  }

  function svgTape(labelA, lenA, textA, labelB, lenB, textB, note = "") {
    const maxLen = Math.max(lenA, lenB, 1);
    const wA = Math.max(46, (lenA / maxLen) * 230);
    const wB = Math.max(46, (lenB / maxLen) * 230);
    return `<svg viewBox="0 0 360 92" width="360" height="92">
      <text x="14" y="29" font-size="12" font-weight="800" fill="#334155">${labelA}</text>
      <rect x="64" y="13" width="${wA}" height="24" rx="6" fill="#3b82f6" fill-opacity="0.82" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="${64 + wA / 2}" y="29" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${textA}</text>
      <text x="14" y="63" font-size="12" font-weight="800" fill="#334155">${labelB}</text>
      <rect x="64" y="47" width="${wB}" height="24" rx="6" fill="#f59e0b" fill-opacity="0.85" stroke="#b45309" stroke-width="1.5"/>
      <text x="${64 + wB / 2}" y="63" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${textB}</text>
      <text x="180" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${note}</text>
    </svg>`;
  }

  function svgScale(leftTxt, rightTxt) {
    return `<svg viewBox="0 0 360 88" width="360" height="88">
      <polygon points="180,52 162,78 198,78" fill="#64748b"/>
      <line x1="72" y1="50" x2="288" y2="50" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
      <rect x="44" y="18" width="106" height="28" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
      <text x="97" y="37" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">${leftTxt}</text>
      <rect x="210" y="18" width="106" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="263" y="37" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">${rightTxt}</text>
      <text x="180" y="38" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">=</text>
    </svg>`;
  }

  function svgGeoShape(type, labels) {
    if (type === "lshape") {
      return `<svg viewBox="0 0 360 112" width="360" height="112">
        <path d="M90,18 L240,18 L240,56 L185,56 L185,94 L90,94 Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.2"/>
        <path d="M185,56 L240,56 L240,94 L185,94 Z" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="165" y="13" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${labels.top}</text>
        <text x="72" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${labels.left}</text>
        <text x="268" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${labels.note || "缺角平移"}</text>
      </svg>`;
    }
    if (type === "parallelogram") {
      return `<svg viewBox="0 0 360 108" width="360" height="108">
        <polygon points="105,22 265,22 230,86 70,86" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
        <line x1="105" y1="22" x2="105" y2="86" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="105" y="76" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.4"/>
        <text x="150" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">底 = ${labels.base}</text>
        <text x="128" y="58" font-size="12" font-weight="800" fill="#dc2626">高 = ${labels.h}</text>
        <text x="66" y="54" text-anchor="end" font-size="11.5" font-weight="700" fill="#64748b">斜邊 = ${labels.slant}</text>
      </svg>`;
    }
    if (type === "triangle") {
      return `<svg viewBox="0 0 360 108" width="360" height="108">
        <polygon points="150,20 260,84 85,84" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.2"/>
        <polygon points="150,20 325,20 260,84" fill="#ddd6fe" fill-opacity="0.35" stroke="#8b5cf6" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="150" y1="20" x2="150" y2="84" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="172" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">底 = ${labels.base}</text>
        <text x="160" y="56" font-size="12" font-weight="800" fill="#dc2626">高 = ${labels.h}</text>
      </svg>`;
    }
    if (type === "trapezoid") {
      return `<svg viewBox="0 0 360 108" width="360" height="108">
        <polygon points="120,24 220,24 260,84 80,84" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
        <line x1="120" y1="24" x2="120" y2="84" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="170" y="17" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">上底 = ${labels.top}</text>
        <text x="170" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">下底 = ${labels.bottom}</text>
        <text x="128" y="58" font-size="11.5" font-weight="800" fill="#dc2626">高 = ${labels.h}</text>
      </svg>`;
    }
    if (type === "circle") {
      return `<svg viewBox="0 0 360 108" width="360" height="108">
        <circle cx="115" cy="54" r="38" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.2"/>
        <line x1="115" y1="54" x2="153" y2="54" stroke="#dc2626" stroke-width="2"/>
        <text x="134" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">r=${labels.r}</text>
        <text x="176" y="58" font-size="18" font-weight="900" fill="#64748b">→</text>
        <rect x="206" y="28" width="118" height="52" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 2"/>
        <text x="265" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">${labels.rectTop || "長 ≈ 半圓周 (πr)"}</text>
        <text x="332" y="58" font-size="11" font-weight="800" fill="#dc2626">r</text>
      </svg>`;
    }
    if (type === "sector") {
      return `<svg viewBox="0 0 360 106" width="360" height="106">
        <circle cx="180" cy="56" r="38" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path d="M180,56 L218,56 A38,38 0 0,0 180,18 Z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.2"/>
        <text x="218" y="34" font-size="11.5" font-weight="800" fill="#5b21b6">${labels.angle}°</text>
        <text x="202" y="72" font-size="11.5" font-weight="800" fill="#0f172a">r = ${labels.r}</text>
      </svg>`;
    }
    if (type === "coord") {
      const px = 180 + (labels.x || 0) * 14;
      const py = 54 - (labels.y || 0) * 8;
      return `<svg viewBox="0 0 360 108" width="360" height="108">
        <line x1="70" y1="54" x2="290" y2="54" stroke="#334155" stroke-width="1.8"/>
        <line x1="180" y1="10" x2="180" y2="98" stroke="#334155" stroke-width="1.8"/>
        <text x="294" y="58" font-size="11" font-weight="800" fill="#334155">x</text>
        <text x="184" y="16" font-size="11" font-weight="800" fill="#334155">y</text>
        <line x1="${px}" y1="${py}" x2="${px}" y2="54" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="3 2"/>
        <line x1="${px}" y1="${py}" x2="180" y2="${py}" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="3 2"/>
        <circle cx="${px}" cy="${py}" r="5" fill="#4f46e5"/>
        <text x="${px + (labels.x >= 0 ? 8 : -8)}" y="${py - 6}" text-anchor="${labels.x >= 0 ? 'start' : 'end'}" font-size="11.5" font-weight="800" fill="#312e81">P(${labels.x}, ${labels.y})</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 360 72" width="360" height="72"><text x="180" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">${labels.text || ""}</text></svg>`;
  }

  function svgChart(kind, items, title) {
    if (kind === "bar") {
      const maxV = Math.max(...items.map(i => i.v), 1);
      const bw = 42, gap = 22, startX = 65;
      let bars = `<line x1="48" y1="82" x2="325" y2="82" stroke="#334155" stroke-width="1.8"/>`;
      items.forEach((it, idx) => {
        const h = Math.max(10, (it.v / maxV) * 56);
        const x = startX + idx * (bw + gap);
        bars += `<rect x="${x}" y="${82 - h}" width="${bw}" height="${h}" rx="5" fill="${idx % 2 === 0 ? '#2563eb' : '#0d9488'}" fill-opacity="0.85"/>`;
        bars += `<text x="${x + bw / 2}" y="${78 - h}" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">${it.v}</text>`;
        bars += `<text x="${x + bw / 2}" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${it.k}</text>`;
      });
      return `<svg viewBox="0 0 360 106" width="360" height="106">${bars}<text x="180" y="13" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${title}</text></svg>`;
    }
    const maxV = Math.max(...items.map(i => i.v), 1);
    const minV = Math.min(...items.map(i => i.v), 0);
    const span = Math.max(1, maxV - minV);
    const pts = items.map((it, idx) => {
      const x = 58 + (idx / Math.max(1, items.length - 1)) * 244;
      const y = 78 - ((it.v - minV) / span) * 48;
      return { x, y, ...it };
    });
    const poly = pts.map(p => `${p.x},${p.y}`).join(" ");
    let content = `<line x1="44" y1="84" x2="318" y2="84" stroke="#334155" stroke-width="1.6"/>`;
    content += `<polyline points="${poly}" fill="none" stroke="#2563eb" stroke-width="2.6"/>`;
    pts.forEach(p => {
      content += `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#1d4ed8" stroke="#fff" stroke-width="1.4"/>`;
      content += `<text x="${p.x}" y="${p.y - 8}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">${p.v}</text>`;
      content += `<text x="${p.x}" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${p.k}</text>`;
    });
    return `<svg viewBox="0 0 360 106" width="360" height="106">${content}<text x="180" y="13" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${title}</text></svg>`;
  }

  function svgBoxes(items, title) {
    const n = items.length;
    const bw = Math.min(58, Math.floor(290 / n) - 8);
    const totalW = n * bw + (n - 1) * 8;
    const sx = (360 - totalW) / 2;
    let s = "";
    items.forEach((val, i) => {
      const x = sx + i * (bw + 8);
      const isQ = val === "?";
      s += `<rect x="${x}" y="22" width="${bw}" height="34" rx="8" fill="${isQ ? '#fef3c7' : '#eff6ff'}" stroke="${isQ ? '#d97706' : '#3b82f6'}" stroke-width="2"/>`;
      s += `<text x="${x + bw / 2}" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="${isQ ? '#b45309' : '#1e3a8a'}">${val}</text>`;
    });
    return `<svg viewBox="0 0 360 76" width="360" height="76">${s}<text x="180" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${title}</text></svg>`;
  }

  // =========================================================================
  // 4. 108課綱素養題 ENGINE: 5 Grades × 5 Pillars × 100 Unique Literacy Problems
  // =========================================================================
  const KIDS = ["小宇", "品妍", "柏翰", "心慈", "承恩", "羽彤", "子軒", "苡安", "宥辰", "語晴"];
  const PLACES = ["校慶園遊會", "週末露營", "班級同樂會", "社區市集", "自然課實驗"];

  function generateQuestion(grade, pillar, idx) {
    const qid = `${grade.toUpperCase()}-${pillar.toUpperCase()}-${String(idx + 1).padStart(3, "0")}`;
    const rng = makeRng(qid);
    const arch = idx % 4;
    const k = Math.floor(idx / 4); // 0..24
    const kid = KIDS[(k + idx) % KIDS.length];
    const kid2 = KIDS[(k + idx + 3) % KIDS.length];
    const place = PLACES[k % PLACES.length];

    // ============================ GRADE 3 ============================
    if (grade === "g3") {
      if (pillar === "u") {
        if (arch === 0) {
          const m = 1 + (k % 5);
          const cm = 12 + k * 3; // 12..84 strictly unique
          const ans = m * 100 + cm;
          return buildQuestion(qid, grade, pillar,
            "🏕️ 露營佈置任務",
            `${kid}參加${place}，負責把兩條彩帶接在一起裝飾帳篷：紅彩帶長 ${m} 公尺，藍彩帶長 ${cm} 公分。${kid2}直接把數字相加說總長是 ${m + cm} 公分。`,
            `請問接起來後的正確總長是多少公分？（不計打結損耗）`,
            svgTape(`紅 ${m} 公尺`, 100, `${m}×100 公分`, `藍 ${cm} 公分`, cm, `${cm} 公分`, "不同單位必須先對齊才能相加"),
            `${ans} 公分`, `${m + cm} 公分`,
            `SOP 陷阱：${kid2}把不同單位（公尺與公分）的數字直接相加了！`,
            [`${m * 10 + cm} 公分`, `${ans + 10} 公分`],
            `1 公尺 = 100 公分，先把單位對齊成公分：${m} 公尺 = ${m * 100} 公分，再加 ${cm} 公分得到 ${ans} 公分。`,
            `為什麼${kid2}不能直接把「${m} + ${cm}」當成總長度？`,
            "因為公尺和公分代表的單位大小不同，必須先換算成同單位才能相加",
            ["因為公尺的數字太小不能直接加", "因為彩帶接起來一定要先乘以 10"], rng);
        }
        if (arch === 1) {
          const box = 4 + (k % 9);
          const take = 1 + ((k * 3) % (box - 1));
          const item = ["鳳梨酥", "布丁", "蛋塔", "草莓", "蛋黃酥"][k % 5];
          return buildQuestion(qid, grade, pillar,
            "🍰 伴手禮分裝站",
            `${place}的點心攤上，每一盒${item}固定裝有 ${box} 個。${kid}打開一盒拿走了 ${take} 個分給同學，老師請他用「盒」為單位記錄拿走的份量。`,
            `如果把 1 盒當作整體「1」，${kid}應該在紀錄表上填寫「幾盒」${item}？`,
            svgBar(box, take, `1 盒 = ${box} 個，拿走 ${take} 個`),
            `${take}/${box} 盒`, `${box}/${take} 盒`,
            "單位混淆：分母代表「1 盒被平分成幾份」，分子才是拿走的份數！",
            [`${take} 盒`, `${box - take}/${box} 盒`],
            `把「1 盒（${box} 個）」重新定義為整體「1」，每個佔 1/${box} 盒，拿走 ${take} 個就是 ${take}/${box} 盒。`,
            "紀錄表問「幾盒」時，分母應該填哪一個數字？",
            "1 盒裡面全部的個數（整體「1」被平分的份數）",
            ["拿走的個數", "盒子裡剩下的個數"], rng);
        }
        if (arch === 2) {
          const d = 5 + (k % 7);
          const a = 1 + (k % Math.floor(d / 2));
          const b = 1 + ((k + 2) % Math.max(1, d - a - 1));
          const food = ["手作披薩", "蔥油餅", "千層派", "起司蛋糕", "鬆餅"][k % 5];
          return buildQuestion(qid, grade, pillar,
            "🍕 班級派對廚房",
            `${place}訂了一張大${food}，老闆平均切成 ${d} 片。${kid}吃了 ${a}/${d} 張，${kid2}吃了 ${b}/${d} 張。他們想知道兩人一共吃了幾張${food}。`,
            `請問兩人合起來共吃了幾張${food}？`,
            svgDualBars(d, a, d, b, `每一片都是 1/${d} 張（同單位）`),
            `${a + b}/${d} 張`, `${a + b}/${d * 2} 張`,
            "SOP 陷阱：把分母也相加了！分母是「每片多大的單位」，吃越多片並不會把原本的披薩越切越小！",
            [`${a + b}/${d + 1} 張`, `${Math.abs(a - b) + 1}/${d} 張`],
            `${a} 個「1/${d}」加上 ${b} 個「1/${d}」，合起來是 ${a + b} 個「1/${d}」，也就是 ${a + b}/${d} 張。`,
            "為什麼同分母分數相加時，分母不用加起來？",
            "因為分母代表每一片的單位大小，片數增加不會改變原本的切法",
            ["因為分母加起來數字會太大", "因為規定只有分子可以做加法"], rng);
        }
        const start = 1 + (k % 6);
        const sub = [4, 5, 10][k % 3];
        const stepIdx = 1 + ((k * 2) % (sub - 1));
        const valStr = sub === 10 ? `${start}.${stepIdx}` : `${start} 又 ${stepIdx}/${sub}`;
        const trapStr = sub === 10 ? `${start + stepIdx}` : `${start + stepIdx}/${sub}`;
        const sport = ["立定跳遠", "紙飛機飛行", "彈珠滾動", "遙控車衝刺"][k % 4];
        return buildQuestion(qid, grade, pillar,
          "🏃 運動會量測組",
          `體育課進行「${sport}」比賽，地上量尺把「${start} 公尺到 ${start + 1} 公尺」之間平分成 ${sub} 小格。${kid}的成績剛好落在 ${start} 公尺右邊第 ${stepIdx} 小格（紅點處）。`,
          `請問裁判應該把${kid}的成績登記為多少公尺？`,
          svgNumberLine(start, start + 2, 1, start + stepIdx / sub, "紅點", sub),
          `${valStr} 公尺`, `${trapStr} 公尺`,
          "數線對齊陷阱：把 1 小格誤當成 1 公尺來數了！",
          [sub === 10 ? `${start}.0${stepIdx} 公尺` : `${start} 又 ${sub - stepIdx}/${sub} 公尺`, `${start + 1}.${stepIdx} 公尺`],
          `每一大格是 1 公尺，平分成 ${sub} 小格後每小格代表 1/${sub} 公尺，所以從 ${start} 往右 ${stepIdx} 小格就是 ${valStr} 公尺。`,
          null, null, null, rng);
      }

      if (pillar === "r") {
        if (arch === 0) {
          const base = 5 + (k % 12);
          const mult = 3 + (k % 6);
          const total = base * mult;
          const craft = ["中國結流蘇", "營火旗幟", "書籤緞帶", "手作手環"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🎀 美勞工坊任務",
            `美勞老師在黑板寫著備忘：「${base} × ${mult} = ${total}」。現在倉庫裡有一捲長 ${total} 公分的緞帶，做 1 個${craft}固定需要 ${base} 公分。`,
            `不重新列直式除法，善用黑板上的關係，這捲緞帶剛好可以做幾個${craft}？`,
            svgTape(`整捲緞帶`, total, `${total} 公分`, `做 1 個`, base, `${base} 公分`, "乘除互逆：總量 ÷ 單位量 = 份數"),
            `${mult} 個`, `${total - base} 個`,
            "加法思維陷阱：用減法算差額，而不是用乘除互逆看「包含幾個單位」！",
            [`${base} 個`, `${mult + 1} 個`],
            `乘法與除法互為逆運算：${mult} 個 ${base} 合起來是 ${total}，反過來 ${total} 裡面正好包含 ${mult} 個 ${base}。`,
            null, null, null, rng);
        }
        if (arch === 1) {
          const x = 6 + k; // 6..30 unique
          const m = 3 + (k % 4);
          const diff = x * (m - 1);
          const col = ["集點貼紙", "寶可夢卡", "閱讀護照印章", "運動幣"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "⭐ 班級集點挑戰",
            `${kid}本學期收集了 ${x} 張${col}，${kid2}收集的數量剛好是${kid}的 ${m} 倍。兩人想比較彼此的差距。`,
            `請問${kid2}比${kid}「多」收集了幾張${col}？`,
            svgTape(kid, 1, `${x} 張 (1份)`, kid2, m, `${m} 份`, `${kid2}比${kid}多 ${m - 1} 份`),
            `${diff} 張`, `${x * m} 張`,
            `審題與倍數陷阱：算出了${kid2}全部的數量（${x * m} 張），卻忘了題目問的是「相差幾張」！`,
            [`${x + m} 張`, `${x * (m + 1)} 張`],
            `${kid2}有 ${m} 份、${kid}有 1 份，所以相差 (${m} - 1) = ${m - 1} 份，也就是 ${x} × ${m - 1} = ${diff} 張。`,
            "想快速算出兩人相差幾張，除了先算全部再相減，還可以怎麼看？",
            `${kid2}是 ${m} 份、${kid}是 1 份，直接算多出來的 ${m - 1} 份`,
            [`直接把 ${x} 加上 ${m}`, `直接把 ${x} 乘以 ${m}`], rng);
        }
        if (arch === 2) {
          const per = 4 + (k % 8);
          const bags = 5 + (k % 9);
          const tot = per * bags;
          const snack = ["手工餅乾", "金桔軟糖", "杏仁瓦片", "小泡芙"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🍪 園遊會包裝線",
            `${place}烘焙組烤了 ${tot} 塊${snack}，規定每 ${per} 塊裝成 1 袋販賣。${kid}在白板上寫下算式「${tot} ÷ ${per} = ${bags}」。`,
            `請問算式中的商「${bags}」在這個情境裡代表什麼意義？`,
            svgBar(Math.min(bags, 10), 1, `總共 ${tot} 塊，每袋裝 ${per} 塊`),
            `這批${snack}一共可以裝成 ${bags} 袋`, `每一袋裡面要裝 ${bags} 塊${snack}`,
            "除法意義混淆：把「可裝幾袋（份數）」和「每袋裝幾塊（單位量）」搞反了！",
            [`分裝完後還剩下 ${bags} 塊${snack}`, `總共賣出了 ${bags} 元`],
            `已知總數 ${tot} 與每袋單位量 ${per} 塊，除出來的商代表「可以裝成 ${bags} 袋」（包含除）。`,
            null, null, null, rng);
        }
        const unitP = 15 + (k % 9) * 5;
        const n1 = 3 + (k % 5);
        const extra = 2 + ((k + 1) % 4);
        const item = ["彩色筆組", "筆記本", "資料夾", "水彩顏料"][k % 4];
        return buildQuestion(qid, grade, pillar,
          "🛒 文具店採購單",
          `文具店 1 盒${item}賣 ${unitP} 元。${kid}原本幫班上訂了 ${n1} 盒，結帳前老師臨時通知改成買 ${n1 + extra} 盒。`,
          `請問${kid}需要比原本預算「多付」多少元？`,
          svgTape(`原本 ${n1} 盒`, n1, `${n1} 盒`, `改成 ${n1 + extra} 盒`, n1 + extra, `多買 ${extra} 盒`, `每盒單價 ${unitP} 元`),
          `${unitP * extra} 元`, `${unitP * (n1 + extra)} 元`,
          "沒有聚焦變化量：算出了改單後的全部總價，而不是「多付」的金額！",
          [`${unitP * n1 + 5} 元`, `${unitP + extra} 元`],
          `只要聚焦多出來的 ${extra} 盒：${unitP} × ${extra} = ${unitP * extra} 元，不用前後總價都重算再相減。`,
          null, null, null, rng);
      }

      if (pillar === "a") {
        if (arch === 0) {
          const money = 100 + (k % 6) * 50;
          const p = 15 + (k % 7) * 5;
          const qty = 2 + (k % 4);
          const item = ["自動鉛筆", "橡皮擦", "立可帶", "螢光筆"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🧾 便利商店收銀員",
            `${kid}帶了 ${money} 元去買文具，挑了 ${qty} 個單價 ${p} 元的${item}。店長請實習生用「一條算式」把找零金額輸入收銀機。`,
            `哪一條併式正確打包了這個結帳邏輯？`,
            svgTape("帶的錢", money, `${money} 元`, `買 ${qty} 個`, p * qty, `${p}×${qty} 元`, "把兩步驟壓縮成一條算式"),
            `${money} - ${p} × ${qty}`, `(${money} - ${p}) × ${qty}`,
            "括號陷阱：加上括號會變成「先付 1 個的錢，再把剩下的錢乘以數量」，完全不符結帳邏輯！",
            [`${p} × ${qty} - ${money}`, `${money} - ${p} + ${qty}`],
            `先算總花費 ${p} × ${qty}，再用帶的錢 ${money} 扣除，依先乘除後加減寫成 ${money} - ${p} × ${qty}。`,
            null, null, null, rng);
        }
        if (arch === 1) {
          const start = 3 + (k % 11);
          const diff = 3 + (k % 7);
          const seq = [start, start + diff, start + 2 * diff, start + 3 * diff, "?"];
          const ans = start + 4 * diff;
          return buildQuestion(qid, grade, pillar,
            "🌱 植物生長觀察日誌",
            `${kid}在自然課記錄綠豆芽每天的高度（公釐）：第 1 天 ${seq[0]}、第 2 天 ${seq[1]}、第 3 天 ${seq[2]}、第 4 天 ${seq[3]}。`,
            `如果豆芽照這個穩定速度生長，預測第 5 天會長到多少公釐？`,
            svgBoxes(seq, "從前四天數據歸納每日固定增長量"),
            `${ans} 公釐`, `${ans + diff} 公釐`,
            "跳格誤差：多加了一次每天的增長量！",
            [`${ans - 1} 公釐`, `${start + 3 * diff + 1} 公釐`],
            `觀察相鄰兩天差值：每天固定長高 ${diff} 公釐，因此第 5 天預測為 ${start + 3 * diff} + ${diff} = ${ans} 公釐。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const a = 12 + k; // 12..36 unique
          const x = 8 + (k % 15);
          const sum = a + x;
          return buildQuestion(qid, grade, pillar,
            "⚖️ 科學天平秤重室",
            `自然課時，${kid}把一包未知重量的紅豆（□ 克）和一顆 ${a} 克砝碼一起放左盤，右盤放 ${sum} 克砝碼後，天平剛好水平平衡。`,
            `請問這包紅豆重多少克？`,
            svgScale(`紅豆 □ + ${a}g`, `${sum}g`),
            `${x} 克`, `${sum + a} 克`,
            "關鍵字反射陷阱：看到左盤有「+」，就順手把兩數相加，反而讓紅豆比總重還重！",
            [`${x + 2} 克`, `${Math.abs(a - x) || x + 3} 克`],
            `要維持天平平衡，兩邊同時拿掉 ${a} 克，右盤剩下 ${sum} - ${a} = ${x} 克，就是紅豆重量。`,
            null, null, null, rng);
        }
        const a = 60 + (k % 6) * 10;
        const b = 12 + (k % 9);
        const c = 8 + (k % 8);
        const ans = a - (b + c);
        return buildQuestion(qid, grade, pillar,
          "🥤 早餐店找零核對",
          `${kid}帶著 ${a} 元去早餐店，買了 ${b} 元的豆漿和 ${c} 元的蛋餅。${kid2}寫「${a} - ${b} + ${c}」，${kid}寫「${a} - (${b} + ${c})」。`,
          `請問誰的算式正確？最後應該找回多少元？`,
          svgTape("帶的錢", a, `${a} 元`, "兩樣共花", b + c, `${b} + ${c} 元`, "括號把兩筆花費打包一起扣"),
          `${kid}正確，找回 ${ans} 元`, `${kid2}正確，找回 ${a - b + c} 元`,
          "去括號陷阱：沒加括號的寫法變成「付完豆漿錢後，老闆反而多給你蛋餅錢」！",
          [`兩人算出來一樣，都是 ${ans} 元`, `找回 ${a - b} 元`],
          `豆漿和蛋餅都是花費，必須先用括號合併 (${b} + ${c}) = ${b + c} 再一起扣除，剩下 ${ans} 元。`,
          null, null, null, rng);
      }

      if (pillar === "g") {
        if (arch === 0) {
          const s = 3 + (k % 10);
          const peri = s * 6;
          const mat = ["巧拼地墊", "正方形餐桌", "花圃磚塊", "展示背板"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🧩 教室佈置規劃師",
            `${kid}把 2 塊邊長都是 ${s} 公分的正方形${mat}緊密拼成一個長方形，準備在拼好後的「最外圍一圈」貼上防撞邊條。`,
            `請問至少需要準備多長的防撞邊條（周長）？`,
            svgBar(2, 2, `兩塊邊長 ${s} cm 正方形相拼（中間貼合邊不貼邊條）`, "#0d9488"),
            `${peri} 公分`, `${s * 8} 公分`,
            "邊界陷阱：把兩個正方形的周長直接相加，忘了中間貼合的 2 條邊已經藏在裡面，不需要貼邊條！",
            [`${s * s * 2} 公分`, `${s * 4} 公分`],
            `周長是外圍一維邊界總長，拼成長方形後外圍只有 6 段邊長：${s} × 6 = ${peri} 公分。`,
            "兩塊正方形拼成一個長方形後，面積和周長發生了什麼變化？",
            "總面積不變，但總周長會變短（少了中間貼合的兩條邊）",
            ["總面積和總周長都完全不變", "總面積變大，總周長也變大"], rng);
        }
        if (arch === 1) {
          const w = 10 + (k % 11);
          const h = 6 + (k % 8);
          const peri = (w + h) * 2;
          return buildQuestion(qid, grade, pillar,
            "✂️ 卡片金邊設計室",
            `${kid}有一張長 ${w} 公分、寬 ${h} 公分的長方形色紙，為了做造型，從右上角剪掉了一小塊長方形（沒量剪掉幾公分），接著要在剩下色紙的四周貼滿金邊。`,
            `請問金邊總長（剩下圖形的周長）是多少公分？`,
            svgGeoShape("lshape", { top: `${w} cm`, left: `${h} cm`, note: "把內凹的兩段邊向外平移！" }),
            `${peri} 公分（和剪之前一樣長）`, `無法計算（因為沒量剪掉的邊長）`,
            "直覺誤判：以為剪掉一塊紙，外圍邊長就變短！其實剪掉的是「面積」，周長可透過平移還原！",
            [`${peri - 4} 公分`, `${w * h} 公分`],
            `把凹進去的水平邊往上推、垂直邊往右推，剛好補回原本長方形的外框！因此周長維持 (${w}+${h})×2 = ${peri} 公分。`,
            "為什麼不用量剪掉多大塊，就能確定金邊總長？",
            "因為內凹的兩段邊平移出去後，長度剛好等於原本剪掉的外角兩邊",
            ["因為周長永遠等於長乘以寬", "因為剪掉一角面積也不會變"], rng);
        }
        if (arch === 2) {
          const r = 3 + (k % 9);
          const cnt = 2 + (k % 4);
          const len = r * 2 * cnt;
          const obj = ["圓形月餅", "杯墊", "圓形徽章", "起司塔"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "📦 禮盒包裝設計師",
            `工廠要幫 ${cnt} 個一樣大的${obj}設計長條形禮盒，讓它們剛好緊密排成一排。測量每個圓形${obj}的「半徑」都是 ${r} 公分。`,
            `請問這個長條禮盒的內部長度至少要設計幾公分才裝得下？`,
            svgBar(cnt, cnt, `${cnt} 個圓緊密並排（每個圓寬 = 直徑 = 2×半徑）`, "#7c3aed"),
            `${len} 公分`, `${r * cnt} 公分`,
            "半徑直徑混淆：把半徑直接當成整個圓的寬度來乘，盒子會做小一半裝不下！",
            [`${r * 2} 公分`, `${len + r} 公分`],
            `一個圓佔據的寬度是「直徑」= 2 × ${r} = ${r * 2} 公分，排 ${cnt} 個需要 ${r * 2} × ${cnt} = ${len} 公分。`,
            null, null, null, rng);
        }
        const l = 5 + (k % 9);
        const w = 3 + (k % 6);
        const task = k % 2 === 0 ? "四周圍上防風網" : "內部鋪滿人造草皮";
        const isPeri = k % 2 === 0;
        return buildQuestion(qid, grade, pillar,
          "🌻 校園開心農場",
          `班上認養了一塊長 ${l} 公尺、寬 ${w} 公尺的長方形菜園，本週的任務是在菜園「${task}」。`,
          `請問這項任務要計算的是周長還是面積？所需數值是多少？`,
          svgTape(`長 ${l} m`, l, `長 ${l}m`, `寬 ${w} m`, w, `寬 ${w}m`, isPeri ? "圍外框 = 一維周長" : "鋪內部 = 二維面積"),
          isPeri ? `周長，${(l + w) * 2} 公尺` : `面積，${l * w} 平方公尺`,
          isPeri ? `面積，${l * w} 平方公尺` : `周長，${(l + w) * 2} 公尺`,
          "維度與情境混淆：圍外框量的是「一維周長（公尺）」，鋪滿內部量的是「二維面積（平方公尺）」！",
          [isPeri ? `周長，${l + w} 公尺` : `面積，${(l + w) * 2} 平方公尺`, isPeri ? `面積，${(l + w) * 2} 平方公尺` : `周長，${l * w} 公尺`],
          isPeri
            ? `四周圍網子量的是外圍邊界長度，屬一維周長：(${l} + ${w}) × 2 = ${(l + w) * 2} 公尺。`
            : `內部鋪草皮量的是平面覆蓋大小，屬二維面積：${l} × ${w} = ${l * w} 平方公尺。`,
          null, null, null, rng);
      }

      // g3 m
      if (arch === 0) {
        const b = 18 + k; // 18..42 unique
        const d = 5 + (k % 11);
        const a = b + d;
        const game = ["大隊接力積分", "投籃機得分", "閱讀累積點數", "趣味競賽分數"][k % 4];
        return buildQuestion(qid, grade, pillar,
          "🏅 運動會計分板",
          `${game}公布：紅隊拿到 ${a} 分，廣播宣布「紅隊比藍隊多 ${d} 分」，但藍隊的分數燈號剛好故障沒亮。`,
          `請問藍隊實際拿到幾分？`,
          svgTape("紅隊", a, `${a} 分`, "藍隊", b, `? 分（少 ${d}）`, "紅隊比較多 → 藍隊比較少！"),
          `${b} 分`, `${a + d} 分`,
          "SOP 關鍵字陷阱：看到「多」就直接用加法！要先畫線段圖看清楚誰多誰少！",
          [`${b - 2} 分`, `${a - 1} 分`],
          `紅隊已經是比較高的那一方（${a} 分），所以藍隊比紅隊少 ${d} 分：${a} - ${d} = ${b} 分。`,
          "為什麼廣播說「比藍隊多」，算藍隊分數時卻要用減法？",
          "因為紅隊比較多，反推比較少的藍隊就要從紅隊扣掉差額",
          ["因為只要看到「比」就一定用減法", "因為藍隊的分數不能太高"], rng);
      }
      if (arch === 1) {
        const v1 = 10 + (k % 8) * 2, v2 = 16 + (k % 7) * 3, v3 = 8 + (k % 6) * 2, v4 = 14 + (k % 5) * 3;
        const items = [{ k: "蘋果", v: v1 }, { k: "香蕉", v: v2 }, { k: "葡萄", v: v3 }, { k: "橘子", v: v4 }];
        const maxV = Math.max(v1, v2, v3, v4), minV = Math.min(v1, v2, v3, v4);
        return buildQuestion(qid, grade, pillar,
          "📊 營養午餐水果票選",
          `學校營養師調查各班最想吃的水果，並畫成下面的長條圖（第 ${k + 1} 批樣本）。`,
          `根據圖表，最高票與最低票的水果「相差」幾票？`,
          svgChart("bar", items, "班級最愛水果票選（票）"),
          `${maxV - minV} 票`, `${maxV + minV} 票`,
          "題意誤讀：算成最高與最低相加，而不是「相差」！",
          [`${maxV} 票`, `${maxV - minV + 2} 票`],
          `從圖表讀出最高為 ${maxV} 票、最低為 ${minV} 票，兩者相差 ${maxV} - ${minV} = ${maxV - minV} 票。`,
          null, null, null, rng);
      }
      if (arch === 2) {
        const h1 = 8 + (k % 5);
        const m1 = 35 + (k % 5) * 5;
        const addM = 30 + (k % 4) * 5;
        const totM = m1 + addM;
        const nh = h1 + Math.floor(totM / 60);
        const nm = totM % 60;
        const ans = `${nh} 時 ${String(nm).padStart(2, "0")} 分`;
        const trapM = totM % 100;
        const trap = `${h1 + 1} 時 ${String(trapM).padStart(2, "0")} 分`;
        const show = ["科博館劇場", "兒童電影院", "天文館星象秀", "偶戲演出"][k % 4];
        return buildQuestion(qid, grade, pillar,
          "🎬 假日出遊時刻表",
          `${kid}一家人去看「${show}」，場次從 ${h1} 時 ${m1} 分開演，片長共 ${addM} 分鐘。爸爸預約了散場後的接駁車。`,
          `請問節目結束的正確時間是幾時幾分？`,
          svgNumberLine(0, 120, 30, totM, `${totM}分`, 2),
          ans, trap === ans ? `${nh} 時 ${String((nm + 10) % 60).padStart(2, "0")} 分` : trap,
          "進位單位陷阱：時間是「60 進位」，不是 100 進位喔！",
          [`${nh + 1} 時 ${String(nm).padStart(2, "0")} 分`, `${h1} 時 ${totM} 分`],
          `分鐘合計 ${m1} + ${addM} = ${totM} 分，滿 60 分進位成 1 小時後剩 ${nm} 分，故為 ${ans}。`,
          null, null, null, rng);
      }
      const a = 4 + (k % 7), b = 10 + (k % 9), c = 2 + (k % 5);
      return buildQuestion(qid, grade, pillar,
        "✍️ 數學故事編劇室",
        `老師在白板寫下一條算式「(${a} + ${c}) × ${b}」，請同學幫這條算式編一個合理的校園生活故事。`,
        `下面哪一位同學編的故事「完全符合」這條算式的運算結構？`,
        svgBoxes([`${a} + ${c}`, "×", `${b}`], "抽象符號 → 生活情境翻譯"),
        `每組原本有 ${a} 人，後來又加入 ${c} 人，共有 ${b} 組，全部有幾人？`,
        `一袋有 ${a} 顆糖，買了 ${b} 袋後老闆再多送 ${c} 顆，全部有幾顆？`,
        "結構翻譯錯誤：老闆多送的糖果只送一次，沒有跟著每一袋一起乘以 " + b + "！",
        [`全校有 ${b} 人，分成 ${a} 組，每組再發 ${c} 枝筆`, `原本有 ${a} 元，花了 ${c} 元後，又存了 ${b} 天`],
        `括號 (${a} + ${c}) 代表「每一組先合併成新的人數」，再乘以 ${b} 組，兩者都要一起乘以 ${b}。`,
        null, null, null, rng);
    }

    // ============================ GRADE 4 ============================
    if (grade === "g4") {
      if (pillar === "u") {
        if (arch === 0) {
          const d = 3 + (k % 6);
          const n = 1 + (k % (d - 1));
          const mult = 2 + (k % 4);
          const nd = d * mult, nn = n * mult;
          const trapN = n + (nd - d);
          return buildQuestion(qid, grade, pillar,
            "🎂 蛋糕店切分師",
            `客人買了一盒切好 ${d} 片的草莓派，吃了 ${n} 片（${n}/${d} 盒）。現在店裡改推出切得更細、每盒 ${nd} 片的新包裝，${kid}想吃「跟原本一樣多」的份量。`,
            `請問${kid}在新包裝裡要拿幾片，才會跟原本的 ${n}/${d} 盒一樣多？`,
            svgDualBars(d, n, nd, nn, "擴分核心：切法變細，但總量不變"),
            `${nn} 片（${nn}/${nd} 盒）`, `${trapN} 片（${trapN}/${nd} 盒）`,
            `加法擴分陷阱：看到分母多了 ${nd - d}，就把分子也加 ${nd - d}！切細必須等比例「同乘」！`,
            [`${n} 片（${n}/${nd} 盒）`, `${nn + 1} 片（${nn + 1}/${nd} 盒）`],
            `從 ${d} 片變成 ${nd} 片是每片再細分成 ${mult} 小片，原本的 ${n} 片也變成 ${n} × ${mult} = ${nn} 片。`,
            "為什麼想保持份量不變，分子和分母要「同乘」而不是「同加」？",
            "因為每一大片都被細分成相同倍數的小片，份數會等比例放大",
            ["因為乘法比加法算得快", "因為分數本來就不能用加法"], rng);
        }
        if (arch === 1) {
          const a1 = 1 + (k % 6), a2 = 2 + (k % 7);
          const b2 = 3 + (k % 6);
          const ans = (a1 + a2 / 10 + b2 / 100).toFixed(2);
          const trap = (a1 + (a2 + b2) / 10).toFixed(1);
          return buildQuestion(qid, grade, pillar,
            "🧪 科學實驗室量筒",
            `${kid}調配植物營養液，先倒入 ${a1}.${a2} 公升的水，再滴入 0.0${b2} 公升的濃縮液。${kid2}把最右邊的數字對齊相加，算成 ${trap} 公升。`,
            `請問調配後的正確總容量是多少公升？`,
            svgTape(`${a1}.${a2} L`, 80, `${a2} 個 0.1`, `0.0${b2} L`, 20, `${b2} 個 0.01`, "十分位對十分位，百分位對百分位"),
            `${ans} 公升`, `${trap} 公升`,
            "末位對齊陷阱：把 0.1（十分位）和 0.01（百分位）不同位值混在一起加了！",
            [`${a1}.${a2 + b2} 公升`, `${(Number(ans) + 0.1).toFixed(2)} 公升`],
            `${a1}.${a2} 的 ${a2} 代表 ${a2} 個 0.1，0.0${b2} 代表 ${b2} 個 0.01，小數點對齊相加得 ${ans} 公升。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const d = 4 + (k % 7);
          const w = 2 + (k % 4);
          const rem = 1 + (k % (d - 1));
          const num = w * d + rem;
          return buildQuestion(qid, grade, pillar,
            "🥐 烘焙坊盤點表",
            `每 1 盤手工麵包固定裝 ${d} 個，點心師傅今天一共烤出 ${num} 個（也就是 ${num}/${d} 盤），老闆請${kid}換算成「幾盤又幾分之幾盤」方便裝箱。`,
            `請問一共可以裝成幾盤？`,
            svgBar(d, rem, `每 ${d} 個 1/${d} 盤湊成 1 整盤`),
            `${w} 又 ${rem}/${d} 盤`, `${w} 又 ${rem}/${num} 盤`,
            `單位遺失：分母代表每盤裝 ${d} 個，不會變成總數 ${num}！`,
            [`${w + 1} 又 ${rem}/${d} 盤`, `${w - 1} 又 ${rem + d}/${d} 盤`],
            `每 ${d} 個湊成 1 整盤，${num} ÷ ${d} = ${w} 餘 ${rem}，所以是 ${w} 又 ${rem}/${d} 盤。`,
            null, null, null, rng);
        }
        const km = 2 + (k % 7);
        const m = 50 + (k % 9) * 100;
        const ans = Number((km + m / 1000).toFixed(3));
        return buildQuestion(qid, grade, pillar,
          "🚴 河濱自行車步道",
          `週末親子騎車，導航顯示從起點到終點共 ${km} 公里 ${m} 公尺。運動手錶 App 規定必須以「公里」為單位輸入小數。`,
          `請問${kid}應該在 App 裡輸入多少公里？`,
          svgNumberLine(km, km + 1, 0.5, km + m / 1000, "終點", 5),
          `${ans} 公里`, m < 100 ? `${km}.${m} 公里` : `${km}.0${m / 10} 公里`,
          `十進位位值陷阱：1 公里 = 1000 公尺，${m} 公尺是 ${m}/1000 公里，不能直接把數字黏在小數點後！`,
          [`${km * 100 + m} 公里`, `${Number((ans + 0.1).toFixed(2))} 公里`],
          `1000 公尺 = 1 公里，故 ${m} 公尺 = ${m / 1000} 公里，合計 ${ans} 公里。`,
          null, null, null, rng);
      }

      if (pillar === "r") {
        if (arch === 0) {
          const x = 12 + k; // 12..36 unique
          const m = 3 + (k % 4);
          const sum = x * (m + 1);
          return buildQuestion(qid, grade, pillar,
            "📚 班級圖書角盤點",
            `圖書股長整理書櫃，發現故事書數量剛好是漫畫書的 ${m} 倍，這兩種書合起來一共有 ${sum} 本。`,
            `請問書櫃裡的「漫畫書」有幾本？`,
            svgTape("漫畫書", 1, "1 份 (?)", "故事書", m, `${m} 份`, `合計共 ${m + 1} 份 = ${sum} 本`),
            `${x} 本`, `${Math.round(sum / m)} 本`,
            `份數漏算陷阱：直接用總數除以 ${m}，忘了把漫畫書自己本身的「1 份」算進去！`,
            [`${x * m} 本`, `${x + m} 本`],
            `漫畫書 1 份 + 故事書 ${m} 份 = 共 ${m + 1} 份，所以 1 份（漫畫書）= ${sum} ÷ ${m + 1} = ${x} 本。`,
            "算漫畫書本數時，為什麼要除以 (倍數 + 1) 而不是直接除以倍數？",
            "因為總本數包含故事書的份數，以及漫畫書自己本身的 1 份",
            ["因為題目有兩種書所以要加 1", "因為除不盡所以才加 1"], rng);
        }
        if (arch === 1) {
          const s = 3 + (k % 8);
          const mult = 2 + (k % 3);
          const areaMult = mult * mult;
          const proj = ["海報背板", "像素拼豆畫", "社團旗幟", "手工方巾"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🎨 社團海報放大企劃",
            `${kid}設計了一張邊長 ${s} 公分的正方形${proj}，校慶時要把它的每一條邊都放大成原來的 ${mult} 倍。採購組需要估算新版本的顏料用量（與面積成正比）。`,
            `請問放大後的面積會變成原來的幾倍？`,
            svgTape("原正方形", 1, `邊長 ${s}`, "放大後", mult, `長寬都 ×${mult}`, "長變大、寬也同時變大！"),
            `${areaMult} 倍`, `${mult} 倍`,
            `一維/二維混淆陷阱：以為邊長變 ${mult} 倍，面積也只變 ${mult} 倍！`,
            [`${mult * 2} 倍`, `${areaMult + 1} 倍`],
            `面積是「長 × 寬」二維結構：長變 ${mult} 倍、寬也變 ${mult} 倍，面積變為 ${mult} × ${mult} = ${areaMult} 倍。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const n1 = 3 + (k % 4);
          const u = 12 + (k % 9) * 3;
          const n2 = n1 + 2 + (k % 4);
          const drink = ["鮮乳", "無糖豆漿", "柳橙汁", "優酪乳"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🏪 超商團購比價",
            `超商架上 ${n1} 瓶${drink}賣 ${n1 * u} 元（單瓶無額外折扣）。${kid}家週末烤肉需要買 ${n2} 瓶。`,
            `照同樣的單價比例，買 ${n2} 瓶${drink}一共需要多少元？`,
            svgTape(`${n1} 瓶`, n1, `${n1 * u} 元`, `${n2} 瓶`, n2, "? 元", "先求 1 瓶單價（歸一思維）"),
            `${n2 * u} 元`, `${n1 * u + (n2 - n1)} 元`,
            "加法差額陷阱：以為多買幾瓶就只加幾元，沒有按比例縮放！",
            [`${(n2 + 1) * u} 元`, `${(n2 - 1) * u} 元`],
            `先求出單位量：1 瓶 = ${n1 * u} ÷ ${n1} = ${u} 元，買 ${n2} 瓶需 ${n2} × ${u} = ${n2 * u} 元。`,
            null, null, null, rng);
        }
        const d = (2 + (k % 7)) + (1 + (k % 8)) / 10;
        const m = 4 + (k % 6);
        const ans = (d * m).toFixed(1);
        const trap = (d * m * 10).toFixed(0);
        return buildQuestion(qid, grade, pillar,
          "📦 宅配包裹限重檢查",
          `小農寄送蜂蜜，每罐重 ${d.toFixed(1)} 公斤，一箱共裝 ${m} 罐。快遞員請${kid}先用估算確認總重是否小數點點錯。`,
          `不背小數點移位口訣，用整數估算判斷這箱蜂蜜的合理總重是多少？`,
          svgNumberLine(0, Math.ceil(d * m / 10) * 10 + 10, 10, d * m, "合理落點", 2),
          `${ans} 公斤`, `${trap} 公斤`,
          "小數點量級錯誤：忘了先用整數估算合理範圍！",
          [`${(d * m / 10).toFixed(2)} 公斤`, `${(d + m).toFixed(1)} 公斤`],
          `把 ${d.toFixed(1)} 估成約 ${Math.round(d)} 公斤，${Math.round(d)} × ${m} ≈ ${Math.round(d) * m} 公斤，因此合理答案必為 ${ans} 公斤。`,
          null, null, null, rng);
      }

      if (pillar === "a") {
        if (arch === 0) {
          const b = 2 + (k % 4);
          const c = 3 + (k % 5);
          const q = 4 + (k % 7);
          const a = b * c * q;
          return buildQuestion(qid, grade, pillar,
            "🎁 公益物資分裝站",
            `志工把 ${a} 枝鉛筆先平分給 ${b} 個年級，每個年級再平分給 ${c} 個班級，算式記作「${a} ÷ ${b} ÷ ${c}」。`,
            `如果想改成先算「總共分成幾班」再一次平分，哪一條算式結果完全相同？`,
            svgScale(`${a} ÷ ${b} ÷ ${c}`, "?"),
            `${a} ÷ (${b} × ${c})`, `${a} ÷ (${b} ÷ ${c})`,
            "連除括號陷阱：把 ÷ 放進括號時，總班數是年級數與班級數「相乘」！",
            [`${a} ÷ (${b} + ${c})`, `(${a} ÷ ${b}) × ${c}`],
            `先分 ${b} 份再分 ${c} 小份，總共分成 ${b} × ${c} 份，所以等於 ${a} ÷ (${b} × ${c}) = ${q} 枝。`,
            null, null, null, rng);
        }
        if (arch === 1) {
          const n = 5 + k; // 5..29 unique
          const ans = 2 * n + 2;
          return buildQuestion(qid, grade, pillar,
            "🍽️ 餐廳併桌規劃員",
            `親子餐廳的方桌 1 張可坐 4 人；2 張並排成長桌可坐 6 人；3 張並排可坐 8 人。今天有旅行團預約併排 ${n} 張方桌。`,
            `請問併排 ${n} 張方桌最多可以安排幾位客人入座？`,
            svgBoxes(["1張→4人", "2張→6人", "3張→8人", `${n}張→?`], "每多 1 張桌子多 2 人，左右兩端固定 2 人"),
            `${ans} 人`, `${4 * n} 人`,
            `直接倍數陷阱：直接用 4 × ${n}，沒扣掉桌子併在一起後中間不能坐人的位子！`,
            [`${2 * n} 人`, `${2 * n + 4} 人`],
            `每張桌子上下各坐 2 人（2×${n}），加上最左與最右兩端固定 2 人，規則為 2×${n} + 2 = ${ans} 人。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const w = 4 + (k % 10);
          const l = w + 3 + (k % 8);
          const peri = (l + w) * 2;
          return buildQuestion(qid, grade, pillar,
            "🚧 校園安全圍欄",
            `工友伯伯用一條長 ${peri} 公尺的警戒繩，剛好圍出一個長方形施工區，已知其中一條長邊是 ${l} 公尺。`,
            `請問這個施工區的「寬」應該是多少公尺？`,
            svgScale(`2 × (${l} + 寬)`, `${peri}`),
            `${w} 公尺`, `${peri - l} 公尺`,
            "公式反推陷阱：直接用總繩長減去長邊，忘了長方形有「兩組」長加寬！",
            [`${peri - l * 2} 公尺`, `${w + 2} 公尺`],
            `先除以 2 得到「一組長 + 寬」= ${peri / 2} 公尺，再減去長 ${l} 公尺，得寬 = ${w} 公尺。`,
            null, null, null, rng);
        }
        const a = 50 + (k % 7) * 10;
        const b = 15 + (k % 11);
        const c = 5 + (k % 8);
        return buildQuestion(qid, grade, pillar,
          "🏷️ 賣場折價券結帳",
          `${kid}有 ${a} 元，想買原價 ${b} 元、但折價 ${c} 元的商品，餘額列式為「${a} - (${b} - ${c})」。店員心算時決定先扣原價 ${b} 元再處理折價。`,
          `請問店員心算的等價算式應該是哪一條？`,
          svgScale(`${a} - (${b} - ${c})`, "?"),
          `${a} - ${b} + ${c}`, `${a} - ${b} - ${c}`,
          `去括號變號陷阱：先扣了完整的原價 ${b} 元等於多收了 ${c} 元，必須把 ${c} 元退還（加上去）！`,
          [`${a} + ${b} - ${c}`, `${a} - ${b} × ${c}`],
          `先扣掉原價 ${b} 元就多扣了折價的 ${c} 元，所以要把 ${c} 加回來：${a} - ${b} + ${c}。`,
          null, null, null, rng);
      }

      if (pillar === "g") {
        if (arch === 0) {
          const a1 = 30 + (k % 9) * 5;
          const a2 = 40 + (k % 7) * 5;
          const a3 = 180 - a1 - a2;
          return buildQuestion(qid, grade, pillar,
            "🪁 風箏骨架設計師",
            `${kid}製作三角形風箏，量角器壞了只能量其中兩個角，分別是 ${a1}° 和 ${a2}°，但組裝說明書需要填入第三個角的度數。`,
            `不用量角器，請問第三個角必定是多少度？`,
            svgGeoShape("triangle", { base: `${a1}° / ${a2}°`, h: `?°` }),
            `${a3}°`, `${360 - a1 - a2}°`,
            "內角和混淆：三角形內角和是 180°（平角），360° 是四邊形內角和！",
            [`${180 - a1}°`, `${a1 + a2}°`],
            `任何三角形三個角拼起來都是 180° 平角，故第三角 = 180° - ${a1}° - ${a2}° = ${a3}°。`,
            null, null, null, rng);
        }
        if (arch === 1) {
          const W = 10 + (k % 8), H = 8 + (k % 7);
          const cw = 3 + (k % 4), ch = 2 + (k % 4);
          const area = W * H - cw * ch;
          return buildQuestion(qid, grade, pillar,
            "🏠 陽台木地板估價",
            `家裡陽台原本是長 ${W} 公尺、寬 ${H} 公尺的大長方形，但角落擺了一個長 ${cw} 公尺、寬 ${ch} 公尺的冷氣室外機（不用鋪地板）。`,
            `請問實際需要鋪木地板的「L 型面積」是多少平方公尺？`,
            svgGeoShape("lshape", { top: `${W} m`, left: `${H} m`, note: `扣掉機台 ${cw}×${ch}` }),
            `${area} 平方公尺`, `${W * H + cw * ch} 平方公尺`,
            "割補方向錯誤：不用鋪的室外機區域應該用大面積「減去」，不是加上！",
            [`${(W + H) * 2} 平方公尺`, `${W * H} 平方公尺`],
            `用「先補完整再扣空白」的歸約思維：${W}×${H} - ${cw}×${ch} = ${W * H} - ${cw * ch} = ${area} 平方公尺。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const qs = [
            ["正方形地磚能不能歸類在「長方形」貨架區？", "可以，因為正方形也有 4 個直角（符合長方形定義）", "不行，因為長方形的長一定要比寬長", "幾何包含關係：正方形同時滿足長方形所有條件（4個直角），只是四邊更進一步等長！"],
            ["長方形桌面是不是一種特殊的平行四邊形？", "是，因為長方形的兩組對邊也互相平行", "不是，因為平行四邊形一定要斜斜的", "幾何定義陷阱：平行四邊形只要求「兩組對邊平行」，直角也是平行的一種！"],
            ["正方形風箏是不是一種特殊的菱形？", "是，因為正方形四條邊都等長（符合菱形定義）", "不是，因為菱形不能有直角", "菱形的核心定義是「四邊等長」，正方形四邊等長且四角為直角，故屬於菱形！"],
            ["梯形花圃是不是平行四邊形的一種？", "不是，因為梯形只有一組對邊平行", "是，因為梯形也有平行的邊", "平行四邊形需要「兩組」對邊都平行，梯形僅有一組。"]
          ];
          const pick = qs[k % 4];
          return buildQuestion(qid, grade, pillar,
            "🏛️ 幾何博物館分類員",
            `幾何展覽館正在幫展品貼分類標籤（展品編號 #${k + 1}），${kid}對這個分類問題感到猶豫：${pick[0]}`,
            `依據四邊形的數學定義，哪一個判斷才正確？`,
            svgGeoShape("parallelogram", { base: "對邊平行", h: "90°?", slant: "四邊包含關係" }),
            pick[1], pick[2], pick[3],
            ["不一定，要看邊長有沒有超過 10 公分", "無法判斷，要看圖形擺放角度"],
            pick[3], null, null, null, rng);
        }
        const faces = ["上底面", "左側面", "前面"];
        const opp = ["下底面", "右側面", "後面"];
        const fIdx = k % 3;
        const s = 3 + (k % 9);
        return buildQuestion(qid, grade, pillar,
          "🎲 桌上遊戲骰子工廠",
          `工廠裁切了 6 個邊長 ${s} 公分的正方形厚紙板組成正方體展開圖，準備摺成巨型遊戲骰子並在六面貼滿防水膜。`,
          `摺成立體後，「${faces[fIdx]}」的對面是哪一面？貼滿六面至少需要多大面積的防水膜？`,
          svgBar(6, 1, `6 個邊長 ${s} cm 正方形面（正方體表面）`, "#2563eb"),
          `${opp[fIdx]}，總面積 ${6 * s * s} 平方公分`, `${opp[fIdx]}，總面積 ${s * s * s} 平方公分`,
          "二維/三維單位混淆：貼防水膜是算「二維表面積（6個面）」，不是三維體積！",
          [`相鄰面，總面積 ${4 * s * s} 平方公分`, `${opp[fIdx]}，總面積 ${6 * s} 平方公分`],
          `正方體有 6 個全等正方形面，總表面積 = 6 × (${s}×${s}) = ${6 * s * s} 平方公分，${faces[fIdx]}對面為${opp[fIdx]}。`,
          null, null, null, rng);
      }

      // g4 m
      if (arch === 0) {
        const base = 18 + (k % 7);
        const d1 = 2 + (k % 3), d2 = 6 + (k % 5), d3 = 1 + (k % 2);
        const pts = [
          { k: "9點", v: base },
          { k: "10點", v: base + d1 },
          { k: "11點", v: base + d1 + d2 },
          { k: "12點", v: base + d1 + d2 + d3 }
        ];
        return buildQuestion(qid, grade, pillar,
          "🌡️ 校園氣象觀測站",
          `氣象社記錄今天上午（第 ${k + 1} 號觀測日）的氣溫變化並畫成折線圖，想找出太陽升溫最猛烈的時段。`,
          `請問哪一個時段的氣溫「上升得最快」（每小時升溫最多）？`,
          svgChart("line", pts, "上午氣溫變化折線圖 (°C)"),
          `10點到11點（上升 ${d2}°C）`, `11點到12點（因為 12 點溫度最高）`,
          "折線圖誤讀陷阱：把「數值最高」誤當成「上升最快」！上升速度要看線段斜度（差值）！",
          [`9點到10點（上升 ${d1}°C）`, `每個時段上升一樣快`],
          `比較各段差值：9→10點升 ${d1}°C，10→11點升 ${d2}°C，11→12點升 ${d3}°C，線段最陡的 10→11點上升最快。`,
          null, null, null, rng);
      }
      if (arch === 1) {
        const b1 = 12 + (k % 7), g1 = 14 + (k % 6);
        const b2 = 15 + (k % 6), g2 = 11 + (k % 8);
        const tot = b1 + g1 + b2 + g2;
        return buildQuestion(qid, grade, pillar,
          "🚌 校外教學遊覽車名單",
          `四年級校外教學統計表不小心沾到墨水：甲班男 ${b1} 人、女 ${g1} 人；乙班男 ${b2} 人、女生格被蓋住。只知道兩班參加總人數剛好是 ${tot} 人。`,
          `請問老師應該幫乙班女生補填幾人，才不會漏訂便當？`,
          svgBoxes([`甲:${b1}+${g1}`, `乙:${b2}+?`, `總計:${tot}`], "交叉表結構：總計減去已知三格"),
          `${g2} 人`, `${tot - b2} 人`,
          "局部遺漏陷阱：只減掉乙班男生，忘了把甲班男女也扣掉！",
          [`${g2 + 2} 人`, `${b1 + g1} 人`],
          `甲班共 ${b1 + g1} 人，所以乙班共 ${tot} - ${b1 + g1} = ${b2 + g2} 人，再減乙班男 ${b2} 人得 ${g2} 人。`,
          null, null, null, rng);
      }
      if (arch === 2) {
        const pairs = [
          ["3/4", 0.75, "0.7", 0.7], ["1/2", 0.5, "0.45", 0.45], ["4/5", 0.8, "0.75", 0.75],
          ["1/4", 0.25, "0.3", 0.3], ["3/5", 0.6, "0.65", 0.65]
        ];
        const p = pairs[k % pairs.length];
        const bigger = p[1] > p[3] ? p[0] : p[2];
        const smaller = p[1] > p[3] ? p[2] : p[0];
        const bev = ["燕麥奶", "鮮果汁", "紅茶拿鐵", "蜂蜜檸檬", "椰子水"][k % 5];
        return buildQuestion(qid, grade, pillar,
          "🧃 飲料容量比一比",
          `超商兩款${bev}標示方式不同（評比第 ${k + 1} 組）：甲牌寫「${p[0]} 公升」，乙牌寫「${p[2]} 公升」，但售價完全相同。`,
          `如果你希望買到容量比較多的那一瓶，應該選哪一款？`,
          svgNumberLine(0, 1, 0.25, p[1], p[0], 5),
          `選 ${bigger} 公升（因為 ${p[0]} = ${p[1]}）`, `選 ${smaller} 公升`,
          "跨表徵陷阱：沒把分數與小數翻譯成同一種語言就直接憑直覺猜！",
          ["兩瓶容量完全一樣大", "分數和小數單位不同不能比較"],
          `把 ${p[0]} 翻譯成小數是 ${p[1]}，在數線上與 ${p[2]} 對照立即可見 ${bigger} 公升比較多。`,
          null, null, null, rng);
      }
      const unit = 20 + (k % 9) * 5;
      const n = 3 + (k % 5);
      const disc = 10 + (k % 5) * 5;
      return buildQuestion(qid, grade, pillar,
        "🍱 外送平台團訂餐",
        `${kid}幫家人訂了 ${n} 份單價 ${unit} 元的便當，外送 App 結帳時使用了「整筆訂單折抵 ${disc} 元」的優惠券。`,
        `請問結帳畫面上最後應該要付多少元？`,
        svgTape(`${n}份原價`, n * unit, `${unit}×${n}`, `折價後`, n * unit - disc, `整筆折 ${disc} 元`, "文字與線段圖 → 併式"),
        `${n * unit - disc} 元`, `${(unit - disc) * n} 元`,
        `折扣範圍錯誤：優惠券是「整筆訂單」折 ${disc} 元，不是每份便當都折 ${disc} 元！`,
        [`${n * unit + disc} 元`, `${unit * n} 元`],
        `總原價 ${unit} × ${n} = ${n * unit} 元，再扣除一次優惠券 ${disc} 元，實付 ${n * unit - disc} 元。`,
        null, null, null, rng);
    }

    // ============================ GRADE 5 ============================
    if (grade === "g5") {
      if (pillar === "u") {
        if (arch === 0) {
          const pairs = [[2,3],[3,4],[2,5],[3,5],[4,5],[3,8],[2,7],[4,7],[5,6],[3,7]];
          const [d1, d2] = pairs[k % pairs.length];
          const n1 = 1 + (Math.floor(k / 10) % (d1 - 1));
          const n2 = 1;
          const [sn, sd] = simp(n1 * d2 + n2 * d1, d1 * d2);
          const ans = fmtFrac(sn, sd);
          const trap = `${n1 + n2}/${d1 + d2}`;
          const recipe = ["鬆餅粉", "黑糖漿", "鮮奶油", "抹茶粉", "果醬"][k % 5];
          return buildQuestion(qid, grade, pillar,
            "🥣 食譜份量調配師",
            `烘焙食譜需要「${n1}/${d1} 杯」${recipe}做餅皮，另外再加「${n2}/${d2} 杯」做淋醬。${kid}把分子分母各自相加，準備了 ${trap} 杯。`,
            `請問這道食譜實際上一共需要幾杯${recipe}？`,
            svgDualBars(d1, n1, d2, n2, `量杯單位不同（1/${d1} vs 1/${d2}），必須先通分對齊！`),
            `${ans} 杯`, `${trap} 杯`,
            "經典 SOP 陷阱：把不同大小的量杯（分母）直接相加！必須先換成相同刻度再加！",
            [`${n1 + n2}/${Math.max(d1, d2)} 杯`, `${n1 * n2}/${d1 * d2} 杯`],
            `先通分對齊成共同單位 1/${lcm(d1, d2)} 杯，分子等比例擴分後再相加，化簡得 ${ans} 杯。`,
            `為什麼 ${n1}/${d1} + ${n2}/${d2} 不能直接算成 ${trap}？`,
            "因為兩者切分的單位大小不同，必須先通分換成相同單位才能相加",
            ["因為分母相加數字會太大", "因為規定分數加法一定要相乘"], rng);
        }
        if (arch === 1) {
          const pizzas = 2 + (k % 5);
          const kids = pizzas + 1 + (k % 5);
          const ans = fmtFrac(pizzas, kids);
          const trap = fmtFrac(kids, pizzas);
          const food = ["蔥油餅", "手拍披薩", "海苔飯捲", "肉桂捲"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🏕️ 露營營火晚餐",
            `露營小隊烤了 ${pizzas} 條一樣大的${food}，要公平分給 ${kids} 位隊員吃。有人寫成 ${trap} 條，有人寫成 ${ans} 條。`,
            `請問每位隊員實際上可以分到幾條${food}？`,
            svgBar(kids, 1, `${pizzas} 條平分給 ${kids} 人 → ${pizzas} ÷ ${kids}`),
            `${ans} 條`, `${trap} 條`,
            "分子分母顛倒陷阱：看到大數就放分子！整數相除 a ÷ b = a/b，被平分的總量在分子！",
            [`1/${kids} 條`, `1/${pizzas} 條`],
            `每 1 條分給 ${kids} 人可得 1/${kids} 條，現在有 ${pizzas} 條，所以每人得 ${pizzas} ÷ ${kids} = ${ans} 條。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const L = 12 + (k % 9), W = 10 + (k % 6), H = 8 + (k % 5);
          const t = 1;
          const innerV = (L - 2 * t) * (W - 2 * t) * (H - t);
          const outerV = L * W * H;
          return buildQuestion(qid, grade, pillar,
            "🐠 水族箱換水任務",
            `自然教室有一個「無蓋」厚壓克力水族箱，從外面量長 ${L}、寬 ${W}、高 ${H} 公分，壓克力板厚度為 ${t} 公分。`,
            `請問這個水族箱最多能裝多少立方公分（毫升）的水？`,
            svgTape("外部尺寸", L, `${L}×${W}×${H}`, "內部空間", L - 2, `長寬各減2，高減1`, "容積看的是「內部」能裝水的空間"),
            `${innerV} 立方公分`, `${outerV} 立方公分`,
            "體積與容積混淆：直接拿外部尺寸相乘！壓克力板本身佔據了厚度，裝不了水！",
            [`${(L - 2) * (W - 2) * (H - 2)} 立方公分`, `${(L - 1) * (W - 1) * (H - 1)} 立方公分`],
            `無蓋箱體左右各扣 1cm、前後各扣 1cm、底部扣 1cm：內部 (${L - 2})×(${W - 2})×(${H - 1}) = ${innerV} 立方公分。`,
            null, null, null, rng);
        }
        const d = 4 + (k % 6);
        const n = 1 + (k % (d - 1));
        const mult = 2 + (k % 3);
        return buildQuestion(qid, grade, pillar,
          "📏 電子量尺刻度切換",
          `電子捲尺顯示一條線段長 ${n}/${d} 公尺，${kid}按下「細分模式」把顯示自動擴分成 ${n * mult}/${d * mult} 公尺，他驚呼線段變長了！`,
          `請問切換顯示後，這條線段在數線上的真實位置會怎麼改變？`,
          svgNumberLine(0, 1, 0.25, n / d, `${n}/${d}`, 4),
          `完全不動（代表同一個長度）`, `向右移動（變長成 ${mult} 倍）`,
          "等值觀念迷思：以為分子分母數字變大，實際長度就變長了！",
          [`向左移動（變短）`, `變成整數 ${mult} 公尺`],
          `擴分只是把量尺刻度切得更細，實際長度與數線位置完全不變。`,
          null, null, null, rng);
      }

      if (pillar === "r") {
        if (arch === 0) {
          const base = 3 + (k % 6);
          const a = base * (2 + (k % 3));
          const b = base * (3 + (k % 4));
          const g = gcd(a, b), l = lcm(a, b);
          if (k % 2 === 0) {
            return buildQuestion(qid, grade, pillar,
              "🎨 校園壁畫磁磚切割",
              `美術社有一塊長 ${a} 公分、寬 ${b} 公分的長方形木板，想全部切滿「大小相同且盡可能大」的正方形馬賽克磚，且不能有任何邊角料剩餘。`,
              `請問每塊正方形磁磚的邊長最大可以切幾公分？`,
              svgTape(`長 ${a}`, a, `${a} cm`, `寬 ${b}`, b, `${b} cm`, "把大木板「切割」成小塊 → 找公因數！"),
              `${g} 公分`, `${l} 公分`,
              "GCD/LCM 混淆陷阱：把大板切成小塊應該找「最大公因數」，不是「最小公倍數」！",
              [`${Math.min(a, b)} 公分`, `${g * 2} 公分`],
              `邊長必須同時整除 ${a} 與 ${b} 且最大，所以求最大公因數 (${a}, ${b}) = ${g} 公分。`,
              null, null, null, rng);
          }
          return buildQuestion(qid, grade, pillar,
            "🚌 轉運站公車調度",
            `轉運站裡，藍線接駁車每 ${a} 分鐘發一班，綠線接駁車每 ${b} 分鐘發一班。早上 8:00 兩線同時發車。`,
            `請問站長至少要再等幾分鐘，才能看到兩線公車再次「同時發車」？`,
            svgTape(`藍線週期`, a, `每 ${a} 分`, `綠線週期`, b, `每 ${b} 分`, "週期往後「累積重合」→ 找公倍數！"),
            `${l} 分鐘`, `${g} 分鐘`,
            "GCD/LCM 混淆陷阱：下次重合的時間必大於等於兩者週期，應該找「最小公倍數」！",
            [`${a + b} 分鐘`, `${a * b} 分鐘`],
            `經過時間必須同時是 ${a} 與 ${b} 的倍數，最小的是最小公倍數 [${a}, ${b}] = ${l} 分鐘。`,
            null, null, null, rng);
        }
        if (arch === 1) {
          const price = (2 + (k % 9)) * 100;
          const disc = [8, 7, 75, 85, 6][k % 5];
          const rate = disc < 10 ? disc / 10 : disc / 100;
          const pay = Math.round(price * rate);
          const save = price - pay;
          const item = ["防風外套", "直排輪", "後背包", "藍牙耳機", "羽球拍"][k % 5];
          return buildQuestion(qid, grade, pillar,
            "🛍️ 體育用品店週年慶",
            `店裡原價 ${price} 元的${item}正在特價「打 ${disc} 折」。${kid}以為打 ${disc} 折就是直接扣掉 ${Math.round(rate * 100)}%，只要付 ${save} 元。`,
            `請問結帳時這件${item}實際的售價是多少元？`,
            svgBar(10, Math.round(rate * 10), `打 ${disc} 折 = 付原價的 ${Math.round(rate * 100)}%`, "#d97706"),
            `${pay} 元`, `${save} 元`,
            `折數意義陷阱：打 ${disc} 折是付原價的「${Math.round(rate * 100)}%」，不是「扣掉 ${Math.round(rate * 100)}%」！`,
            [`${price - disc} 元`, `${pay + 50} 元`],
            `打 ${disc} 折代表售價是原價的 ${rate} 倍：${price} × ${rate} = ${pay} 元（省下 ${save} 元）。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const tot = 12 * (1 + (k % 7));
          const rem1 = tot - tot / 3;
          const secondUsed = rem1 / 2;
          const finalRem = rem1 - secondUsed;
          return buildQuestion(qid, grade, pillar,
            "🚰 露營區飲水桶管理",
            `露營營地準備了一桶 ${tot} 公升的飲用水，上午大家喝掉整桶的 1/3，下午又喝掉「剩下的」1/2。`,
            `營長要確認傍晚煮飯前，桶裡還剩下幾公升的水？`,
            svgDualBars(3, 1, 6, 2, `下午的 1/2 是「剩下 2/3」的一半，不是整桶的一半！`),
            `${finalRem} 公升`, `${tot / 6} 公升`,
            "基準量飄移陷阱：直接把 1/3 + 1/2 = 5/6，忘了下午的 1/2 是以「剩下的水」作為新的單位「1」！",
            [`${tot / 2} 公升`, `${secondUsed + 2} 公升`],
            `上午剩 ${tot} × (1 - 1/3) = ${rem1} 公升；下午喝掉 ${rem1} 的一半（${secondUsed} 公升），最後剩 ${finalRem} 公升。`,
            "為什麼不能直接用 1 - 1/3 - 1/2 來算剩下的比例？",
            "因為 1/3 和 1/2 參考的整體「1」不同，後者是剩下的部分",
            ["因為異分母不能相減", "因為水喝完就會蒸發"], rng);
        }
        const base = 15 + k; // 15..39 unique
        const mult = [0.6, 0.75, 0.8, 0.9, 0.4][k % 5];
        return buildQuestion(qid, grade, pillar,
          "🥗 減糖飲料配方估算",
          `原版珍珠奶茶每杯含糖 ${base} 克，老闆推出微糖版，糖量調整為原版的 ${mult} 倍（即 ${base} × ${mult}）。`,
          `不把精確小數算出來，判斷微糖版的糖量比原版 ${base} 克多還是少？`,
          svgNumberLine(0, base * 1.5, base / 2, base * mult, `${base}×${mult}`, 2),
          `比 ${base} 克少（乘以小於 1 的數會變小）`, `比 ${base} 克多（乘法一定越乘越大）`,
          "低年級舊迷思：乘以小於 1 的數相當於「取不到 1 整份」，結果反而會比原本小！",
          ["跟原版完全一樣多", "一定要算完才能判斷大小"],
          `把乘法視為縮放：乘以 ${mult} 代表只取原本的 ${Math.round(mult * 100)}%（不到 1 倍），故比 ${base} 克少。`,
          null, null, null, rng);
      }

      if (pillar === "a") {
        if (arch === 0) {
          const a = 6 + (k % 9), b = 12 + (k % 8), c = 8 + (k % 7);
          const ans = a * (b + c);
          return buildQuestion(qid, grade, pillar,
            "🎪 園遊會攤位採購",
            `班上訂了 ${a} 組套餐，每組包含 ${b} 元的飲料和 ${c} 元的點心。總務寫「${a} × (${b} + ${c})」，副總務想拆開各別記帳。`,
            `請問哪一條拆開後的算式與總金額完全正確？`,
            svgTape(`飲料 ${a}×${b}`, b, `${a}×${b}`, `點心 ${a}×${c}`, c, `${a}×${c}`, `合併 = ${a} × (${b} + ${c})`),
            `${a}×${b} + ${a}×${c} = ${ans} 元`, `${a}×${b} + ${c} = ${a * b + c} 元`,
            `分配律漏乘陷阱：點心也買了 ${a} 份，不能只把飲料乘以 ${a}！`,
            [`${a} + ${b} × ${c} 元`, `(${a} + ${b}) × (${a} + ${c}) 元`],
            `分配律代表飲料與點心各買 ${a} 份：${a}×${b} + ${a}×${c} = ${ans} 元。`,
            null, null, null, rng);
        }
        if (arch === 1) {
          const a = 2 + (k % 5);
          const x = 4 + (k % 11);
          const b = 5 + (k % 12);
          const c = a * x + b;
          return buildQuestion(qid, grade, pillar,
            "📦 郵局包裹秤重反推",
            `${kid}把 ${a} 本一樣重的精裝書裝進重 ${b} 克的紙箱裡寄出，櫃檯電子秤顯示總重是 ${c} 克。`,
            `利用等量平衡思維，請問「1 本精裝書」重多少克？`,
            svgScale(`${a} 本書 + 紙箱 ${b}g`, `總重 ${c}g`),
            `${x} 克`, `${Math.round((c + b) / a)} 克`,
            `逆運算方向錯：要先把紙箱重量 ${b} 克扣掉（減法），再平分給 ${a} 本書！`,
            [`${c - b} 克`, `${x + 1} 克`],
            `兩邊先扣紙箱重 ${b} 克得 ${a} 本書重 ${c - b} 克，再除以 ${a} 得每本 ${x} 克。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const traps = [
            { n: 1, ans: "既不是質數也不是合數", trap: "質數（因為只能被 1 整除）", why: "質數定義必須「恰有 2 個正因數（1 和自己）」，1 只有 1 個因數，故非質數！" },
            { n: 2, ans: "質數（且是唯一的偶數質數）", trap: "合數（因為它是偶數）", why: "2 的正因數只有 1 和 2，恰好 2 個，所以是質數！" },
            { n: 51, ans: "合數（可排成 3 × 17 的長方形）", trap: "質數（因為是奇數且個位是 1）", why: "5 + 1 = 6 是 3 的倍數，51 = 3 × 17，可以排成長方形陣列，是合數！" },
            { n: 91, ans: "合數（可排成 7 × 13 的長方形）", trap: "質數（看起來不能被 2,3,5 整除）", why: "別只檢驗 2,3,5！91 可以被 7 整除（7 × 13 = 91），是經典假質數陷阱！" },
            { n: 57, ans: "合數（可排成 3 × 19 的長方形）", trap: "質數（看起來除不盡）", why: "5 + 7 = 12 是 3 的倍數，57 = 3 × 19 是合數！" }
          ];
          const item = traps[k % traps.length];
          return buildQuestion(qid, grade, pillar,
            "🎖️ 隊形編排檢核員",
            `運動會開幕典禮共有 ${item.n} 位同學參加（編排提案 #${k + 1}），老師想問這群人數除了排成「單一直排」外，能不能排成整齊的「多排長方形陣列」（合數）？`,
            `請問數字「${item.n}」在因數結構上屬於哪一類？`,
            svgBoxes([`${item.n} 人`, "能排成多排長方形嗎？"], "質數恰有 1 與自己兩個因數；合數可拆成多排長方形"),
            item.ans, item.trap, item.why,
            ["負數", "無法判斷"],
            item.why, null, null, null, rng);
        }
        const a = 15 + k; // 15..39 unique
        const b = 99 - (k % 3);
        const diff = 100 - b;
        return buildQuestion(qid, grade, pillar,
          "🧾 批發市場速算王",
          `文具批發商賣出 ${b} 個單價 ${a} 元的筆袋。老闆不想算兩位數乘法，決定先當成賣出 100 個再扣回多算的 ${diff} 個。`,
          `請問老闆腦中用來心算「${a} × ${b}」的正確等價結構是哪一條？`,
          svgScale(`${a} × ${b}`, `${a} × (100 - ${diff})`),
          `${a} × 100 - ${a} × ${diff}`, `${a} × 100 - ${diff}`,
          `分配律漏乘：多算了 ${diff} 個筆袋，要扣掉 ${diff} 個 ${a} 元，不是只扣 ${diff} 元！`,
          [`${a} × 100 + ${a} × ${diff}`, `(${a} - ${diff}) × 100`],
          `${b} 個 ${a} = 100 個 ${a} 減掉 ${diff} 個 ${a}，故為 ${a}×100 - ${a}×${diff} = ${a * b} 元。`,
          null, null, null, rng);
      }

      if (pillar === "g") {
        if (arch === 0) {
          const b = 8 + (k % 10), h = 4 + (k % 6), slant = h + 2 + (k % 3);
          return buildQuestion(qid, grade, pillar,
            "🚗 社區斜向停車格",
            `社區新畫了一個平行四邊形停車格，量得底邊寬 ${b} 公尺、垂直高度 ${h} 公尺、側邊斜線長 ${slant} 公尺。工人要估計塗滿地坪漆的面積。`,
            `請問這個平行四邊形停車格的實際面積是多少平方公尺？`,
            svgGeoShape("parallelogram", { base: `${b} m`, h: `${h} m`, slant: `${slant} m` }),
            `${b * h} 平方公尺`, `${b * slant} 平方公尺`,
            "平行四邊形斜邊陷阱：切補成長方形時，垂直的「高」才是寬，不能拿斜邊來乘！",
            [`${(b * h) / 2} 平方公尺`, `${(b + slant) * 2} 平方公尺`],
            `沿「高」切下直角三角形移到另一側，可拼成長 ${b}、寬 ${h} 的長方形，面積 = ${b} × ${h} = ${b * h} 平方公尺。`,
            "為什麼算停車格面積要乘垂直的「高」而不是「斜邊」？",
            "因為沿高切開重組成長方形後，垂直的高才是長方形的寬",
            ["因為斜邊比較長不好算", "因為高一定比底短"], rng);
        }
        if (arch === 1) {
          const b = 6 + (k % 9) * 2, h = 5 + (k % 7);
          const area = (b * h) / 2;
          return buildQuestion(qid, grade, pillar,
            "🚩 校慶三角錦旗裁布",
            `總務處要製作三角形冠軍錦旗，布料底邊長 ${b} 公分、垂直高 ${h} 公分。${kid}直接算 ${b} × ${h} = ${b * h} 平方公分。`,
            `請問一面三角形錦旗實際需要多少平方公分的布料？`,
            svgGeoShape("triangle", { base: `${b} cm`, h: `${h} cm` }),
            `${area} 平方公分`, `${b * h} 平方公分`,
            "忘了除以 2！底 × 高算出的是「兩面錦旗拼成的平行四邊形」面積！",
            [`${b + h} 平方公分`, `${area * 2 + b} 平方公分`],
            `兩個全等三角形倒過來拼才等於底 ${b}、高 ${h} 的平行四邊形，故單一面錦旗為 ${b}×${h}÷2 = ${area} 平方公分。`,
            "為什麼算三角形布料面積最後一定要「除以 2」？",
            "因為兩個全等三角形才能拼成一個同底同高的平行四邊形",
            ["因為三角形只有三條邊", "因為布料裁剪本來就會剩一半"], rng);
        }
        if (arch === 2) {
          const t = 4 + (k % 7), b = t + 4 + (k % 6), h = 4 + (k % 5) * 2;
          const area = ((t + b) * h) / 2;
          return buildQuestion(qid, grade, pillar,
            "🌾 農村梯形菜田測量",
            `爺爺有一塊梯形高麗菜田，上底寬 ${t} 公尺、下底寬 ${b} 公尺、兩底間的垂直距離（高）是 ${h} 公尺。`,
            `請問這塊梯形菜田的面積是多少平方公尺？`,
            svgGeoShape("trapezoid", { top: `${t}m`, bottom: `${b}m`, h: `${h}m` }),
            `${area} 平方公尺`, `${(t + b) * h} 平方公尺`,
            "歸約步驟遺漏：忘了除以 2！兩個全等梯形拼成的平行四邊形，底才是 (上底+下底)！",
            [`${t * b * h} 平方公尺`, `${((b - t) * h) / 2} 平方公尺`],
            `兩塊全等梯形一正一反拼成底 (${t}+${b})、高 ${h} 的平行四邊形，再除以 2 得 ${area} 平方公尺。`,
            null, null, null, rng);
        }
        const s = 4 + (k % 8);
        return buildQuestion(qid, grade, pillar,
          "🪵 木雕積木上漆挑戰",
          `木工師傅從一塊邊長 ${s} 公分的實心正方體原木的「頂角」，挖掉一塊邊長 1 公分的小正方體，準備整塊重新上保護漆。`,
          `請問挖掉一角後，需要上漆的「總表面積」和「木頭體積」會有什麼變化？`,
          svgBoxes([`原表面積 ${6 * s * s}`, "頂角挖去 1×1×1", "新表面積 = ?"], "凹進去新露出的 3 個面剛好補回原本消失的 3 個面！"),
          `表面積不變（${6 * s * s} 平方公分），體積變小`, `表面積變小，體積也變小`,
          "維度直覺陷阱：從頂角挖去一小塊會露出內部 3 個新面，剛好補回原本消失的 3 個面！",
          [`表面積變大，體積變小`, `表面積與體積都不變`],
          `頂角原本外露 3 個小面；挖掉後內部露出 3 個一樣大的新面，故表面積維持 ${6 * s * s}，但體積減少 1 立方公分。`,
          null, null, null, rng);
      }

      // g5 m
      if (arch === 0) {
        const v = [12 + (k % 6), 18 + (k % 7), 18 + (k % 7), 26 + (k % 8)];
        return buildQuestion(qid, grade, pillar,
          "📈 合作社冰棒銷量分析",
          `學校合作社整理了 1 月到 4 月的冰棒銷量折線圖（紀錄組 #${k + 1}），店員發現 2 月到 3 月之間的線段完全呈現水平。`,
          `請問這段水平線段代表什麼營業現象？`,
          svgChart("line", [{ k: "1月", v: v[0] }, { k: "2月", v: v[1] }, { k: "3月", v: v[2] }, { k: "4月", v: v[3] }], "合作社月銷量折線圖（支）"),
          `2 月與 3 月銷量持平（皆賣出 ${v[1]} 支）`, `3 月一整個月完全沒賣出冰棒（0 支）`,
          "折線圖誤解：水平線代表「變化量為 0（維持原數值）」，不是銷量歸零！",
          [`3 月銷量大幅下跌`, `合作社 3 月忘了記帳`],
          `折線圖的高度代表銷量、斜率代表變化。水平代表高度沒變，3 月和 2 月同樣賣出 ${v[1]} 支。`,
          null, null, null, rng);
      }
      if (arch === 1) {
        const a = 5 + (k % 8), b = 4 + (k % 7), h = 3 + (k % 5);
        return buildQuestion(qid, grade, pillar,
          "🌱 雙區菜圃面積翻譯",
          `兩塊相連的長方形菜圃，左區種小白菜長 ${a} 公尺、右區種青江菜長 ${b} 公尺，兩區寬度都是 ${h} 公尺。`,
          `哪一條算式正確表達「合併算整塊大菜圃」等於「兩區分開算再相加」？`,
          svgTape(`左區 ${a}×${h}`, a, `${a}×${h}`, `右區 ${b}×${h}`, b, `${b}×${h}`, `兩區同寬 ${h} 公尺`),
          `(${a} + ${b}) × ${h} = ${a}×${h} + ${b}×${h}`, `(${a} × ${b}) + ${h} = ${a}×${h} + ${b}×${h}`,
          `表徵翻譯錯位：合併後的總長是相加 (${a}+${b})，不是相乘！`,
          [`${a} + ${b} × ${h} = (${a} + ${b}) × ${h}`, `(${a} + ${h}) × ${b} = ${a}×${b} + ${h}`],
          `這就是分配律的幾何面積翻譯：合併大長方形 (${a}+${b})×${h} 等於左右兩塊面積相加。`,
          null, null, null, rng);
      }
      if (arch === 2) {
        const unit = 4 + (k % 9);
        const tot = unit * 5;
        return buildQuestion(qid, grade, pillar,
          "🛣️ 公園步道整修進度",
          `工程告示牌的線段圖顯示：全長 ${tot} 公尺的步道分成 5 等分，施工隊已經完成前 3 段（綠色部分）。`,
          `請問還剩下幾公尺尚未整修完成？`,
          svgBar(5, 3, `全長 ${tot}m，已完工 3/5，未完工 2/5`),
          `${unit * 2} 公尺`, `${unit * 3} 公尺`,
          "補數看反：算出的是「已完成」的 3 段，而不是「還剩下」的 2 段！",
          [`${tot - 3} 公尺`, `${unit} 公尺`],
          `每段長 ${tot} ÷ 5 = ${unit} 公尺，未完工佔 2 段，所以還剩 ${unit} × 2 = ${unit * 2} 公尺。`,
          null, null, null, rng);
      }
      const logicChecks = [
        ["公園裡兩塊形狀不同的三角形草皮，只要「底一樣長、高也一樣高」，園丁說草皮面積就一定一樣大，為什麼？", "因為兩者都能拼成同底同高的平行四邊形，面積始終守恆", "因為它們外圍的周長一定一樣長", "混淆周長與面積：越斜的三角形周長越長，但等底等高時面積完全守恆！"],
        ["食譜要把 1/2 杯牛奶和 1/3 杯鮮奶油加在一起，為什麼必須先通分成 3/6 + 2/6？", "因為不同量杯切法的單位不同，通分是把兩者換成同單位 1/6", "因為規定分數加法分母一定要變成 6", "通分不是死規則，而是為了「對齊單位量」！"],
        ["把原本重 12 公斤的食材乘以 0.5（12 × 0.5），為什麼結果反而比 12 小？", "因為乘以 0.5 代表只取原本的一半（不到 1 倍）", "因為算式裡只要有小數點就一定會變小", "若是乘以 1.5（大於 1 的小數）反而會變大，關鍵是乘數大於 1 還是小於 1！"]
      ];
      const lc = logicChecks[k % logicChecks.length];
      return buildQuestion(qid, grade, pillar,
        "🗣️ 數學小老師說理台",
        `班上討論生活數學觀念（討論案 #${k + 1}），同學提出這個疑問：${lc[0]}`,
        `如果你是小老師，哪一個解釋真正點出了背後的底層邏輯？`,
        svgBoxes(["生活現象", "→", "底層原理"], "用自己的話檢驗是否真正懂數學"),
        lc[1], lc[2], lc[3],
        ["因為課本公式就是這樣規定的", "因為拿計算機按出來就是這個答案"],
        lc[3], null, null, null, rng);
    }

    // ============================ GRADE 6 ============================
    if (grade === "g6") {
      if (pillar === "u") {
        if (arch === 0) {
          const a = 2 + (k % 6);
          const b = 3 + (k % 5);
          const ans = a * b;
          return buildQuestion(qid, grade, pillar,
            "🍹 園遊會手搖飲分裝",
            `班上準備了一大桶 ${a} 公升的冬瓜茶，準備倒進每個容量 1/${b} 公升的試喝杯。${kid}忘了「倒過來乘」的口訣，決定直接用生活畫面推理。`,
            `請問這桶冬瓜茶總共可以倒滿幾杯？背後的意義是什麼？`,
            svgBar(b, 1, `每 1 公升剛好可倒出 ${b} 杯（每杯 1/${b} 公升）`),
            `${ans} 杯（每 1 公升包含 ${b} 個 1/${b}）`, `${fmtFrac(a, b)} 杯（以為除法一定越除越小）`,
            `SOP 盲點：每 1 公升可以倒出 ${b} 杯，${a} 公升當然可以倒出 ${a} × ${b} = ${ans} 杯！`,
            [`${a + b} 杯`, `${b} 杯`],
            `分數包含除的意義：問「${a} 裡面有幾個 1/${b}」？每 1 公升有 ${b} 杯，故 ${a} 公升有 ${a} × ${b} = ${ans} 杯。`,
            "不用背「除以分數等於倒過來乘」，怎麼解釋 2 ÷ 1/4 = 8？",
            "1 裡面包含 4 個 1/4，所以 2 裡面包含 2 × 4 = 8 個 1/4",
            ["因為 2 乘以 4 剛好是 8", "因為除號轉個方向就變成乘號"], rng);
        }
        if (arch === 1) {
          const a = 12 + k; // 12..36 unique
          const d = [0.5, 0.25, 0.8, 0.4][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🎒 登山糧食分裝評估",
            `登山隊帶了 ${a} 公斤的堅果，計畫每 ${d} 公斤裝成 1 小包（算式：${a} ÷ ${d}）。領隊想先估計能分出的包數比 ${a} 包多還是少。`,
            `不硬算精確答案，判斷分裝出來的包數與「${a}」相比哪個比較大？`,
            svgNumberLine(0, a * 2.5, a, a / d, `${a}÷${d}`, 2),
            `比 ${a} 包多（除以小於 1 的數會變大）`, `比 ${a} 包少（除法一定越除越小）`,
            `越除越小迷思：每包都裝不到 1 公斤（只有 ${d} 公斤），能分出的包數當然會比 ${a} 包還多！`,
            ["剛好等於 " + a + " 包", "要看總重量是不是偶數才能判斷"],
            `把 ${a} 公斤按每份 ${d} 公斤（小於 1）去切分，份數必然大於 ${a} 包。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const pcts = [[25, "20%"], [20, "16.7% (約 1/6)"], [50, "33.3% (1/3)"], [100, "50%"]];
          const [p, ans] = pcts[k % pcts.length];
          const base = 100 * (1 + Math.floor(k / 4));
          const aVal = base * (100 + p) / 100;
          return buildQuestion(qid, grade, pillar,
            "👟 兩家鞋店比價廣告",
            `乙店一雙球鞋賣 ${base} 元，甲店賣 ${aVal} 元（甲店比乙店貴 ${p}%）。甲店店員說：「那反過來乙店就是比我們便宜 ${p}% 啦！」`,
            `請問店員說得對嗎？乙店實際上比甲店便宜百分之多少？`,
            svgTape("乙店 (原基準)", base, `${base} 元`, "甲店 (新基準)", aVal, `${aVal} 元`, "切換比較對象時，基準量「1（分母）」跟著換了！"),
            `不對，實際只便宜 ${ans}`, `對，就是便宜 ${p}%（貴多少就便宜多少）`,
            `基準量錯置陷阱：反過來問「乙比甲便宜幾%」時，分母已經換成較貴的甲店（${aVal} 元）了！`,
            [`實際便宜 ${p / 2}%`, `實際便宜 ${p * 2}%`],
            `兩店差價都是 ${aVal - base} 元，但以甲店當基準量：(${aVal - base}) ÷ ${aVal} = ${ans}。`,
            "為什麼甲比乙貴 25%，反過來乙卻不是比甲便宜 25%？",
            "因為基準量（分母）從較小的乙換成了較大的甲",
            ["因為加法和減法不能互換", "因為百分比規定不能反算"], rng);
        }
        const spd = 40 + (k % 7) * 10;
        const mins = [30, 15, 45, 90][k % 4];
        const hrs = mins / 60;
        const dist = spd * hrs;
        const trap = (spd * (mins / 100)).toFixed(1);
        return buildQuestion(qid, grade, pillar,
          "🚗 國道行車距離估算",
          `爸爸開車在公路上以時速 ${spd} 公里定速行駛，導航顯示距離休息站還需要「${mins} 分鐘」。`,
          `請問距離休息站大約還有多少公里？`,
          svgTape("1 小時 (60分)", 60, `${spd} km`, `${mins} 分鐘`, mins, `? km`, "速率時間單位對齊：先把分鐘換成小時"),
          `${dist} 公里`, `${trap} 公里`,
          `時間十進位陷阱：把 ${mins} 分鐘誤當成 ${mins / 100} 小時！1 小時是 60 分鐘，不是 100 分鐘！`,
          [`${spd * mins} 公里`, `${dist + 10} 公里`],
          `${mins} 分鐘 = ${mins}/60 = ${hrs} 小時，距離 = ${spd} × ${hrs} = ${dist} 公里。`,
          null, null, null, rng);
      }

      if (pillar === "r") {
        if (arch === 0) {
          const d1 = [8, 9, 8, 7][k % 4];
          const d2 = [8, 9, 5, 8][k % 4];
          const finalPct = d1 * d2;
          const trapPct = 100 - ((10 - d1) + (10 - d2)) * 10;
          const price = (2 + (k % 6)) * 100;
          return buildQuestion(qid, grade, pillar,
            "🏬 百貨週年慶雙重折扣",
            `定價 ${price} 元的背包推出「全館先打 ${d1} 折，持會員卡再打 ${d2} 折」。${kid}興奮地說：「兩次扣掉的加起來，等於直接打 ${trapPct} 折！」`,
            `請問這個雙重優惠實際上相當於打幾折？`,
            svgDualBars(10, d1, 100, finalPct, `第二次折扣是對「折後價」縮放，不是對原價！`),
            `${finalPct} 折（付原價的 ${finalPct}%）`, `${trapPct} 折（把兩次扣掉的直接相加）`,
            `經典加法折扣陷阱：連續折扣是「乘法縮放」：${d1 / 10} × ${d2 / 10} = ${finalPct / 100}！`,
            [`${Math.round((d1 + d2) * 5)} 折`, `${d1 + d2} 折`],
            `第二次打 ${d2} 折的基準量已是折後價（原價的 ${d1}0%），故最終為 ${d1 / 10} × ${d2 / 10} = ${finalPct / 100}，即 ${finalPct} 折。`,
            "為什麼打 8 折再打 8 折，結果是 64 折而不是 6 折？",
            "因為第二次的 8 折是算在已降價的 80% 上，縮放是相乘（0.8×0.8=0.64）",
            ["因為百貨公司多收了 4% 稅金", "因為 8 乘 8 等於 64 所以規定這樣"], rng);
        }
        if (arch === 1) {
          const scale = 2 + (k % 4);
          const mapArea = 3 + (k % 9);
          const realArea = mapArea * scale * scale;
          return buildQuestion(qid, grade, pillar,
            "🗺️ 建築藍圖面積換算",
            `室內設計師畫的房間平面圖「長度比例尺」為 1 : ${scale}（圖上 1 公分代表實際 ${scale} 公分）。圖上書桌的平面面積佔 ${mapArea} 平方公分。`,
            `請問這張書桌的「實際桌面面積」是多少平方公分？`,
            svgTape("長度縮放", scale, `× ${scale} 倍`, "面積縮放", scale * scale, `× ${scale}² 倍`, "二維面積會被長與寬同時放大！"),
            `${realArea} 平方公分`, `${mapArea * scale} 平方公分`,
            `維度縮放陷阱：直接把面積乘以長度比例尺 ${scale}！長與寬同時放大 ${scale} 倍，面積要乘以 ${scale * scale}！`,
            [`${mapArea * scale * 2} 平方公分`, `${realArea + scale} 平方公分`],
            `長度比 1 : ${scale}，面積比是 1² : ${scale}² = 1 : ${scale * scale}，實際面積 = ${mapArea} × ${scale * scale} = ${realArea} 平方公分。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const cases = [
            ["裁縫師製作不同大小的正方形桌巾，它的「邊長」與「外圍蕾絲總長（周長）」", "成正比（周長 ÷ 邊長 永遠等於 4）", "不成正比", "周長 = 4 × 邊長，比值固定為 4，是標準正比！"],
            ["磁磚工廠製作不同大小的正方形磁磚，它的「邊長」與「磁磚面積」", "不成正比（邊長變 2 倍，面積變 4 倍）", "成正比（因為邊長越長面積越大）", "正比陷阱：「跟著變大」不代表成正比！正比必須「比值固定（等倍縮放）」！"],
            ["每年過生日時，「媽媽的年齡」與「小孩的年齡」", "不成正比（年齡差固定，但倍數比值每年都在變）", "成正比（因為兩人每年都加 1 歲）", "加法固定差不是正比！30歲與10歲是 3 倍，10年後變 40歲與20歲變成 2 倍。"],
            ["文具店買單價固定 50 元的鋼珠筆，「購買枝數」與「結帳總價」", "成正比（總價 ÷ 枝數 固定為 50）", "不成正比", "總價與數量比值固定為單價 50，屬於標準正比！"]
          ];
          const c = cases[k % cases.length];
          return buildQuestion(qid, grade, pillar,
            "🔬 生活正比關係鑑定",
            `數學素養調查員正在檢驗這組生活關係（檢驗項目 #${k + 1}）：${c[0]}。`,
            `請問這兩個量之間是否「成正比」？`,
            svgBoxes(["甲量 × 2", "→", "乙量也 × 2 ?"], "正比檢核線：商（乙 ÷ 甲）必須始終固定！"),
            c[1], c[2], c[3],
            ["成反比", "無法判斷"],
            c[3], null, null, null, rng);
        }
        const orig = (2 + (k % 9)) * 100;
        const up = [20, 25, 50][k % 3];
        const sold = orig * (100 + up) / 100;
        const trap = Math.round(sold * (100 - up) / 100);
        return buildQuestion(qid, grade, pillar,
          "🏷️ 球鞋店進貨成本反推",
          `鞋店老闆把球鞋依進貨成本「加價 ${up}%」後，標示定價為 ${sold} 元。實習生拿 ${sold} 元乘以 (1 - ${up}%) 想反推原本成本。`,
          `請問這雙球鞋原本的進貨成本到底是多少元？`,
          svgTape("成本 (基準1)", orig, "? 元 (100%)", `定價 (+${up}%)`, sold, `${sold} 元 (${100 + up}%)`, "反推基準量要用除法：比較量 ÷ 倍率"),
          `${orig} 元`, `${trap} 元`,
          `反推基準量陷阱：拿定價乘以 (1 - ${up}%)！加價是以「成本」當 100%，不是以定價當 100%！`,
          [`${sold - up} 元`, `${orig + 20} 元`],
          `定價是成本的 ${(100 + up) / 100} 倍，反推成本 = ${sold} ÷ ${(100 + up) / 100} = ${orig} 元。`,
          null, null, null, rng);
      }

      if (pillar === "a") {
        if (arch === 0) {
          const p1 = [2, 3][k % 2], p2 = [5, 7][k % 2];
          const e1 = 2 + (k % 3), e2 = 1 + (k % 2);
          const val = Math.pow(p1, e1) * Math.pow(p2, e2);
          return buildQuestion(qid, grade, pillar,
            "📦 禮盒分裝規格檢查",
            `倉庫有 ${val} 顆巧克力（標準分解式為 ${p1}^${e1} × ${p2}^${e2}），主管要挑選「能剛好平分裝完、不剩半顆」的盒裝規格（每盒顆數必須是 ${val} 的因數）。`,
            `不用把次方全部乘開，直接看結構，下面哪一種盒裝顆數「絕對無法」剛好分完？`,
            svgBoxes([`${p1}^${e1}`, "×", `${p2}^${e2}`], "因數的質因數種類與次方都不能超過總數！"),
            `每盒 ${p1}^${e1 + 1} 顆`, `每盒 ${p1} × ${p2} 顆`,
            "因數結構誤判：因數所含的每個質因數次方，都必須小於或等於原本的總數！",
            [`每盒 ${p1}^${e1} 顆`, `每盒 ${p2}^${e2} 顆`],
            `總數裡最多只有 ${e1} 個 ${p1} 相乘，因此 ${p1}^${e1 + 1} 超過了能提供的質因數個數，不可能整除。`,
            null, null, null, rng);
        }
        if (arch === 1) {
          const a = 7 + k; // 7..31 unique
          const d = 5 + (k % 4);
          const n1 = 2 + (k % (d - 2));
          const n2 = d - n1;
          return buildQuestion(qid, grade, pillar,
            "🧵 裁縫店布料總價速算",
            `每公尺高級帆布賣 ${a} 元。上午客人買了 ${n1}/${d} 公尺，下午又買了 ${n2}/${d} 公尺，結帳列式為「${a} × ${n1}/${d} + ${a} × ${n2}/${d}」。`,
            `善用分配律把兩段布料合併計算，客人總共要付多少元？`,
            svgScale(`${a} × (${n1}/${d} + ${n2}/${d})`, `${a} × 1`),
            `${a} 元`, `${a * 2} 元`,
            `未善用分配律：提出共同單價 ${a} 後，兩段布合起來剛好是 1 公尺！`,
            [`${a}/${d} 元`, `${a * d} 元`],
            `提出公因數 ${a}：${a} × (${n1}/${d} + ${n2}/${d}) = ${a} × 1 = ${a} 元。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const n = 8 + k; // 8..32 unique
          const ans = 3 * n + 1;
          return buildQuestion(qid, grade, pillar,
            "🏗️ 公園連續涼亭木柱",
            `園藝師用木條搭相連的正方形花架：1 格用 4 根、2 格並排用 7 根、3 格並排用 10 根。現在要在步道旁搭 ${n} 格相連花架。`,
            `請問總共需要訂購幾根木條？`,
            svgBoxes(["1格→4", "2格→7", "3格→10", `${n}格→?`], "通用規則：最左 1 根固定 + 每格補 3 根"),
            `${ans} 根`, `${4 * n} 根`,
            "重複計算共用邊：相連花架共用中間那根木條，每多 1 格只需多 3 根！",
            [`${3 * n} 根`, `${3 * n + 4} 根`],
            `壓縮成通則：1 + 3 × ${n} = ${ans} 根木條。`,
            null, null, null, rng);
        }
        const totalHeads = 10 + (k % 9);
        const rabbits = 3 + (k % (totalHeads - 4));
        const chickens = totalHeads - rabbits;
        const totalLegs = chickens * 2 + rabbits * 4;
        return buildQuestion(qid, grade, pillar,
          "🅿️ 停車場機車與汽車盤點",
          `停車場裡停滿了兩輪機車和四輪汽車，管理員數了一下共有 ${totalHeads} 輛車、地上總共有 ${totalLegs} 個輪子。`,
          `用「先假設全部都是兩輪機車」的差額替換法，請問裡面停了幾輛「四輪汽車」？`,
          svgTape("假設全機車", totalHeads * 2, `${totalHeads * 2} 輪`, "實際輪數", totalLegs, `多 ${totalLegs - totalHeads * 2} 輪`, "多出的輪子 ÷ 每換 1 輛汽車多 2 輪"),
          `${rabbits} 輛`, `${chickens} 輛`,
          "替換對象看反：假設全是機車時，多出來的輪子代表的是被替換進來的「四輪汽車」數量！",
          [`${totalLegs - totalHeads * 2} 輛`, `${rabbits + 1} 輛`],
          `若全為機車應有 ${totalHeads * 2} 輪，實際多出 ${totalLegs - totalHeads * 2} 輪；每換 1 輛汽車多 2 輪，故汽車 = ${totalLegs - totalHeads * 2} ÷ 2 = ${rabbits} 輛。`,
          null, null, null, rng);
      }

      if (pillar === "g") {
        if (arch === 0) {
          const r = 3 + (k % 9);
          return buildQuestion(qid, grade, pillar,
            "🍕 披薩切拼幾何實驗",
            `${kid}把一個半徑 ${r} 公分的圓形披薩切成極細的扇形，交錯排成一個近似長方形（如圖），想用這個方法向同學證明圓面積公式。`,
            `請問這個近似長方形的「長」大約等於原本圓的哪一段長度？`,
            svgGeoShape("circle", { r, rectTop: "長 = ?" }),
            `圓周長的一半（${r}π 公分）`, `整個圓周長（${2 * r}π 公分）`,
            "圓歸約陷阱：長方形有「上下兩條長」，合起來才是整個圓周長，單邊長是「半圓周」！",
            [`半徑（${r} 公分）`, `直徑（${2 * r} 公分）`],
            `長方形的寬是半徑 r，上下兩條長合起來是圓周長 2πr，故單邊長 = πr，面積 = πr × r = πr²。`,
            "由這個切拼實驗可見，近似長方形的「寬」對應原本圓的哪裡？",
            "對應圓的半徑 r",
            ["對應圓的直徑 2r", "對應圓心角 360°"], rng);
        }
        if (arch === 1) {
          const r = 4 + (k % 8);
          const angles = [90, 180, 60, 120];
          const ang = angles[k % angles.length];
          const frac = fmtFrac(ang, 360);
          return buildQuestion(qid, grade, pillar,
            "🪭 手工扇形紙扇滾邊",
            `美術課做了一把半徑 ${r} 公分、張開角度 ${ang}° 的扇形紙扇，要在扇子的「整圈外圍邊緣」貼上彩色金邊。`,
            `除了算出佔整個圓 ${frac} 的彎曲弧長之外，還必須加上哪一段才不會少買金邊？`,
            svgGeoShape("sector", { r, angle: ang }),
            `加上 2 條半徑（共 ${2 * r} 公分）`, `不用加任何東西，弧長就是整圈周長`,
            "扇形周長經典陷阱：只算了彎彎的弧長，忘了兩側還有 2 條直直的半徑！",
            [`加上 1 條半徑（${r} 公分）`, `乘以圓面積`],
            `扇形封閉邊界包含「一段弧長」加上「兩條半徑（${2 * r} 公分）」。`,
            null, null, null, rng);
        }
        if (arch === 2) {
          const baseArea = 15 + (k % 12) * 3;
          const h = 4 + (k % 8);
          const shape = ["三角柱", "圓柱", "五角柱", "梯形柱"][k % 4];
          return buildQuestion(qid, grade, pillar,
            "🏛️ 建築水泥柱灌漿估量",
            `工地要灌注一根直立的${shape}水泥柱，工程圖標示底面積為 ${baseArea} 平方公分、柱高為 ${h} 公分。`,
            `不論底面是什麼形狀，灌滿這根直柱體共需要多少立方公分的水泥？`,
            svgTape("二維底面積", baseArea, `${baseArea} cm²`, `沿三維堆高`, h, `高 ${h} cm`, "所有直柱體體積統一規則 = 底面積 × 高"),
            `${baseArea * h} 立方公分`, `${(baseArea * h) / 2} 立方公分`,
            "柱體/錐體混淆：直柱體是把底面等大小一路堆高，直接「底面積 × 高」，不用除以 2！",
            [`${baseArea + h} 立方公分`, `${baseArea * h * 2} 立方公分`],
            `二維底面 (${baseArea}) 沿高度 (${h}) 均勻堆疊，體積統一為 ${baseArea} × ${h} = ${baseArea * h} 立方公分。`,
            null, null, null, rng);
        }
        const mult = 2 + (k % 4);
        const item = ["披薩", "圓形鬆餅", "圓形花壇", "圓形餅乾"][k % 4];
        return buildQuestion(qid, grade, pillar,
          "🍕 大披薩划算嗎？",
          `披薩店推出特大號${item}（評比 #${k + 1}），半徑剛好是個人小${item}的 ${mult} 倍。店員在估算外圈起司餅皮（周長）與餡料（面積）的倍數。`,
          `請問特大號的「周長」與「面積」分別是小號的幾倍？`,
          svgBoxes([`半徑 ×${mult}`, `周長(一維) ×?`, `面積(二維) ×?`], "維度決定縮放次方！"),
          `周長 ${mult} 倍，面積 ${mult * mult} 倍`, `周長 ${mult} 倍，面積 ${mult} 倍`,
          `維度錯判：周長是一維（×${mult}），面積是二維（×${mult}² = ${mult * mult} 倍）！`,
          [`周長 ${mult * mult} 倍，面積 ${mult * mult} 倍`, `周長 ${mult * 2} 倍，面積 ${mult * mult} 倍`],
          `一維周長隨半徑呈 ${mult} 倍縮放；二維面積隨半徑平方呈 ${mult * mult} 倍縮放，所以大披薩份量遠比想像大！`,
          null, null, null, rng);
      }

      // g6 m
      if (arch === 0) {
        const tot = (2 + (k % 6)) * 100;
        const pct = [25, 30, 40, 20, 35][k % 5];
        const val = tot * pct / 100;
        const club = ["桌球社", "機器人社", "管樂社", "羽球社", "烘焙社"][k % 5];
        return buildQuestion(qid, grade, pillar,
          "📊 社團人數圓形圖繪製",
          `全校共 ${tot} 位學生，其中參加${club}的佔了 ${pct}%。學務處請${kid}把這份數據畫成海報上的圓形圖。`,
          `請問${club}實際有多少人？在圓形圖上要畫出幾度的圓心角？`,
          svgBar(10, Math.round(pct / 10), `總人數 ${tot} 人（圓形圖總和 = 100% = 360°）`, "#7c3aed"),
          `${val} 人，${Math.round(360 * pct / 100)}°`, `${val} 人，${pct}°`,
          `單位翻譯陷阱：把百分率 ${pct}% 直接當成圓心角 ${pct}°！整圈圓心角是 360°，不是 100°！`,
          [`${pct} 人，${Math.round(360 * pct / 100)}°`, `${tot - val} 人，${Math.round(360 * pct / 100)}°`],
          `人數 = ${tot} × ${pct}% = ${val} 人；圓心角 = 360° × ${pct}% = ${Math.round(360 * pct / 100)}°。`,
          null, null, null, rng);
      }
      if (arch === 1) {
        const d1 = 2 + (k % 5), d2 = d1 + 3 + (k % 5);
        return buildQuestion(qid, grade, pillar,
          "🥾 登山步道路線紀錄",
          `${kid}的智慧手錶記錄了 3 小時健行的「距離－時間」折線圖（行程 #${k + 1}）：第 1～2 小時線段呈現水平，第 2～3 小時線段最陡。`,
          `根據這張行程圖，他在哪一段時間的步行速率最快？`,
          svgChart("line", [{ k: "0h", v: 0 }, { k: "1h", v: d1 }, { k: "2h", v: d1 }, { k: "3h", v: d2 }], "距離－時間行程圖 (km)"),
          `第 2～3 小時（前進 ${d2 - d1} km）`, `第 1～2 小時（維持在 ${d1} km 處）`,
          "行程圖誤讀：第 1～2 小時距離沒增加，代表他在涼亭「原地休息（速率為 0）」！",
          [`第 0～1 小時（前進 ${d1} km）`, `全程速率一樣快`],
          `距離－時間圖中，線段越陡代表單位時間走越遠（越快），水平代表停留休息。第 2～3 小時走了 ${d2 - d1} km 最快。`,
          null, null, null, rng);
      }
      if (arch === 2) {
        const sets = [[60, 40, 48], [60, 30, 40], [30, 20, 24], [12, 6, 8]];
        const [v1, v2, avg] = sets[k % sets.length];
        const dist = lcm(v1, v2) * (1 + (k % 3));
        return buildQuestion(qid, grade, pillar,
          "🚴 山路來回平均速率",
          `自行車挑戰賽山路單程 ${dist} 公里，${kid}上山時速 ${v2} 公里，原路下山時速 ${v1} 公里。朋友幫他口算說來回平均時速是 ${(v1 + v2) / 2} 公里。`,
          `請問整趟來回正確的「平均速率」應該是每小時幾公里？`,
          svgTape(`上山 ${v2}km/h`, v1, `花 ${dist / v2} 小時`, `下山 ${v1}km/h`, v2, `花 ${dist / v1} 小時`, "平均速率 = 總距離 ÷ 總時間！"),
          `${avg} 公里/時`, `${(v1 + v2) / 2} 公里/時`,
          "經典平均速率陷阱：直接把上下山速率相加除以 2！上山花的時間比下山長得多，不能直接平均！",
          [`${v1 - v2} 公里/時`, `${avg + 2} 公里/時`],
          `總距離 = ${dist * 2} 公里，總時間 = ${dist / v2} + ${dist / v1} = ${dist / v2 + dist / v1} 小時，平均速率 = ${dist * 2} ÷ ${dist / v2 + dist / v1} = ${avg} 公里/時。`,
          "為什麼來回平均速率不能直接把上山、下山速率相加除以 2？",
          "因為上山比較慢、花的時間比較長，平均速率必須用「總距離 ÷ 總時間」",
          ["因為上山坡度比較陡", "因為速率不能做加法"], rng);
      }
      const part = 30 + (k % 9) * 15;
      const pct = [20, 25, 30, 50][k % 4];
      const whole = (part * 100) / pct;
      const goal = ["樂高組合", "腳踏車", "烏克麗麗", "繪圖板"][k % 4];
      return buildQuestion(qid, grade, pillar,
        "🐷 零用錢存錢進度條",
        `${kid}存錢想買心儀的${goal}，記帳 App 顯示目前已存 ${part} 元，進度條剛好達到目標總價的 ${pct}%。`,
        `請問這件${goal}的目標總價是多少元？`,
        svgBar(10, Math.round(pct / 10), `已存 ${part} 元 = 目標的 ${pct}%`),
        `${whole} 元`, `${part * pct / 100} 元`,
        `順算/逆算混淆：已知部分求整體（基準量），要用除法 ${part} ÷ ${pct}%！`,
        [`${part + pct} 元`, `${whole / 2} 元`],
        `總價 × ${pct}% = ${part}，反推總價 = ${part} ÷ ${pct / 100} = ${whole} 元。`,
        null, null, null, rng);
    }

    // ============================ GRADE 7 (國一) ============================
    if (pillar === "u") {
      if (arch === 0) {
        const a = -(2 + (k % 8));
        const b = 3 + (k % 8);
        const dist = b - a;
        return buildQuestion(qid, grade, pillar,
          "🌡️ 寒流日夜溫差播報",
          `合歡山氣象站記錄：清晨最低溫是 ${a}°C（數線上 A 點），中午回升到 ${b}°C（B 點）。主播要播報這天的最大溫差。`,
          `請問清晨到中午的溫差 |${b} - (${a})| 是多少度？`,
          svgNumberLine(a - 2, b + 2, 2, a, `清晨 ${a}°C`, 2),
          `${dist}°C`, `${b + a}°C`,
          `負數距離陷阱：直接把 ${b} 和 ${a} 相加！從 ${a}°C 升到 0°C 要升 ${-a} 度，再升到 ${b}°C 又升 ${b} 度，溫差要合起來！`,
          [`${Math.abs(a)}°C`, `${dist - 1}°C`],
          `橫跨 0°C 的溫差 = ${b} - (${a}) = ${b} + ${-a} = ${dist}°C。`,
          null, null, null, rng);
      }
      if (arch === 1) {
        const a = 3 + (k % 9);
        const b = 4 + (k % 8);
        return buildQuestion(qid, grade, pillar,
          "🎮 遊戲積分撤銷扣分",
          `電競積分賽中，${kid}目前有 ${a} 分，系統剛剛誤扣了他 ${b} 分（記為 -${b}）。管理員執行「撤銷該筆扣分」，在公式上寫作「${a} - (-${b})」。`,
          `從數線與生活意義解釋，為什麼撤銷扣分「${a} - (-${b})」會變成 ${a + b} 分？`,
          svgNumberLine(0, a + b + 2, 4, a + b, `${a}-(-${b})`, 2),
          `撤銷扣分等同反方向移動（向左的相反 = 向右加回 ${b} 分），得 ${a + b} 分`,
          `負號太多抵消成減法，反而變成 ${a - b} 分`,
          "死背符號陷阱：把「減去負數（取消扣分）」誤算成「繼續扣分」！",
          [`變成乘法，得 ${-a * b} 分`, `等於 ${b - a} 分`],
          `拿掉一筆欠債/扣分（減去負數）會讓總分增加，數線上連反轉兩次即正向移動，得 ${a + b} 分。`,
          null, null, null, rng);
      }
      if (arch === 2) {
        const b = [2, 3, 5, 10][k % 4];
        const e1 = 2 + (k % 4), e2 = 2 + ((k + 1) % 3);
        return buildQuestion(qid, grade, pillar,
          "🦠 生物實驗室細胞分裂",
          `培養皿中的細菌每小時數量變為原本的 ${b} 倍：前 ${e1} 小時放大了 ${b}^${e1} 倍，接下來 ${e2} 小時又放大了 ${b}^${e2} 倍。`,
          `依據指數的連乘結構，這段時間總共放大了多少倍（${b}^${e1} × ${b}^${e2}）？`,
          svgBoxes([`${e1}個${b}相乘`, "×", `${e2}個${b}相乘`], "同底數相乘：數一數總共有幾個底數相乘！"),
          `${b}^${e1 + e2} 倍`, `${b}^${e1 * e2} 倍`,
          `指數律陷阱：把指數「相乘」了！${e1} 個 ${b} 再乘上 ${e2} 個 ${b}，總共是 (${e1}+${e2}) 個 ${b}！`,
          [`${b * 2}^${e1 + e2} 倍`, `${b * b}^${e1 * e2} 倍`],
          `拆回定義：(${e1} 個 ${b}) × (${e2} 個 ${b}) 共有 ${e1 + e2} 個 ${b} 連乘，即 ${b}^${e1 + e2} 倍。`,
          null, null, null, rng);
      }
      const base = 70 + (k % 6) * 5;
      const diffs = [-4 + (k % 3), 6 - (k % 3), -2, 8];
      const sumD = diffs.reduce((s, x) => s + x, 0);
      const avg = base + sumD / 4;
      return buildQuestion(qid, grade, pillar,
        "📝 讀書會基準分紀錄",
        `段考後，4 位同學以 ${base} 分當作「基準 0 分」記錄自己的相對分數：${diffs.map(d => (d >= 0 ? "+" + d : d)).join("、")}。`,
        `請問這 4 位同學實際的平均分數是多少分？`,
        svgBoxes(diffs.map(d => (d >= 0 ? "+" + d : String(d))), `基準點 = ${base} 分`),
        `${avg} 分`, `${sumD / 4} 分`,
        `忘記還原基準點：算出的只是「相對於基準點的平均差值」，要加回 ${base} 分！`,
        [`${base + sumD} 分`, `${base - sumD / 4} 分`],
        `相對差總和 = ${sumD}，平均差 = ${sumD / 4}，還原回基準點：${base} + (${sumD / 4}) = ${avg} 分。`,
        null, null, null, rng);
    }

    if (pillar === "r") {
      if (arch === 0) {
        const r1 = 2 + (k % 4), r2 = r1 + 1 + (k % 3);
        const mult = 3 + (k % 7);
        const sum = (r1 + r2) * mult;
        return buildQuestion(qid, grade, pillar,
          "☕ 咖啡店特調比例配方",
          `咖啡師調配總容量 ${sum} 毫升的拿鐵，規定「濃縮咖啡 x ：鮮奶 y = ${r1} : ${r2}」。設咖啡為 ${r1}k、鮮奶為 ${r2}k。`,
          `請問這杯拿鐵需要倒入多少毫升的濃縮咖啡（x）？`,
          svgTape(`咖啡 ${r1}k`, r1, `${r1} 份`, `鮮奶 ${r2}k`, r2, `${r2} 份`, `總容量 (${r1}+${r2})k = ${sum} ml`),
          `${r1 * mult} 毫升`, `${r1} 毫升`,
          `比例與實值混淆陷阱：直接把咖啡當成 ${r1} 毫升！比例只代表相對份數，必須乘上縮放係數 k！`,
          [`${r2 * mult} 毫升`, `${mult} 毫升`],
          `(${r1} + ${r2})k = ${sum} → k = ${mult}，所以咖啡 x = ${r1} × ${mult} = ${r1 * mult} 毫升。`,
          null, null, null, rng);
      }
      if (arch === 1) {
        const qs = [
          ["一本 200 頁的小說，「已讀頁數 x」與「未讀頁數 y」（x + y = 200，讀越多剩越少）", "既不是正比也不是反比", "成反比（因為一個變大另一個變小）", "反比經典陷阱：「一增一減」不代表反比！反比必須是「乘積 xy 固定」！"],
          ["建築師規劃面積固定 36 平方公尺的長方形客廳，「長 x」與「寬 y」（xy = 36）", "成反比（乘積 xy 固定為 36）", "成正比", "長變 2 倍、寬就變 1/2 倍，乘積固定為 36，這才是標準反比！"],
          ["高鐵維持等速行駛，「行駛時間 x」與「行駛距離 y」（y = 240x）", "成正比（y ÷ x 固定為 240）", "成反比", "比值固定為 240，屬於標準正比！"],
          ["從台北到台中距離固定 120 公里，「開車時速 x」與「所需時間 y」（xy = 120）", "成反比（乘積 xy 固定為 120）", "既不正比也不反比", "速率變 2 倍、時間減半，乘積固定為 120，是標準反比！"]
        ];
        const item = qs[k % qs.length];
        return buildQuestion(qid, grade, pillar,
          "🔍 生活變量關係鑑定",
          `數學研究社正在分類日常生活中的變數關係（案例 #${k + 1}）：${item[0]}。`,
          `請問這組 x 與 y 的關係屬於正比、反比或皆非？`,
          svgBoxes(["正比: y/x = k", "反比: x·y = k"], "檢驗「商固定」還是「積固定」"),
          item[1], item[2], item[3],
          ["無法判斷", "同時成正比與反比"],
          item[3], null, null, null, rng);
      }
      if (arch === 2) {
        const a = 2 + (k % 3), b1 = 3, b2 = 2 + (k % 2), c = 5;
        const l = lcm(b1, b2);
        const A = a * (l / b1), B = l, C = c * (l / b2);
        const g = gcd(gcd(A, B), C);
        return buildQuestion(qid, grade, pillar,
          "🍰 三人合資創業分紅",
          `甲、乙、丙三人合開甜點店（方案 #${k + 1}）：甲與乙出資比為 ${a} : ${b1}，乙與丙出資比為 ${b2} : ${c}。會計需要整合成三人連比來分配紅利。`,
          `對齊共同橋樑「乙」後，甲 : 乙 : 丙的最簡整數比為何？`,
          svgBoxes([`甲:乙 = ${a}:${b1}`, `乙:丙 = ${b2}:${c}`, `對齊乙=${l}`], "找共同項「乙」的最小公倍數來對齊單位"),
          `${A / g} : ${B / g} : ${C / g}`, `${a} : ${b1 + b2} : ${c}`,
          "連比對齊錯誤：不能直接把乙相加或直接拼起來，必須用最小公倍數讓兩組中的「乙」單位對齊！",
          [`${a} : ${b1} : ${c}`, `${a * b2} : ${b1} : ${c * b1}`],
          `把兩組的乙都擴分成 ${l}，得甲:乙:丙 = ${A}:${B}:${C}，化簡為 ${A / g} : ${B / g} : ${C / g}。`,
          null, null, null, rng);
      }
      const pct = [10, 20, 25, 30, 50][k % 5];
      const finalPct = (100 + pct) * (100 - pct) / 100;
      const drop = 100 - finalPct;
      const asset = ["科技股", "限量球鞋轉售價", "ETF 基金", "外幣匯率", "文創商品"][k % 5];
      return buildQuestion(qid, grade, pillar,
        "📈 理財小達人波動分析",
        `一檔${asset}星期一「上漲 ${pct}%」，星期二又「下跌 ${pct}%」（模擬第 ${k + 1} 週）。同學認為漲跌百分比相同，價格剛好回到原點。`,
        `經過這兩天後，實際價格和原本相比有什麼變化？`,
        svgDualBars(10, 10, 100, finalPct, `先 ×${(100 + pct) / 100} 再 ×${(100 - pct) / 100} = ${finalPct}%`),
        `比原本低（跌了 ${drop}%）`, `剛好回到原本價格（漲跌互抵）`,
        `加法抵消陷阱：星期二下跌的 ${pct}% 是作用在「已經漲高後的價格」，所以扣掉的金額比漲的多！`,
        [`比原本高（漲了 ${drop}%）`, `要看原本股價多少才能決定`],
        `設原價 1，先漲後跌變為 (1+${pct / 100})(1-${pct / 100}) = ${finalPct / 100}，永遠比原價低 ${drop}%！`,
        "為什麼先漲 20% 再跌 20%，最後一定比原價低？",
        "因為下跌 20% 的基準量是漲高後的價格，扣掉的數額比當初漲的多",
        ["因為市場本來就容易跌", "因為 20% 這個數字太小"], rng);
    }

    if (pillar === "a") {
      if (arch === 0) {
        const a = 2 + (k % 5), b = 2 + (k % 4), c = 1 + (k % 6);
        return buildQuestion(qid, grade, pillar,
          "💻 程式除錯：負號分配",
          `${kid}在寫遊戲扣血公式，要把「-${a}(${b}x - ${c})」展開化簡，結果寫成「-${a * b}x - ${a * c}」導致角色血量計算出錯。`,
          `請問這個代數式正確展開化簡後應該是什麼？`,
          svgScale(`-${a}(${b}x - ${c})`, "?"),
          `-${a * b}x + ${a * c}`, `-${a * b}x - ${a * c}`,
          "國一最高頻陷阱：負號乘進括號時，第二項「負負得正」忘了變號！",
          [`-${a * b}x - ${c}`, `${a * b}x + ${a * c}`],
          `分配律把 -${a} 同時乘給 ${b}x 與 (-${c})：(-${a})(${b}x) = -${a * b}x，(-${a})(-${c}) = +${a * c}。`,
          null, null, null, rng);
      }
      if (arch === 1) {
        const x = 2 + (k % 9);
        const a = 3 + (k % 4), c = 1 + (k % 2);
        const b = 4 + (k % 7);
        const d = (a - c) * x + b;
        return buildQuestion(qid, grade, pillar,
          "⚖️ 校園團購預算平衡",
          `兩班訂購同款班服（每件 x 元）：甲班買 ${a} 件另付運費 ${b} 元；乙班買 ${c} 件另付運費 ${d} 元，結果兩班總花費一模一樣（${a}x + ${b} = ${c}x + ${d}）。`,
          `利用等量公理求出每件班服的單價 x 是多少元？`,
          svgScale(`${a}x + ${b}`, `${c}x + ${d}`),
          `${x} 元`, `${Math.round((d + b) / (a - c))} 元`,
          `移項沒變號陷阱：把 +${b} 消去時，是兩邊同減 ${b}，不是加上 ${b}！`,
          [`${x + 1} 元`, `${x - 1} 元`],
          `兩邊同減 ${c}x 得 ${a - c}x + ${b} = ${d}；再同減 ${b} 得 ${a - c}x = ${d - b}，故 x = ${x} 元。`,
          null, null, null, rng);
      }
      if (arch === 2) {
        const a = 2 + (k % 5);
        const ans = 2 + (k % 8);
        const rhs = -a * ans;
        return buildQuestion(qid, grade, pillar,
          "❄️ 冷凍庫降溫門檻",
          `冷凍庫每分鐘降溫 ${a}°C（變化量記作 -${a}x），安全規範要求降溫後的溫度變化須滿足「-${a}x > ${rhs}」。`,
          `兩邊同時除以 (-${a}) 解這個不等式，正確的範圍應該是哪一個？`,
          svgNumberLine(-2, ans + 4, 2, ans, `x < ${ans}`, 2),
          `x < ${ans}（不等號方向反轉）`, `x > ${ans}（不等號方向不變）`,
          "不等式核心陷阱：兩邊同乘或同除「負數」時，數線左右翻轉，不等號必須跟著反轉！",
          [`x > -${ans}`, `x < -${ans}`],
          `代入 x = 0 檢驗：0 > ${rhs} 成立，所以解必包含 0，同除負數後不等號反轉得 x < ${ans}。`,
          "為什麼不等式兩邊同乘負數時，大小符號要反轉？",
          "因為乘以負數會讓數線以 0 為中心左右鏡像翻轉，原本較大的數會翻到左邊變小",
          ["因為負數比較小所以規定要反過來", "只有除法要反轉，乘法不用"], rng);
      }
      const m = 2 + (k % 4), b = 1 + (k % 7), x = 2 + (k % 5);
      const y = m * x + b;
      return buildQuestion(qid, grade, pillar,
        "🚕 共享電動車計費模型",
        `共享滑板車計費公式為 y = ${m}x + ${b}（起跳價 ${b} 元，每騎 1 分鐘加收 ${m} 元，x 為分鐘數、y 為總費用）。`,
        `請問每多騎 1 分鐘費用固定增加幾元？如果騎了 ${x} 分鐘共要付幾元？`,
        svgBoxes([`0分→${b}元`, `1分→${m + b}元`, `${x}分→?`], `每分鐘固定變化率 = +${m} 元`),
        `每分鐘固定增加 ${m} 元；騎 ${x} 分鐘付 ${y} 元`, `每分鐘固定增加 ${b} 元；騎 ${x} 分鐘付 ${y} 元`,
        `係數與常數混淆：${b} 元是起跳固定費，x 的係數 ${m} 才是每分鐘的變化率！`,
        [`每分鐘固定增加 ${m} 元；騎 ${x} 分鐘付 ${m * x} 元`, `費用變為 ${m} 倍；騎 ${x} 分鐘付 ${m * x * b} 元`],
        `x 每加 1 會多出 1 個 ${m}，故變化率為 +${m} 元；代入 x=${x} 得 y = ${m}(${x}) + ${b} = ${y} 元。`,
        null, null, null, rng);
    }

    if (pillar === "g") {
      if (arch === 0) {
        const sx = k % 2 === 0 ? -1 : 1;
        const sy = k % 3 === 0 ? -1 : 1;
        const x = sx * (2 + (k % 5));
        const y = sy * (3 + ((k + 2) % 4));
        const askXAxis = k % 2 === 0;
        if (askXAxis) {
          return buildQuestion(qid, grade, pillar,
            "🚁 無人機搜救定位",
            `救難地圖以指揮中心為原點，東西向大道為 x 軸、南北向大道為 y 軸。無人機在 P(${x}, ${y}) 處發現目標（每格 1 公里）。`,
            `請問目標 P 到東西向大道（x 軸）的最短垂直距離是多少公里？`,
            svgGeoShape("coord", { x, y }),
            `${Math.abs(y)} 公里`, `${Math.abs(x)} 公里`,
            "坐標軸距離陷阱：看到「到 x 軸」就直覺看 x 坐標！往 x 軸垂直到底看的是上下高度 |y|！",
            [`${y < 0 ? y : -y} 公里`, `${Math.abs(x) + Math.abs(y)} 公里`],
            `點 P(${x}, ${y}) 到水平 x 軸的垂直距離由縱坐標決定，為 |${y}| = ${Math.abs(y)} 公里。`,
            null, null, null, rng);
        }
        return buildQuestion(qid, grade, pillar,
          "🚁 無人機搜救定位",
          `救難地圖以指揮中心為原點，東西向大道為 x 軸、南北向大道為 y 軸。無人機在 P(${x}, ${y}) 處發現目標（每格 1 公里）。`,
          `請問目標 P 到南北向大道（y 軸）的最短垂直距離是多少公里？`,
          svgGeoShape("coord", { x, y }),
          `${Math.abs(x)} 公里`, `${Math.abs(y)} 公里`,
          "坐標軸距離陷阱：看到「到 y 軸」就直覺看 y 坐標！往 y 軸垂直到底看的是左右距離 |x|！",
          [`${x < 0 ? x : -x} 公里`, `${Math.abs(x) + Math.abs(y)} 公里`],
          `點 P(${x}, ${y}) 到鉛直 y 軸的垂直距離由橫坐標決定，為 |${x}| = ${Math.abs(x)} 公里。`,
          null, null, null, rng);
      }
      if (arch === 1) {
        const w = 4 + (k % 6), h = 4 + ((k + 2) % 6);
        const area = (w * h) / 2;
        return buildQuestion(qid, grade, pillar,
          "🗺️ 生態保護區面積測繪",
          `國家公園在坐標地圖上圈出三處觀測站 O(0, 0)、A(${w}, 0)、B(2, ${h}) 圍成三角形生態保護區（每格 1 平方公里）。`,
          `利用坐標軸與三角形面積公式，請問這塊保護區的面積是多少平方公里？`,
          svgGeoShape("triangle", { base: `${w} (在x軸上)`, h: `${h} (B點高度)` }),
          `${area} 平方公里`, `${w * h} 平方公里`,
          "忘了除以 2！只要底在 x 軸上，高就是頂點 B 的 |y| 坐標，記得底×高÷2！",
          [`${area + 2} 平方公里`, `${w + h} 平方公里`],
          `底 OA 長 = ${w}，高 = B 點到 x 軸距離 ${h}，面積 = ${w} × ${h} ÷ 2 = ${area} 平方公里。`,
          null, null, null, rng);
      }
      if (arch === 2) {
        const x = 2 + (k % 7), y = 3 + (k % 6);
        const axis = k % 2 === 0 ? "x 軸" : "y 軸";
        const ans = axis === "x 軸" ? `(${x}, -${y})` : `(-${x}, ${y})`;
        const trap = axis === "x 軸" ? `(-${x}, ${y})` : `(${x}, -${y})`;
        return buildQuestion(qid, grade, pillar,
          "🪞 遊戲地圖鏡像設計",
          `關卡設計師在坐標地圖的 P(${x}, ${y}) 放了一座寶箱，準備以「${axis}」為中線鏡像複製一座完全對稱的寶箱 Q。`,
          `請問對稱寶箱 Q 應該放在哪一個坐標位置？`,
          svgGeoShape("coord", { x, y }),
          ans, trap,
          `對稱軸變號搞反：跨過 ${axis} 鏡像翻轉時，是「另一個坐標」變號！`,
          [`(-${x}, -${y})`, `(${y}, ${x})`],
          `以 ${axis} 為鏡子，${axis === "x 軸" ? "左右(x)不變、上下(y)變號" : "上下(y)不變、左右(x)變號"}，故為 ${ans}。`,
          null, null, null, rng);
      }
      const diff = 4 + (k % 8);
      const w = 5 + (k % 7);
      const peri = (w + w + diff) * 2;
      return buildQuestion(qid, grade, pillar,
        "🏟️ 校園籃球場設計圖",
        `新蓋的長方形迷你球場，規定「長比寬多 ${diff} 公尺」，外圍白線總長（周長）剛好是 ${peri} 公尺。設計師設寬為 x 公尺。`,
        `請問這座球場的「寬（x）」是多少公尺？`,
        svgScale(`2(x + x + ${diff})`, `${peri}`),
        `${w} 公尺`, `${w + diff} 公尺`,
        "求出的是「長」而不是「寬」！解完方程式記得對照原本設的未知數 x 代表什麼！",
        [`${w + 2} 公尺`, `${peri / 2 - diff} 公尺`],
        `一組長加寬 = x + (x + ${diff}) = ${peri / 2} → 2x = ${peri / 2 - diff} → x = ${w} 公尺。`,
        null, null, null, rng);
    }

    // g7 m
    if (arch === 0) {
      const per = 4 + (k % 5);
      const extra = 3 + (k % 7);
      const short = 2 + (k % 6);
      return buildQuestion(qid, grade, pillar,
        "🍬 營隊點心分配問題",
        `隊輔發放一袋軟糖：如果每位學員分 ${per} 顆，袋子裡會剩下 ${extra} 顆；如果改分每人 ${per + 1} 顆，就會不夠 ${short} 顆。設學員有 x 人。`,
        `依據「兩種分法對應同一袋糖果總數相等」，應該列出哪一條一元一次方程式？`,
        svgScale(`${per}x + ${extra}`, `${per + 1}x - ${short}`),
        `${per}x + ${extra} = ${per + 1}x - ${short}`, `${per}x - ${extra} = ${per + 1}x + ${short}`,
        "盈不足符號翻譯顛倒：「剩下」代表原本糖果比較多（+），「不夠」代表原本糖果比較少（-）！",
        [`${per}x + ${short} = ${per + 1}x - ${extra}`, `${per}x + ${extra} = ${per + 1}x + ${short}`],
        `多出來要加上去（${per}x + ${extra}），不夠要扣掉（${per + 1}x - ${short}），兩式相等。`,
        null, null, null, rng);
    }
    if (arch === 1) {
      const base = 36 + (k % 6) * 4;
      const arr = [base, base + 2, base + 4, base + 6, 110 + (k % 5) * 20];
      const med = arr[2];
      const avg = (arr.reduce((s, x) => s + x, 0) / 5).toFixed(1);
      return buildQuestion(qid, grade, pillar,
        "💼 職場薪資統計判讀",
        `某新創團隊 5 位成員的月薪（千元）分別是：${arr.join("、")}（含老闆高薪 ${arr[4]} 千元）。求職者想了解一般員工的真實薪資水準。`,
        `為了避免被老闆的超高極端值誤導，求職者應該參考哪一個統計量？`,
        svgChart("bar", arr.map((v, i) => ({ k: `#${i + 1}`, v })), "團隊薪資分佈（千元）"),
        `中位數（${med} 千元）`, `平均數（${avg} 千元）`,
        "極端值陷阱：平均數會被單一超高薪資大幅拉高，中位數才能穩定反映中間多數人的水準！",
        [`全距（${arr[4] - arr[0]} 千元）`, `最大值（${arr[4]} 千元）`],
        `資料出現明顯極端值 ${arr[4]} 時，平均數失真，應採抗極端值的「中位數 = ${med} 千元」。`,
        null, null, null, rng);
    }
    if (arch === 2) {
      const a = 1 + (k % 5), b = 2 + (k % 6);
      return buildQuestion(qid, grade, pillar,
        "🛰️ 雷達航道象限預警",
        `無人船沿著直角坐標地圖上的直線航道 y = ${a}x + ${b} 穩定航行（航線編號 #${k + 1}），海巡站想確認哪個象限完全不會受到航道影響。`,
        `請問這條直線航道「絕對不會」通過哪一個象限？`,
        svgGeoShape("coord", { x: 0, y: b }),
        `第四象限`, `第二象限`,
        `圖像翻譯錯誤：當 x=0 時 y=${b}（在上方），且斜率為正往右上爬，會經過一、二、三象限，絕不經過第四象限！`,
        [`第三象限`, `第一象限`],
        `找兩交點：(0, ${b}) 在 y 軸正向，(-${b}/${a}, 0) 在 x 軸負向，連線必不經第四象限。`,
        null, null, null, rng);
    }
    const fee = 200 + (k % 5) * 50;
    const pA = 20 + (k % 4) * 5;
    const pB = pA - 10;
    const threshold = fee / (pA - pB);
    return buildQuestion(qid, grade, pillar,
      "🎡 遊樂園票價決策分析",
      `週末去遊樂園有兩種方案：A 方案免門票、每玩 1 項設施 ${pA} 元；B 方案門票 ${fee} 元、但每項設施優惠價 ${pB} 元。`,
      `如果你希望選 B 方案比 A 方案「真正省到錢」，至少要玩超過幾項設施？`,
      svgTape("A 方案", pA * 10, `${pA}x`, "B 方案", fee + pB * 10, `${fee} + ${pB}x`, `每玩 1 項 B 省 ${pA - pB} 元`),
      `超過 ${threshold} 項（至少玩 ${threshold + 1} 項）`, `超過 ${Math.round(fee / pA)} 項`,
      `差額門檻算錯：每玩一項 B 只比 A 省下 (${pA}-${pB}) = ${pA - pB} 元，要靠這省下的錢把門票 ${fee} 元賺回來！`,
      [`剛好玩 ${threshold} 項就比較便宜`, `無論玩幾項都是 A 比較划算`],
      `列不等式 ${fee} + ${pB}x < ${pA}x → ${fee} < ${pA - pB}x → x > ${threshold}，故至少玩 ${threshold + 1} 項 B 才划算。`,
      null, null, null, rng);
  }


  // 匯出給 app.js 與自動化驗證使用
  window.MATH_CORE_BANK = { GRADES, PILLARS, generateQuestion };
  window.__MATH_CORE_VERIFY__ = { GRADES, PILLARS, generateQuestion };
})();
