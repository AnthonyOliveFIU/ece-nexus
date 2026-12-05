(function () {
  "use strict";

  const STORAGE_KEY = "ece_nexus_state_v2";

  const defaultState = {
    theme: "light",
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
    navTotalRepos: document.getElementById("navTotalRepos"),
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

    tabFieldsBtn: document.getElementById("tabFieldsBtn"),
    tabSearchBtn: document.getElementById("tabSearchBtn"),
    tabIndexBtn: document.getElementById("tabIndexBtn"),
    tabPinnedBtn: document.getElementById("tabPinnedBtn"),
    tabMenuBtn: document.getElementById("tabMenuBtn"),
    mobilePinnedBadge: document.getElementById("mobilePinnedBadge"),

    statProgress: document.getElementById("statProgress"),
    heroProgressFill: document.getElementById("heroProgressFill"),
    statUnits: document.getElementById("statUnits"),
    statResources: document.getElementById("statResources"),

    hubSection: document.getElementById("hubSection"),
    reposGrid: document.getElementById("reposGrid"),
    repoDetailSection: document.getElementById("repoDetailSection"),
    repoHero: document.getElementById("repoHero"),
    repoUnitsList: document.getElementById("repoUnitsList"),
    addUnitInRepoBtn: document.getElementById("addUnitInRepoBtn"),

    queryResultsSection: document.getElementById("queryResultsSection"),
    queryResultsTitle: document.getElementById("queryResultsTitle"),
    queryResultsSubtitle: document.getElementById("queryResultsSubtitle"),
    queryResultsGrid: document.getElementById("queryResultsGrid"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    // Dedicated Reader View
    unitReaderSection: document.getElementById("unitReaderSection"),
    readerBackBtn: document.getElementById("readerBackBtn"),
    unitPrevBtn: document.getElementById("unitPrevBtn"),
    unitNextBtn: document.getElementById("unitNextBtn"),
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

  function findUnitContext(unitId) {
    const repos = getMergedRepos();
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
      // keep plain text gracefully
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
    setTimeout(() => div.remove(), 3000);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    els.themeIconSun.classList.toggle("hidden", !isDark);
    els.themeIconMoon.classList.toggle("hidden", isDark);
    els.themeLabel.textContent = isDark ? "Light" : "Dark";
    if (els.metaThemeColor) {
      els.metaThemeColor.setAttribute("content", isDark ? "#08090a" : "#fbfbfd");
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
      ].join(" ").toLowerCase()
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

  function passesFilters(unit) {
    if (filterLevel !== "all" && unit.level !== filterLevel) return false;
    const isDone = !!state.completedUnits[unit.id];
    if (filterStatus === "done" && !isDone) return false;
    if (filterStatus === "todo" && isDone) return false;
    if (filterPinnedOnly && !state.pinnedUnits[unit.id]) return false;
    return true;
  }

  function syncSegmentedButtons() {
    document.querySelectorAll(".seg-btn[data-level]").forEach((b) => {
      b.classList.toggle("active", b.dataset.level === filterLevel);
    });
    document.querySelectorAll(".seg-btn[data-status]").forEach((b) => {
      b.classList.toggle("active", b.dataset.status === filterStatus);
    });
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

    const pct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;
    els.navTotalRepos.textContent = repos.length;
    els.navTotalUnits.textContent = totalUnits;
    els.statProgress.textContent = `${pct}%`;
    els.heroProgressFill.style.width = `${pct}%`;
    els.statUnits.textContent = `${doneUnits} of ${totalUnits} units mastered`;
    els.statResources.textContent = `${totalResources} verified links`;

    const pinCount = Object.values(state.pinnedUnits).filter(Boolean).length;
    els.pinnedCountBadge.textContent = pinCount;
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

    els.sidebarReposList.innerHTML = repos
      .map((repo) => {
        const done = repo.units.filter((u) => state.completedUnits[u.id]).length;
        const isCurrent = (viewMode === "repo" || viewMode === "reader") && activeRepoId === repo.id && !filterPinnedOnly && !isSearchActive;
        return `
          <button class="nav-item ${isCurrent ? "active" : ""}" data-nav-repo="${escapeHtml(repo.id)}">
            <span class="nav-dot" style="background: ${escapeHtml(repo.color)}"></span>
            <span>${escapeHtml(repo.name)}</span>
            <span class="nav-meta">${done}/${repo.units.length}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderBreadcrumbs(repos) {
    const parts = [`<button class="crumb-btn" data-crumb="hub">ECE Nexus</button>`];

    if (searchQuery.trim()) {
      parts.push(`<span>/</span><span class="crumb-current">Search: "${escapeHtml(searchQuery.trim())}"</span>`);
    } else if (filterPinnedOnly) {
      parts.push(`<span>/</span><span class="crumb-current">Pinned Units</span>`);
    } else if (viewMode === "index") {
      parts.push(`<span>/</span><span class="crumb-current">Curriculum Index</span>`);
    } else if (viewMode === "repo" && activeRepoId) {
      const repo = repos.find((r) => r.id === activeRepoId);
      if (repo) parts.push(`<span>/</span><span class="crumb-current">${escapeHtml(repo.name)}</span>`);
    } else if (viewMode === "reader" && activeUnitId) {
      const ctx = findUnitContext(activeUnitId);
      if (ctx) {
        parts.push(`<span>/</span><button class="crumb-btn" data-crumb-repo="${escapeHtml(ctx.repo.id)}">${escapeHtml(ctx.repo.name)}</button>`);
        parts.push(`<span>/</span><span class="crumb-current">${escapeHtml(ctx.unit.title)}</span>`);
      }
    } else {
      parts.push(`<span>/</span><span class="crumb-current">All Fields</span>`);
    }

    els.breadcrumbs.innerHTML = parts.join("");
  }

  function renderView() {
    const repos = getMergedRepos();
    renderSidebarAndStats(repos);
    renderBreadcrumbs(repos);
    syncSegmentedButtons();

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
      return;
    }

    if (viewMode === "reader" && activeUnitId) {
      const ctx = findUnitContext(activeUnitId);
      if (ctx) {
        activeRepoId = ctx.repo.id;
        els.unitReaderSection.classList.remove("hidden");
        renderUnitReader(ctx);
        return;
      }
      viewMode = "hub";
    }

    if (viewMode === "repo" && activeRepoId) {
      const repo = repos.find((r) => r.id === activeRepoId);
      if (repo) {
        els.repoDetailSection.classList.remove("hidden");
        renderRepoDetail(repo);
        return;
      }
      viewMode = "hub";
    }

    els.hubSection.classList.remove("hidden");
    renderHub(repos);
  }

  function renderHub(repos) {
    els.reposGrid.innerHTML = repos
      .map((repo) => {
        const total = repo.units.length;
        const done = repo.units.filter((u) => state.completedUnits[u.id]).length;
        const pct = total ? Math.round((done / total) * 100) : 0;

        return `
          <article class="repo-card" data-repo-id="${escapeHtml(repo.id)}" style="--repo-color: ${escapeHtml(repo.color)}" tabindex="0">
            <div class="repo-card-head">
              <span class="repo-badge-dot">${escapeHtml(repo.code)}</span>
              <span class="repo-unit-count">${total} Units</span>
            </div>
            <h3>${escapeHtml(repo.name)}</h3>
            <p>${escapeHtml(repo.description)}</p>
            <div class="repo-card-foot">
              <div class="repo-progress-label">
                <span>${done} of ${total} mastered</span>
                <span>${pct}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${pct}%; background: ${escapeHtml(repo.color)}"></div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderRepoDetail(repo) {
    const total = repo.units.length;
    const done = repo.units.filter((u) => state.completedUnits[u.id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    els.repoHero.innerHTML = `
      <div class="repo-banner-top">
        <div>
          <span class="repo-badge-dot" style="--repo-color: ${escapeHtml(repo.color)}">${escapeHtml(repo.code)} Field Repository</span>
          <h1>${escapeHtml(repo.name)}</h1>
        </div>
        <div style="min-width: 170px; text-align: right;">
          <div class="caption-label">Mastery Progress</div>
          <div style="font-size: 1.45rem; font-weight: 700; font-variant-numeric: tabular-nums;">${done} / ${total} (${pct}%)</div>
        </div>
      </div>
      <p>${escapeHtml(repo.description)}</p>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${pct}%; background: ${escapeHtml(repo.color)}"></div>
      </div>
    `;

    const filtered = repo.units.filter(passesFilters);
    if (!filtered.length) {
      els.repoUnitsList.innerHTML = `<div class="empty-state">No units match the selected filters in this field.</div>`;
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
        if (!passesFilters(unit)) continue;
        const score = scoreUnit(unit, repo, searchQuery);
        if (score > 0) matches.push({ unit, repo, score });
      }
    }

    if (searchQuery.trim()) {
      matches.sort((a, b) => b.score - a.score);
    }

    if (searchQuery.trim()) {
      els.queryResultsTitle.textContent = `${matches.length} Result${matches.length === 1 ? "" : "s"} for "${searchQuery.trim()}"`;
      els.queryResultsSubtitle.textContent = "Ranked across unit titles, formulas, core concepts, and curated courses.";
    } else if (filterPinnedOnly) {
      els.queryResultsTitle.textContent = `Pinned Study Units (${matches.length})`;
      els.queryResultsSubtitle.textContent = "Units you pinned for quick exam or project review.";
    } else {
      els.queryResultsTitle.textContent = `Complete ECE Curriculum Index (${matches.length} Units)`;
      els.queryResultsSubtitle.textContent = "All foundational, intermediate, and advanced units across every field.";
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

    return `
      <div class="unit-row ${isDone ? "is-complete" : ""}" data-unit-id="${escapeHtml(unit.id)}" tabindex="0">
        <div class="unit-row-left">
          <div class="unit-num">${stepNum ? stepNum : escapeHtml(repo.code)}</div>
          <div class="unit-row-body">
            <div class="unit-row-meta">
              <span class="repo-badge-dot" style="--repo-color: ${escapeHtml(repo.color)}">${escapeHtml(repo.name)}</span>
              <span class="level-pill ${levelClass}">${escapeHtml(unit.level)}</span>
              ${isPinned ? `<span class="level-pill">Pinned</span>` : ""}
            </div>
            <h3>${titleHtml}</h3>
            <p>${summaryHtml}</p>
          </div>
        </div>
        <div class="unit-row-right">
          <span class="unit-resource-meta">${totalLinks} resources</span>
          <button class="check-circle ${isDone ? "checked" : ""}" data-toggle-complete="${escapeHtml(unit.id)}" title="Mark unit mastered" aria-label="Toggle mastery">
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

    els.readerBackBtn.innerHTML = `&larr; ${escapeHtml(repo.name)}`;
    els.unitPrevBtn.disabled = index === 0;
    els.unitNextBtn.disabled = index >= repo.units.length - 1;

    els.unitPinBtn.textContent = isPinned ? "Pinned" : "Pin Unit";
    els.unitPinBtn.classList.toggle("active", isPinned);

    els.unitCompleteBtn.textContent = isDone ? "Mastered ✓" : "Mark Mastered";
    els.unitCompleteBtn.classList.toggle("completed", isDone);

    els.unitMetaBadges.innerHTML = `
      <span class="repo-badge-dot" style="--repo-color: ${escapeHtml(repo.color)}">${escapeHtml(repo.name)}</span>
      <span class="level-pill">${escapeHtml(unit.code)}</span>
      <span class="level-pill ${levelClass}">${escapeHtml(unit.level)}</span>
    `;
    els.unitReaderTitle.textContent = unit.title;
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

    els.videoEmbedWrap.classList.add("hidden");
    els.videoEmbedFrame.src = "";

    els.unitNotesTextarea.value = state.notes[unit.id] || "";
    els.notesSavedStatus.textContent = "Saved";

    els.unitTagsList.innerHTML = (unit.tags || [])
      .map((t) => `<button class="pill-link" data-tag-query="${escapeHtml(t)}">${escapeHtml(t)}</button>`)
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

      if (f.title) {
        const titleEl = document.createElement("div");
        titleEl.className = "equation-title";
        titleEl.textContent = f.title;
        card.appendChild(titleEl);
      }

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
                ${v.channelUrl ? `<span>&middot;</span><a href="${escapeHtml(v.channelUrl)}" target="_blank" rel="noopener noreferrer">View Creator Channel</a>` : ""}
              </div>
            </div>
            <div class="media-actions">
              ${ytId ? `<button class="btn btn-xs btn-subtle" data-embed-yt="${escapeHtml(ytId)}">Watch Inline</button>` : ""}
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
            <span class="media-sub">${escapeHtml(r.source || "Free Online Reference")}</span>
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
          <span class="media-sub">Google search tailored for "${escapeHtml(unit.title)}" notes and problem sets</span>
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
    if (ctx) activeRepoId = ctx.repo.id;
    filterPinnedOnly = false;
    searchQuery = "";
    els.globalSearchInput.value = "";
    viewMode = "reader";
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
    }

    els.brandHomeBtn.addEventListener("click", goOverview);
    els.navOverviewBtn.addEventListener("click", goOverview);

    els.navAllUnitsBtn.addEventListener("click", () => {
      viewMode = "index";
      activeRepoId = null;
      filterPinnedOnly = false;
      searchQuery = "";
      els.globalSearchInput.value = "";
      closeMobileSidebar();
      renderView();
    });

    els.navPinnedBtn.addEventListener("click", () => {
      filterPinnedOnly = !filterPinnedOnly;
      if (filterPinnedOnly) {
        viewMode = "index";
      } else {
        viewMode = "hub";
      }
      closeMobileSidebar();
      renderView();
    });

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
      filterPinnedOnly = false;
      viewMode = "hub";
      renderView();
    });

    document.querySelectorAll(".pill-link[data-query]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchQuery = btn.dataset.query;
        els.globalSearchInput.value = searchQuery;
        renderView();
      });
    });

    document.addEventListener("click", (e) => {
      const levelBtn = e.target.closest(".seg-btn[data-level]");
      if (levelBtn) {
        filterLevel = levelBtn.dataset.level;
        renderView();
        return;
      }
      const statusBtn = e.target.closest(".seg-btn[data-status]");
      if (statusBtn) {
        filterStatus = statusBtn.dataset.status;
        renderView();
      }
    });

    els.themeToggleBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    if (els.mobileThemeBtn) {
      els.mobileThemeBtn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        applyTheme();
        saveState();
      });
    }

    if (els.tabFieldsBtn) {
      els.tabFieldsBtn.addEventListener("click", () => {
        goOverview();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      els.tabSearchBtn.addEventListener("click", () => {
        closeMobileSidebar();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => els.globalSearchInput.focus(), 120);
      });
      els.tabIndexBtn.addEventListener("click", () => {
        viewMode = "index";
        activeRepoId = null;
        filterPinnedOnly = false;
        searchQuery = "";
        els.globalSearchInput.value = "";
        closeMobileSidebar();
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      els.tabPinnedBtn.addEventListener("click", () => {
        filterPinnedOnly = !filterPinnedOnly;
        viewMode = filterPinnedOnly ? "index" : "hub";
        closeMobileSidebar();
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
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
      const card = e.target.closest(".repo-card");
      if (!card) return;
      activeRepoId = card.dataset.repoId;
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

    els.repoUnitsList.addEventListener("click", handleUnitListClick);
    els.queryResultsGrid.addEventListener("click", handleUnitListClick);

    // Reader Navigation & Actions
    els.readerBackBtn.addEventListener("click", () => {
      viewMode = activeRepoId ? "repo" : "hub";
      renderView();
    });

    els.unitPrevBtn.addEventListener("click", () => {
      const ctx = findUnitContext(activeUnitId);
      if (ctx && ctx.index > 0) openUnit(ctx.repo.units[ctx.index - 1].id);
    });

    els.unitNextBtn.addEventListener("click", () => {
      const ctx = findUnitContext(activeUnitId);
      if (ctx && ctx.index < ctx.repo.units.length - 1) openUnit(ctx.repo.units[ctx.index + 1].id);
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
      els.addModalBackdrop.classList.remove("hidden");
    }

    els.openAddUnitBtn.addEventListener("click", openAddUnitModal);
    els.addUnitInRepoBtn.addEventListener("click", openAddUnitModal);
    els.closeAddModalBtn.addEventListener("click", () => els.addModalBackdrop.classList.add("hidden"));
    els.cancelAddModalBtn.addEventListener("click", () => els.addModalBackdrop.classList.add("hidden"));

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
    els.openDataModalBtn.addEventListener("click", () => els.dataModalBackdrop.classList.remove("hidden"));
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
        els.addLinkModalBackdrop.classList.add("hidden");
        els.addModalBackdrop.classList.add("hidden");
        els.dataModalBackdrop.classList.add("hidden");
      }
    });
  }

  applyTheme();
  bindEvents();
  renderView();
})();
