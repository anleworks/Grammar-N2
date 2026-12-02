import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import {
  extractGrammarVariants,
  matchesGrammarPattern,
  matchesOptionGrammarPattern,
  findGrammarCompletionSlot,
  resolveBunpou2StarSlot,
  isSameGrammarPoint,
  sentenceFingerprint,
  validateBunpou1Candidate,
  validateDistinctOptions,
  validateJapaneseSentenceQuality,
  validateFuriganaMarkup,
} from "../grammar-quality.js";

const context = { window: {}, console };
vm.createContext(context);
for (const file of [
  "js/grammar-matcher.js",
  "js/data-139.js",
  "js/data-batch-2.js",
  "js/data-batch-3.js",
  "js/data-batch-4.js",
  "js/exercises-bank.js",
]) {
  vm.runInContext(readFileSync(file, "utf8"), context, { filename: file });
}
const grammarItems = context.window.N2Data?.items || [];
assert.equal(grammarItems.length, 139, "Phải nạp đủ 139 cấu trúc ngữ pháp.");
assert.equal(new Set(grammarItems.map((item) => item.id)).size, 139, "ID cấu trúc phải duy nhất.");
for (const item of grammarItems) {
  assert.ok(item.grammar && item.meaning && item.formation, `Thiếu trường dữ liệu ở ${item.id}`);
  assert.ok(extractGrammarVariants(item.grammar).length, `Không phân tích được mẫu ${item.grammar}`);
}

// Furigana markup must preserve the visible Japanese text and cover every Kanji.
assert.deepEqual(
  validateFuriganaMarkup("日本語を勉強する。", "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>する。"),
  [],
  "Ruby markup hợp lệ phải được chấp nhận.",
);
assert.ok(
  validateFuriganaMarkup("日本語を勉強する。", "日本語を勉強する。").length > 0,
  "Câu có Kanji nhưng không có furigana phải bị từ chối.",
);
assert.ok(
  validateFuriganaMarkup("日本語を勉強する。", "<ruby>日本語<rt>にほんご</rt></ruby>を勉強する。").some((error) => error.includes("chưa được bọc")),
  "Kanji chưa có furigana phải được phát hiện.",
);
assert.ok(
  validateFuriganaMarkup("日本語を勉強する。", "<ruby>英語<rt>えいご</rt></ruby>を勉強する。").some((error) => error.includes("không khớp")),
  "Ruby text không khớp câu gốc phải bị từ chối.",
);
assert.deepEqual(validateFuriganaMarkup("べんきょうする", "べんきょうする"), [], "Câu chỉ có kana không bắt buộc ruby.");
assert.ok(
  validateFuriganaMarkup("日本語", "<ruby>日本語</ruby>").some((error) => error.includes("chưa có thẻ <rt>")),
  "Mỗi cụm ruby phải có reading.",
);
const appJs = readFileSync("js/app.js", "utf8");
assert.match(appJs, /const fullRuby = sentenceRuby\.replace\(blankPattern, correctRuby\)/u, "Câu hoàn chỉnh sau khi trả lời phải giữ furigana của cả câu và đáp án.");
assert.match(appJs, /makeRubyPromptWithBlank/u, "Renderer phải tự sửa các câu cũ có promptRuby dạng plain text.");
const glossCss = readFileSync("css/styles.css", "utf8");
assert.match(glossCss, /body\.hide-furigana\s+\.gloss-clickable\.show-gloss\s+\.gloss-ruby\s+ruby\s+rt[\s\S]*?display:\s*ruby-text/u, "Bấm hiện bản dịch phải bật furigana kể cả khi cài đặt toàn cục tắt.");

// Every source example across the entire 139-card deck must be recognized,
// including optional endings, reading aliases and common conjugated forms.
let exampleCount = 0;
for (const item of grammarItems) {
  assert.ok(Array.isArray(item.examples) && item.examples.length >= 3, `Thiếu ví dụ ở ${item.id}`);
  for (const example of item.examples) {
    exampleCount += 1;
    assert.equal(
      matchesGrammarPattern(example.jp, item.grammar, item.formation),
      true,
      `Không nhận diện được ${item.id} (${item.grammar}) trong ví dụ: ${example.jp}`,
    );
  }
}
assert.ok(exampleCount >= 400, "Bộ dữ liệu phải kiểm tra toàn bộ ví dụ của 139 cấu trúc.");

