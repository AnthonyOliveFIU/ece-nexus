(function () {
  "use strict";

  const STORAGE_KEY = "ece_nexus_state_v2";

  const DOMAIN_GROUPS = [
    {
      id: "circuits",
      title: "Circuits & Silicon",
      repoIds: ["analog", "digital", "vlsi"]
    },
    {
      id: "signals",
      title: "Signals & RF",
      repoIds: ["dsp", "comms", "rf", "emag"]
    },
    {
      id: "systems",
      title: "Power & Embedded",
      repoIds: ["power", "embedded", "robotics"]
    },
    {
      id: "hardware",
      title: "Hardware & Lab",
      repoIds: ["pcb", "mathlab"]
    }
  ];

  const FIELD_ICON_PATHS = {
    analog: `<path d="M2 12h3l2-6 4 12 4-12 2 6h5"/>`,
    digital: `<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>`,
    vlsi: `<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 4v16M15 4v16M4 9h16M4 15h16"/>`,
    dsp: `<path d="M3 12h2M7 8v8M11 4v16M15 7v10M19 10v4"/>`,
    comms: `<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M19.1 4.9c3.9 3.9 3.9 10.3 0 14.2M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><circle cx="12" cy="12" r="1.5"/>`,
    rf: `<path d="M12 20v-8M8.5 8.5a5 5 0 0 1 7 0M5.5 5.5a9 9 0 0 1 13 0"/><circle cx="12" cy="12" r="1.2"/>`,
    emag: `<path d="M6 5v7a6 6 0 0 0 12 0V5"/><path d="M6 9h3.5M14.5 9H18"/>`,
    power: `<polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2"/>`,
    embedded: `<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>`,
    robotics: `<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/>`,
    pcb: `<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 6h8M6 8v5l4 4h6"/>`,
    mathlab: `<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M6 12c1.5-3.5 3-3.5 4.5 0s3 3.5 4.5 0l2-2M8 20h8M12 17v3"/>`
  };

  const FIELD_SHORT_NAMES = {
    analog: "Analog & Microelectronics",
    digital: "Digital Logic & Arch",
    vlsi: "Semiconductors & VLSI",
    dsp: "Signals, Systems & DSP",
    comms: "Comms & Info Theory",
    rf: "RF & Microwave",
    emag: "Electromagnetics",
    power: "Power Systems",
    embedded: "Embedded & Firmware",
    robotics: "Robotics & Controls",
    pcb: "PCB & Signal Integrity",
    mathlab: "Math, Test & Lab"
  };

  function getFieldIconSvg(repoId, size) {
    const px = size || 16;
    const inner = FIELD_ICON_PATHS[repoId] || `<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>`;
    return `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  const STARTER_UNIT_IDS = ["pwr-01", "ana-01", "emb-01"];

  const defaultState = {
    theme: "light",
    lastUnitId: null,
    completedUnits: {},
    conceptChecks: {},
    pinnedUnits: {},
    notes: {},
    customUnits: [],
    customLinks: {}
  };

  let state = loadState();
  let viewMode = "hub"; // "hub" | "repo" | "index" | "reader"
  let activeRepoId = null;
  let activeUnitId = null;
  let filterLevel = "all";
  let filterStatus = "all";
  let filterRepoId = "all";
  let filterPinnedOnly = false;
  let searchQuery = "";

  const baseRepos = Array.isArray(window.ECE_REPOSITORIES) ? window.ECE_REPOSITORIES : [];

  const els = {
    sidebar: document.getElementById("sidebar"),
    sidebarScrim: document.getElementById("sidebarScrim"),
    openSidebarBtn: document.getElementById("openSidebarBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    brandHomeBtn: document.getElementById("brandHomeBtn"),

    navOverviewBtn: document.getElementById("navOverviewBtn"),
    navAllUnitsBtn: document.getElementById("navAllUnitsBtn"),
    navPinnedBtn: document.getElementById("navPinnedBtn"),
    navTotalUnits: document.getElementById("navTotalUnits"),
    pinnedCountBadge: document.getElementById("pinnedCountBadge"),
    sidebarReposList: document.getElementById("sidebarReposList"),

    breadcrumbs: document.getElementById("breadcrumbs"),
    globalSearchInput: document.getElementById("globalSearchInput"),
    searchKbdHint: document.getElementById("searchKbdHint"),
    searchClearBtn: document.getElementById("searchClearBtn"),

    openAddUnitBtn: document.getElementById("openAddUnitBtn"),
    openDataModalBtn: document.getElementById("openDataModalBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    mobileThemeBtn: document.getElementById("mobileThemeBtn"),
    metaThemeColor: document.getElementById("metaThemeColor"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    themeLabel: document.getElementById("themeLabel"),
    mobileThemeIconSun: document.getElementById("mobileThemeIconSun"),
    mobileThemeIconMoon: document.getElementById("mobileThemeIconMoon"),

    tabFieldsBtn: document.getElementById("tabFieldsBtn"),
    tabSearchBtn: document.getElementById("tabSearchBtn"),
    tabIndexBtn: document.getElementById("tabIndexBtn"),
    tabPinnedBtn: document.getElementById("tabPinnedBtn"),
    tabMenuBtn: document.getElementById("tabMenuBtn"),
    mobilePinnedBadge: document.getElementById("mobilePinnedBadge"),

    statUnits: document.getElementById("statUnits"),
    statResources: document.getElementById("statResources"),
    resumeStrip: document.getElementById("resumeStrip"),

    hubSection: document.getElementById("hubSection"),
    reposGrid: document.getElementById("reposGrid"),
    repoDetailSection: document.getElementById("repoDetailSection"),
    repoHero: document.getElementById("repoHero"),
    repoUnitsList: document.getElementById("repoUnitsList"),
    repoRemainingToggle: document.getElementById("repoRemainingToggle"),
    addUnitInRepoBtn: document.getElementById("addUnitInRepoBtn"),

    queryResultsSection: document.getElementById("queryResultsSection"),
    queryResultsTitle: document.getElementById("queryResultsTitle"),
    queryResultsSubtitle: document.getElementById("queryResultsSubtitle"),
    queryResultsGrid: document.getElementById("queryResultsGrid"),
    indexRepoFilter: document.getElementById("indexRepoFilter"),
    indexRemainingToggle: document.getElementById("indexRemainingToggle"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    // Dedicated Reader View
    unitReaderSection: document.getElementById("unitReaderSection"),
    readerBackBtn: document.getElementById("readerBackBtn"),
    unitPrevBtn: document.getElementById("unitPrevBtn"),
    unitNextBtn: document.getElementById("unitNextBtn"),
    unitPrevBtnBottom: document.getElementById("unitPrevBtnBottom"),
    unitNextBtnBottom: document.getElementById("unitNextBtnBottom"),
    unitPrevLabelBottom: document.getElementById("unitPrevLabelBottom"),
    unitNextLabelBottom: document.getElementById("unitNextLabelBottom"),
    unitPinBtn: document.getElementById("unitPinBtn"),
    unitCompleteBtn: document.getElementById("unitCompleteBtn"),
    unitMetaBadges: document.getElementById("unitMetaBadges"),
    unitReaderTitle: document.getElementById("unitReaderTitle"),
    unitSummaryText: document.getElementById("unitSummaryText"),
    unitTipCard: document.getElementById("unitTipCard"),
    unitTipText: document.getElementById("unitTipText"),
    unitFormulasList: document.getElementById("unitFormulasList"),
    conceptProgressLabel: document.getElementById("conceptProgressLabel"),
    unitConceptsList: document.getElementById("unitConceptsList"),
    unitVideosList: document.getElementById("unitVideosList"),
    videoEmbedWrap: document.getElementById("videoEmbedWrap"),
    videoEmbedFrame: document.getElementById("videoEmbedFrame"),
    closeEmbedBtn: document.getElementById("closeEmbedBtn"),
    unitWebList: document.getElementById("unitWebList"),
    unitNotesTextarea: document.getElementById("unitNotesTextarea"),
    notesSavedStatus: document.getElementById("notesSavedStatus"),
    readerFieldProgress: document.getElementById("readerFieldProgress"),
    readerFieldOutline: document.getElementById("readerFieldOutline"),
    unitTagsList: document.getElementById("unitTagsList"),
    quickAddVideoBtn: document.getElementById("quickAddVideoBtn"),
    quickAddWebBtn: document.getElementById("quickAddWebBtn"),

    // Modals
    addModalBackdrop: document.getElementById("addModalBackdrop"),
    closeAddModalBtn: document.getElementById("closeAddModalBtn"),
    cancelAddModalBtn: document.getElementById("cancelAddModalBtn"),
    addUnitForm: document.getElementById("addUnitForm"),
    addRepoSelect: document.getElementById("addRepoSelect"),
    addUnitTitle: document.getElementById("addUnitTitle"),
    addUnitLevel: document.getElementById("addUnitLevel"),
    addUnitSummary: document.getElementById("addUnitSummary"),
    addUnitTags: document.getElementById("addUnitTags"),
    addUnitConcepts: document.getElementById("addUnitConcepts"),
    addUnitFormulas: document.getElementById("addUnitFormulas"),
    addVideoTitle: document.getElementById("addVideoTitle"),
    addVideoUrl: document.getElementById("addVideoUrl"),
    addWebTitle: document.getElementById("addWebTitle"),
    addWebUrl: document.getElementById("addWebUrl"),

    addLinkModalBackdrop: document.getElementById("addLinkModalBackdrop"),
    addLinkModalTitle: document.getElementById("addLinkModalTitle"),
    closeAddLinkModalBtn: document.getElementById("closeAddLinkModalBtn"),
    cancelAddLinkModalBtn: document.getElementById("cancelAddLinkModalBtn"),
    addLinkForm: document.getElementById("addLinkForm"),
    addLinkKind: document.getElementById("addLinkKind"),
    addLinkTitle: document.getElementById("addLinkTitle"),
    addLinkCreator: document.getElementById("addLinkCreator"),
    addLinkUrl: document.getElementById("addLinkUrl"),

    dataModalBackdrop: document.getElementById("dataModalBackdrop"),
    closeDataModalBtn: document.getElementById("closeDataModalBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    importJsonInput: document.getElementById("importJsonInput"),
    resetStateBtn: document.getElementById("resetStateBtn"),

    toastContainer: document.getElementById("toastContainer")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("ece_nexus_state_v1");
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        theme: parsed.theme === "dark" ? "dark" : "light",
        lastUnitId: typeof parsed.lastUnitId === "string" ? parsed.lastUnitId : null,
        completedUnits: parsed.completedUnits || {},
        conceptChecks: parsed.conceptChecks || {},
        pinnedUnits: parsed.pinnedUnits || {},
        notes: parsed.notes || {},
        customUnits: Array.isArray(parsed.customUnits) ? parsed.customUnits : [],
        customLinks: parsed.customLinks || {}
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast("Storage save warning: " + err.message);
    }
  }

  function getMergedRepos() {
    return baseRepos.map((repo) => {
      const extra = state.customUnits
        .filter((cu) => cu.repoId === repo.id)
        .map((cu) => cu.unit);

      const units = [...repo.units, ...extra].map((u) => {
        const extraLinks = state.customLinks[u.id] || { videos: [], resources: [] };
        return {
          ...u,
          videos: [...(u.videos || []), ...(extraLinks.videos || [])],
          resources: [...(u.resources || []), ...(extraLinks.resources || [])]
        };
      });

      return { ...repo, units };
    });
  }

  function getGroupedDomains(repos) {
    const assignedIds = new Set();
    const groups = DOMAIN_GROUPS.map((group) => {
      const groupRepos = group.repoIds
        .map((id) => repos.find((r) => r.id === id))
        .filter(Boolean);
      groupRepos.forEach((r) => assignedIds.add(r.id));
      return { ...group, repos: groupRepos };
    }).filter((g) => g.repos.length > 0);

    const leftover = repos.filter((r) => !assignedIds.has(r.id));
    if (leftover.length) {
      groups.push({ id: "other", title: "Additional Fields", repos: leftover });
    }
    return groups;
  }

  function findUnitContext(unitId, reposList) {
    const repos = reposList || getMergedRepos();
    for (const repo of repos) {
      const idx = repo.units.findIndex((u) => u.id === unitId);
      if (idx !== -1) return { repo, unit: repo.units[idx], index: idx };
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripLatexDelimiters(text) {
    return String(text || "").replace(/\$([^$]+)\$/g, "$1");
  }

  function renderInlineMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } catch {
      // Keep plain text gracefully
    }
  }

  function highlightMatch(text, query) {
    const clean = stripLatexDelimiters(text);
    const safe = escapeHtml(clean);
    const terms = query.trim().split(/\s+/).filter((t) => t.length >= 2);
    if (!terms.length) return safe;
    const escapedTerms = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const rx = new RegExp(`(${escapedTerms.join("|")})`, "gi");
    return safe.replace(rx, "<mark>$1</mark>");
  }

  function extractYouTubeId(url) {
    if (!url) return null;
    const patterns = [
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
    ];
    for (const p of patterns) {
      const m = url.match(p);
      if (m) return m[1];
    }
    return null;
  }

  function resolveVideoUrl(video) {
    if (video.url && video.url.trim()) return video.url.trim();
    const q = video.query || `${video.title} ${video.creator || ""}`;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  }

  function showToast(msg) {
    const div = document.createElement("div");
    div.className = "toast";
    div.textContent = msg;
    els.toastContainer.appendChild(div);
    setTimeout(() => div.remove(), 2600);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";

    els.themeIconSun.classList.toggle("hidden", !isDark);
    els.themeIconMoon.classList.toggle("hidden", isDark);
    if (els.themeLabel) els.themeLabel.textContent = isDark ? "Light" : "Dark";
    if (els.mobileThemeIconSun) els.mobileThemeIconSun.classList.toggle("hidden", !isDark);
    if (els.mobileThemeIconMoon) els.mobileThemeIconMoon.classList.toggle("hidden", isDark);

    if (els.metaThemeColor) {
      els.metaThemeColor.setAttribute("content", isDark ? "#0b0c0f" : "#fafaf9");
    }
  }

  function scoreUnit(unit, repo, query) {
    const q = query.trim().toLowerCase();
    if (!q) return 1;
    const terms = q.split(/\s+/).filter(Boolean);

    const formulaText = (unit.formulas || [])
      .map((f) => (typeof f === "string" ? f : `${f.title || ""} ${f.latex || ""} ${f.note || ""}`))
      .join(" ");

    const fields = {
      title: (unit.title || "").toLowerCase(),
      code: (unit.code || "").toLowerCase(),
      repo: `${repo.name} ${repo.code}`.toLowerCase(),
      tags: (unit.tags || []).join(" ").toLowerCase(),
      summary: (unit.summary || "").toLowerCase(),
      concepts: (unit.concepts || []).join(" ").toLowerCase(),
      formulas: formulaText.toLowerCase(),
      resources: [
        ...(unit.videos || []).map((v) => `${v.title} ${v.creator || ""}`),
        ...(unit.resources || []).map((r) => `${r.title} ${r.source || ""}`)
      ]
        .join(" ")
        .toLowerCase()
    };

    let totalScore = 0;
    for (const term of terms) {
      let termScore = 0;
      if (fields.title.includes(term)) termScore += 12;
      if (fields.code.includes(term)) termScore += 10;
      if (fields.tags.includes(term)) termScore += 9;
      if (fields.concepts.includes(term)) termScore += 6;
      if (fields.summary.includes(term)) termScore += 5;
      if (fields.formulas.includes(term)) termScore += 4;
      if (fields.repo.includes(term)) termScore += 3;
      if (fields.resources.includes(term)) termScore += 3;
      if (termScore === 0) return 0;
      totalScore += termScore;
    }
    if (fields.title.includes(q)) totalScore += 15;
    return totalScore;
  }

  function passesFilters(unit, repo) {
    if (filterRepoId !== "all" && repo && repo.id !== filterRepoId && (viewMode === "index" || searchQuery.trim())) {
      return false;
    }
    if (filterLevel !== "all" && unit.level !== filterLevel) return false;
    const isDone = !!state.completedUnits[unit.id];
    if (filterStatus === "done" && !isDone) return false;
    if (filterStatus === "todo" && isDone) return false;
    if (filterPinnedOnly && !state.pinnedUnits[unit.id]) return false;
    return true;
  }

  function syncFilterControls() {
    document.querySelectorAll(".seg-btn[data-level]").forEach((b) => {
      b.classList.toggle("active", b.dataset.level === filterLevel);
    });
    const remainingActive = filterStatus === "todo";
    [els.repoRemainingToggle, els.indexRemainingToggle].forEach((btn) => {
      if (!btn) return;
      btn.setAttribute("aria-pressed", remainingActive ? "true" : "false");
    });
  }

  function populateIndexRepoFilter(repos) {
    if (!els.indexRepoFilter) return;
    const current = filterRepoId;
    els.indexRepoFilter.innerHTML =
      `<option value="all">All Disciplines</option>` +
      repos.map((r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.code)} — ${escapeHtml(r.name)}</option>`).join("");
    els.indexRepoFilter.value = repos.some((r) => r.id === current) ? current : "all";
  }

  function renderSidebarAndStats(repos) {
    let totalUnits = 0;
    let doneUnits = 0;
    let totalResources = 0;

    for (const repo of repos) {
      for (const u of repo.units) {
        totalUnits++;
        if (state.completedUnits[u.id]) doneUnits++;
        totalResources += (u.videos || []).length + (u.resources || []).length;
      }
    }

    els.navTotalUnits.textContent = totalUnits;
    els.statUnits.textContent = `${doneUnits} of ${totalUnits} units mastered`;
    els.statResources.textContent = `${totalResources} curated references`;

    const pinCount = Object.values(state.pinnedUnits).filter(Boolean).length;
    els.pinnedCountBadge.textContent = pinCount;
    els.pinnedCountBadge.classList.toggle("hidden", pinCount === 0);

    if (els.mobilePinnedBadge) {
      els.mobilePinnedBadge.textContent = pinCount;
      els.mobilePinnedBadge.classList.toggle("hidden", pinCount === 0);
    }

    const isSearchActive = searchQuery.trim().length > 0;
    els.navOverviewBtn.classList.toggle("active", !isSearchActive && viewMode === "hub" && !filterPinnedOnly);
    els.navAllUnitsBtn.classList.toggle("active", !isSearchActive && viewMode === "index" && !filterPinnedOnly);
    els.navPinnedBtn.classList.toggle("active", filterPinnedOnly);

    if (els.tabFieldsBtn) {
      els.tabFieldsBtn.classList.toggle("active", !isSearchActive && (viewMode === "hub" || viewMode === "repo" || viewMode === "reader") && !filterPinnedOnly);
      els.tabSearchBtn.classList.toggle("active", isSearchActive);
      els.tabIndexBtn.classList.toggle("active", !isSearchActive && viewMode === "index" && !filterPinnedOnly);
      els.tabPinnedBtn.classList.toggle("active", filterPinnedOnly);
    }

    const groups = getGroupedDomains(repos);
    els.sidebarReposList.innerHTML = groups
      .map(
        (group) => `
        <div class="sidebar-domain-group">
          <div class="sidebar-domain-label">${escapeHtml(group.title)}</div>
          ${group.repos
            .map((repo) => {
              const done = repo.units.filter((u) => state.completedUnits[u.id]).length;
              const isCurrent = (viewMode === "repo" || viewMode === "reader") && activeRepoId === repo.id && !filterPinnedOnly && !isSearchActive;
              return `
                <button class="nav-item ${isCurrent ? "active" : ""}" type="button" data-nav-repo="${escapeHtml(repo.id)}" title="${escapeHtml(repo.name)}">
                  ${getFieldIconSvg(repo.id, 16)}
                  <span class="nav-label">${escapeHtml(FIELD_SHORT_NAMES[repo.id] || repo.name)}</span>
                  <span class="nav-meta">${done}/${repo.units.length}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `
      )
      .join("");
  }

  function renderBreadcrumbs(repos) {
    const parts = [`<button class="crumb-btn" type="button" data-crumb="hub">Handbook</button>`];

    if (searchQuery.trim()) {
      parts.push(`<span aria-hidden="true">/</span><span class="crumb-current">Search: "${escapeHtml(searchQuery.trim())}"</span>`);
    } else if (filterPinnedOnly) {
      parts.push(`<span aria-hidden="true">/</span><span class="crumb-current">Pinned Units</span>`);
    } else if (viewMode === "index") {
      parts.push(`<span aria-hidden="true">/</span><span class="crumb-current">All Units</span>`);
    } else if (viewMode === "repo" && activeRepoId) {
      const repo = repos.find((r) => r.id === activeRepoId);
      if (repo) parts.push(`<span aria-hidden="true">/</span><span class="crumb-current">${escapeHtml(repo.name)}</span>`);
    } else if (viewMode === "reader" && activeUnitId) {
      const ctx = findUnitContext(activeUnitId, repos);
      if (ctx) {
        parts.push(`<span aria-hidden="true">/</span><button class="crumb-btn" type="button" data-crumb-repo="${escapeHtml(ctx.repo.id)}">${escapeHtml(ctx.repo.name)}</button>`);
        parts.push(`<span aria-hidden="true">/</span><span class="crumb-current">${escapeHtml(ctx.unit.code)}</span>`);
      }
    } else {
      parts.push(`<span aria-hidden="true">/</span><span class="crumb-current">Overview</span>`);
    }

    els.breadcrumbs.innerHTML = parts.join("");
  }

  function renderView() {
    const repos = getMergedRepos();
    populateIndexRepoFilter(repos);
    renderSidebarAndStats(repos);
    renderBreadcrumbs(repos);
    syncFilterControls();

    const hasSearch = searchQuery.trim().length > 0;
    els.searchClearBtn.classList.toggle("hidden", !hasSearch);
    els.searchKbdHint.classList.toggle("hidden", hasSearch);

    els.hubSection.classList.add("hidden");
    els.repoDetailSection.classList.add("hidden");
    els.queryResultsSection.classList.add("hidden");
    els.unitReaderSection.classList.add("hidden");

    if (hasSearch || filterPinnedOnly || viewMode === "index") {
      els.queryResultsSection.classList.remove("hidden");
      renderQueryResults(repos);
      updateUrlHash();
      return;
    }

    if (viewMode === "reader" && activeUnitId) {
      const ctx = findUnitContext(activeUnitId, repos);
      if (ctx) {
        activeRepoId = ctx.repo.id;
        els.unitReaderSection.classList.remove("hidden");
        renderUnitReader(ctx);
        updateUrlHash();
        return;
      }
      viewMode = "hub";
    }

    if (viewMode === "repo" && activeRepoId) {
      const repo = repos.find((r) => r.id === activeRepoId);
      if (repo) {
        els.repoDetailSection.classList.remove("hidden");
        renderRepoDetail(repo);
        updateUrlHash();
        return;
      }
      viewMode = "hub";
    }

    els.hubSection.classList.remove("hidden");
    renderHub(repos);
    updateUrlHash();
  }

  function updateUrlHash() {
    let targetHash = "";
    if (viewMode === "reader" && activeUnitId) {
      targetHash = `#unit=${encodeURIComponent(activeUnitId)}`;
    } else if (viewMode === "repo" && activeRepoId) {
      targetHash = `#field=${encodeURIComponent(activeRepoId)}`;
    } else if (filterPinnedOnly) {
      targetHash = "#pinned";
    } else if (viewMode === "index") {
      targetHash = "#index";
    }
    if (window.location.hash !== targetHash) {
      try {
        history.replaceState(null, "", targetHash || window.location.pathname + window.location.search);
      } catch {
        // file:// fallback
      }
    }
  }

  function applyHashRoute() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#unit=")) {
      const uid = decodeURIComponent(hash.slice(6));
      const ctx = findUnitContext(uid);
      if (ctx) {
        activeUnitId = uid;
        activeRepoId = ctx.repo.id;
        viewMode = "reader";
        filterPinnedOnly = false;
      }
    } else if (hash.startsWith("#field=")) {
      const rid = decodeURIComponent(hash.slice(7));
      if (getMergedRepos().some((r) => r.id === rid)) {
        activeRepoId = rid;
        activeUnitId = null;
        viewMode = "repo";
        filterPinnedOnly = false;
      }
    } else if (hash === "#pinned") {
      filterPinnedOnly = true;
      viewMode = "index";
    } else if (hash === "#index") {
      filterPinnedOnly = false;
      viewMode = "index";
    }
  }

  function renderResumeStrip(repos) {
    const lastCtx = state.lastUnitId ? findUnitContext(state.lastUnitId, repos) : null;
    if (lastCtx) {
      els.resumeStrip.innerHTML = `
        <div class="resume-card">
          <div class="resume-info">
            <span class="resume-label">Continue studying</span>
            <span class="resume-code">${escapeHtml(lastCtx.unit.code)}</span>
            <span class="resume-title">${escapeHtml(lastCtx.unit.title)}</span>
          </div>
          <button class="btn btn-primary btn-sm" type="button" data-open-unit="${escapeHtml(lastCtx.unit.id)}">
            Resume Unit &rarr;
          </button>
        </div>
      `;
      return;
    }

    const starters = STARTER_UNIT_IDS
      .map((id) => findUnitContext(id, repos))
      .filter(Boolean);

    if (!starters.length) {
      els.resumeStrip.innerHTML = "";
      return;
    }

    els.resumeStrip.innerHTML = `
      <div class="starter-row" aria-label="Recommended starting points">
        ${starters
          .map(
            (ctx) => `
          <button class="starter-link" type="button" data-open-unit="${escapeHtml(ctx.unit.id)}">
            <div class="starter-link-top">
              <span class="starter-link-code">${escapeHtml(ctx.unit.code)}</span>
              <span>${escapeHtml(ctx.repo.name)}</span>
            </div>
            <span class="starter-link-title">${escapeHtml(ctx.unit.title)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderHub(repos) {
    renderResumeStrip(repos);
    const groups = getGroupedDomains(repos);

    els.reposGrid.innerHTML = groups
      .map(
        (group) => `
        <section class="domain-quadrant" aria-labelledby="hub-domain-${escapeHtml(group.id)}">
          <div class="domain-quadrant-head">
            <h2 id="hub-domain-${escapeHtml(group.id)}">${escapeHtml(group.title)}</h2>
          </div>
          <div class="domain-quadrant-list">
            ${group.repos
              .map((repo) => {
                const total = repo.units.length;
                const done = repo.units.filter((u) => state.completedUnits[u.id]).length;
                return `
                  <button class="compact-field-row" type="button" data-repo-id="${escapeHtml(repo.id)}">
                    ${getFieldIconSvg(repo.id, 16)}
                    <span class="compact-field-name">${escapeHtml(repo.name)}</span>
                    <span class="compact-field-meta ${done > 0 ? "has-progress" : ""}">
                      <span>${done}/${total}</span>
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
                    </span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>
      `
      )
      .join("");
  }

  function renderRepoDetail(repo) {
    const total = repo.units.length;
    const done = repo.units.filter((u) => state.completedUnits[u.id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    els.repoHero.innerHTML = `
      <div class="repo-banner-top">
        <div class="repo-banner-title-wrap">
          <span class="repo-banner-icon">${getFieldIconSvg(repo.id, 22)}</span>
          <h1>${escapeHtml(repo.name)}</h1>
        </div>
        <div class="repo-banner-meta">
          <span class="repo-code-pill">${escapeHtml(repo.code)}</span>
          <span>${done} of ${total} mastered (${pct}%)</span>
        </div>
      </div>
      <p>${escapeHtml(repo.description)}</p>
      <div class="hairline-progress" aria-hidden="true">
        <div class="hairline-progress-fill" style="width: ${pct}%"></div>
      </div>
    `;

    const filtered = repo.units.filter((u) => passesFilters(u, repo));
    if (!filtered.length) {
      els.repoUnitsList.innerHTML = `<div class="empty-state">No units match the current filter in this discipline.</div>`;
      return;
    }

    els.repoUnitsList.innerHTML = filtered
      .map((u, idx) => renderUnitRowHtml(u, repo, idx + 1))
      .join("");
    renderInlineMath(els.repoUnitsList);
  }

  function renderQueryResults(repos) {
    const matches = [];
    for (const repo of repos) {
      for (const unit of repo.units) {
        if (!passesFilters(unit, repo)) continue;
        const score = scoreUnit(unit, repo, searchQuery);
        if (score > 0) matches.push({ unit, repo, score });
      }
    }

    if (searchQuery.trim()) {
      matches.sort((a, b) => b.score - a.score);
    }

    if (searchQuery.trim()) {
      els.queryResultsTitle.textContent = `${matches.length} Result${matches.length === 1 ? "" : "s"} for "${searchQuery.trim()}"`;
      els.queryResultsSubtitle.textContent = "Ranked across unit titles, formulas, core concepts, and references.";
    } else if (filterPinnedOnly) {
      els.queryResultsTitle.textContent = `Pinned Study Units (${matches.length})`;
      els.queryResultsSubtitle.textContent = "Units pinned for quick exam or lab-bench review.";
    } else {
      els.queryResultsTitle.textContent = `Curriculum Index (${matches.length} Units)`;
      els.queryResultsSubtitle.textContent = "All foundational, intermediate, and advanced units across every discipline.";
    }

    if (!matches.length) {
      els.queryResultsGrid.innerHTML = `
        <div class="empty-state">
          No units matched your current query or filter. Try searching terms like <strong>phasors</strong>, <strong>Smith chart</strong>, <strong>PID</strong>, or <strong>Verilog</strong>.
        </div>
      `;
      return;
    }

    els.queryResultsGrid.innerHTML = matches
      .map((m) => renderUnitRowHtml(m.unit, m.repo, null))
      .join("");
    if (!searchQuery.trim()) {
      renderInlineMath(els.queryResultsGrid);
    }
  }

  function renderUnitRowHtml(unit, repo, stepNum) {
    const isDone = !!state.completedUnits[unit.id];
    const isPinned = !!state.pinnedUnits[unit.id];
    const levelClass = `level-${(unit.level || "Foundation").toLowerCase()}`;
    const totalLinks = (unit.videos || []).length + (unit.resources || []).length;
    const summaryHtml = searchQuery.trim()
      ? highlightMatch(unit.summary, searchQuery)
      : escapeHtml(unit.summary);
    const titleHtml = searchQuery.trim()
      ? highlightMatch(unit.title, searchQuery)
      : escapeHtml(unit.title);
    const numLabel = stepNum ? String(stepNum).padStart(2, "0") : escapeHtml(repo.code);

    return `
      <div class="unit-row ${isDone ? "is-complete" : ""}" data-unit-id="${escapeHtml(unit.id)}" tabindex="0" role="button">
        <div class="unit-row-left">
          <div class="unit-num">${numLabel}</div>
          <div class="unit-row-body">
            <div class="unit-row-meta">
              ${stepNum ? `<span class="unit-field-label">${escapeHtml(unit.code)}</span>` : `<span class="unit-field-label">${escapeHtml(repo.name)}</span>`}
              <span class="level-pill ${levelClass}">${escapeHtml(unit.level)}</span>
              ${isPinned ? `<span class="level-pill">Pinned</span>` : ""}
            </div>
            <h3>${titleHtml}</h3>
            <p>${summaryHtml}</p>
          </div>
        </div>
        <div class="unit-row-right">
          <span class="unit-resource-meta">${totalLinks} refs</span>
          <button class="check-circle ${isDone ? "checked" : ""}" type="button" data-toggle-complete="${escapeHtml(unit.id)}" title="Mark unit mastered" aria-label="Toggle mastery for ${escapeHtml(unit.title)}">
            &#10003;
          </button>
        </div>
      </div>
    `;
  }

  function renderUnitReader(ctx) {
    const { repo, unit, index } = ctx;
    const isDone = !!state.completedUnits[unit.id];
    const isPinned = !!state.pinnedUnits[unit.id];
    const levelClass = `level-${(unit.level || "Foundation").toLowerCase()}`;

    const prevUnit = index > 0 ? repo.units[index - 1] : null;
    const nextUnit = index < repo.units.length - 1 ? repo.units[index + 1] : null;

    els.readerBackBtn.innerHTML = `&larr; ${escapeHtml(repo.name)}`;
    els.unitPrevBtn.disabled = !prevUnit;
    els.unitNextBtn.disabled = !nextUnit;

    els.unitPrevBtnBottom.disabled = !prevUnit;
    els.unitNextBtnBottom.disabled = !nextUnit;
    els.unitPrevLabelBottom.textContent = prevUnit ? `${prevUnit.code} · ${prevUnit.title}` : "Start of discipline";
    els.unitNextLabelBottom.textContent = nextUnit ? `${nextUnit.code} · ${nextUnit.title}` : "End of discipline";

    els.unitPinBtn.textContent = isPinned ? "Pinned" : "Pin Unit";
    els.unitPinBtn.classList.toggle("active", isPinned);

    els.unitCompleteBtn.textContent = isDone ? "Mastered ✓" : "Mark Mastered";
    els.unitCompleteBtn.classList.toggle("completed", isDone);

    els.unitReaderTitle.textContent = unit.title;
    els.unitMetaBadges.innerHTML = `
      <span class="repo-code-pill">${escapeHtml(unit.code)}</span>
      <span class="level-pill ${levelClass}">${escapeHtml(unit.level)}</span>
      <span class="unit-field-label">${escapeHtml(repo.name)}</span>
    `;
    els.unitSummaryText.textContent = unit.summary;
    renderInlineMath(els.unitSummaryText);

    if (unit.tip) {
      els.unitTipCard.classList.remove("hidden");
      els.unitTipText.textContent = unit.tip;
      renderInlineMath(els.unitTipText);
    } else {
      els.unitTipCard.classList.add("hidden");
    }

    renderUnitEquations(unit);
    renderUnitConcepts(unit);
    renderUnitVideos(unit);
    renderUnitWebResources(unit, repo);
    renderReaderFieldOutline(ctx);

    els.videoEmbedWrap.classList.add("hidden");
    els.videoEmbedFrame.src = "";

    els.unitNotesTextarea.value = state.notes[unit.id] || "";
    els.notesSavedStatus.textContent = "Saved";

    els.unitTagsList.innerHTML = (unit.tags || [])
      .map((t) => `<button class="pill-link" type="button" data-tag-query="${escapeHtml(t)}">${escapeHtml(t)}</button>`)
      .join("");
  }

  function renderReaderFieldOutline(ctx) {
    const { repo, unit } = ctx;
    const doneCount = repo.units.filter((u) => state.completedUnits[u.id]).length;
    els.readerFieldProgress.textContent = `${doneCount}/${repo.units.length}`;

    els.readerFieldOutline.innerHTML = repo.units
      .map((u, idx) => {
        const isCurrent = u.id === unit.id;
        const isDone = !!state.completedUnits[u.id];
        return `
          <button class="outline-item ${isCurrent ? "active" : ""}" type="button" data-outline-unit="${escapeHtml(u.id)}">
            <span class="outline-num">${String(idx + 1).padStart(2, "0")}</span>
            <span class="outline-name">${escapeHtml(u.title)}</span>
            ${isDone ? `<span class="outline-done" aria-label="Mastered">&#10003;</span>` : ""}
          </button>
        `;
      })
      .join("");
  }

  function renderUnitEquations(unit) {
    const formulas = unit.formulas || [];
    if (!formulas.length) {
      els.unitFormulasList.innerHTML = `<div class="equation-card"><p class="muted-text">No equations added for this unit yet.</p></div>`;
      return;
    }

    els.unitFormulasList.innerHTML = "";
    formulas.forEach((item) => {
      const f = typeof item === "string" ? { title: "Reference Formula", latex: item, note: "" } : item;
      const card = document.createElement("div");
      card.className = "equation-card";

      const head = document.createElement("div");
      head.className = "equation-head";

      const titleEl = document.createElement("div");
      titleEl.className = "equation-title";
      titleEl.textContent = f.title || "Reference Formula";
      head.appendChild(titleEl);

      if (f.latex) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "copy-latex-btn";
        copyBtn.textContent = "Copy LaTeX";
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(f.latex);
            copyBtn.textContent = "Copied";
            showToast("LaTeX copied to clipboard.");
            setTimeout(() => {
              copyBtn.textContent = "Copy LaTeX";
            }, 1500);
          } catch {
            showToast("Clipboard unavailable in this browser context.");
          }
        });
        head.appendChild(copyBtn);
      }

      card.appendChild(head);

      const mathEl = document.createElement("div");
      mathEl.className = "equation-math";
      if (typeof window.katex !== "undefined") {
        try {
          window.katex.render(f.latex || "", mathEl, { displayMode: true, throwOnError: false });
        } catch {
          mathEl.textContent = f.latex || "";
        }
      } else {
        mathEl.textContent = f.latex || "";
      }
      card.appendChild(mathEl);

      if (f.note) {
        const noteEl = document.createElement("div");
        noteEl.className = "equation-note";
        noteEl.textContent = f.note;
        card.appendChild(noteEl);
        renderInlineMath(noteEl);
      }

      els.unitFormulasList.appendChild(card);
    });
  }

  function renderUnitConcepts(unit) {
    const checks = state.conceptChecks[unit.id] || {};
    const concepts = unit.concepts || [];
    const checkedCount = concepts.filter((_, i) => checks[i]).length;
    els.conceptProgressLabel.textContent = `${checkedCount} of ${concepts.length} reviewed`;

    els.unitConceptsList.innerHTML = concepts
      .map((c, idx) => {
        const checked = !!checks[idx];
        return `
          <label class="concept-row ${checked ? "is-checked" : ""}">
            <input type="checkbox" data-concept-idx="${idx}" ${checked ? "checked" : ""} />
            <span>${escapeHtml(c)}</span>
          </label>
        `;
      })
      .join("");
    renderInlineMath(els.unitConceptsList);
  }

  function renderUnitVideos(unit) {
    const videos = unit.videos || [];
    if (!videos.length) {
      els.unitVideosList.innerHTML = `<div class="media-row"><span class="muted-text">No video lectures attached yet.</span></div>`;
      return;
    }

    els.unitVideosList.innerHTML = videos
      .map((v) => {
        const targetUrl = resolveVideoUrl(v);
        const ytId = extractYouTubeId(v.url);
        return `
          <div class="media-row">
            <div class="media-info">
              <span class="media-title">${escapeHtml(v.title)}</span>
              <div class="media-sub">
                <span>${escapeHtml(v.creator || "YouTube Lecture")}</span>
                ${v.channelUrl ? `<span aria-hidden="true">&middot;</span><a href="${escapeHtml(v.channelUrl)}" target="_blank" rel="noopener noreferrer">Channel</a>` : ""}
              </div>
            </div>
            <div class="media-actions">
              ${ytId ? `<button class="btn btn-xs btn-subtle" type="button" data-embed-yt="${escapeHtml(ytId)}">Watch Inline</button>` : ""}
              <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-primary">
                ${ytId ? "Open Video" : "Watch on YouTube"}
              </a>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderUnitWebResources(unit, repo) {
    const resources = unit.resources || [];
    const googleDeepSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
      `${unit.title} ${repo.name} lecture notes pdf OR tutorial`
    )}`;

    const itemsHtml = resources
      .map(
        (r) => `
        <div class="media-row">
          <div class="media-info">
            <span class="media-title">${escapeHtml(r.title)}</span>
            <span class="media-sub">${escapeHtml(r.source || "Online Reference")}</span>
          </div>
          <div class="media-actions">
            <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-subtle">Open Guide</a>
          </div>
        </div>
      `
      )
      .join("");

    const googleRow = `
      <div class="media-row">
        <div class="media-info">
          <span class="media-title">University Lecture Notes &amp; PDF Search</span>
          <span class="media-sub">Search tailored for "${escapeHtml(unit.title)}" notes and problem sets</span>
        </div>
        <div class="media-actions">
          <a href="${escapeHtml(googleDeepSearchUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-subtle">Search Google</a>
        </div>
      </div>
    `;

    els.unitWebList.innerHTML = itemsHtml + googleRow;
  }

  function openUnit(unitId) {
    activeUnitId = unitId;
    const ctx = findUnitContext(unitId);
    if (ctx) {
      activeRepoId = ctx.repo.id;
      state.lastUnitId = unitId;
      saveState();
    }
    filterPinnedOnly = false;
    searchQuery = "";
    els.globalSearchInput.value = "";
    viewMode = "reader";
    closeMobileSidebar();
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function populateRepoSelect() {
    const repos = getMergedRepos();
    els.addRepoSelect.innerHTML = repos
      .map((r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)}</option>`)
      .join("");
    if (activeRepoId) els.addRepoSelect.value = activeRepoId;
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove("open");
    els.sidebarScrim.classList.add("hidden");
  }

  function closeAllModals() {
    els.addLinkModalBackdrop.classList.add("hidden");
    els.addModalBackdrop.classList.add("hidden");
    els.dataModalBackdrop.classList.add("hidden");
  }

  function bindEvents() {
    els.openSidebarBtn.addEventListener("click", () => {
      els.sidebar.classList.add("open");
      els.sidebarScrim.classList.remove("hidden");
    });
    els.closeSidebarBtn.addEventListener("click", closeMobileSidebar);
    els.sidebarScrim.addEventListener("click", closeMobileSidebar);

    function goOverview() {
      viewMode = "hub";
      activeRepoId = null;
      activeUnitId = null;
      filterPinnedOnly = false;
      searchQuery = "";
      els.globalSearchInput.value = "";
      closeMobileSidebar();
      renderView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function goIndex() {
      viewMode = "index";
      activeRepoId = null;
      filterPinnedOnly = false;
      searchQuery = "";
      els.globalSearchInput.value = "";
      closeMobileSidebar();
      renderView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function togglePinned() {
      filterPinnedOnly = !filterPinnedOnly;
      viewMode = filterPinnedOnly ? "index" : "hub";
      closeMobileSidebar();
      renderView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function toggleTheme() {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    }

    els.brandHomeBtn.addEventListener("click", goOverview);
    els.navOverviewBtn.addEventListener("click", goOverview);
    els.navAllUnitsBtn.addEventListener("click", goIndex);
    els.navPinnedBtn.addEventListener("click", togglePinned);

    els.sidebarReposList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-nav-repo]");
      if (!btn) return;
      activeRepoId = btn.dataset.navRepo;
      viewMode = "repo";
      filterPinnedOnly = false;
      searchQuery = "";
      els.globalSearchInput.value = "";
      closeMobileSidebar();
      renderView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    els.breadcrumbs.addEventListener("click", (e) => {
      const crumbHub = e.target.closest("[data-crumb='hub']");
      if (crumbHub) {
        goOverview();
        return;
      }
      const crumbRepo = e.target.closest("[data-crumb-repo]");
      if (crumbRepo) {
        activeRepoId = crumbRepo.dataset.crumbRepo;
        viewMode = "repo";
        renderView();
      }
    });

    els.globalSearchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderView();
    });

    els.searchClearBtn.addEventListener("click", () => {
      searchQuery = "";
      els.globalSearchInput.value = "";
      els.globalSearchInput.focus();
      renderView();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      searchQuery = "";
      els.globalSearchInput.value = "";
      filterLevel = "all";
      filterStatus = "all";
      filterRepoId = "all";
      filterPinnedOnly = false;
      viewMode = "hub";
      renderView();
    });

    if (els.indexRepoFilter) {
      els.indexRepoFilter.addEventListener("change", (e) => {
        filterRepoId = e.target.value;
        renderView();
      });
    }

    function toggleRemainingFilter() {
      filterStatus = filterStatus === "todo" ? "all" : "todo";
      renderView();
    }

    if (els.repoRemainingToggle) els.repoRemainingToggle.addEventListener("click", toggleRemainingFilter);
    if (els.indexRemainingToggle) els.indexRemainingToggle.addEventListener("click", toggleRemainingFilter);

    document.addEventListener("click", (e) => {
      const levelBtn = e.target.closest(".seg-btn[data-level]");
      if (levelBtn) {
        filterLevel = levelBtn.dataset.level;
        renderView();
        return;
      }
      const openBtn = e.target.closest("[data-open-unit]");
      if (openBtn) {
        openUnit(openBtn.dataset.openUnit);
      }
    });

    els.themeToggleBtn.addEventListener("click", toggleTheme);
    if (els.mobileThemeBtn) els.mobileThemeBtn.addEventListener("click", toggleTheme);

    if (els.tabFieldsBtn) {
      els.tabFieldsBtn.addEventListener("click", goOverview);
      els.tabSearchBtn.addEventListener("click", () => {
        closeMobileSidebar();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => els.globalSearchInput.focus(), 120);
      });
      els.tabIndexBtn.addEventListener("click", goIndex);
      els.tabPinnedBtn.addEventListener("click", togglePinned);
      els.tabMenuBtn.addEventListener("click", () => {
        const isOpen = els.sidebar.classList.contains("open");
        if (isOpen) {
          closeMobileSidebar();
        } else {
          els.sidebar.classList.add("open");
          els.sidebarScrim.classList.remove("hidden");
        }
      });
    }

    els.reposGrid.addEventListener("click", (e) => {
      const row = e.target.closest("[data-repo-id]");
      if (!row) return;
      activeRepoId = row.dataset.repoId;
      viewMode = "repo";
      renderView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function handleUnitListClick(e) {
      const checkBtn = e.target.closest("[data-toggle-complete]");
      if (checkBtn) {
        e.stopPropagation();
        const uid = checkBtn.dataset.toggleComplete;
        state.completedUnits[uid] = !state.completedUnits[uid];
        saveState();
        renderView();
        return;
      }
      const row = e.target.closest(".unit-row");
      if (row) openUnit(row.dataset.unitId);
    }

    function handleUnitListKeydown(e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const row = e.target.closest(".unit-row");
      if (!row || e.target.closest("button")) return;
      e.preventDefault();
      openUnit(row.dataset.unitId);
    }

    els.repoUnitsList.addEventListener("click", handleUnitListClick);
    els.queryResultsGrid.addEventListener("click", handleUnitListClick);
    els.repoUnitsList.addEventListener("keydown", handleUnitListKeydown);
    els.queryResultsGrid.addEventListener("keydown", handleUnitListKeydown);

    // Reader Navigation & Actions
    els.readerBackBtn.addEventListener("click", () => {
      viewMode = activeRepoId ? "repo" : "hub";
      renderView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function stepUnit(delta) {
      const ctx = findUnitContext(activeUnitId);
      if (!ctx) return;
      const target = ctx.repo.units[ctx.index + delta];
      if (target) openUnit(target.id);
    }

    els.unitPrevBtn.addEventListener("click", () => stepUnit(-1));
    els.unitNextBtn.addEventListener("click", () => stepUnit(1));
    els.unitPrevBtnBottom.addEventListener("click", () => stepUnit(-1));
    els.unitNextBtnBottom.addEventListener("click", () => stepUnit(1));

    els.readerFieldOutline.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-outline-unit]");
      if (btn) openUnit(btn.dataset.outlineUnit);
    });

    els.unitPinBtn.addEventListener("click", () => {
      if (!activeUnitId) return;
      state.pinnedUnits[activeUnitId] = !state.pinnedUnits[activeUnitId];
      saveState();
      renderView();
    });

    els.unitCompleteBtn.addEventListener("click", () => {
      if (!activeUnitId) return;
      state.completedUnits[activeUnitId] = !state.completedUnits[activeUnitId];
      saveState();
      renderView();
    });

    els.unitConceptsList.addEventListener("change", (e) => {
      const cb = e.target.closest("input[data-concept-idx]");
      if (!cb || !activeUnitId) return;
      if (!state.conceptChecks[activeUnitId]) state.conceptChecks[activeUnitId] = {};
      state.conceptChecks[activeUnitId][cb.dataset.conceptIdx] = cb.checked;
      saveState();
      const ctx = findUnitContext(activeUnitId);
      if (ctx) renderUnitConcepts(ctx.unit);
    });

    els.unitVideosList.addEventListener("click", (e) => {
      const embedBtn = e.target.closest("[data-embed-yt]");
      if (!embedBtn) return;
      els.videoEmbedFrame.src = `https://www.youtube.com/embed/${embedBtn.dataset.embedYt}`;
      els.videoEmbedWrap.classList.remove("hidden");
    });

    els.closeEmbedBtn.addEventListener("click", () => {
      els.videoEmbedWrap.classList.add("hidden");
      els.videoEmbedFrame.src = "";
    });

    els.unitTagsList.addEventListener("click", (e) => {
      const tagBtn = e.target.closest("[data-tag-query]");
      if (!tagBtn) return;
      searchQuery = tagBtn.dataset.tagQuery;
      els.globalSearchInput.value = searchQuery;
      renderView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    let notesTimer = null;
    els.unitNotesTextarea.addEventListener("input", () => {
      if (!activeUnitId) return;
      els.notesSavedStatus.textContent = "Saving...";
      clearTimeout(notesTimer);
      notesTimer = setTimeout(() => {
        state.notes[activeUnitId] = els.unitNotesTextarea.value;
        saveState();
        els.notesSavedStatus.textContent = "Saved";
      }, 250);
    });

    // Add Unit Modal
    function openAddUnitModal() {
      populateRepoSelect();
      closeMobileSidebar();
      els.addModalBackdrop.classList.remove("hidden");
    }

    els.openAddUnitBtn.addEventListener("click", openAddUnitModal);
    els.addUnitInRepoBtn.addEventListener("click", openAddUnitModal);
    els.closeAddModalBtn.addEventListener("click", () => els.addModalBackdrop.classList.add("hidden"));
    els.cancelAddModalBtn.addEventListener("click", () => els.addModalBackdrop.classList.add("hidden"));
    els.addModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.addModalBackdrop) els.addModalBackdrop.classList.add("hidden");
    });

    els.addUnitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const repoId = els.addRepoSelect.value;
      const title = els.addUnitTitle.value.trim();
      const summary = els.addUnitSummary.value.trim();
      if (!title || !summary) return;

      const repo = getMergedRepos().find((r) => r.id === repoId);
      const nextNum = repo ? repo.units.length + 1 : 99;
      const unitId = `custom-${repoId}-${Date.now()}`;

      const formulas = els.addUnitFormulas.value
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((latex) => ({ title: "Custom Equation", latex, note: "" }));

      const unit = {
        id: unitId,
        code: `${repo ? repo.code : "CUS"}-${String(nextNum).padStart(2, "0")}`,
        title,
        level: els.addUnitLevel.value,
        summary,
        tags: els.addUnitTags.value.split(",").map((s) => s.trim()).filter(Boolean),
        concepts: els.addUnitConcepts.value.split("\n").map((s) => s.trim()).filter(Boolean),
        formulas,
        videos: els.addVideoTitle.value.trim()
          ? [{
              title: els.addVideoTitle.value.trim(),
              creator: "Custom Video",
              url: els.addVideoUrl.value.trim(),
              query: els.addVideoTitle.value.trim()
            }]
          : [],
        resources: els.addWebTitle.value.trim() && els.addWebUrl.value.trim()
          ? [{
              title: els.addWebTitle.value.trim(),
              source: "Custom Link",
              url: els.addWebUrl.value.trim()
            }]
          : []
      };

      state.customUnits.push({ repoId, unit });
      saveState();
      els.addUnitForm.reset();
      els.addModalBackdrop.classList.add("hidden");
      openUnit(unitId);
      showToast(`Added "${unit.title}"`);
    });

    // Quick Add Resource Modal
    function openAddLinkModal(kind) {
      els.addLinkKind.value = kind;
      els.addLinkModalTitle.textContent = kind === "video" ? "Add Video Lecture" : "Add Web Resource";
      els.addLinkModalBackdrop.classList.remove("hidden");
    }

    els.quickAddVideoBtn.addEventListener("click", () => openAddLinkModal("video"));
    els.quickAddWebBtn.addEventListener("click", () => openAddLinkModal("web"));
    els.closeAddLinkModalBtn.addEventListener("click", () => els.addLinkModalBackdrop.classList.add("hidden"));
    els.cancelAddLinkModalBtn.addEventListener("click", () => els.addLinkModalBackdrop.classList.add("hidden"));
    els.addLinkModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.addLinkModalBackdrop) els.addLinkModalBackdrop.classList.add("hidden");
    });

    els.addLinkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!activeUnitId) return;
      const kind = els.addLinkKind.value;
      const title = els.addLinkTitle.value.trim();
      const creator = els.addLinkCreator.value.trim();
      const url = els.addLinkUrl.value.trim();
      if (!title || !url) return;

      if (!state.customLinks[activeUnitId]) {
        state.customLinks[activeUnitId] = { videos: [], resources: [] };
      }
      if (kind === "video") {
        state.customLinks[activeUnitId].videos.push({ title, creator: creator || "Custom Video", url, query: title });
      } else {
        state.customLinks[activeUnitId].resources.push({ title, source: creator || "Custom Reference", url });
      }

      saveState();
      els.addLinkForm.reset();
      els.addLinkModalBackdrop.classList.add("hidden");
      renderView();
      showToast("Resource added.");
    });

    // Backup / JSON Modal
    els.openDataModalBtn.addEventListener("click", () => {
      closeMobileSidebar();
      els.dataModalBackdrop.classList.remove("hidden");
    });
    els.closeDataModalBtn.addEventListener("click", () => els.dataModalBackdrop.classList.add("hidden"));
    els.dataModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.dataModalBackdrop) els.dataModalBackdrop.classList.add("hidden");
    });

    els.exportJsonBtn.addEventListener("click", () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        app: "ECE Nexus",
        state,
        repositories: getMergedRepos()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `ece-nexus-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast("Backup downloaded.");
    });

    els.importJsonInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const importedState = parsed.state || parsed;
          state = { ...structuredClone(defaultState), ...importedState };
          saveState();
          applyTheme();
          renderView();
          els.dataModalBackdrop.classList.add("hidden");
          showToast("Backup restored.");
        } catch (err) {
          showToast("Invalid JSON file: " + err.message);
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    els.resetStateBtn.addEventListener("click", () => {
      if (!window.confirm("Reset all saved progress, notes, pins, and custom units?")) return;
      state = structuredClone(defaultState);
      saveState();
      applyTheme();
      renderView();
      els.dataModalBackdrop.classList.add("hidden");
      showToast("Local state reset.");
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        els.globalSearchInput.focus();
        els.globalSearchInput.select();
      } else if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        els.globalSearchInput.focus();
      } else if (e.key === "Escape") {
        closeAllModals();
        closeMobileSidebar();
      }
    });
  }

  applyTheme();
  applyHashRoute();
  bindEvents();
  window.addEventListener("hashchange", () => {
    applyHashRoute();
    renderView();
  });
  renderView();
})();
