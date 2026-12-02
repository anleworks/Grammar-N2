import "./js/grammar-matcher.js";

const GRAMMAR_MATCHER = globalThis.N2GrammarMatcher;

/** Shared deterministic quality gates for JLPT N2 AI-generated content. */
const KANA_MAP = [
  [/違いない/g, "ちがいない"],
  [/恐れ/g, "おそれ"],
  [/際して/g, "さいして"],
  [/問わず/g, "とわず"],
  [/ざるを得ない/g, "ざるをえない"],
  [/得ない/g, "えない"],
  [/得る/g, "うる"],
  [/限り/g, "かぎり"],
  [/次第/g, "しだい"],
  [/通り/g, "とおり"],
  [/癖に/g, "くせに"],
  [/反面/g, "はんめん"],
  [/一方/g, "いっぽう"],
  [/最中/g, "さいちゅう"],
  [/途端/g, "とたん"],
  [/お陰で/g, "おかげで"],
  [/兼ねる/g, "かねる"],
  [/訳にはいかない/g, "わけにはいかない"],
  [/所ではない/g, "どころではない"],
  [/決まっている/g, "きまっている"],
  [/相違ない/g, "そういない"],
  [/過ぎない/g, "すぎない"],
  [/他ならない/g, "ほかならない"],
  [/巡って/g, "めぐって"],
  [/始め/g, "はじめ"],
  [/基づいて/g, "もとづいて"],
  [/応じて/g, "おうじて"],
  [/沿って/g, "そって"],
  [/比べて/g, "くらべて"],
  [/対して/g, "たいして"],
  [/関して/g, "かんして"],
  [/共に/g, "ともに"],
  [/伴って/g, "ともなって"],
  [/連れて/g, "つれて"],
  [/従って/g, "したがって"],
  [/加えて/g, "くわえて"],
  [/反して/g, "はんして"],
  [/先立って/g, "さきだって"],
  [/応えて/g, "こたえて"],
  [/関わらず/g, "かかわらず"],
  [/抜きで/g, "ぬきで"],
  [/気味/g, "ぎみ"],
  [/向け/g, "むけ"],
  [/向き/g, "むき"],
];

export function normalizeJapaneseForCompare(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .replace(/<[^>]*>/g, "")
    .replace(/[、。，！？,.!?「」『』()（）［］【】]/g, "")
    .replace(/[\s　]+/g, "");
}

export function extractGrammarVariants(rawGrammar) {
  const stripMeta = (s) =>
    String(s ?? "")
      .normalize("NFKC")
      .replace(/[\s ・･]/g, "")
      .replace(
        /(?:普通形|辞書形|た形|ない形|ます形|意向形|可能形|受身形|使役形|名詞|動詞|い形容詞|な形容詞|形容詞)/g,
        "",
      )
      .replace(/[「」『』【】［］()（）.,、。:：〜～＋+]/g, "")
      .replace(/^[nvaＮＶＡ]+/i, "")
      .replace(/[nvaＮＶＡ]+$/i, "")
      .toLowerCase();
  const parts = String(rawGrammar ?? "")
    .split(/[/／|｜]/)
    .map((p) => p.trim())
    .filter(Boolean);
  const variants = new Set();
  for (const part of parts) {
    const full = stripMeta(part);
    const core = stripMeta(part.replace(/[（(][^）)]*[）)]/g, ""));
    for (const value of [full, core]) {
      if (!value) continue;
      variants.add(value);
      let kana = value;
      for (const [pattern, replacement] of KANA_MAP)
        kana = kana.replace(pattern, replacement);
      variants.add(kana);
    }
  }
  return [...variants].filter(Boolean);
}

export function findGrammarMatchRange(value, grammar, formation) {
  return GRAMMAR_MATCHER.findGrammarMatchRange(value, grammar, formation);
}

export function matchesGrammarPattern(value, grammar, formation) {
  return GRAMMAR_MATCHER.matchesGrammarPattern(value, grammar, formation);
}

