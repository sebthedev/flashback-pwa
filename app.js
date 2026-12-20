// Flashback PWA — UI Controller, Touch Drag-and-Drop, Encrypted Ancestors Vault & Offline Lifecycle

(function () {
  const Engine = window.FlashbackEngine;
  const Data = window.FlashbackData;
  const Vault = window.FlashbackVault;
  const Icons = window.FlashbackIcons;

  const $ = (id) => document.getElementById(id);

  // DOM References
  const puzzleSubtitleEl = $("puzzle-subtitle");
  const scorebarEl = $("scorebar");
  const progressPipsEl = $("progress-pips");
  const scoreValueEl = $("score-value");
  const clueDockEl = $("clue-dock");
  const clueDockInnerEl = $("clue-dock-inner");
  const timelineTrackEl = $("timeline-track");
  const timelineScrollEl = $("timeline-scroll");
  const vaultGateEl = $("vault-gate");
  const feedbackBannerEl = $("feedback-banner");
  const dragGhostEl = $("drag-ghost");
  const installBannerEl = $("install-banner");

  const tabWorldEl = $("tab-section-world");
  const tabAncestorsEl = $("tab-section-ancestors");

  const vaultFormEl = $("vault-unlock-form");
  const vaultPassInputEl = $("vault-passphrase");
  const vaultTogglePassBtn = $("btn-toggle-pass");
  const vaultRememberBtn = $("toggle-vault-remember");
  const vaultErrorEl = $("vault-error");
  const vaultUnlockBtn = $("btn-vault-unlock");

  const modalBackdropEl = $("modal-backdrop");
  const modalResultsEl = $("modal-results");
  const modalEditionsEl = $("modal-editions");
  const modalStatsEl = $("modal-stats");
  const modalHelpEl = $("modal-help");

  // App State
  let store = Engine.loadStore();
  let activeSection = "world"; // "world" | "ancestors"
  let lastWorldPuzzle = null;
  let lastAncestryPuzzle = null;
  let session = null;
  let stagedSlot = null;
  let expandedCardIds = new Set();
  let lastPlacedId = null;
  let feedbackTimer = null;
  let editionsTab = "editions";
  let activeModal = null;
  let vaultRemember = true;

  // Drag State
  let dragState = null;

  // === Theme Management ===
  function resolveTheme(themePref) {
    if (themePref === "dark" || themePref === "light") return themePref;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(themePref) {
    const resolved = resolveTheme(themePref);
    document.documentElement.setAttribute("data-theme", resolved);
    const meta = $("meta-theme-color");
    if (meta) meta.setAttribute("content", resolved === "dark" ? "#121211" : "#FAF8F4");
    const sb = $("meta-status-bar");
    if (sb) sb.setAttribute("content", resolved === "dark" ? "black-translucent" : "default");
  }

  function toggleTheme() {
    const currentResolved = resolveTheme(store.theme);
    store.theme = currentResolved === "dark" ? "light" : "dark";
    Engine.saveStore(store);
    applyTheme(store.theme);
  }

  // === Event Lookup Across World + Unlocked Vault ===
  function lookupEventById(id, section) {
    if (section === "ancestors") {
      const v = Vault.getVault();
      if (v && v.eventsById[id]) return v.eventsById[id];
    }
    if (Data.EVENTS_BY_ID[id]) return Data.EVENTS_BY_ID[id];
    const v = Vault.getVault();
    return v && v.eventsById[id] ? v.eventsById[id] : null;
  }

  // === Section Switching & Vault Gate ===
  function updateSectionTabsUI() {
    const unlocked = Vault.isUnlocked();
    tabWorldEl.classList.toggle("active", activeSection === "world");
    tabWorldEl.setAttribute("aria-selected", activeSection === "world" ? "true" : "false");

    tabAncestorsEl.classList.toggle("active", activeSection === "ancestors");
    tabAncestorsEl.setAttribute("aria-selected", activeSection === "ancestors" ? "true" : "false");
    tabAncestorsEl.classList.toggle("is-unlocked", unlocked);
  }

  function showVaultGate() {
    scorebarEl.classList.add("hidden");
    clueDockEl.classList.add("hidden");
    timelineScrollEl.classList.add("hidden");
    vaultGateEl.classList.remove("hidden");
    puzzleSubtitleEl.textContent = "Private Family Vault";
    vaultErrorEl.classList.add("hidden");
    updateSectionTabsUI();
  }

  function showGameWorkspace() {
    vaultGateEl.classList.add("hidden");
    scorebarEl.classList.remove("hidden");
    clueDockEl.classList.remove("hidden");
    timelineScrollEl.classList.remove("hidden");
    updateSectionTabsUI();
  }

  function switchSection(section) {
    if (section === activeSection && !(section === "ancestors" && !Vault.isUnlocked())) {
      return;
    }
    activeSection = section;
    closeModals();

    if (section === "ancestors") {
      if (!Vault.isUnlocked()) {
        showVaultGate();
        return;
      }
      const vault = Vault.getVault();
      showGameWorkspace();
      const target =
        lastAncestryPuzzle || Engine.createAncestryEditionPuzzle(vault, vault.editions[0].id);
      loadPuzzle(target);
      return;
    }

    showGameWorkspace();
    const target = lastWorldPuzzle || Engine.createDailyPuzzle(Engine.getLocalDateKey());
    loadPuzzle(target);
  }

  tabWorldEl.addEventListener("click", () => switchSection("world"));
  tabAncestorsEl.addEventListener("click", () => switchSection("ancestors"));

  // Vault Unlock Form Handlers
  vaultTogglePassBtn.addEventListener("click", () => {
    const showing = vaultPassInputEl.type === "text";
    vaultPassInputEl.type = showing ? "password" : "text";
    vaultTogglePassBtn.textContent = showing ? "Show" : "Hide";
  });

  vaultRememberBtn.addEventListener("click", () => {
    vaultRemember = !vaultRemember;
    vaultRememberBtn.setAttribute("aria-checked", vaultRemember ? "true" : "false");
  });

  vaultFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    vaultErrorEl.classList.add("hidden");
    const pass = vaultPassInputEl.value;
    vaultUnlockBtn.disabled = true;
    vaultUnlockBtn.textContent = "Decrypting…";

    try {
      const vault = await Vault.unlockWithPassphrase(pass, vaultRemember);
      vaultPassInputEl.value = "";
      vaultPassInputEl.type = "password";
      vaultTogglePassBtn.textContent = "Show";
      showGameWorkspace();
      const starter =
        lastAncestryPuzzle || Engine.createAncestryEditionPuzzle(vault, vault.editions[0].id);
      loadPuzzle(starter);
    } catch (err) {
      vaultErrorEl.textContent = err && err.message ? err.message : "Could not unlock vault.";
      vaultErrorEl.classList.remove("hidden");
    } finally {
      vaultUnlockBtn.disabled = false;
      vaultUnlockBtn.textContent = "Unlock Ancestors";
    }
  });

  function lockAncestorsVault() {
    Vault.lockVault();
    lastAncestryPuzzle = null;
    closeModals();
    if (activeSection === "ancestors") {
      showVaultGate();
    } else {
      updateSectionTabsUI();
    }
  }

  // === Session Initialization & Restore ===
  function createSessionFromPuzzle(puzzle, forceFresh = false) {
    const section = puzzle.section || "world";
    const completed = !forceFresh ? store.completed[puzzle.key] : null;
    const saved = !forceFresh ? store.inProgress[puzzle.key] : null;

    if (completed) {
      const timeline = completed.timeline
        .map((t) => ({
          event: lookupEventById(t.id, section),
          status: t.status,
          points: t.points,
          order: t.order
        }))
        .filter((t) => Boolean(t.event));

      if (timeline.length >= 1) {
        return {
          ...puzzle,
          timeline,
          currentIndex: puzzle.cards.length,
          score: completed.score,
          results: completed.results || [],
          startedAt: Date.now() - (completed.durationMs || 0),
          durationMs: completed.durationMs || 0,
          finished: true
        };
      }
    }

    if (saved && Array.isArray(saved.timelineIds) && saved.currentIndex < puzzle.cards.length) {
      const timeline = saved.timelineIds
        .map((t) => ({
          event: lookupEventById(t.id, section),
          status: t.status,
          points: t.points,
          order: t.order
        }))
        .filter((t) => Boolean(t.event));

      if (timeline.length >= 1) {
        return {
          ...puzzle,
          timeline,
          currentIndex: saved.currentIndex,
          score: saved.score || 0,
          results: saved.results || [],
          startedAt: saved.startedAt || Date.now(),
          durationMs: 0,
          finished: false
        };
      }
    }

    return {
      ...puzzle,
      timeline: [
        {
          event: puzzle.anchor,
          status: "anchor",
          points: 0,
          order: 0
        }
      ],
      currentIndex: 0,
      score: 0,
      results: [],
      startedAt: Date.now(),
      durationMs: 0,
      finished: false
    };
  }

  function persistInProgress() {
    if (!session || session.finished || session.mode === "shuffle") return;
    store.inProgress[session.key] = {
      currentIndex: session.currentIndex,
      score: session.score,
      results: session.results,
      startedAt: session.startedAt,
      timelineIds: session.timeline.map((item) => ({
        id: item.event.id,
        status: item.status,
        points: item.points,
        order: item.order
      }))
    };
    Engine.saveStore(store);
  }

  function loadPuzzle(puzzle, forceFresh = false) {
    activeSection = puzzle.section || "world";
    if (activeSection === "ancestors") {
      lastAncestryPuzzle = puzzle;
    } else {
      lastWorldPuzzle = puzzle;
    }
    showGameWorkspace();
    session = createSessionFromPuzzle(puzzle, forceFresh);
    stagedSlot = null;
    lastPlacedId = null;
    expandedCardIds = new Set();
    renderAll();
    timelineScrollEl.scrollTo({ top: 0, behavior: "auto" });
  }

  // === Gameplay Actions ===
  function currentCard() {
    if (!session || session.finished) return null;
    return session.cards[session.currentIndex] || null;
  }

  function currentPoints() {
    return Engine.POINTS_BY_STEP[session.currentIndex] || 5;
  }

  function describeSlotRange(slotIndex) {
    const tl = session.timeline;
    if (slotIndex === 0) {
      return `Before ${Engine.formatYear(tl[0].event.year)}`;
    }
    if (slotIndex === tl.length) {
      return `After ${Engine.formatYear(tl[tl.length - 1].event.year)}`;
    }
    const prevY = Engine.formatYear(tl[slotIndex - 1].event.year);
    const nextY = Engine.formatYear(tl[slotIndex].event.year);
    return `Between ${prevY} & ${nextY}`;
  }

  function stageSlot(slotIndex) {
    if (!currentCard()) return;
    stagedSlot = slotIndex;
    renderAll();
    const stagedEl = timelineTrackEl.querySelector(".staged-card");
    if (stagedEl) {
      stagedEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function cancelStage() {
    stagedSlot = null;
    renderAll();
  }

  function showFeedback(message, isCorrect) {
    if (feedbackTimer) clearTimeout(feedbackTimer);
    feedbackBannerEl.textContent = message;
    feedbackBannerEl.className = `feedback-banner ${
      isCorrect ? "feedback-banner--correct" : "feedback-banner--wrong"
    }`;
    feedbackTimer = setTimeout(() => {
      feedbackBannerEl.classList.add("hidden");
    }, 2700);
  }

  function commitPlacement(slotIndex) {
    const card = currentCard();
    if (!card) return;

    const ptsPossible = currentPoints();
    const correct = Engine.isSlotCorrect(session.timeline, slotIndex, card.year);
    const trueIndex = Engine.findCorrectSlot(session.timeline, card.year);
    const earned = correct ? ptsPossible : 0;

    session.timeline.splice(trueIndex, 0, {
      event: card,
      status: correct ? "correct" : "wrong",
      points: earned,
      order: session.currentIndex + 1
    });

    session.score += earned;
    session.results.push({
      eventId: card.id,
      year: card.year,
      correct,
      points: earned,
      possible: ptsPossible
    });
    session.currentIndex += 1;

    stagedSlot = null;
    lastPlacedId = card.id;

    if (store.settings.autoExpandNote) {
      expandedCardIds = new Set([card.id]);
    }

    if (correct) {
      showFeedback(`Correct! ${Engine.formatYear(card.year)} (+${earned} pts)`, true);
    } else {
      showFeedback(`Actually ${Engine.formatYear(card.year)}, moved into place`, false);
    }

    if (session.currentIndex >= session.cards.length) {
      session.finished = true;
      session.durationMs = Date.now() - session.startedAt;
      Engine.recordCompletedGame(store, session);
      renderAll();
      scrollCardIntoView(card.id);
      setTimeout(() => {
        openResultsModal();
      }, 900);
    } else {
      persistInProgress();
      renderAll();
      scrollCardIntoView(card.id);
    }
  }

  function scrollCardIntoView(eventId) {
    requestAnimationFrame(() => {
      const el = timelineTrackEl.querySelector(`[data-event-id="${eventId}"]`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  // === Rendering ===
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHeader() {
    if (session.section === "ancestors") {
      puzzleSubtitleEl.textContent =
        session.mode === "daily" ? `Ancestors · ${session.subtitle}` : `${session.title}`;
    } else {
      puzzleSubtitleEl.textContent =
        session.mode === "daily" ? `Daily · ${session.subtitle}` : `${session.title}`;
    }

    scoreValueEl.textContent = String(session.score);

    const pipsHtml = [];
    for (let i = 0; i < session.cards.length; i++) {
      let cls = "pip";
      if (i < session.results.length) {
        cls += session.results[i].correct ? " pip--correct" : " pip--wrong";
      } else if (i === session.currentIndex && !session.finished) {
        cls += " pip--active";
      }
      pipsHtml.push(`<div class="${cls}" role="listitem" aria-label="Card ${i + 1}"></div>`);
    }
    progressPipsEl.innerHTML = pipsHtml.join("");
  }

  function renderDock() {
    const card = currentCard();
    if (!card) {
      const rating = Engine.getRating(session.score);
      const correctCount = session.results.filter((r) => r.correct).length;
      clueDockInnerEl.innerHTML = `
        <div class="completed-dock">
          <div class="completed-dock-info">
            <div class="completed-dock-badge">${escapeHtml(rating.badge)} · ${correctCount}/${session.cards.length} CORRECT</div>
            <div class="completed-dock-score">${session.score}/${Engine.MAX_SCORE} · ${escapeHtml(rating.title)}</div>
          </div>
          <div class="completed-dock-actions">
            <button type="button" class="btn btn-primary btn-sm" id="dock-share-btn">Results</button>
            <button type="button" class="btn btn-secondary btn-sm" id="dock-next-btn">Play More</button>
          </div>
        </div>
      `;
      $("dock-share-btn").addEventListener("click", openResultsModal);
      $("dock-next-btn").addEventListener("click", () => openEditionsModal("editions"));
      return;
    }

    const stepNum = session.currentIndex + 1;
    const pts = currentPoints();
    const hintText =
      stagedSlot !== null
        ? `Previewing: ${describeSlotRange(stagedSlot)}`
        : "Tap any slot below or drag this card onto the timeline";

    clueDockInnerEl.innerHTML = `
      <div class="active-card" id="active-card" aria-label="Active clue card">
        <div class="active-card-meta">
          <div class="meta-left">
            <span class="step-pill">Card ${stepNum} of ${session.cards.length}</span>
            <span class="points-pill">+${pts} pts</span>
            <span class="category-tag">${escapeHtml(card.category)}</span>
          </div>
          <span class="drag-grip" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
              <circle cx="5" cy="4" r="1.2"/><circle cx="11" cy="4" r="1.2"/>
              <circle cx="5" cy="8" r="1.2"/><circle cx="11" cy="8" r="1.2"/>
              <circle cx="5" cy="12" r="1.2"/><circle cx="11" cy="12" r="1.2"/>
            </svg>
            Drag
          </span>
        </div>
        <div class="active-card-body">
          <div class="card-vignette">${Icons.getIconSvg(card.icon)}</div>
          <div class="active-card-copy">
            <h2 class="active-card-title">${escapeHtml(card.title)}</h2>
            <p class="active-card-clue">${escapeHtml(card.clue)}</p>
          </div>
        </div>
        <p class="dock-hint">
          <span>${escapeHtml(hintText)}</span>
        </p>
      </div>
    `;

    attachDragHandlers($("active-card"));
  }

  function renderDropSlotHtml(slotIndex) {
    if (session.finished) return "";
    const rangeLabel = describeSlotRange(slotIndex);

    if (stagedSlot === slotIndex) {
      const card = currentCard();
      const pts = currentPoints();
      return `
        <div class="drop-slot is-staged" data-slot="${slotIndex}">
          <div class="staged-card">
            <div class="staged-range">${escapeHtml(rangeLabel)}</div>
            <div class="staged-title">${escapeHtml(card.title)}</div>
            <div class="staged-actions">
              <button type="button" class="staged-confirm-btn" data-confirm-slot="${slotIndex}">
                Place Card (+${pts} pts)
              </button>
              <button type="button" class="staged-cancel-btn" data-cancel-stage>Cancel</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="drop-slot" data-slot="${slotIndex}">
        <button type="button" class="drop-slot-btn" data-stage-slot="${slotIndex}">
          <span>+</span>
          <span>${escapeHtml(rangeLabel)}</span>
        </button>
      </div>
    `;
  }

  function renderTimelineCardHtml(item) {
    const ev = item.event;
    const isExpanded = expandedCardIds.has(ev.id);
    const isJustPlaced = lastPlacedId === ev.id;
    let statusText = "Starter";
    if (item.status === "correct") statusText = `✓ Correct · +${item.points} pts`;
    else if (item.status === "wrong") statusText = "✕ Placed here";

    return `
      <article
        class="timeline-card timeline-card--${item.status} ${isExpanded ? "is-expanded" : ""} ${isJustPlaced ? "just-placed" : ""}"
        data-event-id="${escapeHtml(ev.id)}"
        tabindex="0"
        role="button"
        aria-expanded="${isExpanded ? "true" : "false"}"
      >
        <div class="tl-header">
          <div class="tl-header-left">
            <span class="year-badge">${escapeHtml(Engine.formatYear(ev.year))}</span>
            <span class="status-label">${escapeHtml(statusText)}</span>
          </div>
          <svg class="tl-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
        <div class="tl-body">
          <div class="tl-vignette">${Icons.getIconSvg(ev.icon)}</div>
          <div class="tl-copy">
            <h3 class="tl-title">${escapeHtml(ev.title)}</h3>
            <p class="tl-clue">${escapeHtml(ev.clue)}</p>
          </div>
        </div>
        <div class="tl-note">
          <strong>Note:</strong> ${escapeHtml(ev.note)}
        </div>
      </article>
    `;
  }

  function renderTimeline() {
    const parts = [];
    parts.push(renderDropSlotHtml(0));
    session.timeline.forEach((item, idx) => {
      parts.push(renderTimelineCardHtml(item));
      parts.push(renderDropSlotHtml(idx + 1));
    });
    timelineTrackEl.innerHTML = parts.join("");
  }

  function renderAll() {
    renderHeader();
    renderDock();
    renderTimeline();
  }

  // === Timeline Event Delegation ===
  timelineTrackEl.addEventListener("click", (e) => {
    const confirmBtn = e.target.closest("[data-confirm-slot]");
    if (confirmBtn) {
      commitPlacement(Number(confirmBtn.dataset.confirmSlot));
      return;
    }

    const cancelBtn = e.target.closest("[data-cancel-stage]");
    if (cancelBtn) {
      cancelStage();
      return;
    }

    const stageBtn = e.target.closest("[data-stage-slot]");
    if (stageBtn) {
      stageSlot(Number(stageBtn.dataset.stageSlot));
      return;
    }

    const cardEl = e.target.closest(".timeline-card");
    if (cardEl) {
      const id = cardEl.dataset.eventId;
      if (expandedCardIds.has(id)) {
        expandedCardIds.delete(id);
      } else {
        expandedCardIds.add(id);
      }
      cardEl.classList.toggle("is-expanded");
      cardEl.setAttribute("aria-expanded", expandedCardIds.has(id) ? "true" : "false");
    }
  });

  timelineTrackEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const cardEl = e.target.closest(".timeline-card");
    if (cardEl) {
      e.preventDefault();
      cardEl.click();
    }
  });

  // === Touch & Pointer Drag-and-Drop ===
  function attachDragHandlers(cardEl) {
    if (!cardEl) return;

    cardEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || session.finished) return;
      const card = currentCard();
      if (!card) return;

      cardEl.setPointerCapture(e.pointerId);
      dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        hoveredSlot: null,
        scrollRaf: null,
        lastClientY: e.clientY,
        cardEl,
        card
      };
    });

    cardEl.addEventListener("pointermove", (e) => {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      dragState.lastClientY = e.clientY;

      if (!dragState.active && Math.hypot(dx, dy) > 10) {
        dragState.active = true;
        dragState.cardEl.classList.add("is-dragging");
        dragGhostEl.innerHTML = `
          <div class="drag-ghost-title">${escapeHtml(dragState.card.title)}</div>
          <div class="drag-ghost-sub">${escapeHtml(dragState.card.clue)}</div>
        `;
        dragGhostEl.classList.remove("hidden");
        startAutoScrollLoop();
      }

      if (dragState.active) {
        e.preventDefault();
        const ghostW = dragGhostEl.offsetWidth || 320;
        const ghostH = dragGhostEl.offsetHeight || 64;
        const x = Math.max(12, Math.min(window.innerWidth - ghostW - 12, e.clientX - ghostW / 2));
        const y = Math.max(12, Math.min(window.innerHeight - ghostH - 12, e.clientY - ghostH / 2));
        dragGhostEl.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.02)`;
        updateHoveredSlot(e.clientY);
      }
    });

    function finishDrag(e) {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      const wasActive = dragState.active;
      const targetSlot = dragState.hoveredSlot;
      cleanupDrag();

      if (wasActive && targetSlot !== null) {
        stageSlot(targetSlot);
      }
    }

    cardEl.addEventListener("pointerup", finishDrag);
    cardEl.addEventListener("pointercancel", () => cleanupDrag());
  }

  function updateHoveredSlot(clientY) {
    const slots = timelineTrackEl.querySelectorAll(".drop-slot");
    let closestSlot = null;
    let minDist = Infinity;

    slots.forEach((slotEl) => {
      slotEl.classList.remove("is-drag-over");
      const rect = slotEl.getBoundingClientRect();
      const center = (rect.top + rect.bottom) / 2;
      const dist = Math.abs(clientY - center);
      if (dist < minDist) {
        minDist = dist;
        closestSlot = slotEl;
      }
    });

    const scrollRect = timelineScrollEl.getBoundingClientRect();
    if (closestSlot && clientY >= scrollRect.top - 24 && minDist < 150) {
      closestSlot.classList.add("is-drag-over");
      dragState.hoveredSlot = Number(closestSlot.dataset.slot);
    } else {
      dragState.hoveredSlot = null;
    }
  }

  function startAutoScrollLoop() {
    function tick() {
      if (!dragState || !dragState.active) return;
      const rect = timelineScrollEl.getBoundingClientRect();
      const edge = 76;
      const y = dragState.lastClientY;

      if (y < rect.top + edge && y > rect.top - 40) {
        const strength = Math.max(0.2, 1 - (y - rect.top) / edge);
        timelineScrollEl.scrollTop -= Math.round(10 * strength);
        updateHoveredSlot(y);
      } else if (y > rect.bottom - edge) {
        const strength = Math.max(0.2, 1 - (rect.bottom - y) / edge);
        timelineScrollEl.scrollTop += Math.round(10 * strength);
        updateHoveredSlot(y);
      }

      dragState.scrollRaf = requestAnimationFrame(tick);
    }
    dragState.scrollRaf = requestAnimationFrame(tick);
  }

  function cleanupDrag() {
    if (!dragState) return;
    if (dragState.scrollRaf) cancelAnimationFrame(dragState.scrollRaf);
    if (dragState.cardEl) dragState.cardEl.classList.remove("is-dragging");
    timelineTrackEl.querySelectorAll(".drop-slot.is-drag-over").forEach((el) => {
      el.classList.remove("is-drag-over");
    });
    dragGhostEl.classList.add("hidden");
    dragState = null;
  }

  // === Modals ===
  function openModal(modalEl) {
    closeModals();
    activeModal = modalEl;
    modalBackdropEl.classList.remove("hidden");
    modalEl.classList.remove("hidden");
  }

  function closeModals() {
    [modalResultsEl, modalEditionsEl, modalStatsEl, modalHelpEl].forEach((m) =>
      m.classList.add("hidden")
    );
    modalBackdropEl.classList.add("hidden");
    activeModal = null;
  }

  modalBackdropEl.addEventListener("click", closeModals);
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModals);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModal) closeModals();
  });

  // === Results Modal ===
  function openResultsModal() {
    const rating = Engine.getRating(session.score);
    const correctCount = session.results.filter((r) => r.correct).length;
    const durationStr = Engine.formatDuration(session.durationMs || 0);
    const isAncestors = session.section === "ancestors";

    const tilesHtml = session.results
      .map(
        (r, i) => `
          <div class="res-tile ${r.correct ? "res-tile--correct" : "res-tile--wrong"}" title="Card ${i + 1}: ${Engine.formatYear(r.year)}">
            ${r.correct ? `+${r.points}` : "×"}
          </div>
        `
      )
      .join("");

    const resultsBody = $("results-body");
    resultsBody.innerHTML = `
      <div class="results-hero">
        <div class="results-kicker">${escapeHtml(rating.badge)}</div>
        <h3 class="results-rank">${escapeHtml(rating.title)}</h3>
        <div class="results-big-score">${session.score} <span>/ ${Engine.MAX_SCORE}</span></div>
        <p class="results-meta">
          ${correctCount} of ${session.results.length} events placed correctly · ${durationStr}
        </p>
        <div class="results-grid">${tilesHtml}</div>
      </div>
      <div class="results-actions">
        <button type="button" class="btn btn-primary btn-full" id="btn-share-result">
          Share Results
        </button>
        <div class="results-secondary-row">
          <button type="button" class="btn btn-secondary" id="btn-review-timeline">Review Timeline</button>
          <button type="button" class="btn btn-secondary" id="btn-play-shuffle">Quick Shuffle</button>
        </div>
        <button type="button" class="btn btn-secondary btn-full" id="btn-browse-editions">
          ${isAncestors ? "Browse Ancestor Editions" : "Browse Curated Editions"}
        </button>
      </div>
    `;

    $("btn-share-result").addEventListener("click", async () => {
      const shareUrl = window.location.href.split("#")[0];
      const text = Engine.buildShareText(session, shareUrl);
      const btn = $("btn-share-result");

      if (navigator.share) {
        try {
          await navigator.share({ title: "Flashback History Quiz", text });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied to Clipboard!";
        setTimeout(() => {
          btn.textContent = "Share Results";
        }, 2000);
      } catch (_) {
        window.prompt("Copy your Flashback result:", text);
      }
    });

    $("btn-review-timeline").addEventListener("click", closeModals);
    $("btn-play-shuffle").addEventListener("click", () => {
      closeModals();
      if (isAncestors && Vault.isUnlocked()) {
        loadPuzzle(Engine.createAncestryShufflePuzzle(Vault.getVault(), store.recentEventIds), true);
      } else {
        loadPuzzle(Engine.createShufflePuzzle(store.recentEventIds), true);
      }
    });
    $("btn-browse-editions").addEventListener("click", () => openEditionsModal("editions"));

    openModal(modalResultsEl);
  }

  // === Editions & Daily Archive Modal ===
  function openEditionsModal(tab = editionsTab) {
    if (activeSection === "ancestors" && !Vault.isUnlocked()) {
      showVaultGate();
      return;
    }

    editionsTab = tab;
    const isAncestors = activeSection === "ancestors";
    $("editions-heading").textContent = isAncestors ? "Ancestors Editions" : "Editions & Archive";

    document.querySelectorAll("#editions-tabs .modal-tab").forEach((btn) => {
      const isSelected = btn.dataset.tab === editionsTab;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
      if (btn.dataset.tab === "editions") {
        btn.textContent = isAncestors ? "Family Editions" : "Curated Editions";
      } else {
        btn.textContent = isAncestors ? "Ancestors Daily" : "Daily Archive";
      }
    });

    const body = $("editions-body");

    if (isAncestors) {
      const vault = Vault.getVault();
      if (editionsTab === "editions") {
        const itemsHtml = vault.editions
          .map((ed) => {
            const key = `anc-edition:${ed.id}`;
            const done = store.completed[key];
            const isCurrent = session && session.key === key;
            return `
              <button type="button" class="edition-item ${isCurrent ? "is-current" : ""}" data-anc-edition="${escapeHtml(ed.id)}">
                <div>
                  <div class="edition-tag">${escapeHtml(ed.tag)}</div>
                  <div class="edition-title">${escapeHtml(ed.title)}</div>
                  <div class="edition-sub">${escapeHtml(ed.subtitle)}</div>
                </div>
                <div class="edition-status">
                  ${
                    done
                      ? `<span class="edition-score-pill">${done.score}/28</span>`
                      : `<span class="edition-play-pill">${isCurrent ? "Playing" : "Play"}</span>`
                  }
                </div>
              </button>
            `;
          })
          .join("");

        body.innerHTML = `
          <div class="shuffle-banner">
            <div>
              <h3>Ancestors Shuffle</h3>
              <p>Fresh 8-card family quiz from ${vault.events.length} verified ancestor milestones.</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-modal-anc-shuffle">Shuffle</button>
          </div>
          <div class="edition-list">${itemsHtml}</div>
          <div class="vault-lock-footer">
            <span>Unlocked locally on this device</span>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-modal-lock-vault">Lock Vault</button>
          </div>
        `;

        $("btn-modal-anc-shuffle").addEventListener("click", () => {
          closeModals();
          loadPuzzle(Engine.createAncestryShufflePuzzle(vault, store.recentEventIds), true);
        });
        $("btn-modal-lock-vault").addEventListener("click", lockAncestorsVault);

        body.querySelectorAll("[data-anc-edition]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.ancEdition;
            closeModals();
            loadPuzzle(Engine.createAncestryEditionPuzzle(vault, id));
          });
        });
      } else {
        const todayKey = Engine.getLocalDateKey();
        const days = [];
        for (let offset = 0; offset < 14; offset++) {
          days.push(Engine.shiftDateKey(todayKey, -offset));
        }

        const itemsHtml = days
          .map((dateKey, idx) => {
            const key = `anc-daily:${dateKey}`;
            const done = store.completed[key];
            const inProg = store.inProgress[key];
            const isCurrent = session && session.key === key;
            const label = idx === 0 ? "Today's Family Daily" : idx === 1 ? "Yesterday" : "Ancestors Archive";
            return `
              <button type="button" class="edition-item ${isCurrent ? "is-current" : ""}" data-anc-daily="${dateKey}">
                <div>
                  <div class="edition-tag">${label}</div>
                  <div class="edition-title">${escapeHtml(Engine.formatDateDisplay(dateKey))}</div>
                  <div class="edition-sub">${done ? `${done.correctCount}/8 correct` : inProg ? `In progress (${inProg.currentIndex}/8)` : "8 ancestral life events"}</div>
                </div>
                <div class="edition-status">
                  ${
                    done
                      ? `<span class="edition-score-pill">${done.score}/28</span>`
                      : `<span class="edition-play-pill">${isCurrent ? "Playing" : "Play"}</span>`
                  }
                </div>
              </button>
            `;
          })
          .join("");

        body.innerHTML = `<div class="edition-list">${itemsHtml}</div>`;
        body.querySelectorAll("[data-anc-daily]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const dateKey = btn.dataset.ancDaily;
            closeModals();
            loadPuzzle(Engine.createAncestryDailyPuzzle(vault, dateKey));
          });
        });
      }

      openModal(modalEditionsEl);
      return;
    }

    // World History Editions & Daily Archive
    if (editionsTab === "editions") {
      const itemsHtml = Data.EDITIONS.map((ed) => {
        const key = `edition:${ed.id}`;
        const done = store.completed[key];
        const isCurrent = session && session.key === key;
        return `
          <button type="button" class="edition-item ${isCurrent ? "is-current" : ""}" data-edition-id="${escapeHtml(ed.id)}">
            <div>
              <div class="edition-tag">${escapeHtml(ed.tag)}</div>
              <div class="edition-title">${escapeHtml(ed.title)}</div>
              <div class="edition-sub">${escapeHtml(ed.subtitle)}</div>
            </div>
            <div class="edition-status">
              ${
                done
                  ? `<span class="edition-score-pill">${done.score}/28</span>`
                  : `<span class="edition-play-pill">${isCurrent ? "Playing" : "Play"}</span>`
              }
            </div>
          </button>
        `;
      }).join("");

      body.innerHTML = `
        <div class="shuffle-banner">
          <div>
            <h3>Quick Shuffle</h3>
            <p>Generate a fresh balanced 8-card quiz from ${Data.EVENTS.length} verified events.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-modal-shuffle">Shuffle</button>
        </div>
        <div class="edition-list">${itemsHtml}</div>
      `;

      $("btn-modal-shuffle").addEventListener("click", () => {
        closeModals();
        loadPuzzle(Engine.createShufflePuzzle(store.recentEventIds), true);
      });

      body.querySelectorAll("[data-edition-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.editionId;
          closeModals();
          loadPuzzle(Engine.createEditionPuzzle(id));
        });
      });
    } else {
      const todayKey = Engine.getLocalDateKey();
      const days = [];
      for (let offset = 0; offset < 14; offset++) {
        days.push(Engine.shiftDateKey(todayKey, -offset));
      }

      const itemsHtml = days
        .map((dateKey, idx) => {
          const key = `daily:${dateKey}`;
          const done = store.completed[key];
          const inProg = store.inProgress[key];
          const isCurrent = session && session.key === key;
          const label = idx === 0 ? "Today's Daily" : idx === 1 ? "Yesterday" : "Daily Archive";
          return `
            <button type="button" class="edition-item ${isCurrent ? "is-current" : ""}" data-daily-key="${dateKey}">
              <div>
                <div class="edition-tag">${label}</div>
                <div class="edition-title">${escapeHtml(Engine.formatDateDisplay(dateKey))}</div>
                <div class="edition-sub">${done ? `${done.correctCount}/8 correct` : inProg ? `In progress (${inProg.currentIndex}/8)` : "8 historical events"}</div>
              </div>
              <div class="edition-status">
                ${
                  done
                    ? `<span class="edition-score-pill">${done.score}/28</span>`
                    : `<span class="edition-play-pill">${isCurrent ? "Playing" : "Play"}</span>`
                }
              </div>
            </button>
          `;
        })
        .join("");

      body.innerHTML = `<div class="edition-list">${itemsHtml}</div>`;

      body.querySelectorAll("[data-daily-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dateKey = btn.dataset.dailyKey;
          closeModals();
          loadPuzzle(Engine.createDailyPuzzle(dateKey));
        });
      });
    }

    openModal(modalEditionsEl);
  }

  document.querySelectorAll("#editions-tabs .modal-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => openEditionsModal(tabBtn.dataset.tab));
  });

  // === Stats Modal ===
  function openStatsModal() {
    const s = store.stats;
    const avg = s.gamesPlayed ? (s.totalScore / s.gamesPlayed).toFixed(1) : "—";
    const dist = s.distribution;
    const maxBucket = Math.max(1, dist.perfect, dist.great, dist.good, dist.fair, dist.low);

    const rows = [
      { label: "28 (Max)", count: dist.perfect, perfect: true },
      { label: "23 – 27", count: dist.great },
      { label: "17 – 22", count: dist.good },
      { label: "10 – 16", count: dist.fair },
      { label: "0 – 9", count: dist.low }
    ];

    const distHtml = rows
      .map((r) => {
        const pct = Math.round((r.count / maxBucket) * 100);
        return `
          <div class="dist-row">
            <span>${r.label}</span>
            <div class="dist-bar-wrap">
              <div class="dist-bar ${r.perfect ? "dist-bar--perfect" : ""}" style="width: ${r.count ? Math.max(8, pct) : 0}%"></div>
            </div>
            <span class="dist-count">${r.count}</span>
          </div>
        `;
      })
      .join("");

    const replayBtnHtml =
      session && session.finished
        ? `<button type="button" class="btn btn-secondary btn-full" id="btn-replay-current" style="margin-top: 12px;">Replay Current Puzzle</button>`
        : "";

    const lockVaultHtml = Vault.isUnlocked()
      ? `<button type="button" class="btn btn-secondary btn-full" id="btn-stats-lock-vault" style="margin-top: 10px;">Lock Ancestors Vault on This Device</button>`
      : "";

    $("stats-body").innerHTML = `
      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-val">${s.gamesPlayed}</div>
          <div class="stat-lbl">Played</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${avg}</div>
          <div class="stat-lbl">Avg / 28</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${s.perfectGames}</div>
          <div class="stat-lbl">Perfect</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${s.currentDailyStreak}</div>
          <div class="stat-lbl">Streak</div>
        </div>
      </div>

      <h3 class="dist-section-title">Score Distribution</h3>
      <div class="dist-rows">${distHtml}</div>

      <div class="settings-row">
        <span>Auto-open historical note after placing</span>
        <button type="button" class="toggle-switch" id="toggle-auto-note" role="switch" aria-checked="${store.settings.autoExpandNote ? "true" : "false"}" aria-label="Auto-open historical note"></button>
      </div>
      ${replayBtnHtml}
      ${lockVaultHtml}
    `;

    $("toggle-auto-note").addEventListener("click", (e) => {
      store.settings.autoExpandNote = !store.settings.autoExpandNote;
      Engine.saveStore(store);
      e.currentTarget.setAttribute("aria-checked", store.settings.autoExpandNote ? "true" : "false");
    });

    const replayBtn = $("btn-replay-current");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        closeModals();
        if (session.section === "ancestors" && Vault.isUnlocked()) {
          const v = Vault.getVault();
          if (session.mode === "daily") {
            loadPuzzle(Engine.createAncestryDailyPuzzle(v, session.dateKey), true);
          } else if (session.mode === "edition") {
            loadPuzzle(Engine.createAncestryEditionPuzzle(v, session.editionId), true);
          } else {
            loadPuzzle(Engine.createAncestryShufflePuzzle(v, store.recentEventIds), true);
          }
          return;
        }
        if (session.mode === "daily") {
          loadPuzzle(Engine.createDailyPuzzle(session.dateKey), true);
        } else if (session.mode === "edition") {
          loadPuzzle(Engine.createEditionPuzzle(session.editionId), true);
        } else {
          loadPuzzle(Engine.createShufflePuzzle(store.recentEventIds), true);
        }
      });
    }

    const statsLockBtn = $("btn-stats-lock-vault");
    if (statsLockBtn) {
      statsLockBtn.addEventListener("click", lockAncestorsVault);
    }

    openModal(modalStatsEl);
  }

  // === Topbar Buttons ===
  $("btn-editions").addEventListener("click", () => openEditionsModal(editionsTab));
  $("btn-stats").addEventListener("click", openStatsModal);
  $("btn-help").addEventListener("click", () => openModal(modalHelpEl));
  $("btn-theme").addEventListener("click", toggleTheme);

  // === iOS Safari Add-to-Home-Screen Helper ===
  function maybeShowInstallBanner() {
    if (store.installBannerDismissed) return;
    const ua = navigator.userAgent || "";
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isStandalone =
      window.navigator.standalone === true ||
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
    if (isIOS && !isStandalone) {
      installBannerEl.classList.remove("hidden");
    }
  }

  $("btn-dismiss-install").addEventListener("click", () => {
    installBannerEl.classList.add("hidden");
    store.installBannerDismissed = true;
    Engine.saveStore(store);
  });

  // === Service Worker Registration ===
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // === Boot ===
  applyTheme(store.theme);
  updateSectionTabsUI();
  maybeShowInstallBanner();
  const todayPuzzle = Engine.createDailyPuzzle(Engine.getLocalDateKey());
  loadPuzzle(todayPuzzle);
})();
