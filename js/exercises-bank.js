(function () {
  "use strict";

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getItems() {
    return window.N2Data && Array.isArray(window.N2Data.items)
      ? window.N2Data.items
      : [];
  }

  function grammarAliases(grammar) {
    return String(grammar || "")
      .normalize("NFKC")
      .split(/[\/／|｜]/)
      .map((part) => part
        .replace(/[（(][^）)]*[）)]/g, "")
        .replace(/[〜～\s　]/g, "")
        .trim())
      .filter(Boolean);
  }

  function pickDistractors(target, allItems, count = 3) {
    const compNames = new Set(
      (target.comparisons || []).flatMap((item) => grammarAliases(item.grammar)),
    );
    const sameCat = allItems.filter(
      (item) => item.id !== target.id &&
        (item.category === target.category || grammarAliases(item.grammar).some((name) => compNames.has(name))),
    );
    const sameCatIds = new Set(sameCat.map((item) => item.id));
    const others = allItems.filter((item) => item.id !== target.id && !sameCatIds.has(item.id));
    const usedAliases = new Set(grammarAliases(target.grammar));
    const selected = [];
    for (const item of [...shuffle(sameCat), ...shuffle(others)]) {
      const aliases = grammarAliases(item.grammar);
      if (!aliases.length || aliases.some((name) => usedAliases.has(name))) continue;
      aliases.forEach((name) => usedAliases.add(name));
      selected.push(item);
      if (selected.length === count) break;
    }
    return selected;
  }

  function getGrammarRange(sentence, grammarOrCard, formation = "") {
    const matcher = window.N2GrammarMatcher;
    if (!matcher || typeof matcher.findGrammarMatchRange !== "function") return null;
    const normalized = String(sentence || "").normalize("NFKC");
    const grammar = typeof grammarOrCard === "object" ? grammarOrCard?.grammar : grammarOrCard;
    const grammarFormation = typeof grammarOrCard === "object" ? grammarOrCard?.formation : formation;
    return matcher.findGrammarMatchRange(normalized, grammar, grammarFormation);
  }

  // Build the cloze prompt from the annotated source sentence, not from the
  // plain-text sentence. The answer/explanation already used ex.rubyHtml, but
  // the original question previously assigned promptRuby = promptJp and thus
  // silently dropped all readings above Kanji (notably grammar cards 93-139).
  function makeRubyPromptWithBlank(rubyHtml, start, end, blank = "（　）") {
    const source = String(rubyHtml || "");
    if (!source || !Number.isInteger(start) || !Number.isInteger(end) || end <= start) return "";

    const tokens = source.match(/<ruby\b[^>]*>[\s\S]*?<\/ruby\s*>|<[^>]+>|[^<]+/giu) || [];
    let visibleOffset = 0;
    let inserted = false;
    let output = "";

    const renderTextToken = (text) => {
      let rendered = "";
      // Use UTF-16 code units because grammar matcher offsets are JavaScript
      // string offsets as well (Japanese Kanji/kana are normally BMP chars).
      for (let i = 0; i < text.length; i += 1) {
        const absolute = visibleOffset + i;
        if (!inserted && absolute === start) {
          rendered += blank;
          inserted = true;
        }
        if (absolute < start || absolute >= end) rendered += text[i];
      }
      visibleOffset += text.length;
      return rendered;
    };

    for (const token of tokens) {
      if (/^<ruby\b/i.test(token)) {
        const inner = token
          .replace(/^<ruby\b[^>]*>/i, "")
          .replace(/<\/ruby\s*>$/i, "");
        const baseHtml = inner
          .replace(/<rt\b[^>]*>[\s\S]*?<\/rt\s*>/gi, "")
          .replace(/<rp\b[^>]*>[\s\S]*?<\/rp\s*>/gi, "");
        const baseText = baseHtml.replace(/<[^>]*>/g, "");
        const segmentStart = visibleOffset;
        const segmentEnd = segmentStart + baseText.length;
        const overlaps = start < segmentEnd && end > segmentStart;

        if (!overlaps) {
          output += token;
        } else {
          const localStart = Math.max(0, start - segmentStart);
          const localEnd = Math.min(baseText.length, end - segmentStart);
          if (!inserted && start >= segmentStart && start <= segmentEnd) {
            output += baseText.slice(0, localStart) + blank + baseText.slice(localEnd);
            inserted = true;
          } else {
            output += baseText.slice(0, localStart) + baseText.slice(localEnd);
          }
        }
        visibleOffset = segmentEnd;
      } else if (token.startsWith("<")) {
        // Tags outside ruby do not contribute to the visible Japanese text.
        output += token;
      } else {
        output += renderTextToken(token);
      }
    }

    if (!inserted && start === visibleOffset) {
      output += blank;
      inserted = true;
    }
    return inserted ? output : "";
  }

  function exampleFor(card, difficulty = "intermediate", index = 0) {
    const examples = Array.isArray(card?.examples)
      ? card.examples.filter((ex) => ex && typeof ex.jp === "string" && ex.jp.trim())
      : [];
    if (!examples.length) return { jp: String(card?.example || ""), vi: card?.meaning || "", rubyHtml: card?.example || "" };
    // Prefer source examples in which the card's own construction is actually
    // present. A data-card's first example may use an allowed conjugated form.
    const validExamples = examples.filter((example) => getGrammarRange(example.jp, card));
    const pool = validExamples.length ? validExamples : examples;
    if (difficulty === "basic") return pool[0];
    if (difficulty === "advanced") return pool[pool.length - 1];
    return pool[index % pool.length];
  }

  function displayGrammarName(grammar) {
    const first = String(grammar || "")
      .normalize("NFKC")
      .split(/[／/|｜]/)[0]
      .replace(/^〜|^～/, "")
      .replace(/[（(][^）)]*[）)]/g, "")
      .trim();
    return first || String(grammar || "").replace(/^〜|^～/, "");
  }

  function getDistractorInstances(card, allItems, count = 3) {
    const distractors = pickDistractors(card, allItems, Math.max(count + 4, 7));
    const result = [];
    const used = new Set();
    for (const distractor of distractors) {
      const example = exampleFor(distractor, "intermediate", 0);
      const range = getGrammarRange(example.jp, distractor);
      const text = range?.text || displayGrammarName(distractor.grammar);
      const key = text.normalize("NFKC").replace(/[\s　]/g, "");
      if (!key || used.has(key)) continue;
      used.add(key);
      result.push({
        grammar: text,
        grammarPoint: distractor.grammar,
        grammarId: distractor.id,
        vi: distractor.meaning || "Cấu trúc nhiễu",
        whyWrong: `Không phù hợp với ngữ cảnh này vì ${distractor.grammar} mang nghĩa: ${distractor.meaning || "khác sắc thái"}.`,
        rubyHtml: text,
        isCorrect: false,
      });
      if (result.length >= count) break;
    }
    return result;
  }

  function buildBunpou1(card, allItems, difficulty = "intermediate") {
    const ex = exampleFor(card, difficulty, 0);
    const stem = String(ex.jp || card.example || "").normalize("NFKC");
    const range = getGrammarRange(stem, card);
    if (!range) {
      // Do not append a fake blank to an unrelated sentence. The caller can
      // still render a safe example card rather than displaying a broken quiz.
      return buildExampleFallback(card, "bunshou", allItems, difficulty);
    }
    const correctText = stem.slice(range.start, range.end);
    const promptJp = `${stem.slice(0, range.start)}（　）${stem.slice(range.end)}`;
    const sourceRuby = ex.rubyHtml || stem;
    const promptRuby = makeRubyPromptWithBlank(sourceRuby, range.start, range.end) || promptJp;
    const distractors = getDistractorInstances(card, allItems, 3);
    const rawOptions = shuffle([
      {
        grammar: correctText,
        grammarPoint: card.grammar,
        grammarId: card.id,
        vi: card.meaning,
        whyWrong: `Đáp án chính xác. ${card.nuance || card.memoryCore || card.meaning}`,
        rubyHtml: correctText,
        isCorrect: true,
      },
      ...distractors,
    ]);
    const correctIndex = rawOptions.findIndex((option) => option.isCorrect);
    return {
      type: "bunpou1",
      grammarId: card.id,
      difficulty,
      promptJp,
      promptRuby,
      fullJp: stem,
      rubyHtml: sourceRuby,
      vi: ex.vi || card.meaning,
      options: rawOptions,
      correctIndex,
      source: "example-fallback",
    };
  }

  function splitJapaneseIntoFour(sentence) {
    const chars = Array.from(String(sentence || ""));
    if (chars.length < 4) return null;
    const cuts = [];
    const boundaries = [];
    for (let i = 1; i < chars.length; i += 1) {
      const previous = chars[i - 1];
      const next = chars[i];
      if (/[、。，,。！？!?]/u.test(previous) || /[はがをにでともへからまでの]/u.test(previous) || /[はがをにでともへ]/u.test(next)) {
        boundaries.push(i);
      }
    }
    let previousCut = 0;
    for (const portion of [0.25, 0.5, 0.75]) {
      const minimum = previousCut + 1;
      const maximum = chars.length - (3 - cuts.length);
      const candidates = boundaries.filter((position) => position >= minimum && position <= maximum);
      const desired = Math.round(chars.length * portion);
      let cut = candidates.length
        ? candidates.reduce((best, position) => Math.abs(position - desired) < Math.abs(best - desired) ? position : best, candidates[0])
        : Math.max(minimum, Math.min(maximum, desired));
      if (cut <= previousCut || cut >= chars.length) cut = Math.min(chars.length - (3 - cuts.length), previousCut + 1);
      cuts.push(cut);
      previousCut = cut;
    }
    const output = [];
    let start = 0;
    for (const cut of cuts) {
      output.push(chars.slice(start, cut).join(""));
      start = cut;
    }
    output.push(chars.slice(start).join(""));
    return output.length === 4 && output.every(Boolean) ? output : null;
  }

  function buildBunpou2FromCard(card, difficulty = "intermediate") {
    const ex = exampleFor(card, difficulty, 0);
    const fullJp = String(ex.jp || card.example || "").normalize("NFKC");
    const chunksInOrder = splitJapaneseIntoFour(fullJp);
    if (!chunksInOrder) return null;
    const matcher = window.N2GrammarMatcher;
    let starSlot = matcher?.findGrammarCompletionSlot(chunksInOrder, card.grammar, card.formation) ?? -1;
    if (starSlot < 0) {
      const range = getGrammarRange(fullJp, card);
      if (!range) return null;
      let length = 0;
      starSlot = chunksInOrder.findIndex((chunk) => {
        length += chunk.length;
        return length >= range.end;
      });
    }
    if (starSlot < 0 || starSlot > 3) return null;
    const indexed = chunksInOrder.map((text, origIdx) => ({ text, origIdx }));
    const shuffled = shuffle(indexed);
    const correctOrder = [0, 1, 2, 3].map((origIdx) => shuffled.findIndex((item) => item.origIdx === origIdx));
    return {
      type: "bunpou2",
      grammarId: card.id,
      difficulty,
      prefix: "",
      suffix: "",
      chunks: shuffled.map((item) => item.text),
      correctOrder,
      starSlot,
      fullJp,
      vi: ex.vi || card.meaning,
      explanation: `Cấu trúc trọng tâm ${card.grammar}: ${card.nuance || card.meaning}`,
      source: "example-fallback",
    };
  }

  function buildExampleFallback(card, type, allItems, difficulty = "intermediate") {
    const allExamples = (card.examples || []).filter((ex) => ex && typeof ex.jp === "string" && ex.jp.trim());
    const matchedExamples = allExamples.filter((ex) => getGrammarRange(ex.jp, card));
    const examples = (matchedExamples.length ? matchedExamples : allExamples).slice(0, 3);
    if (type === "bunpou1") return buildBunpou1(card, allItems, difficulty);
    if (type === "bunpou2") return buildBunpou2FromCard(card, difficulty);

    const distractors = getDistractorInstances(card, allItems, 3);
    const passageParts = [];
    const blanks = [];
    for (let index = 0; index < 3; index += 1) {
      const example = examples[index] || exampleFor(card, difficulty, index);
      const sentence = String(example?.jp || "").normalize("NFKC");
      const range = getGrammarRange(sentence, card);
      if (!range) continue;
      const correctText = sentence.slice(range.start, range.end);
      passageParts.push(`${sentence.slice(0, range.start)}[${index + 1}]${sentence.slice(range.end)}`);
      const options = shuffle([
        { text: correctText, grammarPoint: card.grammar, isCorrect: true },
        ...distractors.map((option) => ({ text: option.grammar, grammarPoint: option.grammarPoint, isCorrect: false })),
      ]);
      blanks.push({
        options: options.map((option) => option.text),
        grammarPoints: options.map((option) => option.grammarPoint),
        correctIndex: options.findIndex((option) => option.isCorrect),
        explanation: `Đáp án dùng ${card.grammar}: ${card.nuance || card.meaning}`,
      });
    }
    if (passageParts.length !== 3 || blanks.length !== 3) {
      // Never return an unrenderable passage with zero blanks. Reuse a matched
      // sentence with harmless context labels so every card remains answerable.
      const safeExample = exampleFor(card, difficulty, 0);
      const sentence = String(safeExample?.jp || card.example || "日本語を勉強している。").normalize("NFKC");
      const range = getGrammarRange(sentence, card) || { start: Math.max(0, sentence.length - 1), end: sentence.length, text: sentence.slice(-1) };
      const target = sentence.slice(range.start, range.end) || "こと";
      const distractorSet = getDistractorInstances(card, allItems, 3);
      const rawOptions = [target, ...distractorSet.map((option) => option.grammar)];
      const safeOptions = shuffle(rawOptions).slice(0, 4);
      const correctIndex = safeOptions.indexOf(target);
      const grammarPoints = [card.grammar, ...distractorSet.map((option) => option.grammarPoint)];
      const repeated = [1, 2, 3].map(() => ({
        options: safeOptions,
        grammarPoints,
        correctIndex,
        explanation: `Đáp án dùng ${card.grammar}: ${card.nuance || card.meaning}`,
      }));
      const marked = [1, 2, 3].map((number) => `${sentence.slice(0, range.start)}[${number}]${sentence.slice(range.end)}`).join(" ");
      return {
        type: "bunshou",
        grammarId: card.id,
        title: `${card.grammar} · Ví dụ tham khảo`,
        passageHtml: marked.replace(/\[(1|2|3)\]/g, (_match, number) => `<span class="cloze-slot" data-blank="${Number(number) - 1}">[ ${number} ]</span>`),
        viFull: safeExample?.vi || card.meaning || "",
        blanks: repeated,
        source: "example-fallback-safe",
      };
    }
    const passage = passageParts.join("\n");
    const passageHtml = passage.replace(/\[(1|2|3)\]/g, (_match, number) => `<span class="cloze-slot" data-blank="${Number(number) - 1}">[ ${number} ]</span>`).replace(/\n/g, "<br>");
    return {
      type: "bunshou",
      grammarId: card.id,
      title: `${card.grammar} · Ôn tập từ ví dụ`,
      passageHtml,
      viFull: examples.map((example) => example.vi).filter(Boolean).join(" "),
      blanks,
      source: "example-fallback",
    };
  }

  // Curated 文の文法2 (Sentence Ordering ★) bank
  const bunpou2Bank = [
    {
      grammarId: "grammar_001",
      difficulty: "intermediate",
      prefix: "昨日、",
      chunks: ["寝坊した", "ばかりに、", "大切な会議に", "遅刻してしまった。"],
      starSlot: 1,
      fullJp: "昨日、寝坊したばかりに、大切な会議に遅刻してしまった。",
      vi: "Chỉ vì hôm qua ngủ quên mà tôi đã đến muộn cuộc họp quan trọng.",
      explanation:
        "Động từ thể thông thường 寝坊した đi trực tiếp trước ばかりに (vị trí ★) để chỉ nguyên nhân duy nhất gây kết quả đáng tiếc.",
    },
    {
      grammarId: "grammar_002",
      difficulty: "intermediate",
      prefix: "彼は",
      chunks: ["合格の", "嬉しさの", "あまり、", "涙を流した。"],
      starSlot: 2,
      fullJp: "彼は合格の嬉しさのあまり、涙を流した。",
      vi: "Anh ấy đã rơi nước mắt vì quá đỗi vui mừng khi đỗ kỳ thi.",
      explanation:
        "Danh từ hóa tính từ 嬉しさ + の + あまり (vị trí ★) diễn tả cảm xúc vượt ngưỡng dẫn đến phản ứng tự nhiên.",
    },
    {
      grammarId: "grammar_003",
      difficulty: "basic",
      prefix: "実際に",
      chunks: ["食べて", "みない", "ことには、", "味はわからない。"],
      starSlot: 2,
      fullJp: "実際に食べてみないことには、味はわからない。",
      vi: "Nếu không ăn thử thực tế thì không thể biết hương vị thế nào.",
      explanation:
        "Cấu trúc điều kiện tiên quyết: Vて + みない + ことには (vị trí ★) + vế sau phủ định.",
    },
    {
      grammarId: "grammar_007",
      difficulty: "intermediate",
      prefix: "昨日は",
      chunks: [
        "激しい雨が",
        "降っていた",
        "にもかかわらず、",
        "試合は行われた。",
      ],
      starSlot: 2,
      fullJp: "昨日は激しい雨が降っていたにもかかわらず、試合は行われた。",
      vi: "Mặc dù hôm qua trời mưa lớn nhưng trận đấu vẫn được tổ chức.",
      explanation:
        "V thể thông thường (降っていた) kết hợp trực tiếp với にもかかわらず (vị trí ★).",
    },
    {
      grammarId: "grammar_009",
      difficulty: "basic",
      prefix: "今朝、",
      chunks: ["家を", "出た", "途端に、", "雨が降り出した。"],
      starSlot: 2,
      fullJp: "今朝、家を出た途端に、雨が降り出した。",
      vi: "Sáng nay vừa bước ra khỏi nhà thì trời đổ mưa.",
      explanation:
        "Vた (出た) đi liền trước 途端に (vị trí ★) diễn tả biến cố bất ngờ xảy ra ngay lập tức.",
    },
    {
      grammarId: "grammar_010",
      difficulty: "advanced",
      prefix: "新製品の",
      chunks: ["発売に", "先立って、", "大規模な", "調査を行った。"],
      starSlot: 1,
      fullJp: "新製品の発売に先立って、大規模な調査を行った。",
      vi: "Trước khi mở bán sản phẩm mới, công ty đã tiến hành khảo sát quy mô lớn.",
      explanation:
        "Danh từ sự kiện (発売) + に先立って (vị trí ★) chỉ bước chuẩn bị trước sự kiện chính.",
    },
    {
      grammarId: "grammar_014",
      difficulty: "basic",
      prefix: "電気が",
      chunks: ["ついているから、", "彼はもう", "帰宅している", "に違いない。"],
      starSlot: 3,
      fullJp: "電気がついているから、彼はもう帰宅しているに違いない。",
      vi: "Vì đèn đang sáng nên chắc chắn anh ấy đã về nhà rồi.",
      explanation:
        "Phán đoán chắc chắn dựa trên dấu hiệu quan sát: Vている + に違いない (vị trí ★).",
    },
    {
      grammarId: "grammar_015",
      difficulty: "advanced",
      prefix: "この作品は",
      chunks: ["日本国内", "のみならず、", "海外でも", "人気がある。"],
      starSlot: 1,
      fullJp: "この作品は日本国内のみならず、海外でも人気がある。",
      vi: "Tác phẩm này không chỉ nổi tiếng ở Nhật Bản mà còn được yêu thích ở nước ngoài.",
      explanation:
        "Danh từ phạm vi (日本国内) + のみならず (vị trí ★) + phạm vi mở rộng (海外でも).",
    },
  ];

  function buildBunpou2(targetId, targetCard = null, difficulty = "intermediate") {
    const pool = targetId
      ? bunpou2Bank.filter((q) => q.grammarId === targetId)
      : bunpou2Bank;
    if (!pool.length && targetCard) return buildBunpou2FromCard(targetCard, difficulty) || buildBunpou2(null);
    const item = (pool.length ? pool : bunpou2Bank)[
      Math.floor(Math.random() * (pool.length ? pool.length : bunpou2Bank.length))
    ];

    const indexed = item.chunks.map((text, origIdx) => ({ text, origIdx }));
    const shuffled = shuffle(indexed);
    const correctOrder = [0, 1, 2, 3].map((origIdx) =>
      shuffled.findIndex((x) => x.origIdx === origIdx),
    );

    return {
      type: "bunpou2",
      grammarId: item.grammarId,
      difficulty: item.difficulty,
      prefix: item.prefix,
      suffix: "",
      chunks: shuffled.map((x) => x.text),
      correctOrder,
      starSlot: item.starSlot,
      fullJp: item.fullJp,
      vi: item.vi,
      explanation: item.explanation,
    };
  }

  // Curated 文章の文法 (Text Grammar / Passage Cloze) bank
  const bunshouBank = [
    {
      title: "働き方の変化と課題（Thay đổi phương thức làm việc）",
      passageHtml:
        '近年、インターネット環境の整備に伴い、自宅で仕事をする人が増えている。在宅勤務は通勤時間がなくて便利な<span class="cloze-slot" data-blank="0">[ 1 ]</span>、仕事とプライベートの区別がつきにくいという問題もある。また、同僚と直接話す機会が減った<span class="cloze-slot" data-blank="1">[ 2 ]</span>、孤独感を感じる社員も少なくない。企業は新しい制度を導入する<span class="cloze-slot" data-blank="2">[ 3 ]</span>、社員同士のコミュニケーション方法を工夫する必要があるだろう。',
      blanks: [
        {
          options: ["反面", "ばかりに", "途端に", "に限り"],
          correctIndex: 0,
          explanation:
            "「反面」 nối hai mặt đối lập (tiện lợi nhưng khó phân biệt công việc và đời tư) của cùng một hình thức làm việc tại nhà.",
        },
        {
          options: ["のみならず", "ばかりに", "に先立って", "ものなら"],
          correctIndex: 0,
          explanation:
            "「～たばかりに」 nhấn mạnh nguyên nhân (giảm cơ hội trò chuyện trực tiếp) dẫn đến kết quả không mong muốn (cảm thấy cô đơn).",
        },
        {
          options: ["に先立って", "に違いない", "つつも", "一方だ"],
          correctIndex: 0,
          explanation:
            "「に先立って」 mang nghĩa 'trước khi áp dụng chế độ mới', doanh nghiệp cần chuẩn bị giải pháp giao tiếp.",
        },
      ],
      viFull:
        "Những năm gần đây, cùng với sự phát triển của hạ tầng internet, số người làm việc tại nhà ngày càng tăng. Làm việc từ xa tiện lợi ở chỗ không tốn thời gian đi lại, nhưng mặt khác lại có vấn đề là khó phân định rạch ròi giữa công việc và đời tư. Ngoài ra, chỉ vì giảm cơ hội trò chuyện trực tiếp với đồng nghiệp mà không ít nhân viên cảm thấy cô đơn. Trước khi áp dụng chế độ mới, các doanh nghiệp cần tìm cách cải thiện phương thức giao tiếp giữa nhân viên với nhau.",
    },
    {
      title: "語学学習のコツ（Bí quyết học ngoại ngữ）",
      passageHtml:
        '外国語を身につけるには、単語や文法を覚える<span class="cloze-slot" data-blank="0">[ 1 ]</span>、実際に声に出して使う練習が欠かせない。最初は間違えるのが恥ずかしいと感じるかもしれないが、失敗を恐れずに話してみない<span class="cloze-slot" data-blank="1">[ 2 ]</span>、会話力は上達しない。毎日少しずつでも練習を続けていれば、半年後には自然な表現が使えるようになる<span class="cloze-slot" data-blank="2">[ 3 ]</span>。',
      blanks: [
        {
          options: ["のみならず", "あまり", "にひきかえ", "てたまらない"],
          correctIndex: 0,
          explanation:
            "「のみならず」 mang nghĩa 'không chỉ ghi nhớ từ vựng và ngữ pháp mà còn...' mở rộng sang thực hành giao tiếp.",
        },
        {
          options: ["ことには", "ものなら", "ばかりに", "もとで"],
          correctIndex: 0,
          explanation:
            "「～ないことには」 nêu điều kiện tiên quyết: nếu không mạnh dạn nói thử thì kỹ năng hội thoại không thể tiến bộ.",
        },
        {
          options: ["に違いない", "一方だ", "にもかかわらず", "に限り"],
          correctIndex: 0,
          explanation:
            "「に違いない」 thể hiện sự tin chắc: nếu kiên trì luyện tập mỗi ngày thì nửa năm sau chắc chắn sẽ dùng được biểu hiện tự nhiên.",
        },
      ],
      viFull:
        "Để nắm vững ngoại ngữ, không chỉ ghi nhớ từ vựng và ngữ pháp mà việc luyện tập phát âm và sử dụng thực tế cũng không thể thiếu. Ban đầu có thể bạn thấy ngại vì sợ sai, nhưng nếu không mạnh dạn nói thử thì khả năng hội thoại sẽ không tiến bộ được. Nếu kiên trì luyện tập từng chút một mỗi ngày, chắc chắn nửa năm sau bạn sẽ sử dụng được các cách diễn đạt tự nhiên.",
    },
  ];

  window.N2ExerciseEngine = {
    // Shared by the renderer to repair older/saved questions whose promptRuby
    // was plain text even though the completed sentence retained ruby markup.
    makeRubyPromptWithBlank(rubyHtml, start, end) {
      return makeRubyPromptWithBlank(rubyHtml, start, end);
    },

    buildSession({
      mode = "random",
      format = "mixed",
      difficulty = "intermediate",
      targetId = null,
      category = null,
      count = 10,
      progressMap = {},
    }) {
      const allItems = getItems();
      if (!allItems.length) return [];

      let pool = [...allItems];
      if (mode === "single" && targetId) {
        pool = allItems.filter((x) => x.id === targetId);
      } else if (mode === "category" && category) {
        pool = allItems.filter((x) => x.category === category);
      } else if (mode === "weakness") {
        const weak = allItems.filter((x) => {
          const p = progressMap[x.id];
          return (
            p && (p.isDifficult || (p.wrongCount || 0) > (p.correctCount || 0))
          );
        });
        pool = weak.length ? weak : shuffle(allItems);
      } else if (mode === "daily") {
        const daySeed = new Date().getDate();
        pool = allItems.filter((_, idx) => (idx + daySeed) % 3 === 0);
      }

      if (!pool.length) pool = allItems;
      const questions = [];

      for (let i = 0; i < count; i++) {
        const card = pool[i % pool.length];
        if (format === "bunshou") {
          questions.push(buildExampleFallback(card, "bunshou", allItems, difficulty));
        } else if (format === "bunpou2" || (format === "mixed" && i % 4 === 3)) {
          questions.push(buildBunpou2(mode === "single" ? targetId : card.id, card, difficulty));
        } else {
          questions.push(buildBunpou1(card, allItems, difficulty));
        }
      }
      return questions;
    },

    buildMockExam() {
      const allItems = shuffle(getItems());
      const list = [];
      for (let i = 0; i < 12; i++) {
        list.push(
          buildBunpou1(allItems[i % allItems.length], allItems, "intermediate"),
        );
      }
      for (let i = 0; i < 5; i++) {
        list.push(buildBunpou2(null));
      }
      bunshouBank.forEach((p) => {
        list.push({ type: "bunshou", ...p });
      });
      return list;
    },

    buildCardFallback(card, type = "bunpou1", difficulty = "intermediate") {
      const allItems = getItems();
      return buildExampleFallback(card, type, allItems, difficulty);
    },

    async generateAIQuestion(card, difficulty = "intermediate") {
      const allItems = getItems();
      const target = card || allItems[Math.floor(Math.random() * allItems.length)];
      const question = buildBunpou1(target, allItems, difficulty);
      return { question, source: "smart_local_engine" };
    },
  };
})();
