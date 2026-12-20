// Flashback — Core Game Engine, Seeded Daily Generator, Scoring & Persistence

(function (global) {
  const POINTS_BY_STEP = [2, 2, 3, 3, 4, 4, 5, 5]; // Sum = 28 (matches NYT Flashback)
  const MAX_SCORE = 28;
  const STORAGE_KEY = "flashback.pwa.v1";

  function formatYear(year) {
    if (year < 0) return `${Math.abs(year)} BCE`;
    if (year < 500) return `${year} CE`;
    return String(year);
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.round(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function shiftDateKey(dateKey, deltaDays) {
    const [y, m, d] = dateKey.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + deltaDays);
    return getLocalDateKey(dt);
  }

  function formatDateDisplay(dateKey) {
    const [y, m, d] = dateKey.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  // Deterministic Mulberry32 PRNG + FNV-1a string hash
  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedStr) {
    let a = hashString(seedStr) || 1;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRng(items, rng) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Order the 8 clue cards so early placements have wider chronological distance from the placed set,
  // and later placements tighten naturally—mirroring NYT Flashback's escalating point scale.
  function orderCardsByDifficulty(anchor, cards, rng) {
    const remaining = shuffleWithRng(cards, rng);
    const placedYears = [anchor.year];
    const ordered = [];

    for (let step = 0; step < cards.length; step++) {
      // Steps 0-2 prefer larger minimum distance; steps 5-7 prefer tighter intervals
      const preferWide = step < 3;
      const preferTight = step >= 5;

      let bestIdx = 0;
      let bestScore = -Infinity;

      for (let i = 0; i < remaining.length; i++) {
        const y = remaining[i].year;
        let minDist = Infinity;
        for (const py of placedYears) {
          minDist = Math.min(minDist, Math.abs(y - py));
        }
        // Log-scale distance so BCE/ancient gaps don't dominate completely
        const logDist = Math.log10(minDist + 1);
        const jitter = rng() * 0.45;
        let score;
        if (preferWide) {
          score = logDist + jitter;
        } else if (preferTight) {
          score = -logDist + jitter;
        } else {
          score = jitter;
        }
        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }

      const [chosen] = remaining.splice(bestIdx, 1);
      ordered.push(chosen);
      placedYears.push(chosen.year);
    }

    return ordered;
  }

  // Select 1 anchor + 8 events with unique years and balanced historical era representation
  function buildBalancedPuzzle(events, seedStr, excludeIds = new Set()) {
    const rng = createRng(seedStr);
    const eligible = events.filter((e) => !excludeIds.has(e.id));
    const pool = eligible.length >= 25 ? eligible : events;

    // Group into era buckets for rich chronological span
    const buckets = [
      pool.filter((e) => e.year < 500),                     // Ancient / Classical
      pool.filter((e) => e.year >= 500 && e.year < 1500),   // Medieval
      pool.filter((e) => e.year >= 1500 && e.year < 1800),  // Early Modern
      pool.filter((e) => e.year >= 1800 && e.year < 1900),  // 19th Century
      pool.filter((e) => e.year >= 1900 && e.year < 1955),  // Early 20th
      pool.filter((e) => e.year >= 1955 && e.year < 1995),  // Late 20th
      pool.filter((e) => e.year >= 1995)                    // Contemporary
    ].map((b) => shuffleWithRng(b, rng));

    const picked = [];
    const usedYears = new Set();

    function tryPick(event) {
      if (!event || usedYears.has(event.year)) return false;
      usedYears.add(event.year);
      picked.push(event);
      return true;
    }

    // Pick 1 from each bucket first (up to 7 eras)
    for (const bucket of buckets) {
      for (const ev of bucket) {
        if (tryPick(ev)) break;
      }
    }

    // Fill remaining to 9 total from full shuffled pool
    const rest = shuffleWithRng(pool, rng);
    for (const ev of rest) {
      if (picked.length >= 9) break;
      tryPick(ev);
    }

    // Pick an anchor near the middle of the picked set so early choices go both before & after
    const sorted = picked.slice().sort((a, b) => a.year - b.year);
    const anchorIndex = 3 + Math.floor(rng() * 3); // index 3, 4, or 5
    const anchor = sorted[anchorIndex];
    const clueCards = sorted.filter((e) => e.id !== anchor.id);
    const orderedCards = orderCardsByDifficulty(anchor, clueCards, rng);

    return { anchor, cards: orderedCards };
  }

  function buildBalancedAncestryPuzzle(events, seedStr, excludeIds = new Set()) {
    const rng = createRng(seedStr);
    const eligible = events.filter((e) => !excludeIds.has(e.id));
    const pool = eligible.length >= 20 ? eligible : events;

    // Group into historical ancestor eras (1670s-2020s)
    const buckets = [
      pool.filter((e) => e.year < 1800),
      pool.filter((e) => e.year >= 1800 && e.year < 1850),
      pool.filter((e) => e.year >= 1850 && e.year < 1885),
      pool.filter((e) => e.year >= 1885 && e.year < 1915),
      pool.filter((e) => e.year >= 1915 && e.year < 1945),
      pool.filter((e) => e.year >= 1945 && e.year < 1975),
      pool.filter((e) => e.year >= 1975)
    ].map((b) => shuffleWithRng(b, rng));

    const picked = [];
    const usedYears = new Set();

    function tryPick(ev) {
      if (!ev || usedYears.has(ev.year)) return false;
      usedYears.add(ev.year);
      picked.push(ev);
      return true;
    }

    for (const bucket of buckets) {
      for (const ev of bucket) {
        if (tryPick(ev)) break;
      }
    }

    const rest = shuffleWithRng(pool, rng);
    for (const ev of rest) {
      if (picked.length >= 9) break;
      tryPick(ev);
    }

    const sorted = picked.slice().sort((a, b) => a.year - b.year);
    const anchorIndex = 3 + Math.floor(rng() * 3);
    const anchor = sorted[anchorIndex];
    const clueCards = sorted.filter((e) => e.id !== anchor.id);
    const orderedCards = orderCardsByDifficulty(anchor, clueCards, rng);
    return { anchor, cards: orderedCards };
  }

  function createAncestryDailyPuzzle(vault, dateKey) {
    const { anchor, cards } = buildBalancedAncestryPuzzle(vault.events, `ancestry-daily-v1:${dateKey}`);
    return {
      key: `anc-daily:${dateKey}`,
      section: "ancestors",
      mode: "daily",
      dateKey,
      title: "Ancestors Daily",
      subtitle: formatDateDisplay(dateKey),
      anchor,
      cards
    };
  }

  function createAncestryEditionPuzzle(vault, editionId) {
    const ed = vault.editions.find((e) => e.id === editionId) || vault.editions[0];
    const anchor = vault.eventsById[ed.anchorId];
    const rawCards = ed.eventIds.map((id) => vault.eventsById[id]).filter(Boolean);
    const rng = createRng(`anc-edition-order-v1:${ed.id}`);
    const cards = orderCardsByDifficulty(anchor, rawCards, rng);
    return {
      key: `anc-edition:${ed.id}`,
      section: "ancestors",
      mode: "edition",
      editionId: ed.id,
      title: ed.title,
      subtitle: ed.tag,
      anchor,
      cards
    };
  }

  function createAncestryShufflePuzzle(vault, recentIds = []) {
    const seed = `anc-shuffle:${Date.now()}:${Math.random()}`;
    const { anchor, cards } = buildBalancedAncestryPuzzle(vault.events, seed, new Set(recentIds));
    return {
      key: `anc-shuffle:${Date.now()}`,
      section: "ancestors",
      mode: "shuffle",
      title: "Ancestors Shuffle",
      subtitle: "Fresh Family Deck",
      anchor,
      cards
    };
  }

  function createDailyPuzzle(dateKey) {
    const { EVENTS } = global.FlashbackData;
    const { anchor, cards } = buildBalancedPuzzle(EVENTS, `daily-v1:${dateKey}`);
    return {
      key: `daily:${dateKey}`,
      section: "world",
      mode: "daily",
      dateKey,
      title: `Daily Flashback`,
      subtitle: formatDateDisplay(dateKey),
      anchor,
      cards
    };
  }

  function createEditionPuzzle(editionId) {
    const { EDITIONS, EVENTS_BY_ID } = global.FlashbackData;
    const ed = EDITIONS.find((e) => e.id === editionId) || EDITIONS[0];
    const anchor = EVENTS_BY_ID[ed.anchorId];
    const rawCards = ed.eventIds.map((id) => EVENTS_BY_ID[id]).filter(Boolean);
    const rng = createRng(`edition-order-v1:${ed.id}`);
    const cards = orderCardsByDifficulty(anchor, rawCards, rng);
    return {
      key: `edition:${ed.id}`,
      section: "world",
      mode: "edition",
      editionId: ed.id,
      title: ed.title,
      subtitle: ed.tag,
      anchor,
      cards
    };
  }

  function createShufflePuzzle(recentIds = []) {
    const { EVENTS } = global.FlashbackData;
    const seed = `shuffle:${Date.now()}:${Math.random()}`;
    const { anchor, cards } = buildBalancedPuzzle(EVENTS, seed, new Set(recentIds));
    return {
      key: `shuffle:${Date.now()}`,
      section: "world",
      mode: "shuffle",
      title: "Quick Shuffle",
      subtitle: "Fresh Random Deck",
      anchor,
      cards
    };
  }

  // Returns exact insertion index where event.year belongs in a sorted timeline array
  function findCorrectSlot(timeline, eventYear) {
    let idx = 0;
    while (idx < timeline.length && timeline[idx].event.year < eventYear) {
      idx++;
    }
    return idx;
  }

  // Check if placing eventYear at slotIndex maintains strict chronological order
  function isSlotCorrect(timeline, slotIndex, eventYear) {
    const prevYear = slotIndex > 0 ? timeline[slotIndex - 1].event.year : -Infinity;
    const nextYear = slotIndex < timeline.length ? timeline[slotIndex].event.year : Infinity;
    return eventYear >= prevYear && eventYear <= nextYear;
  }

  function getRating(score) {
    if (score === MAX_SCORE) return { title: "Historian Laureate", badge: "PERFECT!" };
    if (score >= 23) return { title: "Master Archivist", badge: "BRILLIANT" };
    if (score >= 17) return { title: "Sharp Chronicler", badge: "GREAT JOB" };
    if (score >= 10) return { title: "Time Traveler", badge: "SOLID RUN" };
    return { title: "History Apprentice", badge: "KEEP GOING" };
  }

  function buildShareText(session, url) {
    const squares = session.results.map((r) => (r.correct ? "🟩" : "🟥")).join("");
    const correctCount = session.results.filter((r) => r.correct).length;
    const isAncestors = session.section === "ancestors";
    const label = isAncestors
      ? (session.mode === "daily"
          ? `Flashback · Family History (${formatDateDisplay(session.dateKey)})`
          : `Flashback · Family History Edition`)
      : (session.mode === "daily"
          ? `Flashback · ${formatDateDisplay(session.dateKey)}`
          : `Flashback · ${session.title}`);
    const rating = session.score === MAX_SCORE ? " (Perfect!)" : "";
    const lines = [
      label,
      `${session.score}/${MAX_SCORE} pts · ${correctCount}/${session.results.length} correct${rating}`,
      squares
    ];
    if (url && !isAncestors) lines.push(url);
    return lines.join("\n");
  }

  // === Persistence ===
  function defaultStore() {
    return {
      version: 1,
      theme: "system",
      settings: {
        autoExpandNote: true,
        compactCards: false
      },
      stats: {
        gamesPlayed: 0,
        totalScore: 0,
        bestScore: 0,
        perfectGames: 0,
        currentDailyStreak: 0,
        maxDailyStreak: 0,
        lastDailyDate: null,
        distribution: {
          perfect: 0, // 28
          great: 0,   // 23-27
          good: 0,    // 17-22
          fair: 0,    // 10-16
          low: 0      // 0-9
        }
      },
      completed: {},     // key -> { score, correctCount, results, timelineIds, durationMs, finishedAt }
      inProgress: {},    // key -> serializable game state
      recentEventIds: [],
      installBannerDismissed: false
    };
  }

  function loadStore() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      const base = defaultStore();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        stats: {
          ...base.stats,
          ...(parsed.stats || {}),
          distribution: {
            ...base.stats.distribution,
            ...((parsed.stats && parsed.stats.distribution) || {})
          }
        },
        completed: parsed.completed || {},
        inProgress: parsed.inProgress || {},
        recentEventIds: Array.isArray(parsed.recentEventIds) ? parsed.recentEventIds : []
      };
    } catch (_) {
      return defaultStore();
    }
  }

  function saveStore(store) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function recordCompletedGame(store, session) {
    const alreadyRecorded = Boolean(store.completed[session.key]);
    const correctCount = session.results.filter((r) => r.correct).length;
    const summary = {
      key: session.key,
      mode: session.mode,
      dateKey: session.dateKey || null,
      title: session.title,
      subtitle: session.subtitle,
      score: session.score,
      correctCount,
      totalCards: session.results.length,
      results: session.results,
      timeline: session.timeline.map((item) => ({
        id: item.event.id,
        status: item.status,
        points: item.points,
        order: item.order
      })),
      durationMs: session.durationMs || 0,
      finishedAt: Date.now()
    };

    // Always store latest completion (keep best score if replayed for editions)
    if (!alreadyRecorded || summary.score >= (store.completed[session.key].score || 0)) {
      store.completed[session.key] = summary;
    }

    // Track recently seen events for shuffle variety
    const seen = [session.anchor.id, ...session.cards.map((c) => c.id)];
    const mergedRecent = [...seen, ...store.recentEventIds.filter((id) => !seen.includes(id))];
    store.recentEventIds = mergedRecent.slice(0, 60);

    // Clear in-progress for this puzzle
    delete store.inProgress[session.key];

    // Only increment aggregate stats on first completion of a puzzle key (or every shuffle)
    if (!alreadyRecorded || session.mode === "shuffle") {
      const s = store.stats;
      s.gamesPlayed += 1;
      s.totalScore += session.score;
      s.bestScore = Math.max(s.bestScore, session.score);
      if (session.score === MAX_SCORE) s.perfectGames += 1;

      if (session.score === MAX_SCORE) s.distribution.perfect += 1;
      else if (session.score >= 23) s.distribution.great += 1;
      else if (session.score >= 17) s.distribution.good += 1;
      else if (session.score >= 10) s.distribution.fair += 1;
      else s.distribution.low += 1;

      // Update daily streak if playing today's world daily
      if (session.section !== "ancestors" && session.mode === "daily" && session.dateKey === getLocalDateKey()) {
        const yesterday = shiftDateKey(session.dateKey, -1);
        if (s.lastDailyDate === yesterday) {
          s.currentDailyStreak += 1;
        } else if (s.lastDailyDate !== session.dateKey) {
          s.currentDailyStreak = 1;
        }
        s.lastDailyDate = session.dateKey;
        s.maxDailyStreak = Math.max(s.maxDailyStreak, s.currentDailyStreak);
      }
    }

    saveStore(store);
    return summary;
  }

  global.FlashbackEngine = {
    POINTS_BY_STEP,
    MAX_SCORE,
    STORAGE_KEY,
    formatYear,
    formatDuration,
    getLocalDateKey,
    shiftDateKey,
    formatDateDisplay,
    createDailyPuzzle,
    createEditionPuzzle,
    createShufflePuzzle,
    createAncestryDailyPuzzle,
    createAncestryEditionPuzzle,
    createAncestryShufflePuzzle,
    findCorrectSlot,
    isSlotCorrect,
    getRating,
    buildShareText,
    loadStore,
    saveStore,
    recordCompletedGame
  };
})(window);
