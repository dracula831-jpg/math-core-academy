// ==========================================================================
// 數理原力學院 — 遊戲互動引擎、雷達診斷與本機存檔 (app.js)
// ==========================================================================
(function () {
  "use strict";

  if (!window.MATH_CORE_BANK) {
    console.error("找不到 questions.js 題庫資料，請確認檔案是否位於同層目錄！");
    return;
  }
  const { GRADES, PILLARS, generateQuestion } = window.MATH_CORE_BANK;

  // =========================================================================
  // 5. WEB AUDIO SYNTHESIZER (Zero external audio files)
  // =========================================================================
  let audioCtx = null;
  let soundEnabled = true;

  function playTone(type) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "ok") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now); osc.stop(now + 0.35);
      } else if (type === "bad") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.linearRampToValueAtTime(210, now + 0.22);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now); osc.stop(now + 0.27);
      } else if (type === "win") {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = "triangle";
          o.connect(g); g.connect(audioCtx.destination);
          o.frequency.setValueAtTime(freq, now + i * 0.09);
          g.gain.setValueAtTime(0.12, now + i * 0.09);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.28);
          o.start(now + i * 0.09); o.stop(now + i * 0.09 + 0.3);
        });
      }
    } catch (e) { /* Ignore audio block */ }
  }

  // =========================================================================
  // 6. STATE & PERSISTENCE (Safe try/catch localStorage)
  // =========================================================================
  const STORE_KEY = "math_core_academy_v1";
  const state = {
    grade: "g3",
    xp: 0,
    // records[qid] = { status: "solved" | "missed", trapped: boolean, whyOk: boolean }
    records: {},
    // Active session
    session: null,
    // Vault state
    vaultPillar: "u",
    vaultFilter: "all" // all | unsolved | missed | solved
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.xp = Number(parsed.xp) || 0;
          state.records = parsed.records || {};
          if (parsed.grade && GRADES[parsed.grade]) state.grade = parsed.grade;
        }
      }
    } catch (e) { /* sandbox safe */ }
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        grade: state.grade,
        xp: state.xp,
        records: state.records
      }));
    } catch (e) { /* sandbox safe */ }
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2300);
  }

  // =========================================================================
  // 7. VIEW ROUTING & LOBBY RENDERING
  // =========================================================================
  function switchView(name) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const el = document.getElementById(`view-${name}`);
    if (el) el.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getRank(xp) {
    const lv = Math.floor(xp / 180) + 1;
    const titles = ["見習探索者", "單位對齊師", "比例領航員", "結構建築師", "維度解碼官", "宇宙邏輯大師"];
    return `Lv.${lv} ${titles[Math.min(lv - 1, titles.length - 1)]}`;
  }

  function getGradeStats(grade) {
    const prefix = grade.toUpperCase() + "-";
    let solved = 0, attempted = 0, trapHits = 0;
    const byPillar = {};
    PILLARS.forEach(p => { byPillar[p.id] = { solved: 0, missed: 0, trapped: 0 }; });

    Object.keys(state.records).forEach(qid => {
      if (!qid.startsWith(prefix)) return;
      const rec = state.records[qid];
      const pCode = qid.split("-")[1].toLowerCase();
      attempted++;
      if (rec.status === "solved") solved++;
      if (rec.trapped) trapHits++;
      if (byPillar[pCode]) {
        if (rec.status === "solved") byPillar[pCode].solved++;
        else byPillar[pCode].missed++;
        if (rec.trapped) byPillar[pCode].trapped++;
      }
    });

    const sopImmunity = attempted > 0 ? Math.round(((attempted - trapHits) / attempted) * 100) : null;
    return { solved, attempted, trapHits, sopImmunity, byPillar };
  }

  function renderHUD() {
    document.body.dataset.grade = state.grade;
    document.getElementById("hud-xp").textContent = state.xp;
    document.getElementById("hud-rank").textContent = getRank(state.xp);
    document.querySelectorAll(".grade-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.grade === state.grade);
    });
  }

  function renderLobby() {
    renderHUD();
    const g = GRADES[state.grade];
    const stats = getGradeStats(state.grade);

    document.getElementById("world-badge").textContent = `${g.icon} ${g.name} · ${g.stage}`;
    document.getElementById("world-title").textContent = g.headline;
    document.getElementById("world-desc").textContent = g.desc;
    document.getElementById("world-solved-text").textContent = `${stats.solved} / 500 題`;
    document.getElementById("world-solved-bar").style.width = `${(stats.solved / 500) * 100}%`;
    document.getElementById("world-sop-stat").textContent =
      stats.sopImmunity === null
        ? "SOP 陷阱免疫率：尚未施測（先玩一輪鑑別賽！）"
        : `SOP 陷阱免疫率：${stats.sopImmunity}%（已測 ${stats.attempted} 題）`;

    const grid = document.getElementById("pillars-grid");
    grid.innerHTML = "";
    PILLARS.forEach((p, idx) => {
      const ps = stats.byPillar[p.id];
      const card = document.createElement("article");
      card.className = "pillar-card";
      card.innerHTML = `
        <div class="pillar-top">
          <div class="pillar-icon">${p.icon}</div>
          <div class="pillar-meta">
            <h4>${idx + 1}. ${p.name}</h4>
            <span class="pillar-tag">${p.tag}</span>
          </div>
        </div>
        <p class="pillar-desc">${g.pillarFocus[idx]}</p>
        <div class="pillar-progress-wrap">
          <div class="pillar-progress-label">
            <span>題庫精通進度</span>
            <strong>${ps.solved} / 100 題</strong>
          </div>
          <div class="pillar-bar"><div class="pillar-bar-fill" style="width:${ps.solved}%"></div></div>
        </div>
        <div class="pillar-btns">
          <button class="btn-primary" data-act="play" data-pillar="${p.id}">🚀 10題闖關</button>
          <button class="btn-secondary" data-act="vault" data-pillar="${p.id}">📚 100題庫</button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll("[data-act='play']").forEach(btn => {
      btn.addEventListener("click", () => startPillarQuest(btn.dataset.pillar));
    });
    grid.querySelectorAll("[data-act='vault']").forEach(btn => {
      btn.addEventListener("click", () => openVault(btn.dataset.pillar));
    });
  }

  // =========================================================================
  // 8. GAME SESSION ENGINE
  // =========================================================================
  function pickRandomIndices(grade, pillar, count) {
    const unsolved = [];
    const solved = [];
    for (let i = 0; i < 100; i++) {
      const qid = `${grade.toUpperCase()}-${pillar.toUpperCase()}-${String(i + 1).padStart(3, "0")}`;
      if (state.records[qid] && state.records[qid].status === "solved") solved.push(i);
      else unsolved.push(i);
    }
    const shuffle = arr => {
      const c = [...arr];
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    };
    return [...shuffle(unsolved), ...shuffle(solved)].slice(0, count);
  }

  function startDiagnostic() {
    const questions = [];
    PILLARS.forEach(p => {
      // Pick 2 per pillar (prioritize archetypes with why-checks)
      const picks = pickRandomIndices(state.grade, p.id, 2);
      picks.forEach(idx => questions.push(generateQuestion(state.grade, p.id, idx)));
    });
    startSession({
      mode: "diagnostic",
      label: "🧪 底層邏輯鑑別賽",
      requireWhy: true,
      questions
    });
  }

  function startMixQuest() {
    const questions = [];
    PILLARS.forEach(p => {
      const picks = pickRandomIndices(state.grade, p.id, 2);
      picks.forEach(idx => questions.push(generateQuestion(state.grade, p.id, idx)));
    });
    // Shuffle mix
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    startSession({
      mode: "mix",
      label: "🚀 綜合星際闖關",
      requireWhy: false,
      questions
    });
  }

  function startPillarQuest(pillarId) {
    const pObj = PILLARS.find(p => p.id === pillarId);
    const picks = pickRandomIndices(state.grade, pillarId, 10);
    const questions = picks.map(idx => generateQuestion(state.grade, pillarId, idx));
    startSession({
      mode: "pillar",
      pillarId,
      label: `${pObj.icon} ${pObj.short}專區闖關`,
      requireWhy: false,
      questions
    });
  }

  function startSingleVaultQuestion(pillarId, startIdx, listIndices) {
    const pObj = PILLARS.find(p => p.id === pillarId);
    const indices = listIndices || [startIdx];
    const questions = indices.map(idx => generateQuestion(state.grade, pillarId, idx));
    startSession({
      mode: "vault",
      pillarId,
      label: `📚 ${pObj.short} #${String(startIdx + 1).padStart(3, "0")}`,
      requireWhy: false,
      questions
    });
  }

  function startSession(cfg) {
    state.session = {
      ...cfg,
      index: 0,
      score: 0,
      combo: 0,
      correctCount: 0,
      trapHitCount: 0,
      xpEarned: 0,
      locked: false
    };
    switchView("game");
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const s = state.session;
    if (!s || s.index >= s.questions.length) {
      finishSession();
      return;
    }
    s.locked = false;
    const q = s.questions[s.index];
    const pObj = PILLARS.find(p => p.id === q.pillar);

    document.getElementById("gp-text").textContent = `第 ${s.index + 1} / ${s.questions.length} 題`;
    document.getElementById("gp-fill").style.width = `${(s.index / s.questions.length) * 100}%`;
    document.getElementById("game-mode-label").textContent = s.label;
    document.getElementById("game-score").textContent = `${s.score} 分`;

    const comboEl = document.getElementById("gp-combo");
    if (s.combo >= 2) {
      comboEl.textContent = `🔥 ${s.combo} Combo!`;
      comboEl.classList.remove("hidden");
    } else {
      comboEl.classList.add("hidden");
    }

    document.getElementById("q-pillar-badge").textContent = `${pObj.icon} ${pObj.name}`;
    document.getElementById("q-id-tag").textContent = q.id;
    document.getElementById("q-trap-badge").textContent =
      s.requireWhy && q.why ? "🧪 含雙層說理檢核" : "🛡️ 含 SOP 陷阱偵測";

    document.getElementById("q-context-tag").textContent = q.contextTag || "🧭 108 課綱生活素養情境";
    document.getElementById("q-scenario").textContent = q.scenario || "";
    document.getElementById("q-visual").innerHTML = q.svg;
    document.getElementById("q-prompt").textContent = q.prompt;

    const optWrap = document.getElementById("q-options");
    optWrap.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((optText, i) => {
      const btn = document.createElement("button");
      btn.className = "opt-btn";
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${optText}</span>`;
      btn.addEventListener("click", () => handleAnswer(i, btn));
      optWrap.appendChild(btn);
    });

    document.getElementById("why-box").classList.add("hidden");
    document.getElementById("feedback-box").classList.add("hidden");
  }

  function handleAnswer(selectedIdx, btnEl) {
    const s = state.session;
    if (!s || s.locked) return;
    s.locked = true;

    const q = s.questions[s.index];
    const allBtns = document.querySelectorAll("#q-options .opt-btn");
    allBtns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answerIndex) b.classList.add("correct");
    });

    const isCorrect = selectedIdx === q.answerIndex;
    const isTrap = !isCorrect && selectedIdx === q.trapIndex;

    if (isCorrect) {
      playTone("ok");
      s.combo++;
      s.correctCount++;
      const pts = 15 + Math.min(s.combo * 3, 15);
      s.score += pts;
      s.xpEarned += pts;
      state.xp += pts;
      state.records[q.id] = { status: "solved", trapped: false, whyOk: true };
      saveState();
      renderHUD();
      document.getElementById("game-score").textContent = `${s.score} 分`;

      // If Diagnostic mode and question has a "Why-Check", trigger Stage 2!
      if (s.requireWhy && q.why) {
        renderWhyStage(q, pts);
        return;
      }
      showFeedback(true, false, q, pts);
    } else {
      playTone("bad");
      btnEl.classList.add("wrong");
      s.combo = 0;
      if (isTrap) s.trapHitCount++;
      state.records[q.id] = { status: "missed", trapped: isTrap, whyOk: false };
      saveState();
      showFeedback(false, isTrap, q, 0);
    }
  }

  function renderWhyStage(q, basePts) {
    const whyBox = document.getElementById("why-box");
    document.getElementById("why-title").textContent = `🔍 邏輯說理檢核：${q.why.q}`;
    const wrap = document.getElementById("why-options");
    wrap.innerHTML = "";
    q.why.options.forEach(opt => {
      const b = document.createElement("button");
      b.className = "why-btn";
      b.textContent = opt.text;
      b.addEventListener("click", () => {
        wrap.querySelectorAll(".why-btn").forEach((x, idx) => {
          x.disabled = true;
          if (q.why.options[idx].ok) x.classList.add("correct");
        });
        if (opt.ok) {
          playTone("ok");
          state.session.xpEarned += 10;
          state.xp += 10;
          saveState();
          renderHUD();
          showFeedback(true, false, q, basePts + 10, "🌟 說理檢核通過！你真正掌握了底層邏輯！");
        } else {
          playTone("bad");
          b.classList.add("wrong");
          state.session.trapHitCount++;
          state.records[q.id].trapped = true;
          state.records[q.id].whyOk = false;
          saveState();
          showFeedback(true, true, q, basePts, "⚠️ 雖然算對了，但底層原理選錯囉！小心別變成背 SOP！");
        }
      });
      wrap.appendChild(b);
    });
    whyBox.classList.remove("hidden");
  }

  function showFeedback(isCorrect, isTrap, q, pts, customTitle) {
    const box = document.getElementById("feedback-box");
    box.className = `feedback-box ${isCorrect ? "ok" : "bad"}`;

    document.getElementById("fb-title").textContent =
      customTitle || (isCorrect ? "🎉 邏輯通關！解構精準！" : "❌ 掉進迷思陷阱囉，來看看底層結構：");
    document.getElementById("fb-xp-tag").textContent = pts > 0 ? `+${pts} XP` : "已收錄錯題修復";

    const trapEl = document.getElementById("fb-trap");
    if (isTrap) {
      trapEl.textContent = `⚠️ ${q.trapMsg}`;
      trapEl.classList.remove("hidden");
    } else {
      trapEl.classList.add("hidden");
    }

    document.getElementById("fb-logic").innerHTML = `<strong>💡 底層邏輯解析：</strong>${q.logic}`;
    const nextBtn = document.getElementById("btn-next-q");
    const isLast = state.session.index >= state.session.questions.length - 1;
    nextBtn.textContent = isLast ? "查看結算報告 →" : "下一題 →";
    box.classList.remove("hidden");
  }

  function finishSession() {
    const s = state.session;
    playTone("win");
    const total = s.questions.length;
    const pct = Math.round((s.correctCount / total) * 100);
    const sopRate = Math.max(0, Math.round(((total - s.trapHitCount) / total) * 100));

    document.getElementById("res-emoji").textContent = pct >= 80 ? "🏆" : pct >= 50 ? "🌟" : "🛠️";
    document.getElementById("res-title").textContent =
      s.mode === "diagnostic" ? "底層邏輯鑑別完成！" :
      pct >= 80 ? "超強！底層邏輯架構非常穩固！" : "探險完成！又修復了幾個數學盲點！";
    document.getElementById("res-sub").textContent =
      s.trapHitCount === 0
        ? "太厲害了，這一輪完全沒有被死背口訣陷阱騙到！"
        : `本輪偵測到 ${s.trapHitCount} 次 SOP 陷阱干擾，建議點開「鑑別報告」檢視哪一條底層邏輯需要補強。`;

    document.getElementById("res-acc").textContent = `${s.correctCount} / ${total}`;
    document.getElementById("res-sop").textContent = `${sopRate}%`;
    document.getElementById("res-xp").textContent = `+${s.xpEarned}`;

    switchView("result");
  }

  // =========================================================================
  // 9. 100-QUESTION VAULT VIEW
  // =========================================================================
  function openVault(pillarId) {
    if (pillarId) state.vaultPillar = pillarId;
    state.vaultFilter = "all";
    switchView("vault");
    renderVault();
  }

  function renderVault() {
    const g = GRADES[state.grade];
    document.getElementById("vault-heading").textContent = `📚 ${g.name} · 500 題進度牆（每型 100 題）`;

    const tabs = document.getElementById("vault-tabs");
    tabs.innerHTML = "";
    PILLARS.forEach(p => {
      const b = document.createElement("button");
      b.className = `vault-tab ${p.id === state.vaultPillar ? "active" : ""}`;
      b.textContent = `${p.icon} ${p.short} (100)`;
      b.addEventListener("click", () => {
        state.vaultPillar = p.id;
        renderVault();
      });
      tabs.appendChild(b);
    });

    const filterLabels = { all: "全部 100 題", unsolved: "未完成", missed: "錯題特訓", solved: "已精通" };
    document.getElementById("btn-vault-filter").textContent = `顯示：${filterLabels[state.vaultFilter]}`;

    const grid = document.getElementById("vault-grid");
    grid.innerHTML = "";
    let solvedCnt = 0;
    const missedIndices = [];

    for (let i = 0; i < 100; i++) {
      const qid = `${state.grade.toUpperCase()}-${state.vaultPillar.toUpperCase()}-${String(i + 1).padStart(3, "0")}`;
      const rec = state.records[qid];
      const status = rec ? rec.status : "unsolved";
      if (status === "solved") solvedCnt++;
      if (status === "missed") missedIndices.push(i);

      if (state.vaultFilter !== "all" && status !== state.vaultFilter) continue;

      const cell = document.createElement("button");
      cell.className = `q-cell ${status === "solved" ? "solved" : status === "missed" ? "missed" : ""}`;
      cell.innerHTML = `<span>${String(i + 1).padStart(3, "0")}</span><span class="q-cell-mark">${status === "solved" ? "★" : status === "missed" ? "!" : "·"}</span>`;
      cell.title = `挑戰 ${qid}`;
      cell.addEventListener("click", () => {
        // Queue 5 sequential questions starting at i for smooth continuous play
        const seq = [];
        for (let j = i; j < Math.min(100, i + 5); j++) seq.push(j);
        startSingleVaultQuestion(state.vaultPillar, i, seq);
      });
      grid.appendChild(cell);
    }

    if (grid.children.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:28px;color:var(--text-muted);font-weight:700;">目前篩選條件下沒有題目喔！</div>`;
    }

    document.getElementById("vault-stat-text").textContent = `本型已精通 ${solvedCnt} / 100 題（錯題 ${missedIndices.length} 題）`;
    const wrongBtn = document.getElementById("btn-vault-practice-wrong");
    wrongBtn.onclick = () => {
      if (missedIndices.length === 0) {
        showToast("太棒了！本區目前沒有錯題需要修復！");
        return;
      }
      startSingleVaultQuestion(state.vaultPillar, missedIndices[0], missedIndices.slice(0, 10));
    };
  }

  // =========================================================================
  // 10. 5-AXIS DIAGNOSTIC RADAR VIEW (Pure Crisp SVG)
  // =========================================================================
  function openRadar() {
    switchView("radar");
    renderRadar();
  }

  function renderRadar() {
    const g = GRADES[state.grade];
    const stats = getGradeStats(state.grade);
    document.getElementById("radar-heading").textContent = `📊 ${g.name} · 數學底層邏輯鑑別報告`;

    // Compute 0..100 mastery score per pillar
    const scores = PILLARS.map(p => {
      const ps = stats.byPillar[p.id];
      const total = ps.solved + ps.missed;
      if (total === 0) return { id: p.id, score: 0, total: 0, acc: 0, trapRate: 0 };
      const acc = (ps.solved / total) * 100;
      const trapPenalty = (ps.trapped / total) * 25;
      return {
        id: p.id,
        score: Math.max(0, Math.min(100, Math.round(acc - trapPenalty))),
        total,
        acc: Math.round(acc),
        trapRate: Math.round((ps.trapped / total) * 100)
      };
    });

    // Draw 5-axis SVG Radar
    const cx = 160, cy = 152, R = 104;
    const pt = (axisIdx, pct) => {
      const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / 5;
      const r = (pct / 100) * R;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };

    let gridSvg = "";
    [25, 50, 70, 100].forEach(lvl => {
      const pts = [0, 1, 2, 3, 4].map(i => pt(i, lvl).join(",")).join(" ");
      const isBase = lvl === 70;
      gridSvg += `<polygon points="${pts}" fill="none" stroke="${isBase ? '#10b981' : '#cbd5e1'}" stroke-width="${isBase ? 1.8 : 1}" stroke-dasharray="${isBase ? '4 3' : ''}"/>`;
    });

    let axesSvg = "";
    PILLARS.forEach((p, i) => {
      const [x, y] = pt(i, 100);
      const [lx, ly] = pt(i, 124);
      axesSvg += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#cbd5e1" stroke-width="1"/>`;
      axesSvg += `<text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">${p.short}</text>`;
    });

    const dataPts = scores.map((s, i) => pt(i, Math.max(8, s.score)).join(",")).join(" ");
    let dotsSvg = "";
    scores.forEach((s, i) => {
      const [x, y] = pt(i, Math.max(8, s.score));
      dotsSvg += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--accent)" stroke="#fff" stroke-width="1.6"/>`;
    });

    document.getElementById("radar-svg-wrap").innerHTML = `
      <svg viewBox="0 0 320 300" width="320" height="300">
        ${gridSvg}
        ${axesSvg}
        <polygon points="${dataPts}" fill="var(--accent)" fill-opacity="0.26" stroke="var(--accent)" stroke-width="2.4"/>
        ${dotsSvg}
      </svg>
    `;

    // Diagnostic List
    const list = document.getElementById("diag-list");
    list.innerHTML = "";
    PILLARS.forEach((p, i) => {
      const s = scores[i];
      let badge = `<span class="status-pill status-none">尚未施測</span>`;
      let advice = `尚未作答本項題目，建議進行鑑別賽或專區闖關以評估「${p.name}」。`;
      if (s.total > 0) {
        if (s.score >= 75) {
          badge = `<span class="status-pill status-master">已安裝到位 (${s.score}分)</span>`;
          advice = `答對率 ${s.acc}%（SOP 誤觸 ${s.trapRate}%），已能靈活運用底層結構而非死背流程！`;
        } else if (s.score >= 45) {
          badge = `<span class="status-pill status-mid">半自動化 (${s.score}分)</span>`;
          advice = `答對率 ${s.acc}%（SOP 誤觸 ${s.trapRate}%），遇到換句話說或陷阱題時偶爾會退回口訣反射，建議強化練習。`;
        } else {
          badge = `<span class="status-pill status-low">待建立 (${s.score}分)</span>`;
          advice = `答對率 ${s.acc}%（SOP 誤觸 ${s.trapRate}%），高度依賴關鍵字或記憶流程，建議優先點擊下方專區從視覺圖解重建概念！`;
        }
      }
      const row = document.createElement("div");
      row.className = "diag-row";
      row.innerHTML = `
        <div class="diag-row-top">
          <span>${p.icon} ${p.name} <small style="color:var(--text-muted);font-weight:600;">(已測 ${s.total} 題)</small></span>
          ${badge}
        </div>
        <div class="diag-row-desc">${advice}</div>
      `;
      list.appendChild(row);
    });
  }

  // =========================================================================
  // 11. EVENT BINDINGS
  // =========================================================================
  document.querySelectorAll(".grade-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.grade = btn.dataset.grade;
      saveState();
      renderLobby();
      switchView("lobby");
      showToast(`已切換至 ${GRADES[state.grade].name} · ${GRADES[state.grade].world}`);
    });
  });

  document.getElementById("btn-home").addEventListener("click", () => {
    renderLobby();
    switchView("lobby");
  });

  document.getElementById("btn-radar-nav").addEventListener("click", openRadar);
  document.getElementById("btn-sound").addEventListener("click", (e) => {
    soundEnabled = !soundEnabled;
    e.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
    showToast(soundEnabled ? "音效已開啟" : "音效已靜音");
  });

  document.getElementById("btn-start-diagnostic").addEventListener("click", startDiagnostic);
  document.getElementById("btn-start-mix").addEventListener("click", startMixQuest);
  document.getElementById("btn-open-vault").addEventListener("click", () => openVault("u"));

  document.getElementById("btn-game-back").addEventListener("click", () => {
    if (state.session && state.session.mode === "vault") {
      openVault(state.session.pillarId);
    } else {
      renderLobby();
      switchView("lobby");
    }
  });

  document.getElementById("btn-next-q").addEventListener("click", () => {
    state.session.index++;
    renderCurrentQuestion();
  });

  document.getElementById("btn-vault-back").addEventListener("click", () => {
    renderLobby();
    switchView("lobby");
  });

  document.getElementById("btn-vault-filter").addEventListener("click", () => {
    const order = ["all", "unsolved", "missed", "solved"];
    const next = order[(order.indexOf(state.vaultFilter) + 1) % order.length];
    state.vaultFilter = next;
    renderVault();
  });

  document.getElementById("btn-radar-back").addEventListener("click", () => {
    renderLobby();
    switchView("lobby");
  });

  document.getElementById("btn-radar-retest").addEventListener("click", startDiagnostic);

  document.getElementById("btn-res-home").addEventListener("click", () => {
    renderLobby();
    switchView("lobby");
  });

  document.getElementById("btn-res-radar").addEventListener("click", openRadar);

  document.getElementById("btn-res-again").addEventListener("click", () => {
    const s = state.session;
    if (!s) { startMixQuest(); return; }
    if (s.mode === "diagnostic") startDiagnostic();
    else if (s.mode === "pillar" && s.pillarId) startPillarQuest(s.pillarId);
    else if (s.mode === "vault" && s.pillarId) openVault(s.pillarId);
    else startMixQuest();
  });


  // Init
  loadState();
  renderLobby();
})();
