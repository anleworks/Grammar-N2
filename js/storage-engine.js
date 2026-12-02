(function () {
  "use strict";

  const STORAGE_KEY = "jlpt_n2_learning_data";
  const SCHEMA_VERSION = 2;

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      version: SCHEMA_VERSION,
      lastUpdated: new Date().toISOString(),
      grammarProgress: {},
      quizHistory: [],
      aiMockHistory: [],
      generatedQuestions: [],
      streakData: {
        currentStreak: 0,
        lastActiveDate: null,
        activeDates: [],
      },
      learningPreferences: {
        showFurigana: false,
        autoPlayAudio: false,
        animationEnabled: true,
        speechRate: 1.0,
        aiEndpoint: "",
      },
    };
  }

  function safeLoad() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return defaultState();
      const base = defaultState();
      return {
        version: SCHEMA_VERSION,
        lastUpdated: parsed.lastUpdated || base.lastUpdated,
        grammarProgress:
          parsed.grammarProgress && typeof parsed.grammarProgress === "object"
            ? parsed.grammarProgress
            : {},
        quizHistory: Array.isArray(parsed.quizHistory)
          ? parsed.quizHistory
          : [],
        aiMockHistory: Array.isArray(parsed.aiMockHistory)
          ? parsed.aiMockHistory.slice(0, 50)
          : [],
        generatedQuestions: Array.isArray(parsed.generatedQuestions)
          ? parsed.generatedQuestions.slice(0, 150)
          : [],
        streakData: {
          ...base.streakData,
          ...(parsed.streakData || {}),
          activeDates: Array.isArray(parsed.streakData?.activeDates)
            ? parsed.streakData.activeDates
            : [],
        },
        learningPreferences: {
          ...base.learningPreferences,
          ...(parsed.learningPreferences || {}),
        },
      };
    } catch (err) {
      console.warn("[N2Storage] Không thể đọc LocalStorage:", err);
      return defaultState();
    }
  }

  let cache = safeLoad();

  function safeSave() {
    cache.lastUpdated = new Date().toISOString();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
      return true;
    } catch (err) {
      // If browser storage is nearly full, trim oldest generated questions first.
      if (cache.generatedQuestions.length > 30) cache.generatedQuestions = cache.generatedQuestions.slice(0, 30);
      if (cache.quizHistory.length > 50) cache.quizHistory = cache.quizHistory.slice(0, 50);
      if (cache.aiMockHistory.length > 20) cache.aiMockHistory = cache.aiMockHistory.slice(0, 20);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
        return true;
      } catch (e2) {
        console.error("[N2Storage] Vượt quá dung lượng LocalStorage:", e2);
        return false;
      }
    }
  }

  function touchStreak() {
    const today = todayISO();
    const sd = cache.streakData;
    if (!sd.activeDates.includes(today)) {
      sd.activeDates.push(today);
      if (sd.activeDates.length > 365) sd.activeDates.shift();
    }
    if (sd.lastActiveDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yISO = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;

    if (sd.lastActiveDate === yISO) {
      sd.currentStreak = (sd.currentStreak || 0) + 1;
    } else {
      sd.currentStreak = 1;
    }
    sd.lastActiveDate = today;
  }

  function ensureCard(id) {
    if (!cache.grammarProgress[id]) {
      cache.grammarProgress[id] = {
        status: "not_started",
        reviewCount: 0,
        lastStudied: null,
        isBookmarked: false,
        isDifficult: false,
        srsLevel: 0,
        nextReview: null,
        correctCount: 0,
        wrongCount: 0,
      };
    }
    return cache.grammarProgress[id];
  }

  window.N2Storage = {
    STORAGE_KEY,

    getPreferences() {
      return { ...cache.learningPreferences };
    },

    updatePreferences(patch) {
      cache.learningPreferences = {
        ...cache.learningPreferences,
        ...patch,
      };
      safeSave();
      return this.getPreferences();
    },

    getCardProgress(id) {
      return { ...ensureCard(id) };
    },

    updateCardProgress(id, patch) {
      const cur = ensureCard(id);
      cache.grammarProgress[id] = {
        ...cur,
        ...patch,
        lastStudied: new Date().toISOString(),
      };
      touchStreak();
      safeSave();
      return { ...cache.grammarProgress[id] };
    },

    markStudied(id) {
      const cur = ensureCard(id);
      const nextStatus =
        cur.status === "not_started" ? "in_progress" : cur.status;
      return this.updateCardProgress(id, {
        status: nextStatus,
        reviewCount: (cur.reviewCount || 0) + 1,
      });
    },

    toggleBookmark(id) {
      const cur = ensureCard(id);
      return this.updateCardProgress(id, { isBookmarked: !cur.isBookmarked });
    },

    toggleDifficult(id) {
      const cur = ensureCard(id);
      return this.updateCardProgress(id, { isDifficult: !cur.isDifficult });
    },

    recordSRS(id, rating) {
      const cur = ensureCard(id);
      const intervalsDays = { 1: 0, 2: 0.01, 3: 1, 4: 4 };
      let nextLevel = cur.srsLevel || 0;
      let nextStatus = cur.status;

      if (rating === 1) {
        nextLevel = 0;
        nextStatus = "in_progress";
      } else if (rating === 2) {
        nextLevel = Math.max(1, nextLevel);
        nextStatus = "in_progress";
      } else if (rating === 3) {
        nextLevel += 1;
        nextStatus = nextLevel >= 1 ? "completed" : "in_progress";
      } else if (rating === 4) {
        nextLevel += 2;
        nextStatus = "completed";
      }

      const nextReviewDate = new Date(
        Date.now() + (intervalsDays[rating] || 1) * 86400000,
      ).toISOString();

      return this.updateCardProgress(id, {
        status: nextStatus,
        srsLevel: nextLevel,
        nextReview: nextReviewDate,
        reviewCount: (cur.reviewCount || 0) + 1,
        isDifficult: rating === 1 ? true : cur.isDifficult,
      });
    },

    saveGeneratedQuestion(entry) {
      if (!entry || !entry.question || typeof entry.question !== "object") {
        throw new Error("Câu hỏi AI không hợp lệ, không thể lưu.");
      }
      const record = {
        id: `aiq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        createdAt: new Date().toISOString(),
        source: "ollama-local",
        grammarId: String(entry.grammarId || ""),
        grammar: String(entry.grammar || ""),
        difficulty: String(entry.difficulty || "intermediate"),
        topicLabel: String(entry.topicLabel || ""),
        questionType: String(entry.questionType || entry.question.type || "bunpou1"),
        question: JSON.parse(JSON.stringify(entry.question)),
      };
      cache.generatedQuestions.unshift(record);
      if (cache.generatedQuestions.length > 150) cache.generatedQuestions.length = 150;
      if (!safeSave()) {
        cache.generatedQuestions = cache.generatedQuestions.filter((item) => item.id !== record.id);
        throw new Error("Trình duyệt đã hết dung lượng lưu trữ.");
      }
      return JSON.parse(JSON.stringify(record));
    },

    getGeneratedQuestions() {
      return JSON.parse(JSON.stringify(cache.generatedQuestions || []));
    },

    deleteGeneratedQuestion(id) {
      const before = cache.generatedQuestions.length;
      cache.generatedQuestions = cache.generatedQuestions.filter((item) => item.id !== id);
      if (cache.generatedQuestions.length !== before) safeSave();
      return cache.generatedQuestions.length !== before;
    },

    deleteAllGeneratedQuestions() {
      const count = cache.generatedQuestions.length;
      cache.generatedQuestions = [];
      safeSave();
      return count;
    },

    getAIMockHistory() {
      return JSON.parse(JSON.stringify(cache.aiMockHistory || []));
    },

    recordAIMockResult(entry) {
      if (!entry || typeof entry !== "object" || !Array.isArray(entry.details)) {
        throw new Error("Kết quả đề thi AI không hợp lệ.");
      }
      cache.aiMockHistory.unshift({
        ...entry,
        id: String(entry.id || `ai_mock_${Date.now()}`),
        date: entry.date || new Date().toISOString(),
      });
      cache.aiMockHistory = cache.aiMockHistory.slice(0, 50);
      if (!safeSave()) throw new Error("Không đủ dung lượng để lưu lịch sử thi AI.");
      return this.getAIMockHistory()[0];
    },

    deleteAIMockResult(id) {
      const before = (cache.aiMockHistory || []).length;
      cache.aiMockHistory = (cache.aiMockHistory || []).filter((entry) => entry.id !== String(id));
      if (cache.aiMockHistory.length !== before) safeSave();
      return cache.aiMockHistory.length !== before;
    },

    deleteAllAIMockHistory() {
      const count = (cache.aiMockHistory || []).length;
      cache.aiMockHistory = [];
      safeSave();
      return count;
    },

    recordQuizSession(session) {
      touchStreak();
      cache.quizHistory.unshift({
        id: `quiz_${Date.now()}`,
        date: new Date().toISOString(),
        mode: session.mode || "practice",
        score: Number(session.score) || 0,
        total: Number(session.total) || 0,
        durationSec: Number(session.durationSec) || 0,
        weakIds: Array.isArray(session.weakIds) ? session.weakIds : [],
      });
      if (cache.quizHistory.length > 100) {
        cache.quizHistory = cache.quizHistory.slice(0, 100);
      }
      safeSave();
    },

    getStats() {
      const allItems =
        window.N2Data && Array.isArray(window.N2Data.items)
          ? window.N2Data.items
          : [];
      const total = allItems.length || 139;
      let completed = 0;
      let inProgress = 0;
      let bookmarked = 0;
      let difficult = 0;
      let totalCorrect = 0;
      let totalWrong = 0;

      allItems.forEach((item) => {
        const p = cache.grammarProgress[item.id];
        if (!p) return;
        if (p.status === "completed") completed++;
        else if (p.status === "in_progress") inProgress++;
        if (p.isBookmarked) bookmarked++;
        if (p.isDifficult) difficult++;
        totalCorrect += p.correctCount || 0;
        totalWrong += p.wrongCount || 0;
      });

      const notStarted = Math.max(0, total - completed - inProgress);
      const answered = totalCorrect + totalWrong;
      const accuracy =
        answered > 0 ? Math.round((totalCorrect / answered) * 100) : 0;

      const recentStudied = Object.entries(cache.grammarProgress)
        .filter(([, p]) => p && p.lastStudied)
        .sort((a, b) => new Date(b[1].lastStudied) - new Date(a[1].lastStudied))
        .slice(0, 8)
        .map(([id, p]) => ({ id, ...p }));

      return {
        total,
        completed,
        inProgress,
        notStarted,
        completionPct: Math.round((completed / total) * 100),
        bookmarked,
        difficult,
        accuracy,
        streak: cache.streakData.currentStreak || 0,
        progressMap: { ...cache.grammarProgress },
        quizHistory: [...cache.quizHistory],
        recentStudied,
      };
    },

    exportBackup() {
      const payload = JSON.stringify(cache, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "jlpt-n2-learning-backup.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    importBackup(rawJson, merge = true) {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== "object" || !parsed.grammarProgress) {
        throw new Error("Tệp JSON không đúng định dạng sao lưu JLPT N2.");
      }
      if (!merge) {
        cache = {
          ...defaultState(),
          ...parsed,
          version: SCHEMA_VERSION,
        };
      } else {
        Object.entries(parsed.grammarProgress).forEach(([id, incoming]) => {
          const cur = ensureCard(id);
          const rank = { not_started: 0, in_progress: 1, completed: 2 };
          const bestStatus =
            (rank[incoming.status] || 0) >= (rank[cur.status] || 0)
              ? incoming.status
              : cur.status;
          cache.grammarProgress[id] = {
            ...cur,
            ...incoming,
            status: bestStatus,
            reviewCount: Math.max(
              cur.reviewCount || 0,
              incoming.reviewCount || 0,
            ),
            isBookmarked: Boolean(cur.isBookmarked || incoming.isBookmarked),
            isDifficult: Boolean(cur.isDifficult || incoming.isDifficult),
            correctCount: Math.max(
              cur.correctCount || 0,
              incoming.correctCount || 0,
            ),
            wrongCount: Math.max(cur.wrongCount || 0, incoming.wrongCount || 0),
          };
        });
        if (Array.isArray(parsed.quizHistory)) {
          const seen = new Set(cache.quizHistory.map((q) => q.id));
          parsed.quizHistory.forEach((q) => {
            if (q && q.id && !seen.has(q.id)) cache.quizHistory.push(q);
          });
        }
        if (Array.isArray(parsed.aiMockHistory)) {
          const seenAIMock = new Set(cache.aiMockHistory.map((q) => q.id));
          parsed.aiMockHistory.forEach((q) => {
            if (q && q.id && !seenAIMock.has(q.id)) cache.aiMockHistory.push(q);
          });
          cache.aiMockHistory.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
          cache.aiMockHistory = cache.aiMockHistory.slice(0, 50);
        }
        if (Array.isArray(parsed.generatedQuestions)) {
          const seenGenerated = new Set(cache.generatedQuestions.map((q) => q.id));
          parsed.generatedQuestions.forEach((q) => {
            if (q && q.id && q.question && !seenGenerated.has(q.id)) cache.generatedQuestions.push(q);
          });
          cache.generatedQuestions.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
          cache.generatedQuestions = cache.generatedQuestions.slice(0, 150);
        }
      }
      safeSave();
    },

    resetAll() {
      cache = defaultState();
      safeSave();
    },
  };
})();
