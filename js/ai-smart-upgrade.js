/**
 * AI Smart Quiz & Interactive Furigana/Translation Upgrade
 * - Tích hợp Local AI (Ollama) để sinh câu hỏi đúng chuyên đề
 * - Bấm vào câu hỏi hoặc đáp án để hiện/ẩn Furigana (<ruby>) trên đầu Kanji + 1 dòng dịch tiếng Việt
 */
(function () {
  "use strict";


  // 1. Lấy danh sách toàn bộ 139 mẫu ngữ pháp từ app hiện tại
  function getAllGrammarItems() {
    if (window.N2Data && Array.isArray(window.N2Data.items))
      return window.N2Data.items;
    if (window.ALL_GRAMMAR && Array.isArray(window.ALL_GRAMMAR))
      return window.ALL_GRAMMAR;
    const b1 = window.GRAMMAR_139 || window.grammarData || [];
    const b2 = window.GRAMMAR_BATCH_2 || [];
    const b3 = window.GRAMMAR_BATCH_3 || [];
    return [...b1, ...b2, ...b3];
  }

  // 2. Chuẩn hóa chuỗi chuyên đề để lọc chính xác (bỏ icon emoji & khoảng trắng thừa)
  function normalizeTopic(str) {
    if (!str) return "";
    return str
      .replace(/^[^\p{L}\p{N}]+/u, "") // Xóa icon đầu chuỗi (⚡, 🔑, ⚖️...)
      .trim()
      .toLowerCase();
  }

  // Lọc danh sách mẫu ngữ pháp theo chuyên đề đang chọn
  function getFilteredItemsByTopic(selectedTopicRaw) {
    const all = getAllGrammarItems();
    const normSelected = normalizeTopic(selectedTopicRaw);

    // Nếu không chọn chuyên đề hoặc chọn chế độ ngẫu nhiên -> trả về toàn bộ 139 mẫu
    if (
      !normSelected ||
      normSelected.includes("ngẫu nhiên") ||
      normSelected.includes("toàn bộ") ||
      normSelected === "all"
    ) {
      return {
        items: all,
        isRandomAll: true,
        topicLabel: "Ngẫu nhiên toàn bộ 139 mẫu",
      };
    }

    const matched = all.filter((item) => {
      const itemCat = normalizeTopic(
        item.category || item.group || item.topic || "",
      );
      return itemCat.includes(normSelected) || normSelected.includes(itemCat);
    });

    return {
      items: matched.length > 0 ? matched : all,
      isRandomAll: matched.length === 0,
      topicLabel: selectedTopicRaw.trim(),
    };
  }

  // 3. Tiện ích chuyển đổi chuỗi có dạng 漢字(かんじ) hoặc 漢字[かんじ] thành thẻ <ruby>
  function formatRubyHTML(textWithFurigana) {
    if (!textWithFurigana) return "";
    // Chuyển dạng 計画(けいかく) hoặc 計画[けいかく] -> <ruby>計画<rt>けいかく</rt></ruby>
    return textWithFurigana.replace(
      /([\u4E00-\u9FAF\u3005]+)\s*[\(\[（]([\u3040-\u309F\u30A0-\u30FFー]+)[\)\]）]/g,
      "<ruby>$1<rt>$2</rt></ruby>",
    );
  }

  // Tạo dữ liệu Furigana & Dịch Việt dự phòng (khi chạy Offline)
  function buildOfflineGloss(rawText, matchedItem) {
    let rubyText = rawText;
    let viText = matchedItem
      ? matchedItem.meaning
      : "Bấm kết nối Local AI để dịch tự động từng câu.";

    if (matchedItem && Array.isArray(matchedItem.examples)) {
      // Tìm xem câu hỏi có khớp với câu ví dụ sẵn có không
      const cleanRaw = rawText.replace(/[\s（）\(\)＿_]/g, "");
      const foundEx = matchedItem.examples.find((ex) => {
        const cleanJp = (ex.jp || "")
          .replace(/<[^>]+>/g, "")
          .replace(/[\s。、]/g, "");
        return (
          cleanJp &&
          (cleanRaw.includes(cleanJp.slice(0, 8)) ||
            cleanJp.includes(cleanRaw.slice(0, 8)))
        );
      });
      if (foundEx) {
        rubyText = foundEx.furigana || foundEx.jp || rawText;
        viText = foundEx.vi || viText;
      }
    }
    return {
      rubyHTML: formatRubyHTML(rubyText),
      vi: viText,
    };
  }

  // 4. Gọi Local AI để sinh câu hỏi chuẩn JLPT N2 kèm Furigana & Dịch Việt từng câu
  async function generateQuestionsWithAI({
    topicLabel,
    items,
    count = 10,
    questionType = "mixed",
  }) {
    if (!window.N2AIService) throw new Error("Chưa nạp Local AI Service.");
    const data = await fetch(`${window.N2AIService.getBaseUrl()}/api/ai/batch`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topicLabel,
        count,
        questionType,
        recentQuestions: (window.N2Storage?.getGeneratedQuestions?.() || [])
          .slice(0, 60)
          .flatMap((record) => {
            const q = record?.question || {};
            return [q.fullJp, q.promptJp, q.sentence, q.passage, q.passageHtml].filter(Boolean);
          })
          .map((value) => String(value).replace(/<[^>]*>/g, " ").slice(0, 1800))
          .slice(0, 100),
        items: [...items].map((g) => ({
          grammar: String(g.grammar || ""),
          formation: String(g.formation || ""),
          meaning: String(g.meaning || ""),
          nuance: String(g.nuance || ""),
          commonMistake: String(g.commonMistake || ""),
          memoryCore: String(g.memoryCore || ""),
        })),
      }),
    });
    const result = await data.json().catch(() => ({}));
    if (!data.ok) throw new Error(result?.error || `Máy chủ AI lỗi HTTP ${data.status}`);
    const parsed = result.questions;
    if (!Array.isArray(parsed)) throw new Error("Máy chủ AI trả về bộ câu hỏi không hợp lệ.");
    parsed.forEach((q) => {
      registerInteractiveGloss(q.sentence, q.sentenceRuby, q.sentenceVi);
      (q.options || []).forEach((opt) => {
        registerInteractiveGloss(opt.text, opt.ruby, opt.vi);
      });
    });
    return parsed;
  }

  // Kho lưu trữ ánh xạ text -> { rubyHTML, vi } để bấm vào đâu cũng hiện Furigana + Dịch Việt
  const GLOSS_MAP = new Map();

  function registerInteractiveGloss(plainText, rubyText, viText) {
    if (!plainText) return;
    const key = plainText.trim();
    GLOSS_MAP.set(key, {
      rubyHTML: formatRubyHTML(rubyText || plainText),
      vi: viText || "",
    });
  }

  // Nạp sẵn toàn bộ dữ liệu từ 139 mẫu ngữ pháp vào GLOSS_MAP để chế độ Offline cũng bấm xem được
  function preloadOfflineGlossMap() {
    const all = getAllGrammarItems();
    all.forEach((item) => {
      // Đăng ký tên mẫu ngữ pháp (ví dụ: 〜得る（うる／える） -> tách phần chính & hiragana)
      if (item.grammar) {
        registerInteractiveGloss(item.grammar, item.grammar, item.meaning);
      }
      if (Array.isArray(item.examples)) {
        item.examples.forEach((ex) => {
          if (ex.jp) {
            const plain = ex.jp.replace(/<[^>]+>/g, "").trim();
            registerInteractiveGloss(plain, ex.furigana || plain, ex.vi);
          }
        });
      }
      if (Array.isArray(item.quiz)) {
        item.quiz.forEach((qz) => {
          if (qz.sentence) {
            const offline = buildOfflineGloss(qz.sentence, item);
            GLOSS_MAP.set(qz.sentence.trim(), offline);
          }
        });
      }
    });
  }

  // 5. Gắn tính năng Bấm vào Câu hỏi & Đáp án -> Hiện Furigana trên đầu Kanji + 1 dòng dịch tiếng Việt
  function attachInteractiveClickHandler() {
    document.addEventListener("click", function (e) {
      // Nhận diện khung câu hỏi hoặc nút đáp án (hỗ trợ cả Studio, Luyện tập chuyên sâu & Phòng thi)
      const targetBox = e.target.closest(
        ".quiz-q, .exam-q-text, .quiz-opt, .exam-opt, [data-gloss-target]",
      );
      if (!targetBox) return;

      // Bỏ qua nếu người dùng bấm vào nút radio/checkbox hoặc nút chức năng con
      if (e.target.closest("button.no-gloss")) return;

      // Toggle trạng thái đã mở Furigana + Dịch Việt
      const existingSub = targetBox.querySelector(".jlpt-gloss-panel");
      if (existingSub) {
        const isHidden = existingSub.style.display === "none";
        existingSub.style.display = isHidden ? "block" : "none";
        targetBox.classList.toggle("is-glossed", isHidden);
        return;
      }

      // Lấy nội dung văn bản gốc của câu hỏi / đáp án
      const rawText = (
        targetBox.getAttribute("data-raw-text") ||
        targetBox.innerText ||
        ""
      )
        .replace(/^[1-4A-D][\.\)]\s*/, "") // Bỏ số thứ tự 1. 2. 3. 4.
        .trim();

      if (!rawText) return;
      targetBox.setAttribute("data-raw-text", rawText);

      // Tra cứu trong GLOSS_MAP hoặc tìm mẫu ngữ pháp gần nhất
      let gloss = GLOSS_MAP.get(rawText);
      if (!gloss) {
        const all = getAllGrammarItems();
        const matched = all.find(
          (g) =>
            rawText.includes(g.grammar.replace(/^〜/, "").split("（")[0]) ||
            (g.quiz && g.quiz[0] && g.quiz[0].sentence === rawText),
        );
        gloss = buildOfflineGloss(rawText, matched);
      }

      // Tạo khung hiển thị Furigana trên đầu Kanji + 1 dòng dịch tiếng Việt
      const panel = document.createElement("div");
      panel.className = "jlpt-gloss-panel";
      panel.innerHTML = `
        <div class="jlpt-ruby-line jp">${gloss.rubyHTML}</div>
        <div class="jlpt-vi-line">🇻🇳 ${gloss.vi}</div>
      `;

      targetBox.appendChild(panel);
      targetBox.classList.add("is-glossed");
    });
  }

  // 6. Hiển thị trạng thái backend AI & đồng bộ lọc Chuyên đề vào màn hình Luyện Tập Chuyên Sâu
  function enhancePracticeUI() {
    const observer = new MutationObserver(() => {
      // Tìm nút "✨ Tạo câu hỏi thông minh" hoặc "🚀 Bắt đầu luyện tập"
      const buttons = Array.from(document.querySelectorAll("button"));
      const smartBtn = buttons.find((b) =>
        b.textContent.includes("Tạo câu hỏi thông minh"),
      );
      const startBtn = buttons.find((b) =>
        b.textContent.includes("Bắt đầu luyện tập"),
      );

      if (smartBtn && !smartBtn.dataset.aiUpgraded) {
        smartBtn.dataset.aiUpgraded = "true";

        // Hiển thị trạng thái backend; không nhập/lưu API key ở trình duyệt.
        const btnRow = smartBtn.parentElement;
        if (btnRow && !document.getElementById("ai-key-bar")) {
          const keyBar = document.createElement("div");
          keyBar.id = "ai-key-bar";
          keyBar.className = "ai-key-bar";
          keyBar.innerHTML = `<span class="ai-status-badge online">🤖 AI cục bộ qua Ollama (không cần API key)</span>`;
          btnRow.parentElement.insertBefore(keyBar, btnRow);
        }

        // Lắng nghe sự kiện bấm "✨ Tạo câu hỏi thông minh" -> lọc đúng chuyên đề & gọi AI nếu có Key
        smartBtn.addEventListener(
          "click",
          async function (e) {
            const selects = Array.from(document.querySelectorAll("select"));
            // Tìm dropdown chọn chuyên đề / chế độ chọn ngữ pháp
            const topicSelect = selects.find((s) =>
              Array.from(s.options).some(
                (o) =>
                  o.text.includes("Nguyên nhân") || o.text.includes("139 mẫu"),
              ),
            );
            const countSelect = selects.find((s) =>
              Array.from(s.options).some((o) => o.text.includes("10 câu")),
            );

            const selectedTopicText = topicSelect
              ? topicSelect.options[topicSelect.selectedIndex].text
              : "";
            const questionCount = countSelect
              ? parseInt(countSelect.value, 10) || 10
              : 10;

            const { items, topicLabel } =
              getFilteredItemsByTopic(selectedTopicText);

            // Lưu bộ lọc chuyên đề hiện tại lên window để nút "Bắt đầu luyện tập" dùng chung
            window.__ACTIVE_TOPIC_FILTER__ = { items, topicLabel };

            // Gọi backend; nếu lỗi thì handler offline mặc định vẫn có thể tiếp tục.
            e.stopImmediatePropagation();
            const originalLabel = smartBtn.innerHTML;
            smartBtn.disabled = true;
            smartBtn.innerHTML = `⏳ AI đang tạo ${questionCount} câu (${topicLabel})...`;

            try {
              const aiQuestions = await generateQuestionsWithAI({
                topicLabel,
                items,
                count: questionCount,
              });
              window.__AI_GENERATED_QUESTIONS__ = aiQuestions;
              // Kích hoạt render đề vừa tạo vào khung luyện tập
              if (typeof window.renderCustomPracticeQuestions === "function") {
                window.renderCustomPracticeQuestions(aiQuestions, topicLabel);
              } else if (startBtn) {
                startBtn.click();
              }
            } catch (err) {
              window.__AI_GENERATED_QUESTIONS__ = null;
              alert(
                "Không kết nối được máy chủ AI (" +
                  err.message +
                  "). Hệ thống chuyển về Smart Engine Offline.",
              );
              if (startBtn) startBtn.click();
            } finally {
              smartBtn.disabled = false;
              smartBtn.innerHTML = originalLabel;
            }
          },
          true, // Capture phase để chặn trước handler cũ nếu có AI Key
        );
      }

      // Đảm bảo nút "🚀 Bắt đầu luyện tập" cũng lọc đúng chuyên đề đã chọn (hoặc ngẫu nhiên toàn bộ)
      if (startBtn && !startBtn.dataset.topicBound) {
        startBtn.dataset.topicBound = "true";
        startBtn.addEventListener(
          "click",
          function () {
            const selects = Array.from(document.querySelectorAll("select"));
            const topicSelect = selects.find((s) =>
              Array.from(s.options).some(
                (o) =>
                  o.text.includes("Nguyên nhân") || o.text.includes("139 mẫu"),
              ),
            );
            const selectedTopicText = topicSelect
              ? topicSelect.options[topicSelect.selectedIndex].text
              : "";
            window.__ACTIVE_TOPIC_FILTER__ =
              getFilteredItemsByTopic(selectedTopicText);
          },
          true,
        );
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }
  /** Kiểm tra backend AI; API key chỉ nằm trên máy chủ. */
  async function testLocalAIConnection() {
    if (!window.N2AIService) {
      showToast("⚠️ Chưa nạp Local AI Service.");
      return false;
    }
    showToast("⏳ Đang kiểm tra máy chủ AI...");
    try {
      const result = await window.N2AIService.testConnection();
      showToast(`✅ Máy chủ AI hoạt động${result.model ? ` (${result.model})` : ""}!`);
      return true;
    } catch (err) {
      showToast("❌ Không kết nối được máy chủ AI: " + err.message);
      console.error("AI backend test failed:", err);
      return false;
    }
  }
  window.testLocalAIConnection = testLocalAIConnection;

  // Khởi chạy sau khi DOM & dữ liệu 139 mẫu đã nạp xong
  window.addEventListener("DOMContentLoaded", () => {
    preloadOfflineGlossMap();
    attachInteractiveClickHandler();
    // Practice generation is handled by app.js so the selected topic, format, count and difficulty stay in sync.
  });
})();