/**
 * Return the ordered chunk where the requested construction is complete.
 * Grammar labels with multiple placeholders (e.g. 〜か〜ないかのうちに)
 * are matched as a single construction across the accumulated chunks.
 */
export function findGrammarCompletionSlot(chunks, grammar, formation) {
  return GRAMMAR_MATCHER.findGrammarCompletionSlot(chunks, grammar, formation);
}

/** Resolve ★ from the construction's actual completion point, not the model's guess. */
export function resolveBunpou2StarSlot(
  chunks,
  grammar,
  proposedStarSlot,
  formation,
) {
  const actual = findGrammarCompletionSlot(chunks, grammar, formation);
  if (actual < 0) return { starSlot: -1, corrected: false };
  const proposed =
    Number.isInteger(proposedStarSlot) &&
    proposedStarSlot >= 0 &&
    proposedStarSlot < chunks.length
      ? proposedStarSlot
      : -1;
  return { starSlot: actual, corrected: proposed !== actual };
}

/**
 * Compare grammar identities, not substrings. This is important for forms such as
 * 〜ばかりに and 〜んばかりに: the latter contains the former's final kana but
 * is a different grammar construction.
 */
export function isSameGrammarPoint(left, right) {
  const leftVariants = new Set(extractGrammarVariants(left));
  if (!leftVariants.size) return false;
  return extractGrammarVariants(right).some((variant) =>
    leftVariants.has(variant),
  );
}

/**
 * Match the requested pattern in an option while respecting its declared label.
 * If the option is explicitly labelled as a different, longer construction and
 * its text matches that construction, do not count a shared suffix as the target.
 */
export function matchesOptionGrammarPattern(option, grammar, formation) {
  const text = typeof option === "string" ? option : option?.text;
  const label =
    typeof option === "object" && option
      ? (option.grammarPoint ?? option.structure)
      : "";
  if (!matchesGrammarPattern(text, grammar, formation)) return false;
  if (
    label &&
    !isSameGrammarPoint(label, grammar) &&
    matchesGrammarPattern(text, label)
  ) {
    return false;
  }
  return true;
}

export function normalizeGrammarLabel(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .replace(/[\s ・･〜～]/g, "")
    .replace(/[「」『』【】［］()（）.,、。:：＋+]/g, "")
    .toLowerCase();
}

export function validateJapaneseSentenceQuality(sentence) {
  const raw = String(sentence ?? "").replace(/<[^>]*>/g, "");
  const text = raw.normalize("NFKC").replace(/[\s　]/g, "");
  const errors = [];
  if (!text || !/[\u3040-\u30ff\u3400-\u9fff]/u.test(text)) {
    errors.push("Câu không có nội dung tiếng Nhật hợp lệ.");
    return errors;
  }
  if (/[（(]\s*[）)]|＿{1,}|_{1,}|\[(?:\s*)\]/u.test(text)) {
    errors.push("Câu hoàn chỉnh vẫn còn chỗ trống chưa được điền.");
  }
  if (
    /(?:ある|いる|する|なる|できる|行く|来る|食べる|見る|買う|読む|書く|話す|使う|持つ|分かる|思う|考える)な(?=[一-龯])/u.test(
      text,
    )
  ) {
    errors.push(
      "Có dấu hiệu nối động từ + な + danh từ; kiểm tra lại bổ nghĩa danh từ.",
    );
  }
  if (/(?:がが|をを|にに|でで|とと|へへ|のの|はは|もも)/u.test(text)) {
    errors.push(
      "Có trợ từ hoặc liên kết bị lặp liên tiếp; cần kiểm tra cách nối câu.",
    );
  }
  if (/寒い.{0,18}寒さ|寒さ.{0,18}寒い/u.test(text)) {
    errors.push(
      "Lặp cùng gốc 寒い/寒さ trong một câu, cần viết lại tự nhiên hơn.",
    );
  }
  const pairs = [
    ["（", "）"],
    ["「", "」"],
    ["『", "』"],
    ["【", "】"],
  ];
  for (const [left, right] of pairs) {
    const leftCount = [...text].filter((ch) => ch === left).length;
    const rightCount = [...text].filter((ch) => ch === right).length;
    if (leftCount !== rightCount)
      errors.push(`Dấu ngoặc ${left}${right} không cân bằng.`);
  }
  if (/[、。]{2,}|[！？]{2,}/u.test(text)) {
    errors.push("Dấu câu bị lặp bất thường.");
  }
  return [...new Set(errors)];
}

