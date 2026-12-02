(function () {
  "use strict";

  const NOTES_KEY = "n2_studio_personal_notes_v1";
  const EXT_PREFS_KEY = "n2_studio_ext_prefs_v1";

  const items = () =>
    window.N2Data && window.N2Data.items ? window.N2Data.items : [];
  const categories = () =>
    window.N2Data && window.N2Data.categories ? window.N2Data.categories : {};

  const extState = {
    romajiIndex: new Map(),
    clozeMode: false,
    srsFilter: "due",
    srsQueue: [],
    srsCursor: 0,
    srsFlipped: false,
    srsSessionDone: 0,
    compPrimaryId: null,
    compSecondaryId: null,
    compQuiz: null,
    compQuizIdx: 0,
    compQuizScore: 0,
    cmdResults: [],
    cmdSelectedIdx: 0,
  };

  /* ==================== DATA ENRICHMENT WITH 139 MEMORY HOOKS ==================== */
  function enrichItemsWithHooks() {
    const hooksMap = window.N2_MEMORY_HOOKS || {};
    items().forEach((it) => {
      const h = hooksMap[it.number];
      if (!h) return;
      it.hook = h.hook || "";
      it.register = h.register || "";
      it.confusableNumbers = Array.isArray(h.confusable) ? h.confusable : [];
      it.bonusExample = h.ex || null;
    });
  }

  function stripFuriganaBrackets(str) {
    return String(str || "").replace(/\[[^\]]+\]/g, "");
  }

  function renderRubyFromBrackets(str) {
    const escaped = escHtml(str);
    return escaped.replace(
      /([一-龯々ヶ〆ぁ-んァ-ヶー]+)\[([^\]]+)\]/g,
      "<ruby>$1<rt>$2</rt></ruby>",
    );
  }

  /* ==================== STORAGE HELPERS ==================== */
  function getExtPrefs() {
    try {
      return Object.assign(
        { darkTheme: false, alwaysShowVi: false, dailyGoal: 10 },
        JSON.parse(localStorage.getItem(EXT_PREFS_KEY) || "{}"),
      );
    } catch {
      return { darkTheme: false, alwaysShowVi: false, dailyGoal: 10 };
    }
  }

  function saveExtPrefs(patch) {
    const next = Object.assign(getExtPrefs(), patch);
    localStorage.setItem(EXT_PREFS_KEY, JSON.stringify(next));
    return next;
  }

  function getNotesMap() {
    try {
      return JSON.parse(localStorage.getItem(NOTES_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveCardNote(cardId, text) {
    const map = getNotesMap();
    if (text && text.trim()) map[cardId] = text.trim();
    else delete map[cardId];
    localStorage.setItem(NOTES_KEY, JSON.stringify(map));
  }

  function showExtToast(msg) {
    const el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==================== KANA TO ROMAJI INDEXER ==================== */
  const KANA_MAP = {
    きゃ: "kya",
    きゅ: "kyu",
    きょ: "kyo",
    しゃ: "sha",
    しゅ: "shu",
    しょ: "sho",
    ちゃ: "cha",
    ちゅ: "chu",
    ちょ: "cho",
    にゃ: "nya",
    にゅ: "nyu",
    にょ: "nyo",
    ひゃ: "hya",
    ひゅ: "hyu",
    ひょ: "hyo",
    みゃ: "mya",
    みゅ: "myu",
    みょ: "myo",
    りゃ: "rya",
    りゅ: "ryu",
    りょ: "ryo",
    ぎゃ: "gya",
    ぎゅ: "gyu",
    ぎょ: "gyo",
    じゃ: "ja",
    じゅ: "ju",
    じょ: "jo",
    びゃ: "bya",
    びゅ: "byu",
    びょ: "byo",
    ぴゃ: "pya",
    ぴゅ: "pyu",
    ぴょ: "pyo",
    あ: "a",
    い: "i",
    う: "u",
    え: "e",
    お: "o",
    か: "ka",
    き: "ki",
    く: "ku",
    け: "ke",
    こ: "ko",
    さ: "sa",
    し: "shi",
    す: "su",
    せ: "se",
    そ: "so",
    た: "ta",
    ち: "chi",
    つ: "tsu",
    て: "te",
    と: "to",
    な: "na",
    に: "ni",
    ぬ: "nu",
    ね: "ne",
    の: "no",
    は: "ha",
    ひ: "hi",
    ふ: "fu",
    へ: "he",
    ほ: "ho",
    ま: "ma",
    み: "mi",
    む: "mu",
    め: "me",
    も: "mo",
    や: "ya",
    ゆ: "yu",
    よ: "yo",
    ら: "ra",
    り: "ri",
    る: "ru",
    れ: "re",
    ろ: "ro",
    わ: "wa",
    を: "wo",
    ん: "n",
    が: "ga",
    ぎ: "gi",
    ぐ: "gu",
    げ: "ge",
    ご: "go",
    ざ: "za",
    じ: "ji",
    ず: "zu",
    ぜ: "ze",
    ぞ: "zo",
    だ: "da",
    ぢ: "ji",
    づ: "zu",
    で: "de",
    ど: "do",
    ば: "ba",
    び: "bi",
    ぶ: "bu",
    べ: "be",
    ぼ: "bo",
    ぱ: "pa",
    ぴ: "pi",
    ぷ: "pu",
    ぺ: "pe",
    ぽ: "po",
  };

  function kanaToRomaji(kanaStr) {
    const clean = String(kanaStr || "")
      .replace(/[〜～（）()・／/\s]/g, "")
      .replace(/[ァ-ヶ]/g, (ch) =>
        String.fromCharCode(ch.charCodeAt(0) - 0x60),
      );
    let out = "";
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      const two = clean.slice(i, i + 2);
      if (ch === "っ" && i + 1 < clean.length) {
        const nextTwo = clean.slice(i + 1, i + 3);
        const nextRomaji = KANA_MAP[nextTwo] || KANA_MAP[clean[i + 1]] || "";
        if (nextRomaji) out += nextRomaji[0];
        continue;
      }
      if (KANA_MAP[two]) {
        out += KANA_MAP[two];
        i++;
      } else if (KANA_MAP[ch]) {
        out += KANA_MAP[ch];
      } else {
        out += ch;
      }
    }
    return out;
  }

  function buildSearchIndex() {
    extState.romajiIndex.clear();
    items().forEach((it, idx) => {
      const romaji = kanaToRomaji(it.kana || it.grammar);
      const compact = romaji.replace(/wo/g, "o");
      extState.romajiIndex.set(it.id, {
        idx,
        item: it,
        romaji,
        searchable:
          `${it.number} ${it.grammar} ${it.kana} ${romaji} ${compact} ${it.meaning} ${it.memoryCore} ${it.hook || ""} ${it.register || ""}`.toLowerCase(),
      });
    });
  }

  /* ==================== ENHANCED JAPANESE SPEECH ==================== */
  function speakEnhancedJP(text, rateOverride) {
    const cleanText = stripFuriganaBrackets(text);
    if (!("speechSynthesis" in window) || !cleanText) return;
    window.speechSynthesis.cancel();
    const prefs = window.N2Storage
      ? window.N2Storage.getPreferences()
      : { speechRate: 1.0 };
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "ja-JP";
    const voices = window.speechSynthesis.getVoices() || [];
    const jpVoice =
      voices.find(
        (v) =>
          /ja[-_]JP/i.test(v.lang) &&
          /Google|Nanami|Kyoko|Haruka|Microsoft/i.test(v.name),
      ) || voices.find((v) => /ja[-_]JP/i.test(v.lang));
    if (jpVoice) utter.voice = jpVoice;
    utter.rate = rateOverride || Number(prefs.speechRate) || 1.0;
    window.speechSynthesis.speak(utter);
  }

  function speakDialogueSequence(textA, textB) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const prefs = window.N2Storage
      ? window.N2Storage.getPreferences()
      : { speechRate: 1.0 };
    const u1 = new SpeechSynthesisUtterance(stripFuriganaBrackets(textA));
    u1.lang = "ja-JP";
    u1.rate = Number(prefs.speechRate) || 1.0;
    u1.onend = () => {
      setTimeout(() => {
        const u2 = new SpeechSynthesisUtterance(stripFuriganaBrackets(textB));
        u2.lang = "ja-JP";
        u2.rate = Number(prefs.speechRate) || 1.0;
        window.speechSynthesis.speak(u2);
      }, 320);
    };
    window.speechSynthesis.speak(u1);
  }

  /* ==================== NAVIGATION & JUMP HELPERS ==================== */
  function jumpToStudioCard(cardId) {
    const list = items();
    const idx = list.findIndex((x) => x.id === cardId);
    if (idx < 0) return;

    const studioTabBtn = document.querySelector('.nav-tab[data-tab="studio"]');
    if (studioTabBtn) studioTabBtn.click();

    requestAnimationFrame(() => {
      const sel = document.getElementById("studio-card-select");
      if (sel) {
        sel.value = String(idx);
        sel.dispatchEvent(new Event("change"));
      }
    });
  }

  function openComparePair(cardIdA, cardIdB) {
    const list = items();
    const cardA = list.find((x) => x.id === cardIdA) || list[0];
    if (!cardA) return;
    extState.compPrimaryId = cardA.id;
    if (cardIdB && list.some((x) => x.id === cardIdB)) {
      extState.compSecondaryId = cardIdB;
    } else if (cardA.confusableNumbers && cardA.confusableNumbers.length) {
      const target = list.find((x) => x.number === cardA.confusableNumbers[0]);
      extState.compSecondaryId = target
        ? target.id
        : (list[1] && list[1].id) || cardA.id;
    } else {
      const sameCat = list.find(
        (x) => x.category === cardA.category && x.id !== cardA.id,
      );
      extState.compSecondaryId = sameCat
        ? sameCat.id
        : (list[1] && list[1].id) || cardA.id;
    }
    extState.compQuiz = null;
    activateExtensionTab("compare-studio");
  }

  function activateExtensionTab(tabId) {
    if (window.N2AnimEngine) window.N2AnimEngine.stopLoop();
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${tabId}`);
    });
    if (tabId === "srs-review") renderSRSView();
    if (tabId === "compare-studio") renderCompareView();
  }

  /* ==================== LIBRARY GRID & ROMAJI SEARCH ENHANCEMENTS ==================== */
  function enhanceLibraryCards() {
    const grid = document.getElementById("library-grid");
    if (!grid) return;
    const byNum = new Map(items().map((it) => [it.number, it]));

    grid.querySelectorAll(".grammar-card").forEach((cardEl) => {
      if (cardEl.dataset.extHooked) return;
      cardEl.dataset.extHooked = "1";
      const numEl = cardEl.querySelector(".g-num");
      if (!numEl) return;
      const num = Number(numEl.textContent.replace("#", "").trim());
      const item = byNum.get(num);
      if (!item) return;

      if (item.register) {
        const regSpan = document.createElement("span");
        regSpan.className = "ext-register-badge";
        regSpan.textContent = item.register;
        numEl.parentNode.insertBefore(regSpan, numEl.nextSibling);
      }

      if (item.hook) {
        const hookDiv = document.createElement("div");
        hookDiv.className = "ext-card-hook-mini";
        hookDiv.textContent = `⚡ ${item.hook}`;
        const footer = cardEl.querySelector(".g-card-footer");
        if (footer) cardEl.insertBefore(hookDiv, footer);
        else cardEl.appendChild(hookDiv);
      }
    });
  }

  function attachRomajiSearchHelper() {
    const searchInp = document.getElementById("library-search");
    if (!searchInp || searchInp.dataset.extBound) return;
    searchInp.dataset.extBound = "1";
    searchInp.placeholder =
      "Tìm mẫu ngữ pháp, mẹo nhớ, ý nghĩa hoặc gõ Romaji (vd: bakarini, kaneru)...";

    const bar = document.createElement("div");
    bar.id = "ext-romaji-suggestions";
    bar.className = "ext-romaji-bar";
    bar.style.display = "none";
    const toolbar = searchInp.closest(".library-toolbar");
    if (toolbar) toolbar.insertBefore(bar, toolbar.children[1] || null);

    searchInp.addEventListener("input", () => {
      const q = searchInp.value.trim().toLowerCase();
      if (!q || !/^[a-z0-9\s-]+$/.test(q)) {
        bar.style.display = "none";
        return;
      }
      const matches = [];
      extState.romajiIndex.forEach((entry) => {
        if (entry.searchable.includes(q)) matches.push(entry);
      });
      if (!matches.length) {
        bar.style.display = "none";
        return;
      }
      bar.style.display = "flex";
      bar.innerHTML =
        `<span style="font-weight:800;color:var(--warning);">🔤 Gợi ý Romaji (${matches.length}):</span>` +
        matches
          .slice(0, 8)
          .map(
            (m) =>
              `<button type="button" class="ext-romaji-chip" data-id="${m.item.id}">#${m.item.number} ${escHtml(m.item.grammar)} <small style="opacity:0.75;">(${escHtml(m.romaji)})</small></button>`,
          )
          .join("");

      bar.querySelectorAll(".ext-romaji-chip").forEach((chip) => {
        chip.onclick = () => jumpToStudioCard(chip.dataset.id);
      });
    });
  }

  /* ==================== STUDIO CARD ENHANCEMENTS ==================== */
  function prefetchNeighborImages(currentNum) {
    const total = items().length || 139;
    [currentNum - 1, currentNum + 1].forEach((n) => {
      const normalized = ((n - 1 + total) % total) + 1;
      const img = new Image();
      img.src = `images/grammar_${String(normalized).padStart(3, "0")}.png`;
    });
  }

  function enhanceStudioCard() {
    const studioContent = document.getElementById("studio-content");
    const sel = document.getElementById("studio-card-select");
    if (
      !studioContent ||
      !sel ||
      studioContent.dataset.extEnhanced === sel.value
    )
      return;

    const idx = Number(sel.value) || 0;
    const card = items()[idx];
    if (!card) return;
    studioContent.dataset.extEnhanced = String(idx);

    prefetchNeighborImages(card.number);

    // 1. Add Romaji + Register pill above hero grammar
    const hero = studioContent.querySelector(".hero-grammar");
    if (hero && !studioContent.querySelector(".ext-romaji-tag")) {
      const romaji = kanaToRomaji(card.kana || card.grammar);
      const wrap = document.createElement("div");
      wrap.style.marginBottom = "6px";
      wrap.innerHTML =
        `<span class="ext-romaji-tag">🔤 ${escHtml(card.kana || "")} · /${escHtml(romaji)}/</span>` +
        (card.register
          ? `<span class="ext-register-badge">🏷️ ${escHtml(card.register)}</span>`
          : "");
      hero.parentNode.insertBefore(wrap, hero);
    }

    const leftCol = studioContent.querySelectorAll(".panel-card")[0];
    const rightCol = studioContent.querySelectorAll(".panel-card")[1];

    // 2. Inject Prominent Memory Hook Box in Left Column
    if (leftCol && card.hook && !leftCol.querySelector(".ext-hook-box")) {
      const hookBox = document.createElement("div");
      hookBox.className = "ext-hook-box";
      hookBox.innerHTML = `
        <div class="ext-hook-title">⚡ Mẹo nhớ siêu tốc (Âm thanh & Hình ảnh)</div>
        <div class="ext-hook-text">${escHtml(card.hook)}</div>
      `;
      const formationBox = leftCol.querySelector(".formation-box");
      if (formationBox && formationBox.nextSibling) {
        leftCol.insertBefore(hookBox, formationBox.nextSibling);
      } else {
        leftCol.appendChild(hookBox);
      }
    }

    // 3. Inject Confusable Grammar Quick-Compare Bar
    if (
      leftCol &&
      card.confusableNumbers &&
      card.confusableNumbers.length &&
      !leftCol.querySelector(".ext-confusable-bar")
    ) {
      const list = items();
      const targets = card.confusableNumbers
        .map((num) => list.find((x) => x.number === num))
        .filter(Boolean);
      if (targets.length) {
        const bar = document.createElement("div");
        bar.className = "ext-confusable-bar";
        bar.innerHTML =
          `<strong style="color:var(--primary);">⚖️ Dễ nhầm với:</strong>` +
          targets
            .map(
              (t) =>
                `<button type="button" class="chip ext-jump-comp" data-tid="${t.id}" title="So sánh trực tiếp với #${t.number}">#${t.number} ${escHtml(t.grammar)}</button>`,
            )
            .join("");
        leftCol.appendChild(bar);
        bar.querySelectorAll(".ext-jump-comp").forEach((b) => {
          b.onclick = () => openComparePair(card.id, b.dataset.tid);
        });
      }
    }

    // 4. Add Active Recall Study Toolbar above examples in Right Column
    if (rightCol && !rightCol.querySelector(".ext-studio-tools")) {
      const prefs = getExtPrefs();
      const tools = document.createElement("div");
      tools.className = "ext-studio-tools";
      tools.innerHTML = `
        <span style="font-size:0.82rem;font-weight:800;color:var(--text-muted);">🛠️ Chế độ luyện nhớ:</span>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="btn btn-outline btn-xs ${prefs.alwaysShowVi ? "active-toggle" : ""}" id="ext-btn-vi">
            🇻🇳 Dịch sẵn: ${prefs.alwaysShowVi ? "BẬT" : "TẮT"}
          </button>
          <button type="button" class="btn btn-outline btn-xs ${extState.clozeMode ? "active-toggle" : ""}" id="ext-btn-cloze">
            🙈 Che mẫu N2: ${extState.clozeMode ? "BẬT" : "TẮT"}
          </button>
          <button type="button" class="btn btn-outline btn-xs" id="ext-btn-slow">🐢 Đọc chậm 0.75x</button>
          <button type="button" class="btn btn-outline btn-xs" id="ext-btn-comp">⚖️ So sánh sâu</button>
        </div>
      `;
      const exHeading = Array.from(rightCol.querySelectorAll("h3")).find((h) =>
        h.textContent.includes("Câu ví dụ"),
      );
      if (exHeading) rightCol.insertBefore(tools, exHeading);
      else rightCol.appendChild(tools);

      // Append bonus furigana example from hook dataset if distinct from existing examples
      if (card.bonusExample && card.bonusExample.jp) {
        const plainBonus = stripFuriganaBrackets(card.bonusExample.jp);
        const alreadyExists = (card.examples || []).some(
          (e) => stripFuriganaBrackets(e.jp) === plainBonus,
        );
        if (!alreadyExists) {
          const bonusDiv = document.createElement("div");
          bonusDiv.className = "example-item";
          bonusDiv.style.borderLeft = "3px solid var(--accent-gold)";
          bonusDiv.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-size:0.75rem;font-weight:800;color:var(--warning);">✨ Ví dụ bổ sung (Furigana)</span>
              <button type="button" class="btn btn-outline btn-xs" id="ext-btn-speak-bonus">🔊 Nghe</button>
            </div>
            <div class="example-jp jp">${renderRubyFromBrackets(card.bonusExample.jp)}</div>
            <div style="font-size:0.88rem;color:var(--text-muted);margin-top:4px;">🇻🇳 ${escHtml(card.bonusExample.vi)}</div>
          `;
          const lastEx = Array.from(
            rightCol.querySelectorAll(".example-item"),
          ).pop();
          if (lastEx && lastEx.nextSibling)
            rightCol.insertBefore(bonusDiv, lastEx.nextSibling);
          else rightCol.appendChild(bonusDiv);

          const spBonus = document.getElementById("ext-btn-speak-bonus");
          if (spBonus) spBonus.onclick = () => speakEnhancedJP(plainBonus);
        }
      }

      // Wrap grammar stem inside example sentences for Cloze masking
      const stem = String(card.grammar || "")
        .replace(/^〜|（.*?）/g, "")
        .trim();
      if (stem.length >= 2) {
        rightCol.querySelectorAll(".example-jp").forEach((el) => {
          if (
            !el.querySelector(".ext-cloze-mask") &&
            el.textContent.includes(stem)
          ) {
            el.innerHTML = el.innerHTML.replace(
              stem,
              `<span class="ext-cloze-mask" title="Chạm để hiện mẫu ngữ pháp">${stem}</span>`,
            );
          }
        });
      }

      document.getElementById("ext-btn-vi").onclick = (e) => {
        const next = saveExtPrefs({
          alwaysShowVi: !getExtPrefs().alwaysShowVi,
        });
        document.body.classList.toggle("always-show-vi", next.alwaysShowVi);
        e.currentTarget.classList.toggle("active-toggle", next.alwaysShowVi);
        e.currentTarget.textContent = `🇻🇳 Dịch sẵn: ${next.alwaysShowVi ? "BẬT" : "TẮT"}`;
      };

      document.getElementById("ext-btn-cloze").onclick = (e) => {
        extState.clozeMode = !extState.clozeMode;
        document.body.classList.toggle("ext-cloze-mode", extState.clozeMode);
        e.currentTarget.classList.toggle("active-toggle", extState.clozeMode);
        e.currentTarget.textContent = `🙈 Che mẫu N2: ${extState.clozeMode ? "BẬT" : "TẮT"}`;
      };

      document.getElementById("ext-btn-slow").onclick = () =>
        speakEnhancedJP(card.example, 0.75);
      document.getElementById("ext-btn-comp").onclick = () =>
        openComparePair(card.id);
    }

    // 5. Add Full Dialogue Play Button
    if (card.dialogue && rightCol) {
      const dlgBlock = Array.from(
        rightCol.querySelectorAll(".pedagogy-block"),
      ).find((b) => b.textContent.includes("Hội thoại ngữ cảnh"));
      const h4 = dlgBlock && dlgBlock.querySelector("h4");
      if (h4 && !h4.querySelector("#ext-btn-play-dlg")) {
        h4.style.display = "flex";
        h4.style.justifyContent = "space-between";
        h4.style.alignItems = "center";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "ext-btn-play-dlg";
        btn.className = "btn btn-outline btn-xs";
        btn.textContent = "🎭 Nghe cả hội thoại A↔B";
        btn.onclick = () =>
          speakDialogueSequence(
            card.dialogue.speakerA.jp,
            card.dialogue.speakerB.jp,
          );
        h4.appendChild(btn);
      }
    }

    // 6. Add Personal Study Notes Box in Left Column
    if (leftCol && !leftCol.querySelector(".ext-note-box")) {
      const notes = getNotesMap();
      const noteDiv = document.createElement("div");
      noteDiv.className = "ext-note-box";
      noteDiv.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:0.84rem;color:var(--secondary);">📝 Ghi chú cá nhân & Câu tự đặt</strong>
          <span id="ext-note-status" style="font-size:0.76rem;color:var(--text-muted);">Tự động lưu</span>
        </div>
        <textarea class="ext-note-textarea" id="ext-note-input" placeholder="Ghi lại mẹo nhớ riêng, cụm từ hay đi kèm hoặc câu ví dụ bạn tự đặt cho mẫu ${escHtml(card.grammar)}...">${escHtml(notes[card.id] || "")}</textarea>
      `;
      leftCol.appendChild(noteDiv);

      const ta = document.getElementById("ext-note-input");
      const st = document.getElementById("ext-note-status");
      ta.addEventListener("input", () => {
        saveCardNote(card.id, ta.value);
        st.textContent = "✅ Đã lưu";
        clearTimeout(ta._t);
        ta._t = setTimeout(() => (st.textContent = "Tự động lưu"), 1500);
      });
    }
  }

  /* ==================== TAB: SRS ACTIVE RECALL FLASHCARDS ==================== */
  function buildSRSQueue() {
    const stats = window.N2Storage
      ? window.N2Storage.getStats()
      : { progressMap: {} };
    const now = Date.now();
    const list = items();

    if (extState.srsFilter === "due") {
      extState.srsQueue = list.filter((it) => {
        const p = stats.progressMap[it.id];
        if (!p) return true;
        if (p.nextReview && p.nextReview <= now) return true;
        return p.status !== "completed";
      });
    } else if (extState.srsFilter === "difficult") {
      extState.srsQueue = list.filter(
        (it) => stats.progressMap[it.id]?.isDifficult,
      );
    } else if (extState.srsFilter === "bookmarked") {
      extState.srsQueue = list.filter(
        (it) => stats.progressMap[it.id]?.isBookmarked,
      );
    } else {
      extState.srsQueue = [...list];
    }
    extState.srsCursor = 0;
    extState.srsFlipped = false;
  }

  function renderSRSView() {
    const host = document.getElementById("view-srs-review");
    if (!host) return;
    if (!extState.srsQueue.length) buildSRSQueue();

    const prefs = getExtPrefs();
    const goalPct = Math.min(
      100,
      Math.round((extState.srsSessionDone / prefs.dailyGoal) * 100),
    );
    const card = extState.srsQueue[extState.srsCursor];

    const filterHeader = `
      <div class="library-toolbar" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <h2 style="font-size:1.15rem;font-weight:900;">🧠 Ôn Tập Chủ Động (Active Recall SRS)</h2>
          <p style="font-size:0.86rem;color:var(--text-muted);">Nhìn mẫu ngữ pháp → Tự nhẩm ý nghĩa & mẹo nhớ → Lật thẻ kiểm tra & chấm mức nhớ.</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <select class="form-select" id="ext-srs-filter" style="width:auto;">
            <option value="due" ${extState.srsFilter === "due" ? "selected" : ""}>📅 Cần ôn hôm nay / Chưa thuộc</option>
            <option value="difficult" ${extState.srsFilter === "difficult" ? "selected" : ""}>⚠️ Danh sách Hay sai</option>
            <option value="bookmarked" ${extState.srsFilter === "bookmarked" ? "selected" : ""}>⭐ Danh sách Đánh dấu</option>
            <option value="all" ${extState.srsFilter === "all" ? "selected" : ""}>📚 Toàn bộ 139 mẫu</option>
          </select>
          <span class="stat-pill" style="background:var(--secondary-light);color:var(--secondary);">
            🎯 Mục tiêu phiên: ${extState.srsSessionDone}/${prefs.dailyGoal} thẻ (${goalPct}%)
          </span>
        </div>
      </div>
    `;

    if (!card) {
      host.innerHTML =
        filterHeader +
        `<div class="panel-card" style="text-align:center;padding:42px;">
          <div style="font-size:2.4rem;margin-bottom:8px;">🎉</div>
          <h3 style="font-size:1.25rem;font-weight:900;margin-bottom:6px;">Không còn thẻ nào trong bộ lọc này!</h3>
          <p style="color:var(--text-muted);margin-bottom:16px;">Bạn đã hoàn thành toàn bộ thẻ trong nhóm đã chọn. Hãy chuyển sang bộ lọc khác để luyện tiếp.</p>
          <button type="button" class="btn btn-primary" id="ext-srs-reset-all">📚 Ôn tập toàn bộ 139 mẫu</button>
        </div>`;
      const btn = document.getElementById("ext-srs-reset-all");
      if (btn)
        btn.onclick = () => {
          extState.srsFilter = "all";
          buildSRSQueue();
          renderSRSView();
        };
      bindSRSFilterSelect();
      return;
    }

    const cat = categories()[card.category] || {
      label: card.categoryLabel,
      color: "#D96B43",
      icon: "📘",
    };
    const prog = window.N2Storage
      ? window.N2Storage.getCardProgress(card.id)
      : { srsLevel: 0 };
    const ex = (card.examples && card.examples[0]) || {
      jp: card.example,
      vi: "",
    };

    host.innerHTML =
      filterHeader +
      `
      <div class="ext-flashcard-wrap">
        <div class="ext-flashcard">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="g-cat-tag" style="background:${cat.color}">${cat.icon} ${cat.label}</span>
              ${card.register ? `<span class="ext-register-badge">${escHtml(card.register)}</span>` : ""}
            </div>
            <span style="font-size:0.84rem;font-weight:700;color:var(--text-muted);">
              Thẻ ${extState.srsCursor + 1} / ${extState.srsQueue.length} · #${card.number} · SRS Lv.${prog.srsLevel || 0}
            </span>
          </div>

          ${
            !extState.srsFlipped
              ? `
            <div class="ext-fc-front-center">
              <div class="ext-romaji-tag">🔤 ${escHtml(card.kana || "")}</div>
              <div class="ext-fc-grammar jp">${escHtml(card.grammar)}</div>
              <p class="ext-fc-hint">Hãy tự nhớ lại: <strong>Ý nghĩa tiếng Việt</strong>, <strong>Cách chia (接続)</strong> và <strong>Mẹo nhớ</strong> trước khi lật thẻ!</p>
              <div style="margin-top:22px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" id="ext-fc-flip">🔄 Lật thẻ xem đáp án (Space)</button>
                <button type="button" class="btn btn-outline" id="ext-fc-speak">🔊 Nghe câu mẫu</button>
              </div>
            </div>
          `
              : `
            <div class="ext-fc-back" style="margin-top:12px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <h3 class="jp" style="font-size:1.6rem;font-weight:900;">${escHtml(card.grammar)}</h3>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-outline btn-xs" id="ext-fc-speak">🔊 Đọc</button>
                  <button type="button" class="btn btn-secondary btn-xs" id="ext-fc-open-studio">🎬 Mở Studio</button>
                </div>
              </div>
              <div style="font-size:1.12rem;font-weight:800;color:var(--primary);margin:4px 0 10px;">${escHtml(card.meaning)}</div>
              <div class="formation-box jp">${escHtml(card.formation)}</div>
              ${
                card.hook
                  ? `<div class="ext-hook-box">
                      <div class="ext-hook-title">⚡ Mẹo nhớ siêu tốc</div>
                      <div class="ext-hook-text">${escHtml(card.hook)}</div>
                    </div>`
                  : ""
              }
              <div class="pedagogy-block">
                <p style="font-weight:700;">💡 ${escHtml(card.memoryCore)}</p>
                <p style="font-size:0.86rem;color:var(--text-muted);margin-top:4px;">${escHtml(card.nuance)}</p>
              </div>
              <div class="example-item">
                <div class="example-jp jp">${ex.rubyHtml || escHtml(ex.jp)}</div>
                <div style="font-size:0.9rem;color:var(--text-muted);">🇻🇳 ${escHtml(ex.vi)}</div>
              </div>

              <div class="srs-bar">
                <button type="button" class="srs-btn srs-1" data-rate="1">1. Học lại<br><small>Lặp lại ngay</small></button>
                <button type="button" class="srs-btn srs-2" data-rate="2">2. Khó<br><small>10 phút</small></button>
                <button type="button" class="srs-btn srs-3" data-rate="3">3. Tốt<br><small>1 ngày</small></button>
                <button type="button" class="srs-btn srs-4" data-rate="4">4. Rất thuộc<br><small>4 ngày</small></button>
              </div>
            </div>
          `
          }

          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px dashed var(--border-soft);margin-top:14px;">
            <button type="button" class="btn btn-outline btn-xs" id="ext-fc-prev">← Thẻ trước</button>
            <span style="font-size:0.8rem;color:var(--text-muted);">Phím tắt: Space để lật · 1–4 để chấm điểm</span>
            <button type="button" class="btn btn-outline btn-xs" id="ext-fc-next">Bỏ qua →</button>
          </div>
        </div>
      </div>
    `;

    bindSRSFilterSelect();

    const speakBtn = document.getElementById("ext-fc-speak");
    if (speakBtn) speakBtn.onclick = () => speakEnhancedJP(ex.jp);

    const flipBtn = document.getElementById("ext-fc-flip");
    if (flipBtn)
      flipBtn.onclick = () => {
        extState.srsFlipped = true;
        renderSRSView();
      };

    const openStudioBtn = document.getElementById("ext-fc-open-studio");
    if (openStudioBtn) openStudioBtn.onclick = () => jumpToStudioCard(card.id);

    document.getElementById("ext-fc-prev").onclick = () => {
      extState.srsCursor =
        (extState.srsCursor - 1 + extState.srsQueue.length) %
        extState.srsQueue.length;
      extState.srsFlipped = false;
      renderSRSView();
    };

    document.getElementById("ext-fc-next").onclick = () => {
      extState.srsCursor = (extState.srsCursor + 1) % extState.srsQueue.length;
      extState.srsFlipped = false;
      renderSRSView();
    };

    host.querySelectorAll(".srs-btn").forEach((btn) => {
      btn.onclick = () => {
        const rating = Number(btn.dataset.rate);
        if (window.N2Storage) window.N2Storage.recordSRS(card.id, rating);
        extState.srsSessionDone++;
        updateHeaderGoalPill();
        showExtToast(`✅ Đã lưu SRS mức ${rating} cho ${card.grammar}`);
        if (rating === 1) extState.srsQueue.push(card);
        extState.srsCursor =
          (extState.srsCursor + 1) % extState.srsQueue.length;
        extState.srsFlipped = false;
        renderSRSView();
      };
    });
  }

  function bindSRSFilterSelect() {
    const sel = document.getElementById("ext-srs-filter");
    if (sel) {
      sel.onchange = (e) => {
        extState.srsFilter = e.target.value;
        buildSRSQueue();
        renderSRSView();
      };
    }
  }

  /* ==================== TAB: SIDE-BY-SIDE COMPARISON & MINI-QUIZ ==================== */
  function buildComparisonMiniQuiz(cardA, cardB) {
    const pool = [cardA, cardB];
    const qs = [];
    pool.forEach((target) => {
      const other = target.id === cardA.id ? cardB : cardA;
      const stem = String(target.grammar || "")
        .replace(/^〜|（.*?）/g, "")
        .trim();
      (target.examples || []).slice(0, 2).forEach((ex) => {
        if (stem && ex.jp.includes(stem)) {
          const prompt = ex.jp.replace(stem, "（   ）");
          const opts = Math.random() > 0.5 ? [target, other] : [other, target];
          qs.push({
            prompt,
            vi: ex.vi,
            fullJp: ex.jp,
            options: opts,
            correctId: target.id,
          });
        }
      });
    });
    return qs.slice(0, 4);
  }

  function renderCompareView() {
    const host = document.getElementById("view-compare-studio");
    if (!host) return;
    const list = items();
    if (!list.length) return;

    const cardA = list.find((x) => x.id === extState.compPrimaryId) || list[0];
    let cardB = list.find((x) => x.id === extState.compSecondaryId);
    if (!cardB) {
      const confId = cardA.confusableNumbers && cardA.confusableNumbers[0];
      cardB =
        (confId && list.find((x) => x.number === confId)) || list[1] || list[0];
      extState.compSecondaryId = cardB.id;
    }

    const makeOptions = (selectedId) =>
      list
        .map(
          (it) =>
            `<option value="${it.id}" ${it.id === selectedId ? "selected" : ""}>#${it.number} ${escHtml(it.grammar)} — ${escHtml(it.meaning)}</option>`,
        )
        .join("");

    // Prioritize exact confusable pairs first, then same-category peers
    const confusablePeers = (cardA.confusableNumbers || [])
      .map((num) => list.find((x) => x.number === num))
      .filter(Boolean);
    const sameCatPeers = list
      .filter(
        (x) =>
          x.category === cardA.category &&
          x.id !== cardA.id &&
          !confusablePeers.some((p) => p.id === x.id),
      )
      .slice(0, 4);
    const suggested = [...confusablePeers, ...sameCatPeers];

    const renderCol = (c, isPrimary) => {
      const cat = categories()[c.category] || {
        label: c.categoryLabel,
        color: "#D96B43",
        icon: "📘",
      };
      const ex = (c.examples && c.examples[0]) || { jp: c.example, vi: "" };
      return `
        <div class="ext-compare-col ${isPrimary ? "highlight" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <div>
              <span class="g-cat-tag" style="background:${cat.color}">${cat.icon} ${cat.label}</span>
              ${c.register ? `<span class="ext-register-badge">${escHtml(c.register)}</span>` : ""}
            </div>
            <button type="button" class="btn btn-outline btn-xs" onclick="window.__extJumpStudio('${c.id}')">Mở thẻ #${c.number} →</button>
          </div>
          <h3 class="jp" style="font-size:1.75rem;font-weight:900;">${escHtml(c.grammar)}</h3>
          <div style="font-weight:800;color:var(--primary);margin-bottom:10px;">${escHtml(c.meaning)}</div>

          <div class="formation-box jp">
            <div style="font-size:0.74rem;color:var(--secondary);text-transform:uppercase;">Cách chia (接続)</div>
            ${escHtml(c.formation)}
          </div>

          ${
            c.hook
              ? `<div class="ext-hook-box">
                  <div class="ext-hook-title">⚡ Mẹo nhớ phân biệt</div>
                  <div class="ext-hook-text">${escHtml(c.hook)}</div>
                </div>`
              : ""
          }

          <div class="pedagogy-block">
            <h4>💡 Cốt lõi & Sắc thái</h4>
            <p style="font-weight:700;margin-bottom:4px;">${escHtml(c.memoryCore)}</p>
            <p style="font-size:0.88rem;color:var(--text-muted);">${escHtml(c.nuance)}</p>
          </div>

          ${
            c.commonMistake
              ? `<div class="mistake-box"><strong>🚫 Tránh nhầm:</strong> ${escHtml(c.commonMistake)}</div>`
              : ""
          }

          <div class="example-item">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-size:0.76rem;font-weight:800;color:var(--secondary);">Ví dụ tiêu biểu</span>
              <button type="button" class="btn btn-outline btn-xs" onclick="window.__extSpeak('${escHtml(ex.jp).replace(/'/g, "\\'")}')">🔊 Nghe</button>
            </div>
            <div class="example-jp jp">${ex.rubyHtml || escHtml(ex.jp)}</div>
            <div style="font-size:0.88rem;color:var(--text-muted);">🇻🇳 ${escHtml(ex.vi)}</div>
          </div>
        </div>
      `;
    };

    let quizHtml = "";
    if (extState.compQuiz && extState.compQuiz.length) {
      const q = extState.compQuiz[extState.compQuizIdx];
      quizHtml = `
        <div class="panel-card" style="margin-top:18px;border-color:var(--secondary);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="color:var(--secondary);">🎯 Mini-Quiz Phân Biệt: ${escHtml(cardA.grammar)} vs ${escHtml(cardB.grammar)} (${extState.compQuizIdx + 1}/${extState.compQuiz.length})</strong>
            <span class="stat-pill">Điểm: ${extState.compQuizScore}</span>
          </div>
          <div class="jp" style="font-size:1.22rem;font-weight:800;padding:14px;background:var(--bg-cream);border-radius:12px;margin-bottom:10px;">
            ${escHtml(q.prompt)}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
            ${q.options
              .map(
                (opt) =>
                  `<button type="button" class="option-btn ext-comp-opt" data-opt="${opt.id}">
                    <span class="jp" style="font-size:1.1rem;">${escHtml(opt.grammar)}</span>
                  </button>`,
              )
              .join("")}
          </div>
          <div id="ext-comp-feedback" style="margin-top:10px;"></div>
        </div>
      `;
    }

    host.innerHTML = `
      <div class="library-toolbar">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <div>
            <h2 style="font-size:1.15rem;font-weight:900;">⚖️ Phòng So Sánh & Phân Biệt Ngữ Pháp Dễ Nhầm</h2>
            <p style="font-size:0.86rem;color:var(--text-muted);">Đặt hai mẫu ngữ pháp cạnh nhau để soi rõ khác biệt về cách chia, mẹo nhớ và sắc thái.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="ext-btn-comp-quiz">⚡ Luyện phân biệt 2 mẫu này</button>
        </div>

        <div class="quiz-setup-grid" style="margin-bottom:10px;">
          <div class="form-group">
            <label>Mẫu ngữ pháp A (Trái)</label>
            <select class="form-select" id="ext-comp-sel-a">${makeOptions(cardA.id)}</select>
          </div>
          <div class="form-group">
            <label>Mẫu ngữ pháp B (Phải)</label>
            <select class="form-select" id="ext-comp-sel-b">${makeOptions(cardB.id)}</select>
          </div>
        </div>

        ${
          suggested.length
            ? `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:0.82rem;">
                <span style="font-weight:800;color:var(--primary);">🎯 Cặp hay nhầm nhất với #${cardA.number}:</span>
                ${suggested
                  .map(
                    (r) =>
                      `<button type="button" class="chip ext-comp-quick-b" data-id="${r.id}">#${r.number} ${escHtml(r.grammar)}</button>`,
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>

      ${quizHtml}

      <div class="ext-compare-grid">
        ${renderCol(cardA, true)}
        ${renderCol(cardB, false)}
      </div>
    `;

    window.__extJumpStudio = jumpToStudioCard;
    window.__extSpeak = (t) => speakEnhancedJP(t);

    document.getElementById("ext-comp-sel-a").onchange = (e) => {
      extState.compPrimaryId = e.target.value;
      extState.compQuiz = null;
      renderCompareView();
    };
    document.getElementById("ext-comp-sel-b").onchange = (e) => {
      extState.compSecondaryId = e.target.value;
      extState.compQuiz = null;
      renderCompareView();
    };
    host.querySelectorAll(".ext-comp-quick-b").forEach((btn) => {
      btn.onclick = () => {
        extState.compSecondaryId = btn.dataset.id;
        extState.compQuiz = null;
        renderCompareView();
      };
    });

    const quizBtn = document.getElementById("ext-btn-comp-quiz");
    if (quizBtn) {
      quizBtn.onclick = () => {
        const qs = buildComparisonMiniQuiz(cardA, cardB);
        if (!qs.length) {
          showExtToast("Chưa đủ câu ví dụ tách trống cho cặp này.");
          return;
        }
        extState.compQuiz = qs;
        extState.compQuizIdx = 0;
        extState.compQuizScore = 0;
        renderCompareView();
      };
    }

    host.querySelectorAll(".ext-comp-opt").forEach((btn) => {
      btn.onclick = () => {
        const q = extState.compQuiz[extState.compQuizIdx];
        const pickedId = btn.dataset.opt;
        const ok = pickedId === q.correctId;
        if (ok) extState.compQuizScore++;
        host.querySelectorAll(".ext-comp-opt").forEach((b) => {
          b.disabled = true;
          if (b.dataset.opt === q.correctId) b.classList.add("correct");
          else if (b.dataset.opt === pickedId) b.classList.add("wrong");
        });
        const fb = document.getElementById("ext-comp-feedback");
        fb.innerHTML = `
          <div class="pedagogy-block">
            <strong style="color:${ok ? "var(--success)" : "var(--danger)"};">${ok ? "✅ Chính xác!" : "❌ Chưa đúng!"}</strong>
            <p class="jp" style="font-weight:700;margin-top:4px;">${escHtml(q.fullJp)}</p>
            <p style="font-size:0.86rem;color:var(--text-muted);">🇻🇳 ${escHtml(q.vi)}</p>
            <div style="text-align:right;margin-top:8px;">
              <button type="button" class="btn btn-primary btn-xs" id="ext-comp-next-q">
                ${extState.compQuizIdx + 1 < extState.compQuiz.length ? "Câu tiếp →" : "Hoàn thành"}
              </button>
            </div>
          </div>
        `;
        document.getElementById("ext-comp-next-q").onclick = () => {
          if (extState.compQuizIdx + 1 < extState.compQuiz.length)
            extState.compQuizIdx++;
          else {
            showExtToast(
              `🎉 Hoàn thành Mini-Quiz: ${extState.compQuizScore}/${extState.compQuiz.length} câu đúng!`,
            );
            extState.compQuiz = null;
          }
          renderCompareView();
        };
      };
    });
  }

  /* ==================== COMMAND PALETTE (CTRL+K) ==================== */
  function createCommandPalette() {
    if (document.getElementById("ext-cmd-backdrop")) return;
    const backdrop = document.createElement("div");
    backdrop.id = "ext-cmd-backdrop";
    backdrop.className = "ext-cmd-backdrop";
    backdrop.innerHTML = `
      <div class="ext-cmd-modal" role="dialog" aria-label="Tìm nhanh ngữ pháp N2">
        <div class="ext-cmd-header">
          <span>🔍</span>
          <input type="text" class="ext-cmd-input" id="ext-cmd-input" placeholder="Gõ số thẻ, Kanji, Kana, Romaji, mẹo nhớ hoặc nghĩa tiếng Việt..." />
          <button type="button" class="btn btn-outline btn-xs" id="ext-cmd-close">ESC</button>
        </div>
        <div class="ext-cmd-list" id="ext-cmd-list"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const inp = document.getElementById("ext-cmd-input");
    const close = () => backdrop.classList.remove("open");

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.getElementById("ext-cmd-close").onclick = close;

    inp.addEventListener("input", () => {
      extState.cmdSelectedIdx = 0;
      renderCmdResults(inp.value);
    });

    inp.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        extState.cmdSelectedIdx = Math.min(
          extState.cmdResults.length - 1,
          extState.cmdSelectedIdx + 1,
        );
        renderCmdResults(inp.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        extState.cmdSelectedIdx = Math.max(0, extState.cmdSelectedIdx - 1);
        renderCmdResults(inp.value);
      } else if (
        e.key === "Enter" &&
        extState.cmdResults[extState.cmdSelectedIdx]
      ) {
        e.preventDefault();
        const chosen = extState.cmdResults[extState.cmdSelectedIdx];
        close();
        jumpToStudioCard(chosen.item.id);
      }
    });
  }

  function openCommandPalette() {
    createCommandPalette();
    const backdrop = document.getElementById("ext-cmd-backdrop");
    const inp = document.getElementById("ext-cmd-input");
    backdrop.classList.add("open");
    inp.value = "";
    extState.cmdSelectedIdx = 0;
    renderCmdResults("");
    setTimeout(() => inp.focus(), 20);
  }

  function renderCmdResults(query) {
    const listEl = document.getElementById("ext-cmd-list");
    if (!listEl) return;
    const q = String(query || "")
      .trim()
      .toLowerCase();
    const all = Array.from(extState.romajiIndex.values());
    extState.cmdResults = (
      q ? all.filter((x) => x.searchable.includes(q)) : all
    ).slice(0, 18);

    if (!extState.cmdResults.length) {
      listEl.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);">Không tìm thấy mẫu ngữ pháp phù hợp.</div>`;
      return;
    }

    listEl.innerHTML = extState.cmdResults
      .map(
        (entry, i) => `
        <button type="button" class="ext-cmd-item ${i === extState.cmdSelectedIdx ? "selected" : ""}" data-id="${entry.item.id}">
          <div>
            <span class="g-num">#${entry.item.number}</span>
            <strong class="jp" style="font-size:1.05rem;margin-left:6px;">${escHtml(entry.item.grammar)}</strong>
            <span style="font-size:0.8rem;color:var(--secondary);margin-left:6px;">/${escHtml(entry.romaji)}/</span>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-top:2px;">${escHtml(entry.item.meaning)}</div>
            ${entry.item.hook ? `<div style="font-size:0.78rem;color:var(--warning);margin-top:2px;">⚡ ${escHtml(entry.item.hook)}</div>` : ""}
          </div>
          <span style="font-size:0.78rem;font-weight:700;color:var(--primary);white-space:nowrap;">Mở thẻ ↵</span>
        </button>
      `,
      )
      .join("");

    listEl.querySelectorAll(".ext-cmd-item").forEach((btn) => {
      btn.onclick = () => {
        document.getElementById("ext-cmd-backdrop").classList.remove("open");
        jumpToStudioCard(btn.dataset.id);
      };
    });
  }

  /* ==================== MOUNT UI SHELL & GLOBAL LISTENERS ==================== */
  function updateHeaderGoalPill() {
    const pill = document.getElementById("ext-goal-pill");
    if (!pill) return;
    const prefs = getExtPrefs();
    pill.textContent = `🎯 Phiên SRS: ${extState.srsSessionDone}/${prefs.dailyGoal}`;
  }

  function applyExtensionTheme() {
    const prefs = getExtPrefs();
    document.body.classList.toggle("dark-theme", Boolean(prefs.darkTheme));
    document.body.classList.toggle(
      "always-show-vi",
      Boolean(prefs.alwaysShowVi),
    );
    const darkBtn = document.getElementById("ext-btn-darkmode");
    if (darkBtn) darkBtn.textContent = prefs.darkTheme ? "☀️ Sáng" : "🌙 Tối";
  }

  function mountShellExtensions() {
    const navTabs = document.querySelector(".nav-tabs");
    const mainContainer = document.querySelector(".main-container");
    const headerStats = document.querySelector(".header-stats");

    if (navTabs && !navTabs.querySelector('[data-tab="srs-review"]')) {
      const srsTab = document.createElement("button");
      srsTab.type = "button";
      srsTab.className = "nav-tab";
      srsTab.dataset.tab = "srs-review";
      srsTab.textContent = "🧠 Ôn tập SRS";
      srsTab.onclick = () => activateExtensionTab("srs-review");

      const compTab = document.createElement("button");
      compTab.type = "button";
      compTab.className = "nav-tab";
      compTab.dataset.tab = "compare-studio";
      compTab.textContent = "⚖️ Phân biệt N2";
      compTab.onclick = () => activateExtensionTab("compare-studio");

      navTabs.appendChild(srsTab);
      navTabs.appendChild(compTab);

      navTabs.querySelectorAll(".nav-tab").forEach((btn) => {
        if (!["srs-review", "compare-studio"].includes(btn.dataset.tab)) {
          btn.addEventListener("click", () => {
            document
              .getElementById("view-srs-review")
              ?.classList.remove("active");
            document
              .getElementById("view-compare-studio")
              ?.classList.remove("active");
          });
        }
      });
    }

    if (mainContainer && !document.getElementById("view-srs-review")) {
      const srsSec = document.createElement("section");
      srsSec.id = "view-srs-review";
      srsSec.className = "view-section";

      const compSec = document.createElement("section");
      compSec.id = "view-compare-studio";
      compSec.className = "view-section";

      mainContainer.appendChild(srsSec);
      mainContainer.appendChild(compSec);
    }

    if (headerStats && !document.getElementById("ext-btn-darkmode")) {
      const goalPill = document.createElement("span");
      goalPill.id = "ext-goal-pill";
      goalPill.className = "stat-pill";
      goalPill.style.cursor = "pointer";
      goalPill.title = "Mở phòng ôn tập SRS";
      goalPill.onclick = () => activateExtensionTab("srs-review");

      const searchBtn = document.createElement("button");
      searchBtn.type = "button";
      searchBtn.className = "btn btn-outline btn-xs";
      searchBtn.textContent = "🔍 Tìm nhanh (Ctrl+K)";
      searchBtn.onclick = openCommandPalette;

      const darkBtn = document.createElement("button");
      darkBtn.type = "button";
      darkBtn.id = "ext-btn-darkmode";
      darkBtn.className = "btn btn-outline btn-xs";
      darkBtn.onclick = () => {
        saveExtPrefs({ darkTheme: !getExtPrefs().darkTheme });
        applyExtensionTheme();
      };

      headerStats.appendChild(goalPill);
      headerStats.appendChild(searchBtn);
      headerStats.appendChild(darkBtn);
      updateHeaderGoalPill();
      applyExtensionTheme();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    enrichItemsWithHooks();
    buildSearchIndex();
    mountShellExtensions();
    attachRomajiSearchHelper();

    const gridTarget = document.getElementById("library-grid");
    if (gridTarget) {
      const gridObs = new MutationObserver(() => enhanceLibraryCards());
      gridObs.observe(gridTarget, { childList: true });
      enhanceLibraryCards();
    }

    const studioTarget = document.getElementById("studio-content");
    if (studioTarget) {
      const studioObs = new MutationObserver(() => enhanceStudioCard());
      studioObs.observe(studioTarget, { childList: true });
      enhanceStudioCard();
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCommandPalette();
        return;
      }

      if (
        ["INPUT", "SELECT", "TEXTAREA"].includes(
          document.activeElement?.tagName,
        )
      )
        return;

      const srsActive = document
        .getElementById("view-srs-review")
        ?.classList.contains("active");
      if (srsActive) {
        if (e.code === "Space" && !extState.srsFlipped) {
          e.preventDefault();
          extState.srsFlipped = true;
          renderSRSView();
        } else if (
          extState.srsFlipped &&
          ["1", "2", "3", "4"].includes(e.key)
        ) {
          const btn = document.querySelector(
            `#view-srs-review .srs-btn[data-rate="${e.key}"]`,
          );
          if (btn) btn.click();
        }
        return;
      }

      const studioActive = document
        .getElementById("view-studio")
        ?.classList.contains("active");
      if (studioActive) {
        if (e.code === "Space") {
          e.preventDefault();
          document.getElementById("btn-speak-main")?.click();
        } else if (e.key.toLowerCase() === "b") {
          document.getElementById("btn-card-bookmark")?.click();
        } else if (["1", "2", "3", "4"].includes(e.key)) {
          const btn = document.querySelector(
            `#studio-content .srs-btn[data-rate="${e.key}"]`,
          );
          if (btn) btn.click();
        }
      }
    });
  });
})();