const validCandidate = {
  sentence: "寝坊した（　）会議に遅刻した。",
  options: [
    { text: "ばかりに", grammarPoint: "〜ばかりに" },
    { text: "おかげで", grammarPoint: "〜おかげで" },
    { text: "にもかかわらず", grammarPoint: "〜にもかかわらず" },
    { text: "どころか", grammarPoint: "〜どころか" },
  ],
  answer: 0,
  grammar: "〜ばかりに",
  formation: "Vた + ばかりに",
};
assert.deepEqual(validateBunpou1Candidate(validCandidate), [], "Câu hợp lệ phải qua kiểm định.");

const samePattern = validateBunpou1Candidate({
  ...validCandidate,
  options: Array(4).fill({ text: "ばかりに", grammarPoint: "〜ばかりに" }),
});
assert.ok(samePattern.length >= 3, "Bốn phương án cùng mẫu phải bị từ chối.");

const wrongAnswer = validateBunpou1Candidate({ ...validCandidate, answer: 1 });
assert.ok(wrongAnswer.some((error) => error.includes("đáp án")), "Đáp án lệch chỉ số phải bị từ chối.");

const duplicateDistractors = validateBunpou1Candidate({
  ...validCandidate,
  options: [
    validCandidate.options[0],
    validCandidate.options[1],
    validCandidate.options[1],
    validCandidate.options[3],
  ],
});
assert.ok(duplicateDistractors.length > 0, "Phương án trùng phải bị từ chối.");

assert.ok(validateDistinctOptions(["A", "B", "B", "D"]).length > 0);
assert.deepEqual(validateJapaneseSentenceQuality("私は昨日図書館で本を読んだ。"), []);
assert.ok(validateJapaneseSentenceQuality("私は本をを読んだ。").length > 0, "Trợ từ lặp bất thường phải bị phát hiện.");
assert.equal(sentenceFingerprint("昨日、 本を読んだ。"), sentenceFingerprint("昨日本を読んだ"));
assert.equal(matchesGrammarPattern("に違いない", "〜に違いない"), true);
// Overlapping suffixes are not identical grammar structures.
assert.equal(isSameGrammarPoint("〜んばかりに", "〜ばかりに"), false);
assert.equal(isSameGrammarPoint("〜ばかりに", "〜ばかりに"), true);
assert.equal(matchesOptionGrammarPattern({ text: "と言わんばかりに", grammarPoint: "〜んばかりに" }, "〜ばかりに"), false,
  "A distractor using 〜んばかりに must not be counted as 〜ばかりに just because it shares the suffix.");
assert.equal(matchesOptionGrammarPattern({ text: "ばかりに", grammarPoint: "〜ばかりに" }, "〜ばかりに"), true);

// 文の文法2 ★ is repaired from the grammar's actual completion position.
// Reproduces the user-reported Qwen case: あまり is in chunk 3, not chunk 2.
const amariChunks = ["合格の", "嬉しさの", "あまり、", "涙を流した。"];
assert.equal(findGrammarCompletionSlot(amariChunks, "〜あまり（に）"), 2);
assert.deepEqual(
  resolveBunpou2StarSlot(amariChunks, "〜あまり（に）", 1, "N / Aな + の + あまり（に）"),
  { starSlot: 2, corrected: true },
  "Wrong model starSlot must be auto-corrected to the chunk containing the grammar ending.",
);
assert.deepEqual(
  resolveBunpou2StarSlot(amariChunks, "〜あまり（に）", 2, "N / Aな + の + あまり（に）"),
  { starSlot: 2, corrected: false },
);
// A target expression can span multiple chunks; ★ goes on the chunk that completes it.
const splitPatternChunks = ["実際に食べて", "みない", "ことには、", "味はわからない。"];
assert.equal(findGrammarCompletionSlot(splitPatternChunks, "〜てみないことには"), 2);
assert.deepEqual(
  resolveBunpou2StarSlot(splitPatternChunks, "〜てみないことには", 0),
  { starSlot: 2, corrected: true },
);
const overlappingPatterns = validateBunpou1Candidate({
  sentence: "彼は何も言わず、抗議する（　）ような顔をした。",
  options: [
    { text: "ばかりに", grammarPoint: "〜ばかりに" },
    { text: "と言わんばかりに", grammarPoint: "〜んばかりに" },
    { text: "おかげで", grammarPoint: "〜おかげで" },
    { text: "にもかかわらず", grammarPoint: "〜にもかかわらず" },
  ],
  answer: 0,
  grammar: "〜ばかりに",
});
assert.ok(!overlappingPatterns.some(error => error.includes("hiện phát hiện 2") || error.includes("Phương án nhiễu 2")),
  `A different longer grammar point must not be rejected as a duplicate target: ${overlappingPatterns.join(" | ")}`);

