/* ==========================================================================
   CPA Nexus — Core Application, KaTeX Engine & Prometric CPA Exam Simulator
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "cpa-nexus-state-v1";
  const THEME_KEY = "cpa-nexus-theme";

  const DEFAULT_STATE = {
    completed: {},       // { [unitId]: true }
    pinned: {},          // { [unitId]: true }
    concepts: {},        // { [unitId]: { [idx]: true } }
    quickChecks: {},     // { [unitId]: true }
    notes: {},           // { [unitId]: string }
    lastUnitId: null,
    customUnits: [],     // user-created units
    customLinks: {},     // { [unitId]: { videos: [], resources: [] } }
    examHistory: [],     // [{ id, date, scopeLabel, mode, scaledScore, rawPct, mcqScore, tbsScore, durationSec }]
    seenQuestions: { mcqs: [], tbs: [] }
  };

  const state = loadState();

  const ui = {
    view: "overview",       // overview | repo | index | pinned | search | progress | reader | exam
    prevView: "overview",
    sectionId: null,
    unitId: null,
    query: "",
    filterLevel: "all",
    filterStatus: "all",
    progressTab: "all",     // all | units | notes | exams
    quickCheckState: {},    // { [unitId]: { question: object|null, selected: number|null, checked: boolean } }
    examScope: "FAR",       // FAR | AUD | REG | BAR | ISC | TCP | CORE | ALL
    examSession: null,      // active runner state
    examLastResult: null,   // last graded result
    examTimerId: null,
    calcExpr: "0",
    calcFresh: true
  };

  const SECTION_SHORT_NAMES = {
    far: "Financial Acct.",
    aud: "Auditing & Attest.",
    reg: "Taxation & Reg.",
    bar: "Business Analysis",
    isc: "Info Systems",
    tcp: "Tax Compliance"
  };

  /* -------------------- 16px Monochrome Section Icons -------------------- */
  function getSectionIconSvg(sectionId, size = 16) {
    const paths = {
      far: `<path d="M12 3v18M3 7h18"/><path d="M5 7l-2.5 6h5L5 7zM19 7l-2.5 6h5L19 7z"/><path d="M8 21h8"/>`,
      aud: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>`,
      reg: `<path d="M3 21h18M4 10h16M5 6l7-3 7 3"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/>`,
      bar: `<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V9M18 17V6"/>`,
      isc: `<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>`,
      tcp: `<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>`
    };
    const inner = paths[sectionId] || paths.far;
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  /* -------------------- DOM Helpers -------------------- */
  const $ = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function normalizeState(parsed) {
    if (!parsed || typeof parsed !== "object") return structuredClone(DEFAULT_STATE);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      completed: parsed.completed || {},
      pinned: parsed.pinned || {},
      concepts: parsed.concepts || {},
      quickChecks: parsed.quickChecks || {},
      notes: parsed.notes || {},
      lastUnitId: parsed.lastUnitId || null,
      customUnits: Array.isArray(parsed.customUnits) ? parsed.customUnits : [],
      customLinks: parsed.customLinks || {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      seenQuestions: {
        mcqs: Array.isArray(parsed.seenQuestions?.mcqs) ? [...new Set(parsed.seenQuestions.mcqs)].slice(-2000) : [],
        tbs: Array.isArray(parsed.seenQuestions?.tbs) ? [...new Set(parsed.seenQuestions.tbs)].slice(-500) : []
      }
    };
  }

  function hasAnyProgress(st) {
    return (
      Object.keys(st.completed || {}).length > 0 ||
      Object.keys(st.pinned || {}).length > 0 ||
      Object.keys(st.concepts || {}).length > 0 ||
      Object.keys(st.quickChecks || {}).length > 0 ||
      Object.keys(st.notes || {}).length > 0 ||
      Boolean(st.lastUnitId) ||
      (st.customUnits || []).length > 0 ||
      Object.keys(st.customLinks || {}).length > 0 ||
      (st.examHistory || []).length > 0 ||
      (st.seenQuestions?.mcqs || []).length > 0 ||
      (st.seenQuestions?.tbs || []).length > 0
    );
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return normalizeState(JSON.parse(raw));
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  /* IndexedDB mirror protects against partial Safari/browser storage eviction */
  function openIdb() {
    return new Promise((resolve) => {
      if (!("indexedDB" in window)) return resolve(null);
      try {
        const req = indexedDB.open("cpaNexusDB", 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbSetState(snapshot) {
    const db = await openIdb();
    if (!db) return;
    try {
      const tx = db.transaction("kv", "readwrite");
      tx.objectStore("kv").put(snapshot, "state");
    } catch {
      // Ignore IDB failure
    }
  }

  async function idbGetState() {
    const db = await openIdb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction("kv", "readonly");
        const req = tx.objectStore("kv").get("state");
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  function updateDeviceSaveBadge(timestamped = false) {
    const el = $("deviceSaveText");
    if (!el) return;
    if (timestamped) {
      const now = new Date();
      const hm = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      el.textContent = `Saved on device · ${hm}`;
    } else {
      el.textContent = "Auto-saved on device";
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      idbSetState(structuredClone(state));
      updateDeviceSaveBadge(true);
    } catch {
      toast("Storage quota warning: export a JSON backup.");
    }
  }

  /* -------------------- Cross-Device 1-Tap Sync Link & Recovery Code -------------------- */
  function bytesToB64Url(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function b64UrlToBytes(str) {
    let norm = str.replace(/-/g, "+").replace(/_/g, "/");
    while (norm.length % 4) norm += "=";
    const bin = atob(norm);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function encodeSyncCode() {
    const payloadJson = JSON.stringify(state);
    const rawBytes = new TextEncoder().encode(payloadJson);
    if (typeof CompressionStream === "function") {
      try {
        const cs = new CompressionStream("deflate-raw");
        const writer = cs.writable.getWriter();
        writer.write(rawBytes);
        writer.close();
        const compressed = new Uint8Array(await new Response(cs.readable).arrayBuffer());
        return `CPANXZ:${bytesToB64Url(compressed)}`;
      } catch {
        // Fallback to plain base64url below
      }
    }
    return `CPANX1:${bytesToB64Url(rawBytes)}`;
  }

  async function decodeSyncCode(input) {
    let code = String(input || "").trim();
    if (!code) throw new Error("Empty sync code");
    if (code.includes("sync=")) {
      const match = code.match(/[?&#]sync=([^&#\s]+)/);
      if (match) code = decodeURIComponent(match[1]);
    }
    if (code.startsWith("CPANXZ:")) {
      if (typeof DecompressionStream !== "function") {
        throw new Error("Compressed sync code requires a modern browser.");
      }
      const bytes = b64UrlToBytes(code.slice(7));
      const ds = new DecompressionStream("deflate-raw");
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const rawText = await new Response(ds.readable).text();
      return normalizeState(JSON.parse(rawText));
    }
    if (code.startsWith("CPANX1:")) {
      const bytes = b64UrlToBytes(code.slice(7));
      const rawText = new TextDecoder().decode(bytes);
      return normalizeState(JSON.parse(rawText));
    }
    throw new Error("Unrecognized recovery code format.");
  }

  async function buildSyncUrl() {
    const code = await encodeSyncCode();
    const base = `${location.origin}${location.pathname}`;
    return `${base}?sync=${encodeURIComponent(code)}`;
  }

  function applyImportedState(nextState, message) {
    Object.assign(state, normalizeState(nextState));
    saveState();
    ui.examSession = null;
    ui.examLastResult = null;
    updateKPIsAndNav();
    if (ui.view === "reader" && ui.unitId) renderUnitReader(ui.unitId);
    else if (ui.view === "repo" && ui.sectionId) renderRepoDetail(ui.sectionId);
    else navigate("overview");
    if (message) toast(message);
  }

  function toast(msg) {
    const host = $("toastContainer");
    if (!host) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  }

  /* -------------------- Data Accessors -------------------- */
  function getSections() {
    return Array.isArray(window.CPA_SECTIONS) ? window.CPA_SECTIONS : [];
  }

  function getExamBank() {
    return window.CPA_EXAM_BANK || { mcqs: [], tbs: [] };
  }

  function getQuestionGenerators() {
    return window.CPA_QUESTION_GENERATORS || null;
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleMcqOptions(mcq) {
    if (!mcq || !Array.isArray(mcq.options) || mcq.options.length < 2) return mcq;
    const tagged = mcq.options.map((text, idx) => ({ text, isCorrect: idx === mcq.answerIndex }));
    const shuffled = shuffleArray(tagged);
    return {
      ...mcq,
      options: shuffled.map((t) => t.text),
      answerIndex: shuffled.findIndex((t) => t.isCorrect)
    };
  }

  function getSeenSet(kind) {
    const arr = state.seenQuestions?.[kind];
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function markManySeen(kind, ids, skipSave = false) {
    if (!ids || !ids.length) return;
    if (!state.seenQuestions) state.seenQuestions = { mcqs: [], tbs: [] };
    const limit = kind === "tbs" ? 500 : 2000;
    const merged = [...(state.seenQuestions[kind] || [])];
    const existing = new Set(merged);
    for (const id of ids) {
      if (id && !existing.has(id)) {
        existing.add(id);
        merged.push(id);
      }
    }
    state.seenQuestions[kind] = merged.slice(-limit);
    if (!skipSave) saveState();
  }

  function drawUnitMcq(unitId, excludeId = null, sessionSeen = null) {
    const bank = getExamBank();
    const gen = getQuestionGenerators();
    const staticPool = bank.mcqs.filter((m) => m.unitId === unitId);
    const seen = getSeenSet("mcqs");
    if (sessionSeen) sessionSeen.forEach((id) => seen.add(id));
    if (excludeId) seen.add(excludeId);

    const unseenStatic = staticPool.filter((m) => !seen.has(m.id));
    const hasGen = Boolean(gen && gen.hasMcqGenerator(unitId));

    // Alternate / mix unseen static conceptual questions with freshly parameterized numerical variations
    if (unseenStatic.length > 0 && hasGen && Math.random() < 0.45) {
      const generated = gen.generateMcq(unitId, seen);
      if (generated) return generated;
    }

    if (unseenStatic.length > 0) {
      const picked = unseenStatic[Math.floor(Math.random() * unseenStatic.length)];
      return shuffleMcqOptions(picked);
    }

    if (hasGen) {
      const generated = gen.generateMcq(unitId, seen);
      if (generated) return generated;
    }

    // All static MCQs for this unit have been seen and no parametric generator exists -> reset only this unit's static IDs
    const unitStaticIds = new Set(staticPool.map((m) => m.id));
    if (state.seenQuestions?.mcqs?.length) {
      state.seenQuestions.mcqs = state.seenQuestions.mcqs.filter((id) => !unitStaticIds.has(id));
      saveState();
    }
    const fallbackPool = staticPool.filter((m) => m.id !== excludeId);
    const finalPool = fallbackPool.length ? fallbackPool : staticPool;
    if (!finalPool.length) return null;
    const picked = finalPool[Math.floor(Math.random() * finalPool.length)];
    return shuffleMcqOptions(picked);
  }

  function drawExamItems(scope, includeMcq, includeTbs) {
    const bank = getExamBank();
    const gen = getQuestionGenerators();
    const targetSections =
      scope === "ALL"
        ? ["FAR", "AUD", "REG", "BAR", "ISC", "TCP"]
        : scope === "CORE"
          ? ["FAR", "AUD", "REG"]
          : [scope];

    const mcqs = [];
    const tbs = [];
    const drawnMcqIds = [];
    const drawnTbsIds = [];
    const sessionMcqSeen = new Set();
    const sessionTbsSeen = new Set();

    for (const sec of targetSections) {
      if (includeMcq) {
        const secMcqs = bank.mcqs.filter((m) => m.section === sec);
        const unitIds = shuffleArray([...new Set(secMcqs.map((m) => m.unitId))]);
        const targetCount = Math.min(10, Math.max(unitIds.length, 10));

        for (let i = 0; i < targetCount; i++) {
          const uid = unitIds[i % unitIds.length];
          const item = drawUnitMcq(uid, null, sessionMcqSeen);
          if (item) {
            sessionMcqSeen.add(item.id);
            drawnMcqIds.push(item.id);
            mcqs.push({ type: "mcq", item });
          }
        }
      }

      if (includeTbs) {
        const secStaticTbs = bank.tbs.filter((t) => t.section === sec);
        const seenTbs = getSeenSet("tbs");
        sessionTbsSeen.forEach((id) => seenTbs.add(id));
        const unseenStaticTbs = shuffleArray(secStaticTbs.filter((t) => !seenTbs.has(t.id)));
        const hasTbsGen = Boolean(gen && gen.getSupportedTbsSections().includes(sec));

        for (let slot = 0; slot < 2; slot++) {
          let chosen = null;
          // Prefer mixing unseen static TBS + fresh parametric TBS so every exam feels unique
          if (slot === 1 && hasTbsGen) {
            chosen = gen.generateTbs(sec, seenTbs);
          }
          if (!chosen && unseenStaticTbs.length > 0) {
            chosen = unseenStaticTbs.shift();
          }
          if (!chosen && hasTbsGen) {
            chosen = gen.generateTbs(sec, seenTbs);
          }
          if (!chosen && secStaticTbs.length > 0) {
            // Reset only this section's static TBS history
            const secIds = new Set(secStaticTbs.map((t) => t.id));
            if (state.seenQuestions?.tbs?.length) {
              state.seenQuestions.tbs = state.seenQuestions.tbs.filter((id) => !secIds.has(id));
            }
            const remaining = secStaticTbs.filter((t) => !sessionTbsSeen.has(t.id));
            chosen = remaining[0] || secStaticTbs[slot % secStaticTbs.length];
          }
          if (chosen) {
            seenTbs.add(chosen.id);
            sessionTbsSeen.add(chosen.id);
            drawnTbsIds.push(chosen.id);
            tbs.push({ type: "tbs", item: chosen });
          }
        }
      }
    }

    // Persist drawn IDs immediately so back-to-back mock exams never repeat
    markManySeen("mcqs", drawnMcqIds, true);
    markManySeen("tbs", drawnTbsIds, false);

    return { mcqs, tbs };
  }

  function getSectionById(sectionId) {
    return getSections().find((s) => s.id === sectionId) || null;
  }

  function getMergedUnitsForSection(section) {
    if (!section) return [];
    const custom = state.customUnits.filter((u) => u.sectionId === section.id);
    return [...section.units, ...custom].map((u) => enrichUnit(u, section));
  }

  function enrichUnit(unit, section) {
    const extra = state.customLinks[unit.id] || {};
    return {
      ...unit,
      sectionId: section.id,
      sectionCode: section.code,
      sectionName: section.name,
      sectionGroup: section.group,
      sectionColor: section.color,
      videos: [...(unit.videos || []), ...(extra.videos || [])],
      resources: [...(unit.resources || []), ...(extra.resources || [])]
    };
  }

  function getAllUnits() {
    const out = [];
    for (const sec of getSections()) {
      for (const u of getMergedUnitsForSection(sec)) {
        out.push(u);
      }
    }
    return out;
  }

  function findUnitById(unitId) {
    for (const sec of getSections()) {
      const match = getMergedUnitsForSection(sec).find((u) => u.id === unitId);
      if (match) return { unit: match, section: sec };
    }
    return null;
  }

  function levelMatches(unitLevel, filterLevel) {
    if (filterLevel === "all") return true;
    if (filterLevel === "Foundation") {
      return unitLevel === "Foundation" || unitLevel === "Core";
    }
    return unitLevel === filterLevel;
  }

  function displayLevelLabel(level) {
    if (level === "Foundation" || level === "Core") return "Remembering & App";
    if (level === "Intermediate") return "Analysis";
    if (level === "Advanced") return "Evaluation";
    return level || "Core";
  }

  function levelBadgeClass(level) {
    if (level === "Intermediate") return "level-intermediate";
    if (level === "Advanced") return "level-advanced";
    return "level-foundation";
  }

  /* -------------------- KaTeX Helpers -------------------- */
  function renderMath(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch {
        // Fallback leaves raw TeX gracefully
      }
    }
  }

  function renderDisplayFormula(el, latex) {
    if (!el) return;
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(latex, el, { displayMode: true, throwOnError: false, strict: false });
        return;
      } catch {
        // fallback below
      }
    }
    el.textContent = latex;
  }

  /* -------------------- YouTube Helpers -------------------- */
  function extractYoutubeId(url) {
    if (!url) return null;
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes("youtu.be")) {
        const id = parsed.pathname.replace("/", "").trim();
        return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
      }
      if (parsed.hostname.includes("youtube.com")) {
        const v = parsed.searchParams.get("v");
        if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
        const parts = parsed.pathname.split("/").filter(Boolean);
        if ((parts[0] === "embed" || parts[0] === "live") && /^[A-Za-z0-9_-]{11}$/.test(parts[1] || "")) {
          return parts[1];
        }
      }
    } catch {
      return null;
    }
    return null;
  }

  /* -------------------- Theme -------------------- */
  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    localStorage.setItem(THEME_KEY, resolved);
    const meta = $("metaThemeColor");
    if (meta) meta.setAttribute("content", resolved === "dark" ? "#091322" : "#0a1628");
    const label = $("themeLabel");
    if (label) label.textContent = resolved === "dark" ? "Light Mode" : "Dark Mode";
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  /* -------------------- Sidebar & Navigation -------------------- */
  function openSidebar() {
    $("sidebar")?.classList.add("open");
    $("sidebarScrim")?.classList.remove("hidden");
  }

  function closeSidebar() {
    $("sidebar")?.classList.remove("open");
    $("sidebarScrim")?.classList.add("hidden");
  }

  function updateKPIsAndNav() {
    const allUnits = getAllUnits();
    const total = allUnits.length;
    const completedCount = allUnits.filter((u) => state.completed[u.id]).length;
    const pinnedCount = allUnits.filter((u) => state.pinned[u.id]).length;
    const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    if ($("statUnits")) $("statUnits").textContent = `${completedCount} of ${total} topics mastered`;
    if ($("navProgressMeta")) $("navProgressMeta").textContent = `${pct}%`;

    const bank = getExamBank();
    const mcqCount = bank.mcqs.length;
    const tbsCount = bank.tbs.length;
    if ($("statResources")) $("statResources").textContent = `${mcqCount}+ MCQs · ${tbsCount}+ TBSs`;

    if ($("statAvgScore")) {
      if (state.examHistory.length > 0) {
        const latest = state.examHistory[0];
        const avg = Math.round(
          state.examHistory.reduce((acc, h) => acc + h.scaledScore, 0) / state.examHistory.length
        );
        $("statAvgScore").textContent = `Latest Mock: ${latest.scaledScore} (Avg ${avg})`;
      } else {
        $("statAvgScore").textContent = "Mock Exam Ready";
      }
    }

    if ($("navTotalUnits")) $("navTotalUnits").textContent = String(total);
    if ($("pinnedCountBadge")) {
      $("pinnedCountBadge").textContent = String(pinnedCount);
      $("pinnedCountBadge").classList.toggle("hidden", pinnedCount === 0);
    }
    if ($("mobilePinnedBadge")) {
      $("mobilePinnedBadge").textContent = String(pinnedCount);
      $("mobilePinnedBadge").classList.toggle("hidden", pinnedCount === 0);
    }

    renderSidebarLists();
    updateActiveNavIndicators();
  }

  function renderSidebarLists() {
    const sections = getSections();
    const coreEl = $("sidebarCoreList");
    const discEl = $("sidebarDisciplineList");
    if (!coreEl || !discEl) return;

    const buildNavBtn = (sec) => {
      const units = getMergedUnitsForSection(sec);
      const done = units.filter((u) => state.completed[u.id]).length;
      const isActive = (ui.view === "repo" || ui.view === "reader") && ui.sectionId === sec.id;
      const shortLabel = SECTION_SHORT_NAMES[sec.id] || sec.name;
      return `
        <button class="nav-item ${isActive ? "active" : ""}" data-nav-section="${esc(sec.id)}" type="button" title="${esc(sec.code)} — ${esc(sec.name)}">
          ${getSectionIconSvg(sec.id, 15)}
          <span class="nav-label">${esc(sec.code)} &middot; ${esc(shortLabel)}</span>
          <span class="nav-meta">${done}/${units.length}</span>
        </button>
      `;
    };

    coreEl.innerHTML = sections.filter((s) => s.group === "Core").map(buildNavBtn).join("");
    discEl.innerHTML = sections.filter((s) => s.group === "Discipline").map(buildNavBtn).join("");
  }

  function updateActiveNavIndicators() {
    $("navOverviewBtn")?.classList.toggle("active", ui.view === "overview");
    $("navExamHubBtn")?.classList.toggle("active", ui.view === "exam");
    $("navProgressBtn")?.classList.toggle("active", ui.view === "progress");
    $("navAllUnitsBtn")?.classList.toggle("active", ui.view === "index");
    $("navPinnedBtn")?.classList.toggle("active", ui.view === "pinned");

    $("tabFieldsBtn")?.classList.toggle("active", ui.view === "overview" || ui.view === "repo" || ui.view === "reader");
    $("tabExamBtn")?.classList.toggle("active", ui.view === "exam");
    $("tabSearchBtn")?.classList.toggle("active", ui.view === "index" || ui.view === "search");
    $("tabPinnedBtn")?.classList.toggle("active", ui.view === "pinned");
  }

  function showOnlySection(sectionElId) {
    const ids = [
      "hubSection",
      "repoDetailSection",
      "queryResultsSection",
      "progressSection",
      "unitReaderSection",
      "examSection"
    ];
    for (const id of ids) {
      $(id)?.classList.toggle("hidden", id !== sectionElId);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function setBreadcrumbs(parts) {
    const el = $("breadcrumbs");
    if (!el) return;
    el.innerHTML = parts
      .map((part, idx) => {
        const isLast = idx === parts.length - 1;
        if (isLast) return `<span class="crumb-current">${esc(part.label)}</span>`;
        return `<button class="crumb-btn" data-crumb-action="${esc(part.action)}">${esc(part.label)}</button><span aria-hidden="true">/</span>`;
      })
      .join("");
  }

  /* -------------------- View Switchers -------------------- */
  function navigate(view, opts = {}) {
    closeSidebar();
    if (ui.view !== "reader") ui.prevView = ui.view;
    ui.view = view;
    if (opts.sectionId !== undefined) ui.sectionId = opts.sectionId;
    if (opts.unitId !== undefined) ui.unitId = opts.unitId;
    if (opts.query !== undefined) ui.query = opts.query;
    if (opts.resetFilters) {
      ui.filterLevel = "all";
      ui.filterStatus = "all";
      syncFilterPills();
    }

    if (view === "overview") {
      renderOverview();
      updateHash("#overview");
    } else if (view === "repo") {
      renderRepoDetail(ui.sectionId);
      updateHash(`#section/${ui.sectionId}`);
    } else if (view === "reader") {
      renderUnitReader(ui.unitId);
      updateHash(`#unit/${ui.unitId}`);
    } else if (view === "index") {
      renderQueryResults("index");
      updateHash("#index");
    } else if (view === "pinned") {
      renderQueryResults("pinned");
      updateHash("#pinned");
    } else if (view === "search") {
      renderQueryResults("search");
      updateHash(`#search/${encodeURIComponent(ui.query)}`);
    } else if (view === "progress") {
      renderProgressView();
      updateHash("#progress");
    } else if (view === "exam") {
      renderExamView();
      updateHash("#exam");
    }

    updateKPIsAndNav();
  }

  function updateHash(hash) {
    if (location.hash !== hash) {
      history.replaceState(null, "", hash);
    }
  }

  function applyHashRoute() {
    const raw = (location.hash || "#overview").replace(/^#/, "");
    if (!raw || raw === "overview") {
      navigate("overview");
    } else if (raw === "exam") {
      navigate("exam");
    } else if (raw === "progress") {
      navigate("progress");
    } else if (raw === "index") {
      navigate("index", { resetFilters: true });
    } else if (raw === "pinned") {
      navigate("pinned", { resetFilters: true });
    } else if (raw.startsWith("section/")) {
      const id = raw.slice("section/".length);
      if (getSectionById(id)) navigate("repo", { sectionId: id, resetFilters: true });
      else navigate("overview");
    } else if (raw.startsWith("unit/")) {
      const id = raw.slice("unit/".length);
      if (findUnitById(id)) navigate("reader", { unitId: id });
      else navigate("overview");
    } else if (raw.startsWith("search/")) {
      const q = decodeURIComponent(raw.slice("search/".length));
      if ($("globalSearchInput")) $("globalSearchInput").value = q;
      navigate("search", { query: q });
    } else {
      navigate("overview");
    }
  }

  /* -------------------- 1. Quiet Executive Overview -------------------- */
  function renderOverview() {
    showOnlySection("hubSection");
    setBreadcrumbs([{ label: "CPA Overview" }]);

    const resumeEl = $("resumeStrip");
    if (resumeEl) {
      const lastFound = state.lastUnitId ? findUnitById(state.lastUnitId) : null;
      const starterFound = findUnitById("far-conceptual-framework");
      const target = lastFound || starterFound;
      if (target) {
        const label = lastFound ? "Continue Reading" : "Start Blueprint";
        resumeEl.innerHTML = `
          <div class="resume-card">
            <div class="resume-info">
              <span class="resume-label">${esc(label)}</span>
              <span class="resume-code">${esc(target.unit.code || target.section.code)}</span>
              <span class="resume-title">${esc(target.unit.title)}</span>
            </div>
            <div class="resume-actions">
              <button class="btn btn-primary btn-sm" type="button" data-open-unit="${esc(target.unit.id)}">
                ${lastFound ? "Resume Topic &rarr;" : "Open Topic &rarr;"}
              </button>
              <button class="btn btn-subtle btn-sm" type="button" id="hubLaunchExamBtn">
                Exam Simulator
              </button>
            </div>
          </div>
        `;
      } else {
        resumeEl.innerHTML = "";
      }
    }

    const sections = getSections();
    const renderRows = (group) =>
      sections
        .filter((s) => s.group === group)
        .map((sec) => {
          const units = getMergedUnitsForSection(sec);
          const done = units.filter((u) => state.completed[u.id]).length;
          return `
            <button class="compact-field-row" type="button" data-open-section="${esc(sec.id)}">
              ${getSectionIconSvg(sec.id, 16)}
              <span class="compact-field-code">${esc(sec.code)}</span>
              <span class="compact-field-name">${esc(sec.name)}</span>
              <span class="compact-field-meta ${done > 0 ? "has-progress" : ""}">
                <span>${done}/${units.length}</span>
                <span aria-hidden="true">&rsaquo;</span>
              </span>
            </button>
          `;
        })
        .join("");

    if ($("coreReposGrid")) $("coreReposGrid").innerHTML = renderRows("Core");
    if ($("disciplineReposGrid")) $("disciplineReposGrid").innerHTML = renderRows("Discipline");
  }

  /* -------------------- 2. Section Detail View -------------------- */
  function renderRepoDetail(sectionId) {
    const sec = getSectionById(sectionId) || getSections()[0];
    if (!sec) return navigate("overview");
    ui.sectionId = sec.id;

    showOnlySection("repoDetailSection");
    setBreadcrumbs([
      { label: "CPA Overview", action: "overview" },
      { label: `${sec.code} — ${sec.name}` }
    ]);

    const units = getMergedUnitsForSection(sec);
    const done = units.filter((u) => state.completed[u.id]).length;
    const pct = units.length ? Math.round((done / units.length) * 100) : 0;

    if ($("repoHero")) {
      $("repoHero").style.borderLeftColor = "";
      $("repoHero").innerHTML = `
        <div class="section-banner-top">
          <div>
            <div class="section-banner-title-wrap">
              ${getSectionIconSvg(sec.id, 22)}
              <span class="repo-code-pill">${esc(sec.code)}</span>
            </div>
            <h1 style="margin-top: 0.45rem;">${esc(sec.name)}</h1>
            <p class="muted-text" style="margin: 0.45rem 0 0; max-width: 68ch;">${esc(sec.description)}</p>
          </div>
          <div style="min-width: 230px;">
            <div class="section-banner-meta">
              <span><strong>${done}</strong> of ${units.length} mastered (${pct}%)</span>
              <span aria-hidden="true">&middot;</span>
              <span>${esc(sec.examFormat)}</span>
            </div>
            <div class="hairline-progress">
              <div class="hairline-progress-fill" style="width: ${pct}%;"></div>
            </div>
            <div class="muted-text" style="font-size: 0.78rem; margin-top: 0.4rem;">Blueprint: ${esc(sec.weightNote)}</div>
          </div>
        </div>
      `;
    }

    const filtered = units.filter((u) => {
      if (!levelMatches(u.level, ui.filterLevel)) return false;
      if (ui.filterStatus === "done" && !state.completed[u.id]) return false;
      if (ui.filterStatus === "todo" && state.completed[u.id]) return false;
      return true;
    });

    const listEl = $("repoUnitsList");
    if (!listEl) return;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state">No topics match the current difficulty/status filters.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((u) => buildUnitRowHtml(u, "")).join("");
  }

  function buildUnitRowHtml(u, highlightQuery) {
    const isDone = Boolean(state.completed[u.id]);
    const isPinned = Boolean(state.pinned[u.id]);
    const titleHtml = highlightQuery ? highlightText(u.title, highlightQuery) : esc(u.title);
    const summaryHtml = highlightQuery ? highlightText(u.summary, highlightQuery) : esc(u.summary);

    return `
      <div class="unit-row ${isDone ? "is-complete" : ""}" data-open-unit="${esc(u.id)}" tabindex="0" role="button">
        <div class="unit-row-left">
          <div class="unit-num">${esc(u.code || u.sectionCode)}</div>
          <div class="unit-row-body">
            <div class="unit-row-meta">
              <span class="std-pill">${esc(u.standard || u.sectionCode)}</span>
              <span class="level-pill ${levelBadgeClass(u.level)}">${esc(displayLevelLabel(u.level))}</span>
              ${isPinned ? `<span class="std-pill" style="color: var(--accent);">Flagged</span>` : ""}
            </div>
            <h3>${titleHtml}</h3>
            <p>${summaryHtml}</p>
          </div>
        </div>
        <div class="unit-row-right">
          <span class="unit-resource-meta">${u.videos.length} videos · ${u.resources.length} guides</span>
          <button class="check-circle ${isDone ? "checked" : ""}" data-toggle-complete="${esc(u.id)}" title="${isDone ? "Mastered" : "Mark as mastered"}" aria-label="Toggle mastered">
            &#10003;
          </button>
        </div>
      </div>
    `;
  }

  function highlightText(text, query) {
    const safe = esc(text);
    const terms = query.trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return safe;
    const pattern = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    return safe.replace(new RegExp(`(${pattern})`, "gi"), "<mark>$1</mark>");
  }

  function syncFilterPills() {
    document.querySelectorAll("[data-level]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.level === ui.filterLevel);
    });
    document.querySelectorAll("[data-status]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.status === ui.filterStatus);
    });
  }

  /* -------------------- 3. Search / Topic Index / Flagged -------------------- */
  function renderQueryResults(mode) {
    showOnlySection("queryResultsSection");

    const all = getAllUnits();
    let list = all;
    let q = "";

    if (mode === "pinned") {
      list = all.filter((u) => state.pinned[u.id]);
      if ($("queryResultsTitle")) $("queryResultsTitle").textContent = "Flagged Units";
      if ($("queryResultsSubtitle")) $("queryResultsSubtitle").textContent = "High-priority CPA topics bookmarked for rapid exam review.";
      setBreadcrumbs([{ label: "CPA Overview", action: "overview" }, { label: "Flagged Units" }]);
    } else if (mode === "search") {
      q = ui.query.trim();
      const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      list = all.filter((u) => {
        const blob = [
          u.sectionCode,
          u.sectionName,
          u.code,
          u.standard,
          u.title,
          u.summary,
          u.tip,
          ...(u.tags || []),
          ...(u.concepts || [])
        ]
          .join(" ")
          .toLowerCase();
        return terms.every((t) => blob.includes(t));
      });
      if ($("queryResultsTitle")) $("queryResultsTitle").textContent = `Search: "${q}"`;
      if ($("queryResultsSubtitle")) $("queryResultsSubtitle").textContent = `${list.length} matching topic(s) across all 6 CPA Evolution sections.`;
      setBreadcrumbs([{ label: "CPA Overview", action: "overview" }, { label: `Search: ${q}` }]);
    } else {
      if ($("queryResultsTitle")) $("queryResultsTitle").textContent = "All CPA Blueprint Topics";
      if ($("queryResultsSubtitle")) $("queryResultsSubtitle").textContent = `Exhaustive topic index across ${all.length} CPA units (FAR, AUD, REG, BAR, ISC, TCP).`;
      setBreadcrumbs([{ label: "CPA Overview", action: "overview" }, { label: "All Topics Index" }]);
    }

    list = list.filter((u) => {
      if (!levelMatches(u.level, ui.filterLevel)) return false;
      if (ui.filterStatus === "done" && !state.completed[u.id]) return false;
      if (ui.filterStatus === "todo" && state.completed[u.id]) return false;
      return true;
    });

    const grid = $("queryResultsGrid");
    if (!grid) return;

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">No topics found matching your criteria.</div>`;
      return;
    }

    grid.innerHTML = list.map((u) => buildUnitRowHtml(u, q)).join("");
  }

  /* -------------------- 3b. My Progress View -------------------- */
  function renderProgressView() {
    showOnlySection("progressSection");
    setBreadcrumbs([
      { label: "CPA Overview", action: "overview" },
      { label: "My Study Progress" }
    ]);

    const allUnits = getAllUnits();
    const sections = getSections();
    const doneUnits = allUnits.filter((u) => state.completed[u.id]);
    const passedChecks = allUnits.filter((u) => state.quickChecks?.[u.id]).length;
    const notedUnits = allUnits.filter((u) => (state.notes?.[u.id] || "").trim().length > 0);
    const totalPct = allUnits.length ? Math.round((doneUnits.length / allUnits.length) * 100) : 0;
    const examCount = (state.examHistory || []).length;
    const bestExam = examCount > 0
      ? Math.max(...state.examHistory.map((h) => h.scaledScore || 0))
      : null;

    const stripEl = $("progressSummaryStrip");
    if (stripEl) {
      stripEl.innerHTML = `
        <div class="progress-summary-cell">
          <span class="progress-summary-label">Blueprint Mastery</span>
          <span class="progress-summary-val tabular-meta">${doneUnits.length} / ${allUnits.length}</span>
          <span class="progress-summary-sub">${totalPct}% complete across 6 sections</span>
        </div>
        <div class="progress-summary-cell">
          <span class="progress-summary-label">Practice Checks</span>
          <span class="progress-summary-val tabular-meta">${passedChecks} / ${allUnits.length}</span>
          <span class="progress-summary-sub">Unit MCQs verified correct</span>
        </div>
        <div class="progress-summary-cell">
          <span class="progress-summary-label">Workpaper Notes</span>
          <span class="progress-summary-val tabular-meta">${notedUnits.length}</span>
          <span class="progress-summary-sub">Topics with saved scratch notes</span>
        </div>
        <div class="progress-summary-cell">
          <span class="progress-summary-label">Mock Exams</span>
          <span class="progress-summary-val tabular-meta">${examCount}</span>
          <span class="progress-summary-sub">${bestExam !== null ? `High score: ${bestExam} (Pass 75)` : "75 passing benchmark"}</span>
        </div>
      `;
    }

    const secListEl = $("progressSectionList");
    if (secListEl) {
      secListEl.innerHTML = sections
        .map((sec) => {
          const units = getMergedUnitsForSection(sec);
          const done = units.filter((u) => state.completed[u.id]).length;
          const qcDone = units.filter((u) => state.quickChecks?.[u.id]).length;
          const notesDone = units.filter((u) => (state.notes?.[u.id] || "").trim().length > 0).length;
          const pct = units.length ? Math.round((done / units.length) * 100) : 0;
          return `
            <button class="progress-disc-row" type="button" data-open-section="${esc(sec.id)}">
              ${getSectionIconSvg(sec.id, 17)}
              <div class="progress-disc-main">
                <div class="progress-disc-name">${esc(sec.code)} &mdash; ${esc(sec.name)}</div>
                <div class="progress-disc-stats">${done}/${units.length} mastered &middot; ${qcDone} checks &middot; ${notesDone} notes</div>
                <div class="hairline-progress" style="max-width: none; margin-top: 0.4rem;">
                  <div class="hairline-progress-fill" style="width: ${pct}%;"></div>
                </div>
              </div>
              <span class="nav-meta">${pct}%</span>
            </button>
          `;
        })
        .join("");
    }

    document.querySelectorAll("[data-progress-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.progressTab === ui.progressTab);
    });

    const logEl = $("progressLogList");
    if (logEl) {
      const entries = [];
      if (ui.progressTab === "all" || ui.progressTab === "exams") {
        (state.examHistory || []).forEach((h) => {
          entries.push({
            kind: "exam",
            badge: "MOCK",
            title: `${h.scopeLabel} (${h.mode})`,
            meta: `${new Date(h.date).toLocaleDateString()} · Scaled Score ${h.scaledScore} (${h.mcqPct}% MCQ${h.tbsPct !== null ? ` · ${h.tbsPct}% TBS` : ""})`,
            actionAttr: `data-go-exam="1"`
          });
        });
      }
      if (ui.progressTab === "all" || ui.progressTab === "units") {
        doneUnits.forEach((u) => {
          entries.push({
            kind: "unit",
            badge: u.code || u.sectionCode,
            title: u.title,
            meta: `${u.sectionCode} · Mastered Blueprint Unit`,
            actionAttr: `data-open-unit="${esc(u.id)}"`
          });
        });
      }
      if (ui.progressTab === "all" || ui.progressTab === "notes") {
        notedUnits.forEach((u) => {
          const snippet = state.notes[u.id].trim().slice(0, 72);
          entries.push({
            kind: "note",
            badge: "NOTE",
            title: `${u.code || u.sectionCode} · ${u.title}`,
            meta: snippet + (state.notes[u.id].trim().length > 72 ? "..." : ""),
            actionAttr: `data-open-unit="${esc(u.id)}"`
          });
        });
      }

      if (!entries.length) {
        logEl.innerHTML = `<div class="empty-state">No recorded activity in this filter yet. Mark topics mastered, answer Quick Checks, save notes, or finish a mock exam.</div>`;
      } else {
        logEl.innerHTML = entries
          .map(
            (e) => `
          <button class="progress-disc-row" type="button" ${e.actionAttr}>
            <span class="std-pill">${esc(e.badge)}</span>
            <div class="progress-disc-main">
              <div class="progress-disc-name">${esc(e.title)}</div>
              <div class="progress-disc-stats">${esc(e.meta)}</div>
            </div>
            <span class="muted-text" aria-hidden="true">&rsaquo;</span>
          </button>
        `
          )
          .join("");
      }
    }
  }

  /* -------------------- 4. Unit Study Reader -------------------- */
  function renderUnitReader(unitId) {
    const found = findUnitById(unitId);
    if (!found) return navigate("overview");
    const { unit, section } = found;
    ui.unitId = unit.id;
    ui.sectionId = section.id;

    if (state.lastUnitId !== unit.id) {
      state.lastUnitId = unit.id;
      saveState();
    }

    showOnlySection("unitReaderSection");
    setBreadcrumbs([
      { label: "CPA Overview", action: "overview" },
      { label: `${section.code}`, action: `section:${section.id}` },
      { label: unit.code || unit.title }
    ]);

    const sectionUnits = getMergedUnitsForSection(section);
    const idx = sectionUnits.findIndex((u) => u.id === unit.id);
    const prevUnit = idx > 0 ? sectionUnits[idx - 1] : null;
    const nextUnit = idx >= 0 && idx < sectionUnits.length - 1 ? sectionUnits[idx + 1] : null;

    if ($("unitPrevBtn")) {
      $("unitPrevBtn").disabled = !prevUnit;
      $("unitPrevBtn").dataset.targetUnit = prevUnit ? prevUnit.id : "";
    }
    if ($("unitNextBtn")) {
      $("unitNextBtn").disabled = !nextUnit;
      $("unitNextBtn").dataset.targetUnit = nextUnit ? nextUnit.id : "";
    }
    if ($("unitPrevBtnBottom")) {
      $("unitPrevBtnBottom").disabled = !prevUnit;
      $("unitPrevBtnBottom").dataset.targetUnit = prevUnit ? prevUnit.id : "";
    }
    if ($("unitPrevLabelBottom")) {
      $("unitPrevLabelBottom").textContent = prevUnit ? `${prevUnit.code || ""} ${prevUnit.title}` : "Start of section";
    }
    if ($("unitNextBtnBottom")) {
      $("unitNextBtnBottom").disabled = !nextUnit;
      $("unitNextBtnBottom").dataset.targetUnit = nextUnit ? nextUnit.id : "";
    }
    if ($("unitNextLabelBottom")) {
      $("unitNextLabelBottom").textContent = nextUnit ? `${nextUnit.code || ""} ${nextUnit.title}` : "End of section";
    }

    const doneInSec = sectionUnits.filter((u) => state.completed[u.id]).length;
    if ($("readerSectionProgress")) {
      $("readerSectionProgress").textContent = `${doneInSec}/${sectionUnits.length}`;
    }
    if ($("readerSectionOutline")) {
      $("readerSectionOutline").innerHTML = sectionUnits
        .map(
          (u, i) => `
          <button class="outline-item ${u.id === unit.id ? "active" : ""}" type="button" data-open-unit="${esc(u.id)}">
            <span class="outline-num">${String(i + 1).padStart(2, "0")}</span>
            <span class="outline-name">${esc(u.title)}</span>
            ${state.completed[u.id] ? `<span class="outline-done">&#10003;</span>` : ""}
          </button>
        `
        )
        .join("");
    }

    const isPinned = Boolean(state.pinned[unit.id]);
    const isDone = Boolean(state.completed[unit.id]);
    if ($("unitPinBtn")) {
      $("unitPinBtn").textContent = isPinned ? "Flagged ✓" : "Flag";
      $("unitPinBtn").classList.toggle("active", isPinned);
    }
    if ($("unitCompleteBtn")) {
      $("unitCompleteBtn").textContent = isDone ? "Mastered ✓" : "Mark Mastered";
      $("unitCompleteBtn").classList.toggle("completed", isDone);
    }

    if ($("unitMetaBadges")) {
      $("unitMetaBadges").innerHTML = `
        <span class="repo-code-pill">${esc(section.code)}</span>
        <span class="std-pill">${esc(unit.code || "")}</span>
        <span class="std-pill">${esc(unit.standard || "Authoritative Blueprint")}</span>
        <span class="level-pill ${levelBadgeClass(unit.level)}">${esc(displayLevelLabel(unit.level))}</span>
      `;
    }
    if ($("unitReaderTitle")) $("unitReaderTitle").textContent = unit.title;
    if ($("unitSummaryText")) {
      $("unitSummaryText").textContent = unit.summary;
      renderMath($("unitSummaryText"));
    }

    if (unit.tip && $("unitTipCard") && $("unitTipText")) {
      $("unitTipCard").classList.remove("hidden");
      $("unitTipText").innerHTML = formatBoldMarkup(unit.tip);
      renderMath($("unitTipText"));
    } else {
      $("unitTipCard")?.classList.add("hidden");
    }

    // Formulas
    const formulasEl = $("unitFormulasList");
    if (formulasEl) {
      const formulas = unit.formulas || [];
      if (!formulas.length) {
        formulasEl.innerHTML = `<div class="equation-card"><div class="muted-text">Conceptual standard-driven unit — refer to Blueprint checklist and authoritative citations below.</div></div>`;
      } else {
        formulasEl.innerHTML = formulas
          .map(
            (f, i) => `
          <div class="equation-card">
            <div class="equation-head">
              <div class="equation-title">${esc(f.title)}</div>
              <button class="copy-latex-btn" type="button" data-copy-latex="${esc(f.latex)}">Copy LaTeX</button>
            </div>
            <div class="equation-math" id="eqMath-${i}"></div>
            ${f.note ? `<div class="equation-note">${esc(f.note)}</div>` : ""}
          </div>
        `
          )
          .join("");
        formulas.forEach((f, i) => {
          renderDisplayFormula($(`eqMath-${i}`), f.latex);
        });
      }
    }

    // Concept Checklist
    renderUnitConcepts(unit);

    // Quick Check Practice MCQ
    renderUnitQuickCheck(unit.id);

    // Direct Video Lectures
    renderUnitVideos(unit);

    // Close any previous embed
    $("videoEmbedWrap")?.classList.add("hidden");
    if ($("videoEmbedFrame")) $("videoEmbedFrame").src = "";

    // Authoritative Web Guides
    const webEl = $("unitWebList");
    if (webEl) {
      if (!unit.resources.length) {
        webEl.innerHTML = `<div class="empty-state">No external guides attached yet. Use + Add Guide to save your own reference.</div>`;
      } else {
        webEl.innerHTML = unit.resources
          .map(
            (r) => `
          <div class="media-row">
            <div class="media-info">
              <div class="media-title">${esc(r.title)}</div>
              <div class="media-sub"><span>${esc(r.source || "Official Standard")}</span></div>
            </div>
            <div class="media-actions">
              <a class="btn btn-xs btn-subtle" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open Guide &#8599;</a>
            </div>
          </div>
        `
          )
          .join("");
      }
    }

    // Workpaper Notes
    if ($("unitNotesTextarea")) {
      $("unitNotesTextarea").value = state.notes[unit.id] || "";
    }
    if ($("notesSavedStatus")) $("notesSavedStatus").textContent = "Saved locally";

    // Tags
    if ($("unitTagsList")) {
      $("unitTagsList").innerHTML = (unit.tags || [])
        .map((t) => `<button class="pill-link" data-query="${esc(t)}">${esc(t)}</button>`)
        .join("");
    }
  }

  function formatBoldMarkup(text) {
    return esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function renderUnitConcepts(unit) {
    const listEl = $("unitConceptsList");
    if (!listEl) return;
    const concepts = unit.concepts || [];
    const checkedMap = state.concepts[unit.id] || {};
    const doneCount = concepts.filter((_, i) => checkedMap[i]).length;
    if ($("conceptProgressLabel")) {
      $("conceptProgressLabel").textContent = `${doneCount} of ${concepts.length} reviewed`;
    }

    listEl.innerHTML = concepts
      .map(
        (c, i) => `
      <label class="concept-row ${checkedMap[i] ? "is-checked" : ""}">
        <input type="checkbox" data-concept-idx="${i}" ${checkedMap[i] ? "checked" : ""} />
        <span>${esc(c)}</span>
      </label>
    `
      )
      .join("");
    renderMath(listEl);
  }

  function renderUnitVideos(unit) {
    const vidEl = $("unitVideosList");
    if (!vidEl) return;
    if (!unit.videos.length) {
      vidEl.innerHTML = `<div class="empty-state">No video lectures attached yet.</div>`;
      return;
    }
    vidEl.innerHTML = unit.videos
      .map((v, idx) => {
        const ytId = extractYoutubeId(v.url);
        return `
        <div class="media-row">
          <div class="media-info">
            <div class="media-title">${esc(v.title)}</div>
            <div class="media-sub">
              <span>${esc(v.creator || "YouTube Lecture")}</span>
              ${v.channelUrl ? `<a href="${esc(v.channelUrl)}" target="_blank" rel="noopener noreferrer">Channel &#8599;</a>` : ""}
            </div>
          </div>
          <div class="media-actions">
            ${ytId ? `<button class="btn btn-xs btn-subtle" data-embed-yt="${esc(ytId)}" data-video-idx="${idx}">Play Inline</button>` : ""}
            <a class="btn btn-xs btn-primary" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">Watch Video &#8599;</a>
          </div>
        </div>
      `;
      })
      .join("");
  }

  function renderUnitQuickCheck(unitId) {
    const block = $("unitQuickCheckBlock");
    const card = $("unitQuickCheckCard");
    if (!block || !card) return;

    let qState = ui.quickCheckState[unitId];
    if (!qState || !qState.question) {
      const drawn = drawUnitMcq(unitId);
      if (!drawn) {
        block.classList.add("hidden");
        return;
      }
      qState = { question: drawn, selected: null, checked: false };
      ui.quickCheckState[unitId] = qState;
    }

    const mcq = qState.question;
    block.classList.remove("hidden");

    const letters = ["A", "B", "C", "D"];

    card.innerHTML = `
      <div class="muted-text" style="font-size: 0.78rem; font-weight: 600;">${esc(mcq.blueprint)} · ${esc(mcq.citation)}</div>
      <div class="mcq-stem">${esc(mcq.stem)}</div>
      <div class="mcq-options">
        ${mcq.options
          .map((opt, idx) => {
            let cls = "mcq-opt";
            if (qState.checked) {
              if (idx === mcq.answerIndex) cls += " is-correct";
              else if (idx === qState.selected) cls += " is-wrong";
            } else if (idx === qState.selected) {
              cls += " selected";
            }
            return `
            <button class="${cls}" data-qc-unit="${esc(unitId)}" data-qc-idx="${idx}">
              <span class="opt-letter">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>
          `;
          })
          .join("")}
      </div>
      <div style="display: flex; gap: 0.55rem; align-items: center; flex-wrap: wrap;">
        <button class="btn btn-primary btn-xs" id="qcCheckBtn" ${qState.selected === null ? "disabled" : ""}>Check Answer</button>
        ${qState.checked ? `<button class="btn btn-subtle btn-xs" id="qcResetBtn">Reset</button>` : ""}
        <button class="btn btn-subtle btn-xs" id="qcNextBtn" type="button">Next Question &rarr;</button>
      </div>
      ${
        qState.checked
          ? `<div class="mcq-explanation">
              <strong>${qState.selected === mcq.answerIndex ? "Correct" : "Incorrect"} (Answer: ${letters[mcq.answerIndex]}):</strong>
              ${esc(mcq.explanation)}
            </div>`
          : ""
      }
    `;
    renderMath(card);
  }

  /* -------------------- 5. Prometric-Style CPA Exam Simulator -------------------- */
  const EXAM_SCOPES = [
    { id: "FAR", title: "FAR Mock Exam", desc: "Financial Accounting · 10 MCQs + 2 TBSs" },
    { id: "AUD", title: "AUD Mock Exam", desc: "Auditing & Attestation · 10 MCQs + 2 TBSs" },
    { id: "REG", title: "REG Mock Exam", desc: "Taxation & Regulation · 10 MCQs + 2 TBSs" },
    { id: "BAR", title: "BAR Discipline Mock", desc: "Business Analysis & Reporting · 10 MCQs + 2 TBSs" },
    { id: "ISC", title: "ISC Discipline Mock", desc: "Info Systems & Controls · 10 MCQs + 2 TBSs" },
    { id: "TCP", title: "TCP Discipline Mock", desc: "Tax Compliance & Planning · 10 MCQs + 2 TBSs" },
    { id: "CORE", title: "Core Trilogy Battery", desc: "FAR + AUD + REG Combined · 30 MCQs + 6 TBSs" },
    { id: "ALL", title: "Full 6-Section CPA Sim", desc: "All 6 Evolution Sections · 60 MCQs + 12 TBSs" }
  ];

  function renderExamView() {
    showOnlySection("examSection");
    setBreadcrumbs([
      { label: "CPA Overview", action: "overview" },
      { label: "Sample CPA Exam Simulator" }
    ]);

    if (ui.examSession) {
      $("examLobbyView")?.classList.add("hidden");
      $("examResultsView")?.classList.add("hidden");
      $("examRunnerView")?.classList.remove("hidden");
      renderExamRunner();
      return;
    }

    if (ui.examLastResult) {
      $("examLobbyView")?.classList.add("hidden");
      $("examRunnerView")?.classList.add("hidden");
      $("examResultsView")?.classList.remove("hidden");
      renderExamResults(ui.examLastResult);
      return;
    }

    $("examRunnerView")?.classList.add("hidden");
    $("examResultsView")?.classList.add("hidden");
    $("examLobbyView")?.classList.remove("hidden");
    renderExamLobby();
  }

  function renderExamLobby() {
    const scopeEl = $("examScopeSelector");
    if (scopeEl) {
      scopeEl.innerHTML = EXAM_SCOPES.map(
        (s) => `
        <button class="scope-card ${ui.examScope === s.id ? "selected" : ""}" data-select-scope="${esc(s.id)}">
          <strong>${esc(s.title)}</strong>
          <span>${esc(s.desc)}</span>
        </button>
      `
      ).join("");
    }

    const histEl = $("examHistoryBox");
    if (histEl) {
      if (!state.examHistory.length) {
        histEl.innerHTML = `<div class="empty-state" style="padding: 1.5rem 0.5rem;">No completed mock exams yet. Launch a section simulator on the left to record your baseline score against the 75 passing benchmark.</div>`;
      } else {
        histEl.innerHTML = state.examHistory
          .slice(0, 8)
          .map(
            (h) => `
          <div class="media-row" style="padding: 0.65rem 0;">
            <div class="media-info">
              <div class="media-title">${esc(h.scopeLabel)} <span class="std-pill">${esc(h.mode)}</span></div>
              <div class="media-sub">${new Date(h.date).toLocaleDateString()} · ${formatSeconds(h.durationSec)} · MCQs ${h.mcqPct}%${h.tbsPct !== null ? ` · TBS ${h.tbsPct}%` : ""}</div>
            </div>
            <div style="font-weight: 700; font-size: 1.05rem; color: ${h.scaledScore >= 75 ? "var(--success)" : "var(--warning)"};">
              ${h.scaledScore}
            </div>
          </div>
        `
          )
          .join("");
      }
    }
  }

  function startExamSession() {
    const scope = ui.examScope || "FAR";
    const formatSel = $("examIncludeTbs")?.value || "both";
    const includeMcq = formatSel !== "tbs";
    const includeTbs = formatSel !== "mcq";
    const rawMode = $("examModeSelect")?.value || "exam";
    const mode = rawMode === "study" || rawMode === "untimed" ? "untimed" : "timed";

    const { mcqs, tbs } = drawExamItems(scope, includeMcq, includeTbs);

    const items = [...mcqs, ...tbs];
    if (!items.length) {
      toast("No questions found for this scope.");
      return;
    }

    const totalBudgetSec = Math.round(mcqs.length * 90 + tbs.length * 600);
    const scopeObj = EXAM_SCOPES.find((s) => s.id === scope);

    ui.examLastResult = null;
    ui.examSession = {
      scope,
      scopeLabel: scopeObj ? scopeObj.title : scope,
      mode,
      items,
      currentIdx: 0,
      mcqAnswers: {},       // { [id]: number }
      mcqChecked: {},       // { [id]: boolean }
      tbsAnswers: {},       // { [id]: { [rowIdx]: { account?, debit?, credit?, val? } } }
      flagged: {},          // { [idx]: true }
      startedAt: Date.now(),
      remainingSec: totalBudgetSec,
      elapsedSec: 0
    };

    startExamTimer();
    renderExamView();
  }

  function startExamTimer() {
    stopExamTimer();
    const updateClock = () => {
      if (!ui.examSession) return;
      ui.examSession.elapsedSec += 1;
      if (ui.examSession.mode === "timed") {
        ui.examSession.remainingSec = Math.max(0, ui.examSession.remainingSec - 1);
        if ($("examTimerText")) {
          $("examTimerText").textContent = formatSeconds(ui.examSession.remainingSec);
        }
        if (ui.examSession.remainingSec === 0) {
          toast("Allocated time expired — grading exam automatically.");
          gradeAndFinishExam();
          return;
        }
      } else if ($("examTimerText")) {
        $("examTimerText").textContent = `${formatSeconds(ui.examSession.elapsedSec)} (Study)`;
      }
    };
    ui.examTimerId = setInterval(updateClock, 1000);
  }

  function stopExamTimer() {
    if (ui.examTimerId) {
      clearInterval(ui.examTimerId);
      ui.examTimerId = null;
    }
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
    }
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function isExamItemAnswered(entry) {
    const sess = ui.examSession;
    if (!sess) return false;
    if (entry.type === "mcq") {
      return sess.mcqAnswers[entry.item.id] !== undefined;
    }
    const ans = sess.tbsAnswers[entry.item.id] || {};
    return Object.keys(ans).some((k) => {
      const r = ans[k];
      if (!r) return false;
      if (entry.item.kind === "journal") {
        return Boolean(r.account) || r.debit !== "" || r.credit !== "";
      }
      return r.val !== "" && r.val !== undefined;
    });
  }

  function renderExamRunner() {
    const sess = ui.examSession;
    if (!sess) return;
    const total = sess.items.length;
    const entry = sess.items[sess.currentIdx];

    if ($("examActiveTitle")) $("examActiveTitle").textContent = sess.scopeLabel;
    if ($("examProgressText")) {
      $("examProgressText").textContent = `${entry.type === "mcq" ? "Multiple Choice" : "Task-Based Simulation"} · Item ${sess.currentIdx + 1} of ${total}`;
    }
    if ($("examTimerText")) {
      $("examTimerText").textContent =
        sess.mode === "timed" ? formatSeconds(sess.remainingSec) : `${formatSeconds(sess.elapsedSec)} (Study)`;
    }

    if ($("flagQuestionBtn")) {
      const isFlagged = Boolean(sess.flagged[sess.currentIdx]);
      $("flagQuestionBtn").textContent = isFlagged ? "Flagged ✓" : "Flag";
    }

    if ($("examPrevQBtn")) $("examPrevQBtn").disabled = sess.currentIdx <= 0;
    if ($("examNextQBtn")) $("examNextQBtn").disabled = sess.currentIdx >= total - 1;
    if ($("examInstantCheckBtn")) {
      $("examInstantCheckBtn").classList.toggle("hidden", sess.mode !== "untimed");
    }

    // Navigator Grid
    if ($("examNavGrid")) {
      $("examNavGrid").innerHTML = sess.items
        .map((it, idx) => {
          const cur = idx === sess.currentIdx ? "current" : "";
          const ans = isExamItemAnswered(it) ? "answered" : "";
          const flg = sess.flagged[idx] ? "flagged" : "";
          const label = it.type === "mcq" ? `Q${idx + 1}` : `S${idx + 1}`;
          return `<button class="q-nav-btn ${cur} ${ans} ${flg}" data-jump-q="${idx}">${label}</button>`;
        })
        .join("");
    }

    // Active Question Pane
    const pane = $("examQuestionPane");
    if (!pane) return;

    if (entry.type === "mcq") {
      const m = entry.item;
      const selected = sess.mcqAnswers[m.id];
      const isChecked = sess.mode === "untimed" && Boolean(sess.mcqChecked[m.id]);
      const letters = ["A", "B", "C", "D"];

      pane.innerHTML = `
        <div class="reader-meta">
          <span class="repo-code-pill">${esc(m.section)}</span>
          <span class="std-pill">${esc(m.blueprint)}</span>
          <span class="std-pill">${esc(m.citation)}</span>
        </div>
        <div class="mcq-stem">${esc(m.stem)}</div>
        <div class="mcq-options">
          ${m.options
            .map((opt, idx) => {
              let cls = "mcq-opt";
              if (isChecked) {
                if (idx === m.answerIndex) cls += " is-correct";
                else if (idx === selected) cls += " is-wrong";
              } else if (idx === selected) {
                cls += " selected";
              }
              return `
              <button class="${cls}" data-exam-mcq-opt="${idx}">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
            })
            .join("")}
        </div>
        ${
          isChecked
            ? `<div class="mcq-explanation">
                <strong>${selected === m.answerIndex ? "Correct" : "Review Answer"} (${letters[m.answerIndex]}):</strong>
                ${esc(m.explanation)}
              </div>`
            : ""
        }
      `;
      renderMath(pane);
    } else {
      // Task-Based Simulation
      const t = entry.item;
      const ans = sess.tbsAnswers[t.id] || {};
      const isChecked = sess.mode === "untimed" && Boolean(sess.mcqChecked[t.id]);

      const exhibitsHtml = (t.exhibits || []).map((ex, i) => `Exhibit ${i + 1}: ${esc(ex)}`).join("\n\n");

      let tableHtml = "";
      if (t.kind === "journal") {
        tableHtml = `
          <table class="tbs-table">
            <thead>
              <tr>
                <th>Journal Entry Line</th>
                <th>Account Title</th>
                <th style="text-align: right;">Debit ($)</th>
                <th style="text-align: right;">Credit ($)</th>
              </tr>
            </thead>
            <tbody>
              ${t.rows
                .map((r, rIdx) => {
                  const rowAns = ans[rIdx] || { account: "", debit: "", credit: "" };
                  let rowCls = "";
                  if (isChecked) {
                    rowCls = gradeJournalRow(r, rowAns) ? "tbs-row-correct" : "tbs-row-wrong";
                  }
                  return `
                  <tr class="${rowCls}">
                    <td><strong>${esc(r.label)}</strong></td>
                    <td>
                      <select class="tbs-select" data-tbs-row="${rIdx}" data-tbs-field="account">
                        <option value="">-- Select Account --</option>
                        ${(t.accounts || [])
                          .map((acc) => `<option value="${esc(acc)}" ${rowAns.account === acc ? "selected" : ""}>${esc(acc)}</option>`)
                          .join("")}
                      </select>
                    </td>
                    <td>
                      <input type="number" step="any" class="tbs-input tbs-input-num" placeholder="0" value="${esc(rowAns.debit ?? "")}" data-tbs-row="${rIdx}" data-tbs-field="debit" />
                    </td>
                    <td>
                      <input type="number" step="any" class="tbs-input tbs-input-num" placeholder="0" value="${esc(rowAns.credit ?? "")}" data-tbs-row="${rIdx}" data-tbs-field="credit" />
                    </td>
                  </tr>
                `;
                })
                .join("")}
            </tbody>
          </table>
        `;
      } else {
        tableHtml = `
          <table class="tbs-table">
            <thead>
              <tr>
                <th>Schedule Line / Metric Required</th>
                <th style="text-align: right;">Candidate Entry</th>
              </tr>
            </thead>
            <tbody>
              ${t.rows
                .map((r, rIdx) => {
                  const rowAns = ans[rIdx] || { val: "" };
                  let rowCls = "";
                  if (isChecked) {
                    rowCls = gradeScheduleRow(r, rowAns) ? "tbs-row-correct" : "tbs-row-wrong";
                  }
                  return `
                  <tr class="${rowCls}">
                    <td><strong>${esc(r.label)}</strong></td>
                    <td>
                      <input type="number" step="any" class="tbs-input tbs-input-num" placeholder="Enter numeric value" value="${esc(rowAns.val ?? "")}" data-tbs-row="${rIdx}" data-tbs-field="val" />
                    </td>
                  </tr>
                `;
                })
                .join("")}
            </tbody>
          </table>
        `;
      }

      pane.innerHTML = `
        <div class="reader-meta">
          <span class="repo-code-pill">${esc(t.section)}</span>
          <span class="std-pill">Task-Based Simulation</span>
          <span class="std-pill">${esc(t.blueprint)}</span>
        </div>
        <h2 style="margin: 0; font-size: 1.15rem;">${esc(t.title)}</h2>
        <div class="tbs-exhibits">${exhibitsHtml}</div>
        <div class="tbs-table-wrap">${tableHtml}</div>
        ${
          isChecked
            ? `<div class="mcq-explanation"><strong>Solution Key:</strong> ${esc(t.explanation)}</div>`
            : ""
        }
      `;
      renderMath(pane);
    }
  }

  function parseNum(v) {
    if (v === "" || v === null || v === undefined) return 0;
    const n = Number(v);
    return Number.isFinite(n) ? n : NaN;
  }

  function gradeJournalRow(expectedRow, ansRow) {
    if (!ansRow || ansRow.account !== expectedRow.expectedAccount) return false;
    const d = parseNum(ansRow.debit);
    const c = parseNum(ansRow.credit);
    return Math.abs(d - expectedRow.expectedDebit) < 0.5 && Math.abs(c - expectedRow.expectedCredit) < 0.5;
  }

  function gradeScheduleRow(expectedRow, ansRow) {
    if (!ansRow || ansRow.val === "" || ansRow.val === undefined || ansRow.val === null) return false;
    const val = Number(ansRow.val);
    if (!Number.isFinite(val)) return false;
    const tol = expectedRow.tolerance ?? 0.01;
    return Math.abs(val - expectedRow.expected) <= tol + 1e-6;
  }

  function gradeAndFinishExam() {
    const sess = ui.examSession;
    if (!sess) return;
    stopExamTimer();

    const mcqEntries = sess.items.filter((it) => it.type === "mcq");
    const tbsEntries = sess.items.filter((it) => it.type === "tbs");

    let mcqCorrect = 0;
    const mcqReview = mcqEntries.map((entry) => {
      const m = entry.item;
      const picked = sess.mcqAnswers[m.id];
      const ok = picked === m.answerIndex;
      if (ok) mcqCorrect += 1;
      return { type: "mcq", item: m, picked, correct: ok };
    });

    let tbsCellsEarned = 0;
    let tbsCellsTotal = 0;
    const tbsReview = tbsEntries.map((entry) => {
      const t = entry.item;
      const ans = sess.tbsAnswers[t.id] || {};
      let rowHits = 0;
      const rowDetails = t.rows.map((r, rIdx) => {
        const ok = t.kind === "journal" ? gradeJournalRow(r, ans[rIdx]) : gradeScheduleRow(r, ans[rIdx]);
        if (ok) rowHits += 1;
        return { expectedRow: r, userRow: ans[rIdx] || {}, ok };
      });
      tbsCellsEarned += rowHits;
      tbsCellsTotal += t.rows.length;
      return { type: "tbs", item: t, rowHits, totalRows: t.rows.length, rowDetails };
    });

    const mcqPct = mcqEntries.length ? Math.round((mcqCorrect / mcqEntries.length) * 100) : 0;
    const tbsPct = tbsEntries.length ? Math.round((tbsCellsEarned / Math.max(1, tbsCellsTotal)) * 100) : null;

    // AICPA CPA Evolution applies 50% MCQ + 50% TBS weighting when TBSs are present
    const combinedPct =
      tbsPct !== null ? Math.round(mcqPct * 0.5 + tbsPct * 0.5) : mcqPct;
    const scaledScore = Math.min(99, combinedPct);

    const result = {
      id: `exam-${Date.now()}`,
      date: Date.now(),
      scopeLabel: sess.scopeLabel,
      mode: sess.mode === "timed" ? "Timed Simulation" : "Study Practice",
      durationSec: sess.elapsedSec,
      mcqCorrect,
      mcqTotal: mcqEntries.length,
      mcqPct,
      tbsCellsEarned,
      tbsCellsTotal,
      tbsPct,
      scaledScore,
      mcqReview,
      tbsReview
    };

    state.examHistory.unshift({
      id: result.id,
      date: result.date,
      scopeLabel: result.scopeLabel,
      mode: result.mode,
      durationSec: result.durationSec,
      mcqPct,
      tbsPct,
      scaledScore
    });
    saveState();

    ui.examSession = null;
    ui.examLastResult = result;
    renderExamView();
    updateKPIsAndNav();
  }

  function renderExamResults(res) {
    const host = $("examResultsView");
    if (!host) return;
    const passed = res.scaledScore >= 75;
    const letters = ["A", "B", "C", "D"];

    host.innerHTML = `
      <div class="score-banner">
        <div>
          <span class="eyebrow">${esc(res.scopeLabel)} · ${esc(res.mode)}</span>
          <h1 class="page-title">${passed ? "Passing Benchmark Met" : "Additional Review Recommended"}</h1>
          <p class="muted-text" style="margin: 0.35rem 0 0;">
            Time Elapsed: ${formatSeconds(res.durationSec)} ·
            MCQs: ${res.mcqCorrect}/${res.mcqTotal} (${res.mcqPct}%)
            ${res.tbsPct !== null ? ` · TBS Ledger Cells: ${res.tbsCellsEarned}/${res.tbsCellsTotal} (${res.tbsPct}%)` : ""}
          </p>
        </div>
        <div style="text-align: right;">
          <span class="kpi-label">Weighted CPA Score (Pass = 75)</span>
          <div class="score-big ${passed ? "score-pass" : "score-review"}">${res.scaledScore} / 99</div>
          <div style="margin-top: 0.75rem; display: flex; gap: 0.5rem; justify-content: flex-end;">
            <button class="btn btn-subtle" id="backToExamLobbyBtn">Exam Lobby</button>
            <button class="btn btn-primary" id="retakeExamBtn">Retake Practice Exam</button>
          </div>
        </div>
      </div>

      <h2 style="margin: 0 0 0.85rem; font-size: 1.15rem;">Detailed Answer Key &amp; Authoritative Citations</h2>
      <div class="review-list">
        ${res.mcqReview
          .map((r, idx) => {
            const m = r.item;
            const userStr = r.picked !== undefined ? `${letters[r.picked]}) ${m.options[r.picked]}` : "Unanswered";
            return `
            <article class="review-item">
              <div class="reader-meta">
                <span class="repo-code-pill">${esc(m.section)}</span>
                <span class="std-pill" style="color: ${r.correct ? "var(--success)" : "var(--danger)"};">${r.correct ? "Correct" : "Missed"}</span>
                <span class="std-pill">${esc(m.citation)}</span>
              </div>
              <div class="mcq-stem" style="margin: 0.35rem 0 0.6rem;">Q${idx + 1}. ${esc(m.stem)}</div>
              <div style="font-size: 0.86rem; margin-bottom: 0.45rem;">
                <strong>Your Answer:</strong> ${esc(userStr)} &nbsp;|&nbsp;
                <strong>Correct Key:</strong> ${letters[m.answerIndex]}) ${esc(m.options[m.answerIndex])}
              </div>
              <div class="mcq-explanation">${esc(m.explanation)}</div>
            </article>
          `;
          })
          .join("")}

        ${res.tbsReview
          .map((r) => {
            const t = r.item;
            return `
            <article class="review-item">
              <div class="reader-meta">
                <span class="repo-code-pill">${esc(t.section)}</span>
                <span class="std-pill">TBS: ${r.rowHits}/${r.totalRows} Lines Correct</span>
                <span class="std-pill">${esc(t.blueprint)}</span>
              </div>
              <h3 style="margin: 0.35rem 0 0.65rem; font-size: 1rem;">${esc(t.title)}</h3>
              <div class="tbs-table-wrap" style="margin-bottom: 0.65rem;">
                <table class="tbs-table">
                  <thead>
                    <tr>
                      <th>Line Item</th>
                      <th>Your Entry</th>
                      <th>Expected Key</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${r.rowDetails
                      .map((d) => {
                        let uTxt = "—";
                        let eTxt = "";
                        if (t.kind === "journal") {
                          uTxt = `${d.userRow.account || "(blank)"} | Dr ${d.userRow.debit || 0} / Cr ${d.userRow.credit || 0}`;
                          eTxt = `${d.expectedRow.expectedAccount} | Dr $${d.expectedRow.expectedDebit.toLocaleString()} / Cr $${d.expectedRow.expectedCredit.toLocaleString()}`;
                        } else {
                          uTxt = d.userRow.val !== undefined && d.userRow.val !== "" ? String(d.userRow.val) : "(blank)";
                          eTxt = String(d.expectedRow.expected);
                        }
                        return `
                        <tr class="${d.ok ? "tbs-row-correct" : "tbs-row-wrong"}">
                          <td>${esc(d.expectedRow.label)}</td>
                          <td style="font-family: var(--font-mono);">${esc(uTxt)}</td>
                          <td style="font-family: var(--font-mono); font-weight: 600;">${esc(eTxt)}</td>
                          <td>${d.ok ? "✓" : "✗"}</td>
                        </tr>
                      `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
              <div class="mcq-explanation">${esc(t.explanation)}</div>
            </article>
          `;
          })
          .join("")}
      </div>
    `;
    renderMath(host);
  }

  /* -------------------- Built-In Financial Calculator -------------------- */
  function handleCalcKey(key) {
    if (key === "C") {
      ui.calcExpr = "0";
      ui.calcFresh = true;
    } else if (key === "<-") {
      ui.calcExpr = ui.calcExpr.length > 1 ? ui.calcExpr.slice(0, -1) : "0";
    } else if (key === "=") {
      try {
        const sanitized = ui.calcExpr.replace(/[^0-9+\-*/().]/g, "");
        if (!sanitized) return;
        const val = Function(`"use strict"; return (${sanitized})`)();
        ui.calcExpr = Number.isFinite(val) ? String(Number(val.toFixed(6))) : "Error";
        ui.calcFresh = true;
      } catch {
        ui.calcExpr = "Error";
        ui.calcFresh = true;
      }
    } else {
      const isOp = ["+", "-", "*", "/"].includes(key);
      if (ui.calcFresh && !isOp) {
        ui.calcExpr = key === "." ? "0." : key;
        ui.calcFresh = false;
      } else {
        if (ui.calcExpr === "0" && !isOp && key !== ".") ui.calcExpr = key;
        else ui.calcExpr += key;
        ui.calcFresh = false;
      }
    }
    if ($("calcDisplay")) $("calcDisplay").value = ui.calcExpr;
  }

  /* -------------------- Custom Unit, Link & Data Backup Modals -------------------- */
  function openModal(id) {
    $(id)?.classList.remove("hidden");
  }

  function closeModal(id) {
    $(id)?.classList.add("hidden");
  }

  function populateSectionSelect() {
    const sel = $("addRepoSelect");
    if (!sel) return;
    sel.innerHTML = getSections()
      .map((s) => `<option value="${esc(s.id)}">${esc(s.code)} — ${esc(s.name)}</option>`)
      .join("");
    if (ui.sectionId) sel.value = ui.sectionId;
  }

  function openAddUnitModal() {
    populateSectionSelect();
    openModal("addModalBackdrop");
  }

  function openAddLinkModal(kind) {
    if (!ui.unitId) return;
    if ($("addLinkKind")) $("addLinkKind").value = kind;
    if ($("addLinkModalTitle")) {
      $("addLinkModalTitle").textContent = kind === "video" ? "Add Direct YouTube Lecture" : "Add Authoritative Web Guide";
    }
    openModal("addLinkModalBackdrop");
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    $("openSidebarBtn")?.addEventListener("click", openSidebar);
    $("closeSidebarBtn")?.addEventListener("click", closeSidebar);
    $("sidebarScrim")?.addEventListener("click", closeSidebar);

    $("brandHomeBtn")?.addEventListener("click", () => navigate("overview"));
    $("navOverviewBtn")?.addEventListener("click", () => navigate("overview"));
    $("navExamHubBtn")?.addEventListener("click", () => {
      ui.examLastResult = null;
      navigate("exam");
    });
    $("navProgressBtn")?.addEventListener("click", () => navigate("progress"));
    $("openSyncFromProgressBtn")?.addEventListener("click", () => openModal("dataModalBackdrop"));
    $("navAllUnitsBtn")?.addEventListener("click", () => navigate("index", { resetFilters: true }));
    $("navPinnedBtn")?.addEventListener("click", () => navigate("pinned", { resetFilters: true }));

    $("themeToggleBtn")?.addEventListener("click", toggleTheme);
    $("mobileThemeBtn")?.addEventListener("click", toggleTheme);
    $("openAddUnitBtn")?.addEventListener("click", openAddUnitModal);
    $("addUnitInRepoBtn")?.addEventListener("click", openAddUnitModal);
    $("openDataModalBtn")?.addEventListener("click", () => openModal("dataModalBackdrop"));

    $("launchSectionSimBtn")?.addEventListener("click", () => {
      const sec = getSectionById(ui.sectionId);
      if (sec) ui.examScope = sec.code;
      ui.examLastResult = null;
      navigate("exam");
    });

    // Mobile tabbar
    $("tabFieldsBtn")?.addEventListener("click", () => navigate("overview"));
    $("tabExamBtn")?.addEventListener("click", () => {
      ui.examLastResult = null;
      navigate("exam");
    });
    $("tabSearchBtn")?.addEventListener("click", () => {
      navigate("index", { resetFilters: true });
      $("globalSearchInput")?.focus();
    });
    $("tabPinnedBtn")?.addEventListener("click", () => navigate("pinned", { resetFilters: true }));
    $("tabMenuBtn")?.addEventListener("click", openSidebar);

    // Search Bar + Keyboard shortcut
    const searchInput = $("globalSearchInput");
    searchInput?.addEventListener("input", () => {
      const val = searchInput.value;
      $("searchClearBtn")?.classList.toggle("hidden", !val);
      $("searchKbdHint")?.classList.toggle("hidden", Boolean(val));
      if (val.trim()) navigate("search", { query: val });
      else if (ui.view === "search") navigate("overview");
    });
    $("searchClearBtn")?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      $("searchClearBtn")?.classList.add("hidden");
      $("searchKbdHint")?.classList.remove("hidden");
      navigate("overview");
    });

    document.addEventListener("keydown", (e) => {
      if ((e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) && document.activeElement !== searchInput && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        searchInput?.focus();
      }
      if (e.key === "Escape") {
        closeSidebar();
        closeModal("addModalBackdrop");
        closeModal("addLinkModalBackdrop");
        closeModal("dataModalBackdrop");
      }
    });

    $("resetFiltersBtn")?.addEventListener("click", () => {
      ui.filterLevel = "all";
      ui.filterStatus = "all";
      if (searchInput) searchInput.value = "";
      $("searchClearBtn")?.classList.add("hidden");
      syncFilterPills();
      if (ui.view === "search") navigate("index");
      else renderQueryResults(ui.view);
    });

    // Reader controls
    $("readerBackBtn")?.addEventListener("click", () => {
      if (ui.sectionId) navigate("repo", { sectionId: ui.sectionId });
      else navigate("overview");
    });
    $("unitPrevBtn")?.addEventListener("click", () => {
      const target = $("unitPrevBtn")?.dataset.targetUnit;
      if (target) navigate("reader", { unitId: target });
    });
    $("unitNextBtn")?.addEventListener("click", () => {
      const target = $("unitNextBtn")?.dataset.targetUnit;
      if (target) navigate("reader", { unitId: target });
    });
    $("unitPrevBtnBottom")?.addEventListener("click", () => {
      const target = $("unitPrevBtnBottom")?.dataset.targetUnit;
      if (target) navigate("reader", { unitId: target });
    });
    $("unitNextBtnBottom")?.addEventListener("click", () => {
      const target = $("unitNextBtnBottom")?.dataset.targetUnit;
      if (target) navigate("reader", { unitId: target });
    });
    $("unitPinBtn")?.addEventListener("click", () => {
      if (!ui.unitId) return;
      state.pinned[ui.unitId] = !state.pinned[ui.unitId];
      if (!state.pinned[ui.unitId]) delete state.pinned[ui.unitId];
      saveState();
      renderUnitReader(ui.unitId);
      updateKPIsAndNav();
      toast(state.pinned[ui.unitId] ? "Topic flagged for review." : "Flag removed.");
    });
    $("unitCompleteBtn")?.addEventListener("click", () => {
      if (!ui.unitId) return;
      state.completed[ui.unitId] = !state.completed[ui.unitId];
      if (!state.completed[ui.unitId]) delete state.completed[ui.unitId];
      saveState();
      renderUnitReader(ui.unitId);
      updateKPIsAndNav();
    });
    $("closeEmbedBtn")?.addEventListener("click", () => {
      $("videoEmbedWrap")?.classList.add("hidden");
      if ($("videoEmbedFrame")) $("videoEmbedFrame").src = "";
    });
    $("quickAddVideoBtn")?.addEventListener("click", () => openAddLinkModal("video"));
    $("quickAddWebBtn")?.addEventListener("click", () => openAddLinkModal("web"));

    let notesTimer = null;
    $("unitNotesTextarea")?.addEventListener("input", () => {
      if (!ui.unitId) return;
      if ($("notesSavedStatus")) $("notesSavedStatus").textContent = "Saving...";
      clearTimeout(notesTimer);
      notesTimer = setTimeout(() => {
        state.notes[ui.unitId] = $("unitNotesTextarea").value;
        saveState();
        if ($("notesSavedStatus")) $("notesSavedStatus").textContent = "Saved locally";
      }, 280);
    });

    // Exam simulator controls
    $("startExamBtn")?.addEventListener("click", startExamSession);
    $("exitExamBtn")?.addEventListener("click", () => {
      stopExamTimer();
      ui.examSession = null;
      renderExamView();
    });
    $("submitExamBtn")?.addEventListener("click", gradeAndFinishExam);
    $("examPrevQBtn")?.addEventListener("click", () => {
      if (ui.examSession && ui.examSession.currentIdx > 0) {
        ui.examSession.currentIdx -= 1;
        renderExamRunner();
      }
    });
    $("examNextQBtn")?.addEventListener("click", () => {
      if (ui.examSession && ui.examSession.currentIdx < ui.examSession.items.length - 1) {
        ui.examSession.currentIdx += 1;
        renderExamRunner();
      }
    });
    $("examInstantCheckBtn")?.addEventListener("click", () => {
      if (!ui.examSession) return;
      const item = ui.examSession.items[ui.examSession.currentIdx].item;
      ui.examSession.mcqChecked[item.id] = true;
      renderExamRunner();
    });
    $("flagQuestionBtn")?.addEventListener("click", () => {
      if (!ui.examSession) return;
      const idx = ui.examSession.currentIdx;
      ui.examSession.flagged[idx] = !ui.examSession.flagged[idx];
      renderExamRunner();
    });
    $("toggleCalcBtn")?.addEventListener("click", () => {
      $("calcPanel")?.classList.toggle("hidden");
    });
    $("closeCalcBtn")?.addEventListener("click", () => {
      $("calcPanel")?.classList.add("hidden");
    });
    $("calcGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-calc]");
      if (btn) handleCalcKey(btn.dataset.calc);
    });

    // Delegated document clicks & inputs
    document.addEventListener("click", (e) => {
      const navSec = e.target.closest("[data-nav-section]");
      if (navSec) return navigate("repo", { sectionId: navSec.dataset.navSection, resetFilters: true });

      const openSec = e.target.closest("[data-open-section]");
      if (openSec) return navigate("repo", { sectionId: openSec.dataset.openSection, resetFilters: true });

      const toggleComp = e.target.closest("[data-toggle-complete]");
      if (toggleComp) {
        e.stopPropagation();
        const uid = toggleComp.dataset.toggleComplete;
        state.completed[uid] = !state.completed[uid];
        if (!state.completed[uid]) delete state.completed[uid];
        saveState();
        if (ui.view === "repo") renderRepoDetail(ui.sectionId);
        else if (["index", "pinned", "search"].includes(ui.view)) renderQueryResults(ui.view);
        updateKPIsAndNav();
        return;
      }

      const openUnit = e.target.closest("[data-open-unit]");
      if (openUnit) return navigate("reader", { unitId: openUnit.dataset.openUnit });

      if (e.target.closest("#hubLaunchExamBtn") || e.target.closest("[data-go-exam]")) {
        ui.examLastResult = null;
        return navigate("exam");
      }

      const progressTabBtn = e.target.closest("[data-progress-tab]");
      if (progressTabBtn) {
        ui.progressTab = progressTabBtn.dataset.progressTab;
        renderProgressView();
        return;
      }

      const copyLatexBtn = e.target.closest("[data-copy-latex]");
      if (copyLatexBtn) {
        const latex = copyLatexBtn.dataset.copyLatex;
        if (navigator.clipboard && latex) {
          navigator.clipboard.writeText(latex).then(
            () => {
              const orig = copyLatexBtn.textContent;
              copyLatexBtn.textContent = "Copied";
              setTimeout(() => { copyLatexBtn.textContent = orig; }, 1400);
            },
            () => toast("Unable to copy LaTeX.")
          );
        }
        return;
      }

      const crumb = e.target.closest("[data-crumb-action]");
      if (crumb) {
        const act = crumb.dataset.crumbAction;
        if (act === "overview") navigate("overview");
        else if (act.startsWith("section:")) navigate("repo", { sectionId: act.slice(8), resetFilters: true });
        return;
      }

      const pillQ = e.target.closest("[data-query]");
      if (pillQ) {
        const q = pillQ.dataset.query;
        if (searchInput) searchInput.value = q;
        $("searchClearBtn")?.classList.remove("hidden");
        $("searchKbdHint")?.classList.add("hidden");
        navigate("search", { query: q });
        return;
      }

      const lvlBtn = e.target.closest("[data-level]");
      if (lvlBtn) {
        ui.filterLevel = lvlBtn.dataset.level;
        syncFilterPills();
        if (ui.view === "repo") renderRepoDetail(ui.sectionId);
        else renderQueryResults(ui.view);
        return;
      }

      const statBtn = e.target.closest("[data-status]");
      if (statBtn) {
        ui.filterStatus = statBtn.dataset.status;
        syncFilterPills();
        if (ui.view === "repo") renderRepoDetail(ui.sectionId);
        else renderQueryResults(ui.view);
        return;
      }

      const embedBtn = e.target.closest("[data-embed-yt]");
      if (embedBtn) {
        const ytId = embedBtn.dataset.embedYt;
        if ($("videoEmbedFrame") && $("videoEmbedWrap")) {
          $("videoEmbedFrame").src = `https://www.youtube.com/embed/${ytId}?autoplay=1&playsinline=1&rel=0`;
          $("videoEmbedWrap").classList.remove("hidden");
          $("videoEmbedWrap").scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }

      // Unit QuickCheck MCQ
      const qcOpt = e.target.closest("[data-qc-unit]");
      if (qcOpt) {
        const uid = qcOpt.dataset.qcUnit;
        const idx = Number(qcOpt.dataset.qcIdx);
        const cur = ui.quickCheckState[uid] || { question: drawUnitMcq(uid), selected: null, checked: false };
        ui.quickCheckState[uid] = { ...cur, selected: idx, checked: false };
        renderUnitQuickCheck(uid);
        return;
      }
      if (e.target.id === "qcCheckBtn" && ui.unitId) {
        const cur = ui.quickCheckState[ui.unitId];
        if (cur && cur.selected !== null && cur.question) {
          cur.checked = true;
          markManySeen("mcqs", [cur.question.id], true);
          if (cur.selected === cur.question.answerIndex) {
            state.quickChecks[ui.unitId] = true;
          }
          saveState();
          renderUnitQuickCheck(ui.unitId);
        }
        return;
      }
      if (e.target.id === "qcResetBtn" && ui.unitId) {
        const cur = ui.quickCheckState[ui.unitId];
        if (cur) {
          ui.quickCheckState[ui.unitId] = { ...cur, selected: null, checked: false };
        }
        renderUnitQuickCheck(ui.unitId);
        return;
      }
      if (e.target.id === "qcNextBtn" && ui.unitId) {
        const prev = ui.quickCheckState[ui.unitId]?.question;
        if (prev?.id) markManySeen("mcqs", [prev.id], false);
        const nextMcq = drawUnitMcq(ui.unitId, prev?.id || null);
        ui.quickCheckState[ui.unitId] = { question: nextMcq, selected: null, checked: false };
        renderUnitQuickCheck(ui.unitId);
        return;
      }

      // Exam lobby scope selection
      const scopeBtn = e.target.closest("[data-select-scope]");
      if (scopeBtn) {
        ui.examScope = scopeBtn.dataset.selectScope;
        renderExamLobby();
        return;
      }

      // Exam runner interactions
      const jumpBtn = e.target.closest("[data-jump-q]");
      if (jumpBtn && ui.examSession) {
        ui.examSession.currentIdx = Number(jumpBtn.dataset.jumpQ);
        renderExamRunner();
        return;
      }

      const examOpt = e.target.closest("[data-exam-mcq-opt]");
      if (examOpt && ui.examSession) {
        const entry = ui.examSession.items[ui.examSession.currentIdx];
        ui.examSession.mcqAnswers[entry.item.id] = Number(examOpt.dataset.examMcqOpt);
        renderExamRunner();
        return;
      }

      if (e.target.id === "backToExamLobbyBtn") {
        ui.examLastResult = null;
        renderExamView();
        return;
      }
      if (e.target.id === "retakeExamBtn") {
        ui.examLastResult = null;
        startExamSession();
      }
    });

    // Concept checkboxes & TBS field inputs
    document.addEventListener("change", (e) => {
      if (e.target.matches("[data-concept-idx]") && ui.unitId) {
        const idx = Number(e.target.dataset.conceptIdx);
        state.concepts[ui.unitId] = state.concepts[ui.unitId] || {};
        state.concepts[ui.unitId][idx] = e.target.checked;
        saveState();
        const found = findUnitById(ui.unitId);
        if (found) renderUnitConcepts(found.unit);
        return;
      }

      if (e.target.matches("[data-tbs-row]") && ui.examSession) {
        updateTbsField(e.target);
        // Update navigator dot immediately
        const curBtn = document.querySelector(`[data-jump-q="${ui.examSession.currentIdx}"]`);
        const curItem = ui.examSession.items[ui.examSession.currentIdx];
        if (curBtn) curBtn.classList.toggle("answered", isExamItemAnswered(curItem));
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target.matches("[data-tbs-row]") && ui.examSession) {
        updateTbsField(e.target);
      }
    });

    // Modals: Close & Submit
    $("closeAddModalBtn")?.addEventListener("click", () => closeModal("addModalBackdrop"));
    $("cancelAddModalBtn")?.addEventListener("click", () => closeModal("addModalBackdrop"));
    $("closeAddLinkModalBtn")?.addEventListener("click", () => closeModal("addLinkModalBackdrop"));
    $("cancelAddLinkModalBtn")?.addEventListener("click", () => closeModal("addLinkModalBackdrop"));
    $("closeDataModalBtn")?.addEventListener("click", () => closeModal("dataModalBackdrop"));

    $("addUnitForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const sectionId = $("addRepoSelect")?.value;
      const title = $("addUnitTitle")?.value.trim();
      const summary = $("addUnitSummary")?.value.trim();
      if (!sectionId || !title || !summary) return;

      const level = $("addUnitLevel")?.value || "Intermediate";
      const tags = ($("addUnitTags")?.value || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const concepts = ($("addUnitConcepts")?.value || "")
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      const formulas = ($("addUnitFormulas")?.value || "")
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((line) => {
          const [fTitle, fLatex] = line.split("::").map((x) => x.trim());
          return { title: fTitle || "Formula", latex: fLatex || fTitle || line, note: "" };
        });

      const vTitle = $("addVideoTitle")?.value.trim();
      const vUrl = $("addVideoUrl")?.value.trim();
      const wTitle = $("addWebTitle")?.value.trim();
      const wUrl = $("addWebUrl")?.value.trim();

      const newUnit = {
        id: `custom-${Date.now()}`,
        sectionId,
        code: "USER",
        standard: "Custom Topic",
        title,
        level,
        summary,
        tip: "",
        tags,
        concepts: concepts.length ? concepts : ["Custom blueprint checklist item"],
        formulas,
        videos: vTitle && vUrl ? [{ title: vTitle, creator: "Custom Video", channelUrl: "", url: vUrl }] : [],
        resources: wTitle && wUrl ? [{ title: wTitle, source: "Custom Guide", url: wUrl }] : []
      };

      state.customUnits.push(newUnit);
      saveState();
      $("addUnitForm").reset();
      closeModal("addModalBackdrop");
      updateKPIsAndNav();
      navigate("reader", { unitId: newUnit.id });
      toast("Custom CPA topic saved.");
    });

    $("addLinkForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!ui.unitId) return;
      const kind = $("addLinkKind")?.value || "video";
      const title = $("addLinkTitle")?.value.trim();
      const creator = $("addLinkCreator")?.value.trim();
      const url = $("addLinkUrl")?.value.trim();
      if (!title || !url) return;

      state.customLinks[ui.unitId] = state.customLinks[ui.unitId] || { videos: [], resources: [] };
      if (kind === "video") {
        state.customLinks[ui.unitId].videos.push({
          title,
          creator: creator || "Custom Video",
          channelUrl: "",
          url
        });
      } else {
        state.customLinks[ui.unitId].resources.push({
          title,
          source: creator || "Reference Guide",
          url
        });
      }
      saveState();
      $("addLinkForm").reset();
      closeModal("addLinkModalBackdrop");
      renderUnitReader(ui.unitId);
      toast("Resource link attached.");
    });

    $("copySyncLinkBtn")?.addEventListener("click", async () => {
      try {
        const url = await buildSyncUrl();
        await navigator.clipboard.writeText(url);
        toast("1-Tap Sync Link copied! Open it on your phone or laptop.");
      } catch {
        toast("Unable to copy automatically; try Copy Recovery Code.");
      }
    });

    if ($("shareSyncLinkBtn")) {
      if (typeof navigator.share !== "function") {
        $("shareSyncLinkBtn").classList.add("hidden");
      } else {
        $("shareSyncLinkBtn").addEventListener("click", async () => {
          try {
            const url = await buildSyncUrl();
            await navigator.share({
              title: "CPA Nexus Study Progress Sync",
              text: "Open this link on your device to load your CPA Nexus study progress:",
              url
            });
          } catch {
            // User canceled share sheet
          }
        });
      }
    }

    $("copyRecoveryCodeBtn")?.addEventListener("click", async () => {
      try {
        const code = await encodeSyncCode();
        await navigator.clipboard.writeText(code);
        toast("Recovery Code copied to clipboard.");
      } catch {
        toast("Unable to copy code.");
      }
    });

    $("restoreCodeBtn")?.addEventListener("click", async () => {
      const raw = $("restoreCodeInput")?.value.trim();
      if (!raw) return toast("Paste a Sync Link or Recovery Code first.");
      try {
        const decoded = await decodeSyncCode(raw);
        if ($("restoreCodeInput")) $("restoreCodeInput").value = "";
        closeModal("dataModalBackdrop");
        applyImportedState(decoded, "Progress synced to this device.");
      } catch {
        toast("Invalid Sync Link or Recovery Code.");
      }
    });

    $("exportJsonBtn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `cpa-nexus-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast("Study ledger exported.");
    });

    $("importJsonInput")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          Object.assign(state, { ...structuredClone(DEFAULT_STATE), ...parsed });
          saveState();
          closeModal("dataModalBackdrop");
          updateKPIsAndNav();
          navigate("overview");
          toast("Backup restored successfully.");
        } catch {
          toast("Invalid JSON backup file.");
        }
      };
      reader.readAsText(file);
    });

    $("resetStateBtn")?.addEventListener("click", () => {
      if (!confirm("Reset all CPA Nexus mastery checkmarks, notes, and mock exam scores?")) return;
      Object.assign(state, structuredClone(DEFAULT_STATE));
      ui.quickCheckState = {};
      saveState();
      closeModal("dataModalBackdrop");
      ui.examSession = null;
      ui.examLastResult = null;
      updateKPIsAndNav();
      navigate("overview");
      toast("All progress reset.");
    });

    window.addEventListener("hashchange", applyHashRoute);
  }

  function updateTbsField(el) {
    const entry = ui.examSession.items[ui.examSession.currentIdx];
    const rIdx = Number(el.dataset.tbsRow);
    const field = el.dataset.tbsField;
    ui.examSession.tbsAnswers[entry.item.id] = ui.examSession.tbsAnswers[entry.item.id] || {};
    ui.examSession.tbsAnswers[entry.item.id][rIdx] = ui.examSession.tbsAnswers[entry.item.id][rIdx] || {};
    ui.examSession.tbsAnswers[entry.item.id][rIdx][field] = el.value;
  }

  /* -------------------- Initialization -------------------- */
  async function init() {
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
    bindEvents();
    updateKPIsAndNav();
    applyHashRoute();

    // Recover from IndexedDB backup if localStorage was wiped
    if (!hasAnyProgress(state)) {
      const idbBackup = await idbGetState();
      if (idbBackup && hasAnyProgress(idbBackup)) {
        Object.assign(state, normalizeState(idbBackup));
        saveState();
        updateKPIsAndNav();
        if (ui.view === "overview") renderOverview();
      }
    }

    // Apply ?sync=... or #sync=... cross-device transfer link automatically
    const params = new URLSearchParams(location.search);
    const rawSync = params.get("sync") || (location.hash.startsWith("#sync=") ? location.hash.slice(6) : "");
    if (rawSync) {
      try {
        const incoming = await decodeSyncCode(decodeURIComponent(rawSync));
        applyImportedState(incoming, "Synced study progress loaded onto this device.");
      } catch {
        toast("Invalid or corrupted Sync Link.");
      } finally {
        history.replaceState(null, "", `${location.pathname}#overview`);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
