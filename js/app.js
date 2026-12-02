(function () {
  "use strict";

  const items = window.N2Data && window.N2Data.items ? window.N2Data.items : [];
  const categories =
    window.N2Data && window.N2Data.categories ? window.N2Data.categories : {};

  const state = {
    activeTab: "library",
    selectedIndex: 0,
    searchQuery: "",
    selectedCategory: "all",
    selectedStatus: "all",
    // Practice state
    practiceQuestions: [],
    practiceIdx: 0,
    practiceAnswers: {},
    practiceScore: 0,
    practiceFinished: false,
    // Mock exam state
    mockQuestions: [],
    mockAnswers: {},
    mockSubmitted: false,
    mockSecondsLeft: 25 * 60,
    mockTimer: null,
  };

  function showToast(msg) {
    const el = document.getElementById("app-toast");
    if (!el) {
      let toastEl = document.getElementById("app-toast");
      if (!toastEl) {
        toastEl = document.createElement("div");
        toastEl.id = "app-toast";
        document.body.appendChild(toastEl);
      }
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastEl._t);
      toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
      return;
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }
  window.showToast = showToast;

  function speakJP(text) {
    if (!("speechSynthesis" in window) || !text) {
      showToast("Trình duyệt không hỗ trợ đọc giọng nói.");
      return;
    }
    window.speechSynthesis.cancel();
    const prefs = window.N2Storage.getPreferences();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = Number(prefs.speechRate) || 1.0;
    window.speechSynthesis.speak(utter);
  }

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/'/g, "&#39;")
      .replace(/"/g, "&quot;")
      .replace(/\r?\n/g, " ");
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char]);
  }

  function refreshSavedAIQuestionCount() {
    const countEl = document.getElementById("saved-ai-count");
    if (countEl && window.N2Storage) countEl.textContent = String(window.N2Storage.getGeneratedQuestions().length);
  }

  function renderSavedAIQuestions() {
    const panel = document.getElementById("saved-ai-panel");
    if (!panel) return;
    const saved = window.N2Storage.getGeneratedQuestions();
    refreshSavedAIQuestionCount();
    panel.hidden = false;
    if (!saved.length) {
      panel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;"><strong>Ngân hàng câu hỏi AI</strong><button type="button" class="btn btn-sm btn-outline" id="btn-hide-saved-ai">Đóng</button></div><p style="margin:0;color:var(--text-muted);">Chưa có câu hỏi AI nào được lưu. Khi tạo câu hỏi thành công từ Local AI, câu hỏi sẽ tự động xuất hiện ở đây.</p>';
      panel.querySelector("#btn-hide-saved-ai")?.addEventListener("click", () => { panel.hidden = true; });
      return;
    }
    panel.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;">
      <strong>Ngân hàng câu hỏi AI (${saved.length})</strong>
      <div style="display:flex;gap:8px;"><button type="button" class="btn btn-sm btn-outline" id="btn-delete-all-saved-ai">Xóa tất cả</button><button type="button" class="btn btn-sm btn-outline" id="btn-hide-saved-ai">Đóng</button></div>
    </div>` + saved.map((record, index) => {
      const q = record.question || {};
      const date = new Date(record.createdAt).toLocaleString("vi-VN");
      const prompt = escapeHTML(q.promptJp || q.fullJp || q.passageHtml?.replace(/<[^>]*>/g, " ") || "");
      const options = (q.options || []).map((option, optionIndex) => `<li style="margin:5px 0;">${escapeHTML(option.grammar || option.text || "")}</li>`).join("");
      return `<details style="padding:10px 0;border-top:1px solid var(--border-color, #ddd);">
        <summary style="cursor:pointer;font-weight:700;">${index + 1}. ${escapeHTML(record.grammar || "Mẫu ngữ pháp")} · ${escapeHTML(record.questionType || q.type || "JLPT N2")} · ${escapeHTML(date)}</summary>
        <div style="padding:10px 4px;">
          <p>${prompt}</p>
          <p style="color:var(--text-muted);">${escapeHTML(q.vi || q.viFull || "")}</p>
          <ol>${options}</ol>
          ${q.fullJp ? `<p><strong>Câu hoàn chỉnh:</strong> ${escapeHTML(q.fullJp)}</p>` : ""}${q.chunks ? `<p><strong>Mảnh câu:</strong> ${q.chunks.map(escapeHTML).join(" / ")}</p>` : ""}
          ${q.explanation ? `<p><strong>Giải thích:</strong> ${escapeHTML(q.explanation)}</p>` : ""}${q.blanks ? q.blanks.map((b,i)=>`<p><strong>Chỗ trống ${i+1}:</strong> ${b.options.map((v,j)=>`${j+1}. ${escapeHTML(v)}${j===b.correctIndex?" ✓":""}`).join(" · ")}<br>${escapeHTML(b.explanation)}</p>`).join("") : ""}
          <button type="button" class="btn btn-sm btn-outline" data-delete-saved-ai="${escapeAttr(record.id)}">Xóa câu này</button>
        </div>
      </details>`;
    }).join("");
    panel.querySelector("#btn-hide-saved-ai")?.addEventListener("click", () => { panel.hidden = true; });
    panel.querySelector("#btn-delete-all-saved-ai")?.addEventListener("click", () => { if (confirm("Xóa toàn bộ câu hỏi AI đã lưu?")) { window.N2Storage.deleteAllGeneratedQuestions(); renderSavedAIQuestions(); } });
    panel.querySelectorAll("[data-delete-saved-ai]").forEach((button) => button.addEventListener("click", () => {
      window.N2Storage.deleteGeneratedQuestion(button.getAttribute("data-delete-saved-ai"));
      renderSavedAIQuestions();
    }));
  }

  function applyPreferencesUI() {
    const prefs = window.N2Storage.getPreferences();
    document.body.classList.toggle("hide-furigana", !prefs.showFurigana);
    const furiBtn = document.getElementById("btn-toggle-furigana");
    if (furiBtn) {
      furiBtn.classList.toggle("active-toggle", Boolean(prefs.showFurigana));
      furiBtn.textContent = prefs.showFurigana
        ? "あ/漢 Furigana: BẬT"
        : "あ/漢 Furigana: TẮT";
    }
  }

  function refreshHeaderStats() {
    const stats = window.N2Storage.getStats();
    const elStreak = document.getElementById("stat-streak");
    const elMastered = document.getElementById("stat-mastered");
    const elAcc = document.getElementById("stat-accuracy");
    if (elStreak) elStreak.textContent = `🔥 ${stats.streak} ngày`;
    if (elMastered)
      elMastered.textContent = `✅ ${stats.completed}/${stats.total}`;
    if (elAcc) elAcc.textContent = `🎯 ${stats.accuracy}%`;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    if (tabName !== "studio" && window.N2AnimEngine) {
      window.N2AnimEngine.stopLoop();
    }
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${tabName}`);
    });

    if (tabName === "library") renderLibrary();
    else if (tabName === "studio") renderStudio();
    else if (tabName === "dashboard") renderDashboard();
  }

  /* ==================== 1. LIBRARY VIEW ==================== */
  function renderCategoryChips() {
    const wrap = document.getElementById("category-chips");
    if (!wrap) return;
    let html = `<button type="button" class="chip ${state.selectedCategory === "all" ? "active" : ""}" data-cat="all">Tất cả (${items.length})</button>`;
    Object.entries(categories).forEach(([key, meta]) => {
      const count = items.filter((it) => it.category === key).length;
      const isAct = state.selectedCategory === key;
      const style = isAct
        ? `background:${meta.color};border-color:${meta.color};color:#fff;`
        : "";
      html += `<button type="button" class="chip ${isAct ? "active" : ""}" data-cat="${key}" style="${style}">${meta.icon} ${meta.label} (${count})</button>`;
    });
    wrap.innerHTML = html;
    wrap.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCategory = btn.dataset.cat;
        renderCategoryChips();
        renderLibraryGrid();
      });
    });
  }

  function renderStatusChips() {
    const wrap = document.getElementById("status-chips");
    if (!wrap) return;
    const statuses = [
      { id: "all", label: "Tất cả trạng thái" },
      { id: "not_started", label: "🆕 Chưa học" },
      { id: "in_progress", label: "📖 Đang học" },
      { id: "completed", label: "✅ Thuộc lòng" },
      { id: "bookmarked", label: "⭐ Đánh dấu" },
      { id: "difficult", label: "⚠️ Hay sai" },
    ];
    wrap.innerHTML = statuses
      .map(
        (s) =>
          `<button type="button" class="chip ${state.selectedStatus === s.id ? "active" : ""}" data-st="${s.id}">${s.label}</button>`,
      )
      .join("");
    wrap.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedStatus = btn.dataset.st;
        renderStatusChips();
        renderLibraryGrid();
      });
    });
  }

  function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();
    const stats = window.N2Storage.getStats();
    return items.filter((it) => {
      if (
        state.selectedCategory !== "all" &&
        it.category !== state.selectedCategory
      )
        return false;
      const prog = stats.progressMap[it.id] || {
        status: "not_started",
        isBookmarked: false,
        isDifficult: false,
      };
      if (
        state.selectedStatus === "not_started" &&
        prog.status !== "not_started"
      )
        return false;
      if (
        state.selectedStatus === "in_progress" &&
        prog.status !== "in_progress"
      )
        return false;
      if (state.selectedStatus === "completed" && prog.status !== "completed")
        return false;
      if (state.selectedStatus === "bookmarked" && !prog.isBookmarked)
        return false;
      if (state.selectedStatus === "difficult" && !prog.isDifficult)
        return false;
      if (q) {
        const hay =
          `${it.number} ${it.grammar} ${it.kana} ${it.meaning} ${it.memoryCore} ${it.nuance} ${it.example}`.toLowerCase();

        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderLibraryGrid() {
    const grid = document.getElementById("grammar-grid");
    const countLabel = document.getElementById("library-result-count");
    if (!grid) return;

    const filtered = getFilteredItems();
    if (countLabel)
      countLabel.textContent = `Hiển thị ${filtered.length} / ${items.length} mẫu ngữ pháp`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1;text-align:center;padding:36px;">
        <p style="font-size:1.1rem;font-weight:700;margin-bottom:8px;">Không tìm thấy mẫu ngữ pháp phù hợp</p>
        <p style="color:var(--text-muted);margin-bottom:14px;">Hãy thử xóa từ khóa tìm kiếm hoặc chọn bộ lọc khác.</p>
        <button type="button" class="btn btn-primary" id="btn-reset-filters">Đặt lại bộ lọc</button>
      </div>`;
      const rBtn = document.getElementById("btn-reset-filters");
      if (rBtn)
        rBtn.onclick = () => {
          state.searchQuery = "";
          state.selectedCategory = "all";
          state.selectedStatus = "all";
          const inp = document.getElementById("library-search");
          if (inp) inp.value = "";
          renderLibrary();
        };
      return;
    }

    const stats = window.N2Storage.getStats();
    const statusLabels = {
      not_started: "Chưa học",
      in_progress: "Đang học",
      completed: "Thuộc lòng",
    };

    grid.innerHTML = filtered
      .map((it) => {
        const cat = categories[it.category] || {
          label: it.categoryLabel,
          color: "#D96B43",
          icon: "📘",
        };
        const prog = stats.progressMap[it.id] || {
          status: "not_started",
          isBookmarked: false,
          isDifficult: false,
        };
        const realIdx = items.findIndex((x) => x.id === it.id);
        return `
        <article class="g-card" data-idx="${realIdx}">
          <div>
            <div class="g-card-top">
              <span class="g-num">#${it.number}</span>
              <span class="g-cat-tag" style="background:${cat.color}">${cat.icon} ${cat.label}</span>
            </div>
              <div class="g-title jp">${it.grammar}</div>
              <div class="g-meaning">${it.meaning}</div>
              <div class="g-core">${it.memoryCore}</div>
              <div class="g-foot">
          </div>
          <div class="g-card-footer">
            <span class="status-badge status-${prog.status}">${statusLabels[prog.status] || "Chưa học"}</span>
            <span>
              ${prog.isBookmarked ? "⭐" : ""}
              ${prog.isDifficult ? "⚠️" : ""}
              <strong style="color:var(--secondary);margin-left:4px;">Học thẻ →</strong>
            </span>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll(".g-card").forEach((cardEl) => {
      cardEl.addEventListener("click", () => {
        state.selectedIndex = Number(cardEl.dataset.idx) || 0;
        switchTab("studio");
      });
    });
  }

  function renderLibrary() {
    renderCategoryChips();
    renderStatusChips();
    renderLibraryGrid();
  }

  /* ==================== 2. STUDIO CARD VIEW ==================== */
  function openCardAt(idx) {
    if (!items.length) return;
    state.selectedIndex = (idx + items.length) % items.length;
    renderStudio();
  }

  function renderStudio() {
    const container = document.getElementById("studio-content");
    if (!container || !items.length) return;

    const card = items[state.selectedIndex] || items[0];
    window.N2Storage.markStudied(card.id);
    refreshHeaderStats();

    const prog = window.N2Storage.getCardProgress(card.id);
    const prefs = window.N2Storage.getPreferences();
    const cat = categories[card.category] || {
      label: card.categoryLabel,
      color: "#D96B43",
      icon: "📘",
    };

    const optionsHtml = items
      .map(
        (it, idx) =>
          `<option value="${idx}" ${idx === state.selectedIndex ? "selected" : ""}>#${it.number} — ${it.grammar} (${it.meaning})</option>`,
      )
      .join("");

    const examplesHtml = (card.examples || [])
      .map(
        (ex, i) => `
      <div class="example-item jp-interactive-block" onclick="this.classList.toggle('is-revealed')" title="Di chuột hoặc chạm để xem Furigana & Dịch nghĩa">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
          <span style="font-size:0.76rem;font-weight:700;color:var(--secondary);background:var(--secondary-light);padding:2px 8px;border-radius:6px;">
            Ví dụ ${i + 1} · ${ex.context || "Thực tế"}
          </span>
          <button type="button" class="btn btn-outline btn-xs" onclick="event.stopPropagation();window.__speakExample(${i})">🔊 Nghe</button>
        </div>
        <div class="example-jp jp">${ex.rubyHtml || ex.jp}</div>
        <div class="example-vi vi-reveal">🇻🇳 ${ex.vi}</div>
      </div>
    `,
      )
      .join("");

    const dialogueHtml = card.dialogue
      ? `
      <div class="pedagogy-block" style="margin-top:14px;">
        <h4>💬 Hội thoại ngữ cảnh thực tế</h4>
        <div style="margin-top:8px;display:grid;gap:8px;">
          <div style="background:#fff;padding:10px 12px;border-radius:10px;border:1px solid var(--border-soft);">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.8rem;color:var(--secondary);">Người A:</strong>
              <button type="button" class="btn btn-outline btn-xs" onclick="window.__speakText('${card.dialogue.speakerA.jp.replace(/'/g, "\\'")}')">🔊</button>
            </div>
            <div class="jp" style="font-weight:700;">${card.dialogue.speakerA.rubyHtml || card.dialogue.speakerA.jp}</div>
            <div style="font-size:0.86rem;color:var(--text-muted);">${card.dialogue.speakerA.vi}</div>
          </div>
          <div style="background:#fff;padding:10px 12px;border-radius:10px;border:1px solid var(--border-soft);">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.8rem;color:var(--primary);">Người B:</strong>
              <button type="button" class="btn btn-outline btn-xs" onclick="window.__speakText('${card.dialogue.speakerB.jp.replace(/'/g, "\\'")}')">🔊</button>
            </div>
            <div class="jp" style="font-weight:700;">${card.dialogue.speakerB.rubyHtml || card.dialogue.speakerB.jp}</div>
            <div style="font-size:0.86rem;color:var(--text-muted);">${card.dialogue.speakerB.vi}</div>
          </div>
        </div>
      </div>
    `
      : "";

    const comparisonsHtml =
      card.comparisons && card.comparisons.length
        ? `
      <div class="pedagogy-block" style="margin-top:14px;">
        <h4>⚖️ Phân biệt ngữ pháp dễ nhầm lẫn</h4>
        <div style="overflow-x:auto;">
          <table class="comp-table">
            <thead>
              <tr>
                <th>Mẫu ngữ pháp</th>
                <th>Ý nghĩa</th>
                <th>Sắc thái cốt lõi</th>
              </tr>
            </thead>
            <tbody>
              ${card.comparisons
                .map(
                  (c) => `
                <tr style="${c.grammar === card.grammar ? "background:var(--accent-gold-bg);font-weight:700;" : ""}">
                  <td class="jp">${c.grammar}</td>
                  <td>${c.meaning}</td>
                  <td>${c.nuance}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `
        : "";

    container.innerHTML = `
      <div class="studio-nav-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-prev-card">← Thẻ trước</button>
          <select class="form-select" id="studio-card-select" style="width:auto;max-width:340px;">${optionsHtml}</select>
          <button type="button" class="btn btn-outline btn-sm" id="btn-next-card">Thẻ sau →</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm ${prog.isBookmarked ? "active-toggle" : ""}" id="btn-card-bookmark">
            ${prog.isBookmarked ? "⭐ Đã đánh dấu" : "☆ Đánh dấu"}
          </button>
          <button type="button" class="btn btn-outline btn-sm ${prog.isDifficult ? "active-toggle" : ""}" id="btn-card-difficult">
            ${prog.isDifficult ? "⚠️ Đã gắn Hay sai" : "⚠️ Đánh dấu Hay sai"}
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-practice-this">✍️ Luyện mẫu này</button>
        </div>
      </div>

      <div class="studio-layout">
        <!-- Left Column: Grammar Core & SRS -->
        <div class="panel-card">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <span class="g-cat-tag" style="background:${cat.color}">${cat.icon} ${cat.label}</span>
            <span style="font-size:0.82rem;font-weight:700;color:var(--text-muted);">
              Thẻ #${card.number}/139 · ${card.formality || "JLPT N2"} · SRS Lv.${prog.srsLevel || 0}
            </span>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px;">
            <h1 class="hero-grammar jp">${card.grammar}</h1>
            <button type="button" class="btn btn-primary btn-sm" id="btn-speak-main">🔊 Đọc câu mẫu</button>
          </div>
          <div class="hero-meaning">${card.meaning}</div>

          <div class="core-one-liner">
            <span>💡</span>
            <span>${card.memoryCore}</span>
          </div>

          <div class="formation-box">
            <div style="font-size:0.75rem;color:var(--secondary);text-transform:uppercase;margin-bottom:2px;">Cấu trúc (接続)</div>
            <div class="jp">${card.formation}</div>
          </div>

          ${
            card.commonMistake
              ? `
            <div class="mistake-box">
              <strong>🚫 Tránh nhầm:</strong> ${card.commonMistake}
            </div>
          `
              : ""
          }

          <div style="margin-top:16px;padding-top:14px;border-top:1.5px solid var(--border-soft);">
            <div style="font-size:0.85rem;font-weight:800;margin-bottom:4px;">Đánh giá mức độ ghi nhớ (Spaced Repetition):</div>
            <div class="srs-bar">
              <button type="button" class="srs-btn srs-1" data-rate="1">1. Học lại<br><small>Lặp ngay</small></button>
              <button type="button" class="srs-btn srs-2" data-rate="2">2. Khó<br><small>10 phút</small></button>
              <button type="button" class="srs-btn srs-3" data-rate="3">3. Tốt<br><small>1 ngày</small></button>
              <button type="button" class="srs-btn srs-4" data-rate="4">4. Rất thuộc<br><small>4 ngày</small></button>
            </div>
          </div>

          ${comparisonsHtml}
        </div>

        <!-- Right Column: 3-Act Animation Stage + Examples + Dialogue -->
        <div class="panel-card">
          <h3 style="font-size:1rem;font-weight:800;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;">
            <span>🎬 Sân khấu Animation 3 Cảnh (${card.anim})</span>
            <span style="font-size:0.8rem;color:var(--text-muted);">Cảnh #${card.number}</span>
          </h3>
          <div id="studio-anim-stage"></div>

          <h3 style="font-size:1rem;font-weight:800;margin:16px 0 10px;">📝 Câu ví dụ theo ngữ cảnh</h3>
          ${examplesHtml}
          ${dialogueHtml}
        </div>
      </div>
    `;

    // Bind helpers for inline audio buttons
    window.__speakExample = (i) => {
      const ex = (card.examples || [])[i];
      if (ex) speakJP(ex.jp);
    };
    window.__speakText = (txt) => speakJP(txt);

    // Mount 3-act SVG animation stage
    const stageEl = document.getElementById("studio-anim-stage");
    if (stageEl && window.N2AnimEngine) {
      if (prefs.animationEnabled !== false) {
        window.N2AnimEngine.mount(stageEl, card);
      } else {
        stageEl.innerHTML = `<div class="pedagogy-block"><p>${card.situation}</p></div>`;
      }
    }

    if (prefs.autoPlayAudio) {
      speakJP(card.example);
    }

    document.getElementById("btn-prev-card").onclick = () =>
      openCardAt(state.selectedIndex - 1);
    document.getElementById("btn-next-card").onclick = () =>
      openCardAt(state.selectedIndex + 1);
    document.getElementById("studio-card-select").onchange = (e) =>
      openCardAt(Number(e.target.value));
    document.getElementById("btn-speak-main").onclick = () =>
      speakJP(card.example);

    document.getElementById("btn-card-bookmark").onclick = () => {
      const updated = window.N2Storage.toggleBookmark(card.id);
      showToast(
        updated.isBookmarked
          ? "⭐ Đã thêm vào danh sách đánh dấu"
          : "Đã bỏ đánh dấu",
      );
      renderStudio();
    };

    document.getElementById("btn-card-difficult").onclick = () => {
      const updated = window.N2Storage.toggleDifficult(card.id);
      showToast(
        updated.isDifficult
          ? "⚠️ Đã gắn thẻ Hay sai để ưu tiên ôn tập"
          : "Đã bỏ gắn thẻ Hay sai",
      );
      renderStudio();
    };

    document.getElementById("btn-practice-this").onclick = () => {
      switchTab("practice");
      const modeSel = document.getElementById("prac-mode");
      const cardSel = document.getElementById("prac-single-card");
      if (modeSel) modeSel.value = "single";
      togglePracticeModeExtras();
      if (cardSel) cardSel.value = card.id;
      startPracticeSession();
    };

    container.querySelectorAll(".srs-btn").forEach((btn) => {
      btn.onclick = () => {
        const rating = Number(btn.dataset.rate);
        window.N2Storage.recordSRS(card.id, rating);
        refreshHeaderStats();
        showToast(`Đã lưu đánh giá SRS (Mức ${rating}) cho ${card.grammar}`);
        openCardAt(state.selectedIndex + 1);
      };
    });
  }

  /* ==================== 3. PRACTICE VIEW ==================== */
  function initPracticeControls() {
    const catSel = document.getElementById("prac-category");
    const singleSel = document.getElementById("prac-single-card");
    if (catSel) {
      catSel.innerHTML = Object.entries(categories)
        .map(([k, v]) => `<option value="${k}">${v.icon} ${v.label}</option>`)
        .join("");
    }
    if (singleSel) {
      singleSel.innerHTML = items
        .map(
          (it) =>
            `<option value="${it.id}">#${it.number} ${it.grammar} — ${it.meaning}</option>`,
        )
        .join("");
    }
    const modeSel = document.getElementById("prac-mode");
    if (modeSel) {
      modeSel.onchange = togglePracticeModeExtras;
      togglePracticeModeExtras();
    }
  }

  function togglePracticeModeExtras() {
    const mode = document.getElementById("prac-mode")?.value || "random";
    const catWrap = document.getElementById("prac-cat-wrap");
    const singleWrap = document.getElementById("prac-single-wrap");
    if (catWrap) catWrap.style.display = mode === "category" ? "block" : "none";
    if (singleWrap)
      singleWrap.style.display = mode === "single" ? "block" : "none";
  }

  function startPracticeSession() {
    const mode = document.getElementById("prac-mode")?.value || "random";
    const format = document.getElementById("prac-format")?.value || "mixed";
    const difficulty =
      document.getElementById("prac-difficulty")?.value || "intermediate";
    const countValue = document.getElementById("prac-count")?.value || "10";
    const count = countValue === "all" ? items.length : (Number(countValue) || 10);
    const category = document.getElementById("prac-category")?.value || null;
    const targetId = document.getElementById("prac-single-card")?.value || null;
    const stats = window.N2Storage.getStats();

    state.practiceQuestions = window.N2ExerciseEngine.buildSession({
      mode,
      format,
      difficulty,
      targetId,
      category,
      count,
      progressMap: stats.progressMap,
    });
    state.practiceIdx = 0;
    state.practiceAnswers = {};
    state.practiceScore = 0;
    state.practiceFinished = false;
    renderPracticeQuestion();
  }

  async function generateSingleAIPractice() {
    const btn = document.getElementById("btn-ai-practice");
    const difficulty = document.getElementById("prac-difficulty")?.value || "intermediate";
    const mode = document.getElementById("prac-mode")?.value || "random";
    const format = document.getElementById("prac-format")?.value || "mixed";
    const countValue = document.getElementById("prac-count")?.value || "10";
    const category = document.getElementById("prac-category")?.value || null;
    const targetId = document.getElementById("prac-single-card")?.value || null;
    const stats = window.N2Storage?.getStats?.() || { progressMap: {} };
    const progressMap = stats.progressMap || {};

    let poolItems = [...items];
    if (mode === "single" && targetId) {
      poolItems = items.filter((item) => item.id === targetId);
    } else if (mode === "category" && category) {
      poolItems = items.filter((item) => item.category === category);
    } else if (mode === "weakness") {
      const weak = items.filter((item) => {
        const progress = progressMap[item.id];
        return progress && (progress.isDifficult || (progress.wrongCount || 0) > (progress.correctCount || 0));
      });
      poolItems = weak.length ? weak : [...items];
    } else if (mode === "daily") {
      const daySeed = new Date().getDate();
      poolItems = items.filter((_item, index) => (index + daySeed) % 3 === 0);
    }
    if (!poolItems.length) {
      showToast("Chuyên đề này chưa có cấu trúc ngữ pháp để tạo câu hỏi.");
      return;
    }

    const requestedCount = countValue === "all"
      ? (mode === "single" ? 1 : poolItems.length)
      : Math.max(1, Math.min(139, Number(countValue) || 10));
    const count = Math.min(139, requestedCount);
    const topicLabel = mode === "category" && category
      ? (categories[category]?.label || category)
      : mode === "single"
        ? poolItems[0].grammar
        : mode === "weakness"
          ? "Cấu trúc cần ôn tập"
          : mode === "daily"
            ? "Luyện tập hằng ngày"
            : "Toàn bộ ngữ pháp N2";

    // Select unique structures for the requested range where possible. If the
    // user explicitly requests more questions than a filtered pool contains,
    // cycle its cards rather than sending an invalid empty batch.
    const shuffledPool = mode === "single" ? poolItems : [...poolItems].sort(() => Math.random() - 0.5);
    const selectedCards = Array.from({ length: count }, (_unused, index) => shuffledPool[index % shuffledPool.length]);
    const statusEl = document.getElementById("ai-generation-status") || (() => {
      const element = document.createElement("div");
      element.id = "ai-generation-status";
      element.className = "ai-generation-status";
      btn?.parentElement.insertAdjacentElement("afterend", element);
      return element;
    })();
    const originalLabel = btn?.textContent || "✨ Tạo câu hỏi thông minh";
    const formatNames = {
      mixed: "Hỗn hợp",
      bunpou1: "文の文法1 – Trắc nghiệm",
      bunpou2: "文の文法2 – Sắp xếp",
      bunshou: "文章の文法 – Đục lỗ đoạn văn",
    };
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ Đang tạo câu hỏi...";
    }

    const generated = [];
    const recentQuestions = (window.N2Storage?.getGeneratedQuestions?.() || [])
      .slice(0, 60)
      .flatMap((record) => {
        const question = record?.question || {};
        return [question.fullJp, question.promptJp, question.sentence, question.passage, question.passageHtml].filter(Boolean);
      })
      .map((value) => String(value).replace(/<[^>]*>/g, " ").slice(0, 1800))
      .slice(0, 100);
    let aiCount = 0;
    let fallbackCount = 0;
    const batchSize = 10;

    const fallbackTypeFor = (index) => format === "mixed"
      ? (index % 2 === 0 ? "bunpou1" : "bunpou2")
      : format;

    const buildFallback = (card, index) => {
      const type = fallbackTypeFor(index);
      const question = window.N2ExerciseEngine?.buildCardFallback?.(card, type, difficulty);
      if (!question || question.type !== type) {
        throw new Error(`Không tạo được câu dự phòng ${type} cho ${card.grammar}.`);
      }
      return { ...question, grammarId: card.id, source: question.source || "offline-fallback" };
    };

    const mapAIQuestion = (question, card) => {
      if (!question || typeof question !== "object") throw new Error("AI trả về câu hỏi rỗng.");
      if (question.type === "bunpou1") {
        const sentence = String(question.sentence || "");
        const options = Array.isArray(question.options) ? question.options : [];
        const blankPattern = /[（(][^）)]*[）)]|＿+|_+|\[\s*\]/g;
        const blanks = sentence.match(blankPattern) || [];
        const answer = question.answer;
        if (!sentence.trim() || blanks.length !== 1 || options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) {
          throw new Error("Dữ liệu 文の文法1 không đủ câu, chỗ trống hoặc bốn phương án.");
        }
        const correctText = String(options[answer]?.text || "");
        if (!correctText.trim()) throw new Error("Phương án đúng 文の文法1 bị trống.");
        const sentenceRuby = String(question.sentenceRuby || sentence);
        const correctRuby = String(options[answer]?.ruby || correctText);
        const fullRuby = sentenceRuby.replace(blankPattern, correctRuby);
        return {
          type: "bunpou1",
          grammarId: card.id,
          promptJp: sentence,
          promptRuby: sentenceRuby,
          fullJp: sentence.replace(blankPattern, correctText),
          rubyHtml: fullRuby,
          vi: String(question.sentenceVi || card.meaning || ""),
          options: options.map((option, index) => ({
            grammar: String(option?.text || ""),
            grammarPoint: String(option?.grammarPoint || ""),
            grammarId: card.id,
            rubyHtml: String(option?.ruby || option?.text || ""),
            vi: String(option?.vi || ""),
            whyWrong: index === answer ? String(question.explanation || "Đáp án chính xác.") : "Lựa chọn này không phù hợp với ngữ cảnh.",
          })),
          correctIndex: answer,
          explanation: String(question.explanation || ""),
          source: "ollama",
        };
      }
      if (question.type === "bunpou2") {
        if (!Array.isArray(question.chunks) || question.chunks.length !== 4 || !Array.isArray(question.correctOrder) || question.correctOrder.length !== 4 || !Number.isInteger(question.starSlot)) {
          throw new Error("Dữ liệu 文の文法2 thiếu 4 mảnh, thứ tự đúng hoặc vị trí ★.");
        }
        return {
          type: "bunpou2", grammarId: card.id,
          prefix: String(question.prefix || ""), suffix: String(question.suffix || ""),
          chunks: question.chunks.map((chunk) => String(chunk || "")),
          correctOrder: question.correctOrder,
          starSlot: question.starSlot,
          fullJp: String(question.fullJp || ""), vi: String(question.vi || card.meaning || ""),
          explanation: String(question.explanation || ""), source: "ollama",
        };
      }
      if (question.type === "bunshou") {
        const passage = String(question.passage || "");
        const blanks = Array.isArray(question.blanks) ? question.blanks : [];
        if (![1, 2, 3].every((number) => passage.includes(`[${number}]`)) || blanks.length !== 3 || blanks.some((blank) => !Array.isArray(blank.options) || blank.options.length !== 4 || !Number.isInteger(blank.correctIndex))) {
          throw new Error("Dữ liệu 文章の文法 thiếu marker hoặc ba bộ phương án.");
        }
        const passageHtml = passage.replace(/\[(1|2|3)\]/g, (_match, number) => `<span class="cloze-slot" data-blank="${Number(number) - 1}">[ ${number} ]</span>`);
        return {
          type: "bunshou", grammarId: card.id,
          title: String(question.title || card.grammar), passageHtml,
          viFull: String(question.viFull || ""), blanks, source: "ollama",
        };
      }
      throw new Error(`AI trả về dạng câu không hỗ trợ: ${question.type || "không xác định"}.`);
    };

    const saveQuestion = (question, card) => {
      try {
        window.N2Storage?.saveGeneratedQuestion?.({
          grammarId: card.id, grammar: card.grammar, difficulty,
          question, topicLabel, questionType: question.type,
        });
      } catch (error) {
        console.warn("Không thể lưu câu hỏi AI", error);
      }
    };

    try {
      let aiServiceError = "";
      for (let offset = 0; offset < count; offset += batchSize) {
        const batchCards = selectedCards.slice(offset, offset + batchSize);
        const batchIndex = offset / batchSize;
        statusEl.textContent = `Đang xử lý ${Math.min(offset + batchCards.length, count)}/${count} cấu trúc · ${topicLabel} · ${formatNames[format]}`;
        if (btn) btn.textContent = `⏳ ${Math.min(offset + batchCards.length, count)}/${count}`;
        let batchQuestions = null;

        try {
          if (!window.N2AIService) throw new Error("Chưa nạp Local AI Service.");
          const response = await fetch(`${window.N2AIService.getBaseUrl()}/api/ai/batch`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              topicLabel,
              count: batchCards.length,
              questionType: format,
              difficulty,
              recentQuestions: recentQuestions.slice(-100),
              items: batchCards.map((card) => ({
                grammar: card.grammar,
                meaning: card.meaning,
                formation: card.formation,
                nuance: card.nuance || "",
                commonMistake: card.commonMistake || "",
                memoryCore: card.memoryCore || "",
              })),
            }),
          });
          const payload = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(payload.error || `AI server HTTP ${response.status}`);
          if (!Array.isArray(payload.questions) || payload.questions.length !== batchCards.length) {
            throw new Error("AI trả về số câu không khớp batch hiện tại.");
          }
          batchQuestions = payload.questions;
        } catch (error) {
          aiServiceError = error?.message || "Local AI không tạo được batch.";
          console.warn(`Local AI batch ${batchIndex + 1} failed; switching this batch to offline examples:`, aiServiceError);
        }

        for (let localIndex = 0; localIndex < batchCards.length; localIndex += 1) {
          const globalIndex = offset + localIndex;
          const card = batchCards[localIndex];
          let question = null;
          if (batchQuestions) {
            try {
              question = mapAIQuestion(batchQuestions[localIndex], card);
              aiCount += 1;
            } catch (error) {
              console.warn(`AI question ${globalIndex + 1} failed client rendering validation:`, error);
              aiServiceError = error?.message || aiServiceError;
            }
          }
          if (!question) {
            try {
              question = buildFallback(card, globalIndex);
              fallbackCount += 1;
            } catch (error) {
              console.error(`Không tạo được câu dự phòng cho ${card.id}:`, error);
              continue;
            }
          }
          generated.push(question);
          saveQuestion(question, card);
          recentQuestions.push(String(question.fullJp || question.promptJp || question.viFull || question.passageHtml || "").replace(/<[^>]*>/g, " ").slice(0, 1800));
          if (recentQuestions.length > 100) recentQuestions.splice(0, recentQuestions.length - 100);
        }
      }

      if (!generated.length) throw new Error(aiServiceError || "Không tạo được câu hỏi hợp lệ từ AI hoặc ngân hàng dự phòng.");
      state.practiceQuestions = generated;
      state.practiceIdx = 0;
      state.practiceAnswers = {};
      state.practiceScore = 0;
      state.practiceFinished = false;
      refreshSavedAIQuestionCount();
      renderPracticeQuestion();
      const sourceSummary = fallbackCount
        ? `AI: ${aiCount} · Dự phòng Offline: ${fallbackCount}`
        : `AI: ${aiCount}`;
      showToast(`✅ Đã tạo ${generated.length}/${count} câu · ${sourceSummary}.`);
      statusEl.textContent = fallbackCount
        ? `Hoàn tất ${generated.length}/${count}. ${fallbackCount} câu dùng ví dụ dự phòng để bảo đảm không lỗi render.`
        : `Hoàn tất ${generated.length}/${count} câu từ Local AI.`;
    } catch (error) {
      console.error("AI question generation failed:", error);
      showToast(`❌ Không thể tạo câu hỏi: ${error.message}`);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = originalLabel;
      }
      // Keep the completion status visible; it is cleared when another run starts.
    }
  }

  function renderPracticeQuestion() {
    const stage = document.getElementById("practice-stage");
    if (!stage) return;

    if (!state.practiceQuestions.length) {
      stage.innerHTML = `<div class="panel-card" style="text-align:center;padding:34px;">
        <p style="font-size:1.05rem;font-weight:700;margin-bottom:8px;">Chọn cấu hình phía trên và nhấn "Bắt đầu luyện tập"</p>
        <p style="color:var(--text-muted);">Hỗ trợ đầy đủ 3 dạng đề JLPT N2: 文の文法1 (Trắc nghiệm), 文の文法2 ★ (Sắp xếp câu), và 文章の文法 (Đục lỗ đoạn văn).</p>
      </div>`;
      return;
    }

    if (state.practiceFinished) {
      const total = state.practiceQuestions.length;
      const pct = Math.round((state.practiceScore / total) * 100);
      stage.innerHTML = `
        <div class="panel-card" style="text-align:center;padding:32px;">
          <div style="font-size:2.4rem;margin-bottom:8px;">${pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "💪"}</div>
          <h2 style="font-size:1.4rem;font-weight:900;margin-bottom:6px;">Hoàn thành phiên luyện tập!</h2>
          <p style="font-size:1.15rem;font-weight:700;color:var(--primary);margin-bottom:16px;">
            Kết quả: ${state.practiceScore} / ${total} câu đúng (${pct}%)
          </p>
          <button type="button" class="btn btn-primary" onclick="window.__restartPractice()">🔄 Luyện tập tiếp</button>
        </div>
      `;
      return;
    }

    const q = state.practiceQuestions[state.practiceIdx];
    const total = state.practiceQuestions.length;
    const ans = state.practiceAnswers[state.practiceIdx];

    if (q.type === "bunpou1") {
      const isAnswered = ans !== undefined;
      const matchedCard =
        items.find((it) => it.id === q.grammarId) ||
        items.find((it) =>
          (q.fullJp || "").includes(
            it.grammar.replace(/^〜/, "").split("（")[0],
          ),
        );
      const suppliedPromptRuby = String(q.promptRuby || "");
      let repairedPromptRuby = "";
      // Older Offline/AI questions may have promptRuby set to plain Japanese,
      // while rubyHtml still contains the complete annotated sentence. Rebuild
      // the cloze view from that annotated sentence so the question above the
      // translation has the same Furigana as the answer/explanation below.
      if (!/<ruby\b/i.test(suppliedPromptRuby) && /<ruby\b/i.test(String(q.rubyHtml || ""))) {
        const promptText = String(q.promptJp || "");
        const fullText = String(q.fullJp || "");
        const blankMatch = /[（(][^）)]*[）)]|＿+|_+|\[\s*\]/u.exec(promptText);
        if (blankMatch && fullText) {
          const start = blankMatch.index;
          const blankLength = blankMatch[0].length;
          const insertedLength = fullText.length - (promptText.length - blankLength);
          const end = start + insertedLength;
          if (insertedLength > 0) {
            repairedPromptRuby = window.N2ExerciseEngine?.makeRubyPromptWithBlank?.(q.rubyHtml, start, end) || "";
          }
        }
      }
      const qRuby =
        (/<ruby\b/i.test(suppliedPromptRuby) ? suppliedPromptRuby : "") ||
        repairedPromptRuby ||
        suppliedPromptRuby ||
        q.rubyHtml ||
        (matchedCard && matchedCard.examples?.[0]?.rubyHtml) ||
        q.promptJp;
      const qVi =
        q.vi ||
        (matchedCard && matchedCard.examples?.[0]?.vi) ||
        "Bấm kiểm tra đáp án để xem giải thích chi tiết.";

      stage.innerHTML = `
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="g-cat-tag" style="background:var(--secondary);">Câu ${state.practiceIdx + 1}/${total} · 文の文法1 (Trắc nghiệm)</span>
            <span style="font-size:0.84rem;font-weight:700;color:var(--text-muted);">Điểm: ${state.practiceScore}</span>
          </div>

          <div class="jp gloss-clickable" onclick="this.classList.toggle('show-gloss')" title="Bấm để bật/tắt Furigana trên Kanji & Dịch tiếng Việt"
               style="font-size:1.35rem;font-weight:800;background:var(--bg-cream);padding:18px;border-radius:14px;border:1.5px solid var(--border-soft);cursor:pointer;">
            <div class="gloss-plain">${q.promptJp}</div>
            <div class="gloss-ruby">${qRuby}</div>
            <div class="gloss-vi">🇻🇳 ${qVi}</div>
          </div>

          <div class="option-list">
            ${q.options
              .map((opt, idx) => {
                let cls = "option-btn gloss-clickable";
                if (isAnswered) {
                  if (idx === q.correctIndex) cls += " correct";
                  else if (idx === ans) cls += " wrong";
                }
                const optCard = items.find((it) => it.grammar === opt.grammar);
                const optRuby =
                  opt.rubyHtml || (optCard && optCard.rubyHtml) || opt.grammar;
                const optVi =
                  opt.vi || (optCard && optCard.meaning) || opt.whyWrong || "";

                return `<button type="button" class="${cls}" onclick="window.__handleOptionClick(event, this, ${idx}, ${isAnswered})">
                <div style="display:flex;align-items:center;gap:8px;width:100%;">
                  <span style="font-weight:900;min-width:24px;">${idx + 1}.</span>
                  <div style="flex:1;text-align:left;">
                    <div class="jp gloss-plain" style="font-size:1.1rem;">${opt.grammar}</div>
                    <div class="jp gloss-ruby" style="font-size:1.1rem;">${optRuby}</div>
                    ${optVi ? `<div class="gloss-vi">🇻🇳 ${optVi}</div>` : ""}
                  </div>
                </div>
              </button>`;
              })
              .join("")}
          </div>
          ${
            isAnswered
              ? `
            <div class="pedagogy-block" style="margin-top:16px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:${ans === q.correctIndex ? "var(--success)" : "var(--danger)"};">
                  ${ans === q.correctIndex ? "✅ Chính xác!" : "❌ Chưa chính xác!"}
                </strong>
                <button type="button" class="btn btn-outline btn-xs" onclick="window.__speakText('${q.fullJp.replace(/'/g, "\\'")}')">🔊 Nghe câu hoàn chỉnh</button>
              </div>
              <p class="jp" style="font-weight:700;margin-bottom:4px;">${q.rubyHtml || q.fullJp}</p>
              <p style="color:var(--text-muted);margin-bottom:10px;">${q.vi}</p>
              <div style="font-size:0.88rem;display:grid;gap:4px;">
                ${q.options.map((o, idx) => `<div>• <strong>${o.grammar}:</strong> ${o.whyWrong}</div>`).join("")}
              </div>
            </div>
            <div style="text-align:right;margin-top:14px;">
              <button type="button" class="btn btn-primary" onclick="window.__nextPractice()">
                ${state.practiceIdx + 1 < total ? "Câu tiếp theo →" : "Xem tổng kết 🏆"}
              </button>
            </div>
          `
              : ""
          }
        </div>
      `;
    } else if (q.type === "bunpou2") {
      const picked = ans && ans.picked ? ans.picked : [];
      const submitted = Boolean(ans && ans.submitted);
      const slotsHtml = [0, 1, 2, 3]
        .map((slotIdx) => {
          const chunkIdx = picked[slotIdx];
          const label = chunkIdx !== undefined ? q.chunks[chunkIdx] : "＿＿＿";
          const isStar = slotIdx === q.starSlot;
          return `<span class="order-slot jp ${isStar ? "star-slot" : ""}" onclick="window.__removeOrderSlot(${slotIdx})">${label}</span>`;
        })
        .join("");

      const isCorrect =
        submitted && JSON.stringify(picked) === JSON.stringify(q.correctOrder);

      stage.innerHTML = `
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="g-cat-tag" style="background:var(--accent-gold);color:#2D2622;">Câu ${state.practiceIdx + 1}/${total} · 文の文法2 ★ (Sắp xếp câu)</span>
            <span style="font-size:0.84rem;font-weight:700;color:var(--text-muted);">Điểm: ${state.practiceScore}</span>
          </div>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:8px;">Nhấn chọn các mảnh bên dưới theo đúng thứ tự ngữ pháp để hoàn thành câu (chú ý vị trí dấu <strong>★</strong>):</p>
          <div class="ordering-slots jp">
            <span>${q.prefix || ""}</span>
            ${slotsHtml}
            <span>${q.suffix || ""}</span>
          </div>
          <div class="chunk-pool">
            ${q.chunks
              .map(
                (ch, idx) => `
              <button type="button" class="chunk-btn" ${picked.includes(idx) || submitted ? "disabled" : ""} onclick="window.__pickOrderChunk(${idx})">
                ${idx + 1}. ${ch}
              </button>
            `,
              )
              .join("")}
          </div>
          ${
            !submitted
              ? `
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-outline btn-sm" onclick="window.__clearOrderSlots()">🔄 Xóa chọn lại</button>
              <button type="button" class="btn btn-primary btn-sm" ${picked.length < 4 ? "disabled" : ""} onclick="window.__submitBunpou2()">✅ Kiểm tra đáp án</button>
            </div>
          `
              : `
            <div class="pedagogy-block" style="margin-top:14px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:${isCorrect ? "var(--success)" : "var(--danger)"};">
                  ${isCorrect ? "✅ Hoàn hảo! Thứ tự hoàn toàn chính xác." : "❌ Chưa đúng thứ tự!"}
                </strong>
                <button type="button" class="btn btn-outline btn-xs" onclick="window.__speakText('${q.fullJp.replace(/'/g, "\\'")}')">🔊 Nghe câu</button>
              </div>
              <p class="jp" style="font-weight:800;font-size:1.08rem;margin-bottom:4px;">${q.fullJp}</p>
              <p style="color:var(--text-muted);margin-bottom:6px;">${q.vi}</p>
              <p style="font-size:0.9rem;"><strong>Giải thích:</strong> ${q.explanation}</p>
            </div>
            <div style="text-align:right;margin-top:14px;">
              <button type="button" class="btn btn-primary" onclick="window.__nextPractice()">
                ${state.practiceIdx + 1 < total ? "Câu tiếp theo →" : "Xem tổng kết 🏆"}
              </button>
            </div>
          `
          }
        </div>
      `;
    } else if (q.type === "bunshou") {
      const userBlanks = ans && ans.blanks ? ans.blanks : {};
      const submitted = Boolean(ans && ans.submitted);

      let renderedPassage = q.passageHtml;
      q.blanks.forEach((b, bIdx) => {
        const chosenOpt =
          userBlanks[bIdx] !== undefined
            ? b.options[userBlanks[bIdx]]
            : `[ ${bIdx + 1} ]`;
        const re = new RegExp(
          `<span class="cloze-slot" data-blank="${bIdx}">[\\s\\S]*?<\\/span>`,
        );
        renderedPassage = renderedPassage.replace(
          re,
          `<span class="cloze-slot" data-blank="${bIdx}">${bIdx + 1}. ${chosenOpt}</span>`,
        );
      });

      const allFilled = q.blanks.every(
        (_, idx) => userBlanks[idx] !== undefined,
      );

      stage.innerHTML = `
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="g-cat-tag" style="background:var(--primary);">Đoạn ${state.practiceIdx + 1}/${total} · 文章の文法 (${q.title})</span>
            <span style="font-size:0.84rem;font-weight:700;color:var(--text-muted);">Điểm: ${state.practiceScore}</span>
          </div>
          <div class="passage-box jp">${renderedPassage}</div>
          <div style="display:grid;gap:14px;">
            ${q.blanks
              .map(
                (b, bIdx) => `
              <div class="pedagogy-block">
                <div style="font-weight:800;margin-bottom:8px;">Chỗ trống [ ${bIdx + 1} ]:</div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;">
                  ${b.options
                    .map((opt, oIdx) => {
                      let cls = "option-btn";
                      if (submitted) {
                        if (oIdx === b.correctIndex) cls += " correct";
                        else if (oIdx === userBlanks[bIdx]) cls += " wrong";
                      } else if (userBlanks[bIdx] === oIdx) {
                        cls += " correct";
                      }
                      return `<button type="button" class="${cls}" ${submitted ? "disabled" : ""} onclick="window.__pickPassageBlank(${bIdx}, ${oIdx})">
                      ${oIdx + 1}. <span class="jp">${opt}</span>
                    </button>`;
                    })
                    .join("")}
                </div>
                ${submitted ? `<p style="margin-top:8px;font-size:0.88rem;color:var(--text-main);">💡 ${b.explanation}</p>` : ""}
              </div>
            `,
              )
              .join("")}
          </div>
          ${
            !submitted
              ? `
            <div style="margin-top:14px;">
              <button type="button" class="btn btn-primary" ${!allFilled ? "disabled" : ""} onclick="window.__submitPassage()">✅ Nộp bài đoạn văn</button>
            </div>
          `
              : `
            <div class="pedagogy-block" style="margin-top:14px;background:var(--secondary-light);">
              <strong>🇻🇳 Dịch nghĩa toàn đoạn:</strong>
              <p style="margin-top:4px;">${q.viFull}</p>
            </div>
            <div style="text-align:right;margin-top:14px;">
              <button type="button" class="btn btn-primary" onclick="window.__nextPractice()">
                ${state.practiceIdx + 1 < total ? "Đoạn tiếp theo →" : "Xem tổng kết 🏆"}
              </button>
            </div>
          `
          }
        </div>
      `;
    }
  }

  window.__answerBunpou1 = (optIdx) => {
    const q = state.practiceQuestions[state.practiceIdx];
    state.practiceAnswers[state.practiceIdx] = optIdx;
    const isRight = optIdx === q.correctIndex;
    if (isRight) state.practiceScore++;
    if (q.grammarId) {
      const prev = window.N2Storage.getCardProgress(q.grammarId);
      window.N2Storage.updateCardProgress(q.grammarId, {
        status: prev.status === "not_started" ? "in_progress" : prev.status,
        reviewCount: (prev.reviewCount || 0) + 1,
        correctCount: isRight
          ? (prev.correctCount || 0) + 1
          : prev.correctCount || 0,
        wrongCount: !isRight
          ? (prev.wrongCount || 0) + 1
          : prev.wrongCount || 0,
        isDifficult: !isRight ? true : prev.isDifficult,
      });
      refreshHeaderStats();
    }
    renderPracticeQuestion();
  };

  window.__handleOptionClick = (event, btnEl, optIdx, isAnswered) => {
    btnEl.classList.toggle("show-gloss");
    if (!isAnswered) {
      window.__answerBunpou1(optIdx);
      setTimeout(() => {
        const btns = document.querySelectorAll("#practice-stage .option-btn");
        if (btns[optIdx]) btns[optIdx].classList.add("show-gloss");
      }, 0);
    }
  };

  window.__pickOrderChunk = (chunkIdx) => {
    const cur = state.practiceAnswers[state.practiceIdx] || {
      picked: [],
      submitted: false,
    };
    if (
      cur.submitted ||
      cur.picked.includes(chunkIdx) ||
      cur.picked.length >= 4
    )
      return;
    cur.picked = [...cur.picked, chunkIdx];
    state.practiceAnswers[state.practiceIdx] = cur;
    renderPracticeQuestion();
  };

  window.__removeOrderSlot = (slotIdx) => {
    const cur = state.practiceAnswers[state.practiceIdx];
    if (!cur || cur.submitted || cur.picked[slotIdx] === undefined) return;
    const next = [...cur.picked];
    next.splice(slotIdx, 1);
    cur.picked = next;
    renderPracticeQuestion();
  };

  window.__clearOrderSlots = () => {
    state.practiceAnswers[state.practiceIdx] = { picked: [], submitted: false };
    renderPracticeQuestion();
  };

  window.__submitBunpou2 = () => {
    const q = state.practiceQuestions[state.practiceIdx];
    const cur = state.practiceAnswers[state.practiceIdx];
    if (!cur || cur.picked.length < 4) return;
    cur.submitted = true;
    const isRight =
      JSON.stringify(cur.picked) === JSON.stringify(q.correctOrder);
    if (isRight) state.practiceScore++;
    if (q.grammarId) {
      const prev = window.N2Storage.getCardProgress(q.grammarId);
      window.N2Storage.updateCardProgress(q.grammarId, {
        status: prev.status === "not_started" ? "in_progress" : prev.status,
        reviewCount: (prev.reviewCount || 0) + 1,
        correctCount: isRight
          ? (prev.correctCount || 0) + 1
          : prev.correctCount || 0,
        wrongCount: !isRight
          ? (prev.wrongCount || 0) + 1
          : prev.wrongCount || 0,
      });
      refreshHeaderStats();
    }
    renderPracticeQuestion();
  };

  window.__pickPassageBlank = (bIdx, oIdx) => {
    const cur = state.practiceAnswers[state.practiceIdx] || {
      blanks: {},
      submitted: false,
    };
    if (cur.submitted) return;
    cur.blanks[bIdx] = oIdx;
    state.practiceAnswers[state.practiceIdx] = cur;
    renderPracticeQuestion();
  };

  window.__submitPassage = () => {
    const q = state.practiceQuestions[state.practiceIdx];
    const cur = state.practiceAnswers[state.practiceIdx];
    if (!cur) return;
    cur.submitted = true;
    const allRight = q.blanks.every(
      (b, idx) => cur.blanks[idx] === b.correctIndex,
    );
    if (allRight) state.practiceScore++;
    renderPracticeQuestion();
  };

  window.__nextPractice = () => {
    if (state.practiceIdx + 1 < state.practiceQuestions.length) {
      state.practiceIdx++;
      renderPracticeQuestion();
    } else {
      state.practiceFinished = true;
      window.N2Storage.recordQuizSession({
        mode: "practice",
        score: state.practiceScore,
        total: state.practiceQuestions.length,
      });
      renderPracticeQuestion();
    }
  };

  window.__restartPractice = () => startPracticeSession();

  /* ==================== 4. MOCK EXAM VIEW ==================== */
  function startMockExam() {
    clearInterval(state.mockTimer);
    state.mockQuestions = window.N2ExerciseEngine.buildMockExam();
    state.mockAnswers = {};
    state.mockSubmitted = false;
    state.mockSecondsLeft = 25 * 60;

    state.mockTimer = setInterval(() => {
      if (state.mockSubmitted) {
        clearInterval(state.mockTimer);
        return;
      }
      state.mockSecondsLeft--;
      const timerEl = document.getElementById("mock-timer-badge");
      if (timerEl) {
        const m = String(
          Math.floor(Math.max(0, state.mockSecondsLeft) / 60),
        ).padStart(2, "0");
        const s = String(Math.max(0, state.mockSecondsLeft) % 60).padStart(
          2,
          "0",
        );
        timerEl.textContent = `⏱️ ${m}:${s}`;
      }
      if (state.mockSecondsLeft <= 0) {
        submitMockExam();
      }
    }, 1000);

    renderMockExam();
  }

  function submitMockExam() {
    clearInterval(state.mockTimer);
    state.mockSubmitted = true;
    let correct = 0;
    let totalItems = 0;

    state.mockQuestions.forEach((q, idx) => {
      const ans = state.mockAnswers[idx];
      if (q.type === "bunpou1") {
        totalItems++;
        if (ans === q.correctIndex) correct++;
      } else if (q.type === "bunpou2") {
        totalItems++;
        if (
          Array.isArray(ans) &&
          JSON.stringify(ans) === JSON.stringify(q.correctOrder)
        )
          correct++;
      } else if (q.type === "bunshou") {
        q.blanks.forEach((b, bIdx) => {
          totalItems++;
          if (ans && ans[bIdx] === b.correctIndex) correct++;
        });
      }
    });

    window.N2Storage.recordQuizSession({
      mode: "mock_exam",
      score: correct,
      total: totalItems,
    });
    renderMockExam(correct, totalItems);
  }

  function renderMockExam(finalScore = 0, finalTotal = 0) {
    const stage = document.getElementById("mock-stage");
    if (!stage) return;

    if (!state.mockQuestions.length) {
      stage.innerHTML = `<div class="panel-card" style="text-align:center;padding:36px;">
        <h2 style="font-size:1.35rem;font-weight:900;margin-bottom:8px;">Đề Thi Thử Ngữ Pháp JLPT N2 Chuẩn Cấu Trúc</h2>
        <p style="color:var(--text-muted);max-width:640px;margin:0 auto 18px;">
          Gồm 3 phần thi chuẩn JLPT N2: <strong>12 câu 文の文法1</strong> (Trắc nghiệm) + <strong>5 câu 文の文法2 ★</strong> (Sắp xếp câu) + <strong>2 bài đọc 文章の文法</strong> (Đục lỗ đoạn văn). Thời gian làm bài: <strong>25 phút</strong>.
        </p>
        <button type="button" class="btn btn-primary" onclick="window.__startMockExam()">🚀 Bắt đầu làm bài thi thử</button>
      </div>`;
      return;
    }

    const m = String(
      Math.floor(Math.max(0, state.mockSecondsLeft) / 60),
    ).padStart(2, "0");
    const s = String(Math.max(0, state.mockSecondsLeft) % 60).padStart(2, "0");

    const bannerHtml = state.mockSubmitted
      ? `
      <div class="panel-card" style="margin-bottom:18px;background:var(--secondary-light);border-color:var(--secondary);text-align:center;">
        <h2 style="font-size:1.4rem;font-weight:900;color:var(--secondary);">
          🎓 Kết quả Thi Thử JLPT N2: ${finalScore} / ${finalTotal} câu đúng (${Math.round((finalScore / Math.max(1, finalTotal)) * 100)}%)
        </h2>
        <p style="margin:6px 0 12px;">Xem lại chi tiết đáp án đúng/sai và giải thích bên dưới.</p>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.__startMockExam()">🔄 Làm đề mới</button>
      </div>
    `
      : `
      <div class="studio-nav-bar" style="position:sticky;top:106px;z-index:40;">
        <span style="font-weight:800;">Đề Thi Thử JLPT N2 (19 phần)</span>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="stat-pill" id="mock-timer-badge" style="background:var(--primary-light);color:var(--primary);">⏱️ ${m}:${s}</span>
          <button type="button" class="btn btn-primary btn-sm" onclick="window.__submitMockExam()">📩 Nộp bài & Chấm điểm</button>
        </div>
      </div>
    `;

    const questionsHtml = state.mockQuestions
      .map((q, idx) => {
        const ans = state.mockAnswers[idx];
        if (q.type === "bunpou1") {
          return `
          <div class="panel-card" style="margin-bottom:14px;">
            <div style="font-size:0.82rem;font-weight:800;color:var(--secondary);margin-bottom:6px;">Câu ${idx + 1} · 文の文法1</div>
            <div class="jp" style="font-size:1.15rem;font-weight:700;margin-bottom:10px;">${q.promptJp}</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;">
              ${q.options
                .map((opt, oIdx) => {
                  let cls = "option-btn";
                  if (state.mockSubmitted) {
                    if (oIdx === q.correctIndex) cls += " correct";
                    else if (oIdx === ans) cls += " wrong";
                  } else if (ans === oIdx) {
                    cls += " correct";
                  }
                  return `<button type="button" class="${cls}" ${state.mockSubmitted ? "disabled" : ""} onclick="window.__mockPick1(${idx}, ${oIdx})">
                  ${oIdx + 1}. <span class="jp">${opt.grammar}</span>
                </button>`;
                })
                .join("")}
            </div>
            ${state.mockSubmitted ? `<div style="margin-top:10px;font-size:0.88rem;color:var(--text-muted);">✅ <strong>${q.fullJp}</strong> — ${q.vi}</div>` : ""}
          </div>
        `;
        } else if (q.type === "bunpou2") {
          const picked = Array.isArray(ans) ? ans : [];
          const isRight =
            state.mockSubmitted &&
            JSON.stringify(picked) === JSON.stringify(q.correctOrder);
          return `
          <div class="panel-card" style="margin-bottom:14px;">
            <div style="font-size:0.82rem;font-weight:800;color:var(--warning);margin-bottom:6px;">Câu ${idx + 1} · 文の文法2 ★</div>
            <div class="ordering-slots jp">
              <span>${q.prefix || ""}</span>
              ${[0, 1, 2, 3]
                .map((sIdx) => {
                  const cIdx = picked[sIdx];
                  return `<span class="order-slot ${sIdx === q.starSlot ? "star-slot" : ""}" onclick="window.__mockRemove2(${idx}, ${sIdx})">${cIdx !== undefined ? q.chunks[cIdx] : "＿＿"}</span>`;
                })
                .join("")}
              <span>${q.suffix || ""}</span>
            </div>
            <div class="chunk-pool">
              ${q.chunks
                .map(
                  (ch, cIdx) => `
                <button type="button" class="chunk-btn" ${picked.includes(cIdx) || state.mockSubmitted ? "disabled" : ""} onclick="window.__mockPick2(${idx}, ${cIdx})">${ch}</button>
              `,
                )
                .join("")}
            </div>
            ${
              state.mockSubmitted
                ? `<div style="margin-top:8px;font-size:0.88rem;color:${isRight ? "var(--success)" : "var(--danger)"};">
              ${isRight ? "✅ Đúng" : "❌ Sai"} · Đáp án: <strong class="jp">${q.fullJp}</strong> (${q.explanation})
            </div>`
                : ""
            }
          </div>
        `;
        } else {
          const bAns = ans || {};
          return `
          <div class="panel-card" style="margin-bottom:14px;">
            <div style="font-size:0.82rem;font-weight:800;color:var(--primary);margin-bottom:6px;">Phần ${idx + 1} · 文章の文法 (${q.title})</div>
            <div class="passage-box jp">${q.passageHtml}</div>
            ${q.blanks
              .map(
                (b, bIdx) => `
              <div style="margin-bottom:10px;">
                <strong style="font-size:0.86rem;">Chỗ trống [ ${bIdx + 1} ]:</strong>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;margin-top:4px;">
                  ${b.options
                    .map((opt, oIdx) => {
                      let cls = "option-btn";
                      if (state.mockSubmitted) {
                        if (oIdx === b.correctIndex) cls += " correct";
                        else if (oIdx === bAns[bIdx]) cls += " wrong";
                      } else if (bAns[bIdx] === oIdx) {
                        cls += " correct";
                      }
                      return `<button type="button" class="${cls}" ${state.mockSubmitted ? "disabled" : ""} onclick="window.__mockPick3(${idx}, ${bIdx}, ${oIdx})">
                      ${oIdx + 1}. <span class="jp">${opt}</span>
                    </button>`;
                    })
                    .join("")}
                </div>
                ${state.mockSubmitted ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">💡 ${b.explanation}</div>` : ""}
              </div>
            `,
              )
              .join("")}
          </div>
        `;
        }
      })
      .join("");

    stage.innerHTML = bannerHtml + questionsHtml;
  }

  window.__startMockExam = startMockExam;
  window.__submitMockExam = submitMockExam;
  window.__mockPick1 = (qIdx, oIdx) => {
    if (state.mockSubmitted) return;
    state.mockAnswers[qIdx] = oIdx;
    renderMockExam();
  };
  window.__mockPick2 = (qIdx, cIdx) => {
    if (state.mockSubmitted) return;
    const cur = Array.isArray(state.mockAnswers[qIdx])
      ? state.mockAnswers[qIdx]
      : [];
    if (cur.includes(cIdx) || cur.length >= 4) return;
    state.mockAnswers[qIdx] = [...cur, cIdx];
    renderMockExam();
  };
  window.__mockRemove2 = (qIdx, sIdx) => {
    if (state.mockSubmitted) return;
    const cur = Array.isArray(state.mockAnswers[qIdx])
      ? [...state.mockAnswers[qIdx]]
      : [];
    if (cur[sIdx] === undefined) return;
    cur.splice(sIdx, 1);
    state.mockAnswers[qIdx] = cur;
    renderMockExam();
  };
  window.__mockPick3 = (qIdx, bIdx, oIdx) => {
    if (state.mockSubmitted) return;
    const cur = state.mockAnswers[qIdx] || {};
    cur[bIdx] = oIdx;
    state.mockAnswers[qIdx] = cur;
    renderMockExam();
  };

  /* ==================== 5. DASHBOARD & BACKUP VIEW ==================== */
  function renderDashboard() {
    const container = document.getElementById("dashboard-content");
    if (!container) return;

    const stats = window.N2Storage.getStats();
    const prefs = window.N2Storage.getPreferences();

    const catBarsHtml = Object.entries(categories)
      .map(([key, meta]) => {
        const catItems = items.filter((it) => it.category === key);
        const done = catItems.filter(
          (it) => stats.progressMap[it.id]?.status === "completed",
        ).length;
        const pct = catItems.length
          ? Math.round((done / catItems.length) * 100)
          : 0;
        return `
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:0.88rem;font-weight:700;">
            <span>${meta.icon} ${meta.label}</span>
            <span>${done}/${catItems.length} (${pct}%)</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width:${pct}%;background:${meta.color};"></div>
          </div>
        </div>
      `;
      })
      .join("");

    const historyHtml = stats.quizHistory.length
      ? stats.quizHistory
          .slice(0, 8)
          .map(
            (h) => `
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed var(--border-soft);font-size:0.88rem;">
            <span>${h.mode === "mock_exam" ? "⏱️ Thi thử JLPT N2" : "✍️ Luyện tập"} · ${new Date(h.date).toLocaleString("vi-VN")}</span>
            <strong>${h.score}/${h.total}</strong>
          </div>
        `,
          )
          .join("")
      : `<p style="color:var(--text-muted);font-size:0.9rem;">Chưa có lịch sử làm bài kiểm tra nào.</p>`;

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value" style="color:var(--success);">${stats.completed}</div>
          <div class="stat-label">Đã thuộc lòng (/139)</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--warning);">${stats.inProgress}</div>
          <div class="stat-label">Đang học</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--text-muted);">${stats.notStarted}</div>
          <div class="stat-label">Chưa học</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.accuracy}%</div>
          <div class="stat-label">Độ chính xác bài tập</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--secondary);">${stats.streak}</div>
          <div class="stat-label">Chuỗi ngày học liên tiếp</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--accent-gold);">${stats.bookmarked} / ${stats.difficult}</div>
          <div class="stat-label">Đánh dấu ⭐ / Hay sai ⚠️</div>
        </div>
      </div>

      <div class="studio-layout">
        <div class="panel-card">
          <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:14px;">📈 Tiến độ theo 12 nhóm ngữ pháp N2</h3>
          ${catBarsHtml}
        </div>

        <div style="display:grid;gap:18px;">
          <div class="panel-card">
            <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:12px;">⚙️ Cài đặt học tập & Âm thanh</h3>
            <div style="display:grid;gap:12px;font-size:0.92rem;">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;">
                <input type="checkbox" id="pref-furigana" ${prefs.showFurigana ? "checked" : ""}>
                Hiển thị phiên âm Furigana trên Kanji
              </label>
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;">
                <input type="checkbox" id="pref-autoplay" ${prefs.autoPlayAudio ? "checked" : ""}>
                Tự động phát âm câu mẫu khi mở thẻ Studio
              </label>
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;">
                <input type="checkbox" id="pref-anim" ${prefs.animationEnabled !== false ? "checked" : ""}>
                Bật sân khấu Animation 3 cảnh minh họa
              </label>
              <div>
                <label style="font-weight:700;display:block;margin-bottom:4px;">Tốc độ đọc giọng Nhật: <span id="rate-val">${prefs.speechRate || 1.0}x</span></label>
                <input type="range" id="pref-rate" min="0.7" max="1.3" step="0.1" value="${prefs.speechRate || 1.0}" style="width:100%;">
              </div>
              <div>
                <label style="font-weight:700;display:block;margin-bottom:4px;">Kết nối máy chủ AI</label>
                <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 8px;">API key được lưu ở máy chủ, không lưu trong trình duyệt.</p>
                <button type="button" class="btn btn-outline btn-sm" id="btn-test-api" style="white-space:nowrap;">🔌 Kiểm tra máy chủ AI</button>
              </div>
            </div>
          </div>

          <div class="panel-card">
            <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:10px;">💾 Sao lưu & Khôi phục dữ liệu học</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">
              Dữ liệu tiến độ của bạn được lưu tự động trên trình duyệt. Bạn có thể xuất file JSON để chuyển sang máy khác.
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-export-json">📥 Xuất file JSON</button>
              <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                📤 Nhập file JSON
                <input type="file" id="inp-import-json" accept=".json" style="display:none;">
              </label>
              <button type="button" class="btn btn-outline btn-sm" id="btn-reset-all" style="color:var(--danger);border-color:#E5A1A1;">🗑️ Xóa toàn bộ tiến độ</button>
            </div>
          </div>

          <div class="panel-card">
            <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:10px;">🕒 Lịch sử luyện tập & Thi thử gần đây</h3>
            ${historyHtml}
          </div>
        </div>
      </div>
    `;

    document.getElementById("pref-furigana").onchange = (e) => {
      window.N2Storage.updatePreferences({ showFurigana: e.target.checked });
      applyPreferencesUI();
    };
    document.getElementById("pref-autoplay").onchange = (e) => {
      window.N2Storage.updatePreferences({ autoPlayAudio: e.target.checked });
    };
    document.getElementById("pref-anim").onchange = (e) => {
      window.N2Storage.updatePreferences({
        animationEnabled: e.target.checked,
      });
    };
    document.getElementById("pref-rate").oninput = (e) => {
      const val = Number(e.target.value);
      document.getElementById("rate-val").textContent = `${val}x`;
      window.N2Storage.updatePreferences({ speechRate: val });
    };
    const testApiBtn = document.getElementById("btn-test-api");
    if (testApiBtn) {
      testApiBtn.onclick = () => {
        if (typeof window.testAIConnection === "function") {
          window.testAIConnection();
        } else {
          showToast("⚠️ Chưa nạp hàm testAIConnection!");
        }
      };
    }

    document.getElementById("btn-export-json").onclick = () => {
      window.N2Storage.exportBackup();
      showToast("📥 Đang tải xuống file sao lưu JSON...");
    };
    document.getElementById("inp-import-json").onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.N2Storage.importBackup(reader.result, true);
          refreshHeaderStats();
          renderDashboard();
          showToast("✅ Đã khôi phục và gộp dữ liệu học thành công!");
        } catch (err) {
          showToast("❌ Lỗi file JSON: " + err.message);
        }
      };
      reader.readAsText(file);
    };
    document.getElementById("btn-reset-all").onclick = () => {
      if (
        confirm(
          "Bạn có chắc chắn muốn xóa toàn bộ tiến độ học và làm lại từ đầu?",
        )
      ) {
        window.N2Storage.resetAll();
        refreshHeaderStats();
        renderDashboard();
        showToast("Đã đặt lại toàn bộ dữ liệu học.");
      }
    };
  }

  // Kiểm tra backend Local AI (Ollama) trên máy tính.
  async function testAIConnection() {
    if (!window.N2AIService) {
      window.showToast("❌ Chưa nạp Local AI Service.");
      return false;
    }
    window.showToast("⏳ Đang kiểm tra máy chủ AI...");
    try {
      const result = await window.N2AIService.testConnection();
      window.showToast(`✅ Máy chủ AI hoạt động${result.model ? ` (${result.model})` : ""}!`);
      return true;
    } catch (err) {
      console.error("AI backend connection error:", err);
      window.showToast("❌ Không kết nối được máy chủ AI: " + err.message);
      return false;
    }
  }

  window.testAIConnection = testAIConnection;

  /* ==================== INITIALIZATION ==================== */
  document.addEventListener("DOMContentLoaded", () => {
    // Dọn khóa API Gemini cũ từ các phiên bản trước (nếu có).
    try {
      window.N2Storage.updatePreferences({ aiApiKey: "" });
      localStorage.removeItem("jlpt_n2_gemini_api_key");
    } catch (storageError) {
      console.warn("Không thể dọn API key cũ khỏi bộ nhớ trình duyệt:", storageError);
    }
    applyPreferencesUI();
    refreshHeaderStats();

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    const furiBtn = document.getElementById("btn-toggle-furigana");
    if (furiBtn) {
      furiBtn.addEventListener("click", () => {
        const cur = window.N2Storage.getPreferences().showFurigana;
        window.N2Storage.updatePreferences({ showFurigana: !cur });
        applyPreferencesUI();
      });
    }

    const searchInp = document.getElementById("library-search");
    if (searchInp) {
      searchInp.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderLibraryGrid();
      });
    }

    initPracticeControls();
    const startPracBtn = document.getElementById("btn-start-practice");
    if (startPracBtn)
      startPracBtn.addEventListener("click", startPracticeSession);

    const aiPracBtn = document.getElementById("btn-ai-practice");
    if (aiPracBtn)
      aiPracBtn.addEventListener("click", generateSingleAIPractice);
    const savedAIButton = document.getElementById("btn-view-saved-ai");
    if (savedAIButton) savedAIButton.addEventListener("click", () => {
      const panel = document.getElementById("saved-ai-panel");
      if (panel && !panel.hidden) panel.hidden = true;
      else renderSavedAIQuestions();
    });
    refreshSavedAIQuestionCount();

    // Keyboard shortcuts in Studio view
    document.addEventListener("keydown", (e) => {
      if (state.activeTab !== "studio") return;
      if (
        ["INPUT", "SELECT", "TEXTAREA"].includes(
          document.activeElement?.tagName,
        )
      )
        return;
      if (e.key === "ArrowLeft") openCardAt(state.selectedIndex - 1);
      else if (e.key === "ArrowRight") openCardAt(state.selectedIndex + 1);
    });

    renderLibrary();
    renderPracticeQuestion();
    renderMockExam();
  });
})();