const offlineEngine = context.window.N2ExerciseEngine;
assert.ok(offlineEngine, "Phải nạp được ngân hàng luyện tập Offline.");

// Each of the 139 cards must produce a renderable fallback for every exercise type.
const fallbackTypes = ["bunpou1", "bunpou2", "bunshou"];
for (const card of grammarItems) {
  for (const type of fallbackTypes) {
    const question = offlineEngine.buildCardFallback(card, type, "intermediate");
    assert.ok(question && question.type === type, `${card.id} không tạo được fallback ${type}`);
    if (type === "bunpou1") {
      assert.equal(question.options.length, 4, `${card.id}: 文の文法1 phải có 4 lựa chọn`);
      assert.ok(question.correctIndex >= 0 && question.correctIndex < 4, `${card.id}: 文の文法1 thiếu đáp án`);
      const blank = question.promptJp.replace(/[（(][^）)]*[）)]|＿+|_+|\[\s*\]/, question.options[question.correctIndex].grammar);
      assert.equal(blank, question.fullJp, `${card.id}: 文の文法1 fullJp không khớp`);
      const promptVisibleText = String(question.promptRuby || "")
        .replace(/<rt\b[^>]*>[\s\S]*?<\/rt\s*>/gi, "")
        .replace(/<\/?ruby\b[^>]*>/gi, "")
        .replace(/<[^>]*>/g, "");
      assert.equal(promptVisibleText.normalize("NFKC"), question.promptJp.normalize("NFKC"), `${card.id}: câu hỏi Furigana phải khớp chính xác câu có chỗ trống`);
      if (question.rubyHtml?.includes("<ruby")) {
        assert.ok(question.promptRuby.includes("<ruby"), `${card.id}: câu hỏi gốc làm mất Furigana dù câu hoàn chỉnh có ruby`);
      }
      if (card.id === "grammar_100") {
        assert.match(question.promptRuby, /<ruby>時間<rt>じかん<\/rt><\/ruby>/u, "Câu hỏi 〜あげく phải giữ Furigana của 時間");
        assert.match(question.promptRuby, /<ruby>迷<rt>まよ<\/rt><\/ruby>/u, "Câu hỏi 〜あげく phải giữ Furigana của 迷");
        assert.match(question.promptRuby, /<ruby>結局<rt>けっきょく<\/rt><\/ruby>/u, "Câu hỏi 〜あげく phải giữ Furigana của 結局");
        assert.match(question.promptRuby, /<ruby>店<rt>みせ<\/rt><\/ruby>/u, "Câu hỏi 〜あげく phải giữ Furigana của 店");
        const legacyPrompt = question.promptJp;
        const legacyBlank = /[（(][^）)]*[）)]|＿+|_+|\[\s*\]/u.exec(legacyPrompt);
        const insertedLength = question.fullJp.length - (legacyPrompt.length - legacyBlank[0].length);
        const repairedLegacyRuby = offlineEngine.makeRubyPromptWithBlank(
          question.rubyHtml, legacyBlank.index, legacyBlank.index + insertedLength,
        );
        assert.match(repairedLegacyRuby, /<ruby>時間<rt>じかん<\/rt><\/ruby>/u,
          "Renderer phải tự khôi phục Furigana cho câu đã lưu từ phiên bản cũ.");
        assert.match(repairedLegacyRuby, /<ruby>結局<rt>けっきょく<\/rt><\/ruby>/u,
          "Câu đã lưu phải giữ Furigana ở phần câu hỏi phía sau chỗ trống.");
      }
      const targetOptions = question.options.filter((option) => matchesOptionGrammarPattern({ text: option.grammar, grammarPoint: option.grammarPoint }, card.grammar, card.formation));
      assert.equal(targetOptions.length, 1, `${card.id}: 文の文法1 phải có đúng một đáp án trọng tâm`);
      const labels = question.options.map((option) => option.grammarPoint);
      for (let i = 0; i < labels.length; i += 1) {
        for (let j = i + 1; j < labels.length; j += 1) {
          assert.equal(isSameGrammarPoint(labels[i], labels[j]), false, `${card.id}: 文の文法1 có nhãn ngữ pháp nhiễu bị trùng`);
        }
      }
    } else if (type === "bunpou2") {
      assert.equal(question.chunks.length, 4, `${card.id}: 文の文法2 phải có 4 mảnh`);
      const ordered = question.correctOrder.map((index) => question.chunks[index]);
      assert.equal(ordered.join(""), question.fullJp, `${card.id}: 文の文法2 không ghép lại được fullJp`);
      assert.equal(findGrammarCompletionSlot(ordered, card.grammar, card.formation), question.starSlot,
        `${card.id}: vị trí ★ không khớp vị trí hoàn tất cấu trúc`);
    } else {
      assert.equal(question.blanks.length, 3, `${card.id}: 文章の文法 phải có 3 chỗ trống`);
      assert.equal((question.passageHtml.match(/data-blank="[012]"/g) || []).length, 3,
        `${card.id}: đoạn văn không render đủ 3 marker`);
      for (const blank of question.blanks) {
        assert.equal(blank.options.length, 4, `${card.id}: mỗi chỗ trống phải có 4 lựa chọn`);
        assert.ok(blank.correctIndex >= 0 && blank.correctIndex < 4, `${card.id}: 文章の文法 thiếu đáp án`);
        const targetOptions = blank.options.filter((option, index) => matchesOptionGrammarPattern({ text: option, grammarPoint: blank.grammarPoints[index] }, card.grammar, card.formation));
        assert.equal(targetOptions.length, 1, `${card.id}: 文章の文法 phải có đúng một lựa chọn mang cấu trúc trọng tâm`);
      }
    }
  }
}
// The same coverage must hold at the two other difficulty settings as well.
for (const difficulty of ["basic", "advanced"]) {
  for (const card of grammarItems) {
    for (const type of fallbackTypes) {
      const question = offlineEngine.buildCardFallback(card, type, difficulty);
      assert.ok(question && question.type === type, `${card.id} không tạo được fallback ${type} ở mức ${difficulty}`);
      if (type === "bunpou1") assert.equal(question.options?.length, 4, `${card.id}: ${difficulty} 文の文法1 thiếu phương án`);
      if (type === "bunpou2") {
        assert.equal(question.chunks?.length, 4, `${card.id}: ${difficulty} 文の文法2 thiếu mảnh câu`);
        const ordered = question.correctOrder.map((index) => question.chunks[index]);
        assert.equal(findGrammarCompletionSlot(ordered, card.grammar, card.formation), question.starSlot,
          `${card.id}: ${difficulty} sai vị trí ★`);
      }
      if (type === "bunshou") assert.equal(question.blanks?.length, 3, `${card.id}: ${difficulty} 文章の文法 thiếu chỗ trống`);
    }
  }
}
const normalizeGrammarAliases = (grammar) => String(grammar || "")
  .normalize("NFKC")
  .split(/[\/／|｜]/)
  .map((part) => part.replace(/[（(][^）)]*[）)]/g, "").replace(/[〜～\s　]/g, "").trim())
  .filter(Boolean);