/** Exactly one option must instantiate the requested point; distractor labels must be different. */
export function validateBunpou1Candidate({
  sentence,
  options,
  answer,
  grammar,
  formation,
}) {
  const errors = [];
  const blankPattern = /[（(][^）)]*[）)]|＿+|_+|\[[\s]*\]/g;
  const blanks = String(sentence ?? "").match(blankPattern) || [];
  if (blanks.length !== 1)
    errors.push("Câu 文の文法1 phải có đúng một chỗ trống.");
  if (!Array.isArray(options) || options.length !== 4) {
    errors.push("文の文法1 phải có đúng bốn lựa chọn.");
    return errors;
  }
  const getText = (option) =>
    String(option?.text ?? option?.grammar ?? "").trim();
  const texts = options.map(getText);
  const normalizedTexts = texts.map(normalizeJapaneseForCompare);
  if (normalizedTexts.some((x) => !x) || new Set(normalizedTexts).size !== 4) {
    errors.push("Bốn phương án phải khác nhau và không được để trống.");
  }

  // Text detection must account for overlapping patterns, while grammar labels
  // are compared by identity rather than substring.
  const targetIndexes = options
    .map((option, index) =>
      matchesOptionGrammarPattern(
        {
          text: getText(option),
          grammarPoint: option?.grammarPoint ?? option?.structure ?? "",
        },
        grammar,
        formation,
      )
        ? index
        : -1,
    )
    .filter((index) => index >= 0);
  if (targetIndexes.length !== 1) {
    errors.push(
      `Chỉ một phương án được chứa đúng cấu trúc trọng tâm ${grammar}; hiện phát hiện ${targetIndexes.length}.`,
    );
  } else if (!Number.isInteger(answer) || answer !== targetIndexes[0]) {
    errors.push(
      "Chỉ số đáp án không khớp với phương án duy nhất chứa cấu trúc trọng tâm.",
    );
  }

  const rawLabels = options.map((option) =>
    String(option?.grammarPoint ?? option?.structure ?? "").trim(),
  );
  const labels = rawLabels.map(normalizeGrammarLabel);
  if (labels.some((label) => !label)) {
    errors.push(
      "Mỗi phương án phải khai báo grammarPoint để kiểm tra cấu trúc nhiễu.",
    );
  } else {
    let duplicateLabel = false;
    for (let i = 0; i < rawLabels.length; i += 1) {
      for (let j = i + 1; j < rawLabels.length; j += 1) {
        if (isSameGrammarPoint(rawLabels[i], rawLabels[j]))
          duplicateLabel = true;
      }
    }
    if (duplicateLabel || new Set(labels).size !== 4) {
      errors.push(
        "Bốn phương án phải sử dụng bốn cấu trúc ngữ pháp khác nhau.",
      );
    }

    const targetLabelIndexes = rawLabels
      .map((label, index) => (isSameGrammarPoint(label, grammar) ? index : -1))
      .filter((index) => index >= 0);
    if (targetLabelIndexes.length !== 1) {
      errors.push(
        `Chỉ một grammarPoint được khai báo đúng cấu trúc trọng tâm ${grammar}; hiện phát hiện ${targetLabelIndexes.length}.`,
      );
    }
    const targetIndex = targetIndexes.length === 1 ? targetIndexes[0] : -1;
    rawLabels.forEach((label, index) => {
      if (isSameGrammarPoint(label, grammar) !== (index === targetIndex)) {
        errors.push(
          index === targetIndex
            ? "grammarPoint của đáp án đúng không khớp mẫu ngữ pháp được yêu cầu."
            : `Phương án nhiễu ${index + 1} vẫn khai báo cùng mẫu ngữ pháp trọng tâm.`,
        );
      }
    });
    if (
      targetLabelIndexes.length === 1 &&
      targetIndexes.length === 1 &&
      targetLabelIndexes[0] !== targetIndexes[0]
    ) {
      errors.push(
        "Nhãn grammarPoint và cấu trúc thực tế trong phương án đúng không khớp nhau.",
      );
    }
  }

  if (
    blanks.length === 1 &&
    targetIndexes.length === 1 &&
    Number.isInteger(answer)
  ) {
    const filled = String(sentence).replace(
      blankPattern,
      getText(options[answer]),
    );
    errors.push(...validateJapaneseSentenceQuality(filled));
  }
  return [...new Set(errors)];
}