for (let run = 0; run < 30; run += 1) {
  const bank = offlineEngine.buildMockExam();
  assert.equal(bank.filter((item) => item.type === "bunpou1").length, 12);
  assert.equal(bank.filter((item) => item.type === "bunpou2").length, 5);
  assert.equal(bank.filter((item) => item.type === "bunshou").length, 2);
  for (const question of bank) {
    if (question.type === "bunpou1") {
      assert.equal(question.options.length, 4);
      assert.ok(Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex < 4);
      const labels = question.options.map((option) => normalizeGrammarAliases(option.grammar).join("|"));
      assert.equal(new Set(labels).size, 4, "Ngân hàng Offline không được lặp cấu trúc trong 4 phương án.");
      const aliases = question.options.map((option) => normalizeGrammarAliases(option.grammar));
      for (let i = 0; i < aliases.length; i += 1) {
        for (let j = i + 1; j < aliases.length; j += 1) {
          assert.ok(!aliases[i].some((alias) => aliases[j].includes(alias)), "Hai phương án Offline không được dùng cùng biến thể mẫu.");
        }
      }
    } else if (question.type === "bunpou2") {
      assert.equal(question.chunks.length, 4);
      assert.equal(new Set(question.chunks).size, 4);
      assert.deepEqual([...question.correctOrder].sort(), [0, 1, 2, 3]);
    } else {
      assert.equal(question.blanks.length, 3);
      for (const blank of question.blanks) {
        assert.equal(blank.options.length, 4);
        assert.equal(new Set(blank.options).size, 4);
        assert.ok(Number.isInteger(blank.correctIndex) && blank.correctIndex >= 0 && blank.correctIndex < 4);
      }
    }
  }
}

console.log(`Quality tests passed: ${grammarItems.length} grammar cards, ${exampleCount} examples, 1,251 fallback questions (139 × 3 exercise types × 3 difficulty levels), AI validators and 30 Offline mock-exam builds.`);