export function validateDistinctOptions(
  options,
  contextLabel = "các phương án",
) {
  if (!Array.isArray(options) || options.length !== 4)
    return [`Mỗi vị trí phải có đúng 4 lựa chọn trong ${contextLabel}.`];
  const normalized = options.map((value) =>
    normalizeJapaneseForCompare(
      typeof value === "string" ? value : value?.text,
    ),
  );
  if (normalized.some((value) => !value) || new Set(normalized).size !== 4)
    return [
      `Bốn lựa chọn trong ${contextLabel} phải khác nhau và không được rỗng.`,
    ];
  return [];
}

export function sentenceFingerprint(value) {
  return normalizeJapaneseForCompare(value).toLowerCase();
}

/** Ensure AI-generated Japanese text keeps exact visible text and complete ruby readings. */
export function validateFuriganaMarkup(
  plainText,
  rubyHtml,
  label = "câu tiếng Nhật",
) {
  const source = String(plainText ?? "");
  const ruby = String(rubyHtml ?? "");
  const hasKanji = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/u.test(source);
  if (!hasKanji) return [];

  const errors = [];
  const rubyBlocks = [...ruby.matchAll(/<ruby\b[^>]*>([\s\S]*?)<\/ruby>/gi)];
  if (!rubyBlocks.length) {
    return [`${label} có Kanji nhưng thiếu furigana dạng <ruby><rt>.`];
  }

  const normalized = (value) =>
    String(value)
      .normalize("NFKC")
      .replace(/[\s\u3000]+/gu, "");
  const decodeBasicEntities = (value) =>
    String(value)
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'");
  const visibleBase = decodeBasicEntities(
    ruby
      .replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi, "")
      .replace(/<rp\b[^>]*>[\s\S]*?<\/rp>/gi, "")
      .replace(/<[^>]*>/g, ""),
  );
  if (!normalized(visibleBase)) {
    errors.push(`${label}: nội dung hiển thị trong ruby bị rỗng.`);
  }

  const unannotated = ruby
    .replace(/<ruby\b[^>]*>[\s\S]*?<\/ruby>/gi, " ")
    .replace(/<[^>]*>/g, "");
  if (/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/u.test(unannotated)) {
    errors.push(`${label}: còn Kanji chưa được bọc furigana.`);
  }

  for (const block of rubyBlocks) {
    if (!/<rt\b[^>]*>[\s\S]*?<\/rt>/i.test(block[1])) {
      errors.push(`${label}: có cụm <ruby> chưa có thẻ <rt> ghi cách đọc.`);
      continue;
    }
  }
  for (const match of ruby.matchAll(/<rt\b[^>]*>([\s\S]*?)<\/rt>/gi)) {
    const reading = decodeBasicEntities(
      match[1].replace(/<[^>]*>/g, ""),
    ).trim();
    if (!reading || !/[\u3040-\u309F\u30A0-\u30FF]/u.test(reading)) {
      errors.push(`${label}: có thẻ <rt> thiếu cách đọc kana hợp lệ.`);
      break;
    }
  }
  return [...new Set(errors)];
}
