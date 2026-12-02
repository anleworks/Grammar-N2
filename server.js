import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import sanitizeHtml from "sanitize-html";
import {
  matchesGrammarPattern,
  matchesOptionGrammarPattern,
  resolveBunpou2StarSlot,
  normalizeJapaneseForCompare,
  sentenceFingerprint,
  validateBunpou1Candidate,
  validateDistinctOptions,
  validateJapaneseSentenceQuality,
  validateFuriganaMarkup,
} from "./grammar-quality.js";

const app = express();
const PORT = Number(process.env.PORT || 3000);
const OLLAMA_URL = (process.env.OLLAMA_URL || "http://127.0.0.1:11434").replace(
  /\/$/,
  "",
);
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "qwen2.5:7b";
const OLLAMA_TIMEOUT_MS = Number(process.env.OLLAMA_TIMEOUT_MS || 480000);
const NUM_CTX = Number(process.env.OLLAMA_NUM_CTX || 8192);
const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || "").trim();
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const ACTIVE_PROVIDER = GEMINI_API_KEY ? "gemini" : "ollama";
const ACTIVE_MODEL = GEMINI_API_KEY ? GEMINI_MODEL : OLLAMA_MODEL;

const allowedOrigins = (
  process.env.ALLOWED_ORIGINS ||
  "http://localhost:5500,http://127.0.0.1:5500,http://localhost:5501,http://127.0.0.1:5501"
)
  .split(",")
  .map((v) => v.trim())
  .filter(Boolean);

if (process.env.RENDER_EXTERNAL_URL) {
  allowedOrigins.push(process.env.RENDER_EXTERNAL_URL.replace(/\/$/, ""));
}

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin))
        return callback(null, true);
      return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    maxAge: 600,
  }),
);
app.use(express.json({ limit: "300kb", strict: true }));
app.use(express.static("."));
app.use(
  "/api/",
  rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000),
    limit: Number(process.env.RATE_LIMIT_MAX || 20),
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      error: "Bạn gửi yêu cầu quá nhanh. Vui lòng đợi một chút rồi thử lại.",
    },
  }),
);

// A small local queue prevents several browser clicks from competing for 4GB VRAM.
let generationQueue = Promise.resolve();
function runQueued(task) {
  const result = generationQueue.then(task, task);
  generationQueue = result.catch(() => undefined);
  return result;
}

function toGeminiSchema(schema) {
  if (!schema || typeof schema !== "object") return undefined;
  const clean = {};
  if (schema.type) clean.type = schema.type;
  if (schema.description) clean.description = schema.description;
  if (Array.isArray(schema.enum)) clean.enum = schema.enum;
  if (schema.type === "object" && schema.properties) {
    clean.properties = Object.fromEntries(
      Object.entries(schema.properties).map(([k, v]) => [k, toGeminiSchema(v)]),
    );
    if (Array.isArray(schema.required)) clean.required = schema.required;
  }
  if (schema.type === "array" && schema.items) {
    clean.items = toGeminiSchema(schema.items);
  }
  return clean;
}

let lastGeminiCallAt = 0;

function normalizeGeminiJson(value, key = "") {
  if (typeof value === "string") {
    let out = value.replace(
      /(?:（[\s\u3000]*）|\([\s\u3000]*\)|[_＿]{3,})/g,
      "（ ）",
    );
    if (/ruby/i.test(key)) {
      out = out.replace(
        /([\u4E00-\u9FAF\u3400-\u4DBF々〆ヵヶ]+)[（(\[【]([\u3040-\u309F\u30A0-\u30FFー]+)[）)\]】]/g,
        "<ruby>$1<rt>$2</rt></ruby>",
      );
    }
    return out;
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeGeminiJson(item, key));
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, normalizeGeminiJson(v, k)]),
    );
  }
  return value;
}

async function ollamaChat(
  messages,
  schema,
  { numPredict = 1400, temperature = 0.25 } = {},
) {
  return runQueued(async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), OLLAMA_TIMEOUT_MS);
    try {
      if (GEMINI_API_KEY) {
        const rubyRule =
          "QUY TẮC BẮT BUỘC VỀ FURIGANA: Trong mọi trường có tên chứa 'Ruby' (như sentenceRuby, optionsRuby, explanationRuby), MỌI chữ Kanji xuất hiện đều phải được bọc trong thẻ HTML <ruby>Kanji<rt>hiragana</rt></ruby> (ví dụ: <ruby>勉強<rt>べんきょう</rt></ruby>する). Tuyệt đối không dùng dấu ngoặc đơn như 勉強(べんきょう) và không để Kanji trần thiếu thẻ <ruby><rt>.";
        const systemTexts = [
          ...messages.filter((m) => m.role === "system").map((m) => m.content),
          rubyRule,
        ].join("\n\n");

        const contents = messages
          .filter((m) => m.role !== "system")
          .map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: String(m.content || "") }],
          }));

        const generationConfig = {
          temperature,
          maxOutputTokens: 8192,
          responseMimeType: "application/json",
        };
        const geminiSchema = toGeminiSchema(schema);
        if (geminiSchema) {
          generationConfig.responseSchema = geminiSchema;
        }

        const body = { contents, generationConfig };
        if (systemTexts) {
          body.systemInstruction = { parts: [{ text: systemTexts }] };
        }

        const candidateModels = [
          ...new Set([
            GEMINI_MODEL,
            "gemini-3.5-flash-lite",
            "gemini-3.5-flash",
          ]),
        ];
        let payload = {};
        let content = "";
        let usedModel = GEMINI_MODEL;
        let lastError = null;

        for (let i = 0; i < candidateModels.length; i += 1) {
          const modelName = candidateModels[i];
          const waitMs = Math.max(0, 4200 - (Date.now() - lastGeminiCallAt));
          if (waitMs > 0) {
            await new Promise((resolve) => setTimeout(resolve, waitMs));
          }
          lastGeminiCallAt = Date.now();

          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": GEMINI_API_KEY,
              },
              body: JSON.stringify(body),
              signal: controller.signal,
            },
          );
          payload = await response.json().catch(() => ({}));

          if (!response.ok) {
            const message =
              payload?.error?.message || `Gemini HTTP ${response.status}`;
            lastError = Object.assign(new Error(message), {
              status: response.status,
            });
            const isRetryable =
              response.status === 429 ||
              response.status === 503 ||
              response.status === 500 ||
              /high demand|overloaded|unavailable|quota|rate limit|try again/i.test(
                message,
              );
            if (isRetryable && i < candidateModels.length - 1) {
              continue;
            }
            throw lastError;
          }

          const extracted = payload?.candidates?.[0]?.content?.parts
            ?.map((p) => p.text || "")
            .join("")
            .trim();

          if (!extracted) {
            lastError = Object.assign(
              new Error("Gemini API không trả về nội dung. Vui lòng thử lại."),
              { status: 502 },
            );
            if (i < candidateModels.length - 1) {
              continue;
            }
            throw lastError;
          }

          content = extracted;
          usedModel = modelName;
          lastError = null;
          break;
        }

        if (lastError) {
          throw lastError;
        }

        let normalizedContent = content;
        try {
          normalizedContent = JSON.stringify(
            normalizeGeminiJson(JSON.parse(content)),
          );
        } catch {
          normalizedContent = content.replace(
            /(?:（[\s\u3000]*）|\([\s\u3000]*\)|[_＿]{3,})/g,
            "（ ）",
          );
        }

        return {
          text: normalizedContent,
          model: usedModel,
          metrics: {
            promptTokens: payload.usageMetadata?.promptTokenCount,
            outputTokens: payload.usageMetadata?.candidatesTokenCount,
          },
        };
      }

      const response = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          messages,
          stream: false,
          format: schema || "json",
          keep_alive: "15m",
          options: {
            temperature,
            num_ctx: NUM_CTX,
            num_predict: numPredict,
            top_p: 0.85,
            repeat_penalty: 1.08,
          },
        }),
        signal: controller.signal,
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = payload?.error || `Ollama HTTP ${response.status}`;
        const missing =
          response.status === 404 || /not found|pull/i.test(message);
        throw Object.assign(
          new Error(
            missing
              ? `Chưa tìm thấy model ${OLLAMA_MODEL}. Hãy chạy: ollama pull ${OLLAMA_MODEL}`
              : message,
          ),
          { status: response.status === 404 ? 503 : response.status },
        );
      }
      const content = payload?.message?.content?.trim();
      if (!content)
        throw Object.assign(
          new Error(
            "Ollama không trả về nội dung. Hãy thử lại hoặc dùng model lớn hơn.",
          ),
          { status: 502 },
        );
      return {
        text: content,
        model: payload.model || OLLAMA_MODEL,
        metrics: {
          totalDuration: payload.total_duration,
          loadDuration: payload.load_duration,
          promptTokens: payload.prompt_eval_count,
          outputTokens: payload.eval_count,
        },
      };
    } catch (error) {
      if (error.name === "AbortError") {
        throw Object.assign(
          new Error(
            `${GEMINI_API_KEY ? "Gemini AI" : "Local AI"} vượt quá thời gian chờ ${Math.round(OLLAMA_TIMEOUT_MS / 60000)} phút.`,
          ),
          { status: 504 },
        );
      }
      if (
        error.cause?.code === "ECONNREFUSED" ||
        /fetch failed/i.test(error.message)
      ) {
        throw Object.assign(
          new Error(
            GEMINI_API_KEY
              ? "Không kết nối được tới Gemini API. Vui lòng kiểm tra kết nối Internet."
              : `Không kết nối được Ollama tại ${OLLAMA_URL}. Hãy mở ứng dụng Ollama hoặc chạy lệnh "ollama serve".`,
          ),
          { status: 503 },
        );
      }
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  });
}

const stringField = { type: "string" };
const optionSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    grammar: stringField,
    grammarPoint: stringField,
    vi: stringField,
    whyWrong: stringField,
    rubyHtml: stringField,
  },
  required: ["grammar", "grammarPoint", "vi", "whyWrong", "rubyHtml"],
};
const questionSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    promptJp: stringField,
    promptRuby: stringField,
    fullJp: stringField,
    rubyHtml: stringField,
    vi: stringField,
    options: { type: "array", minItems: 4, maxItems: 4, items: optionSchema },
    correctIndex: { type: "integer", minimum: 0, maximum: 3 },
  },
  required: [
    "promptJp",
    "promptRuby",
    "fullJp",
    "rubyHtml",
    "vi",
    "options",
    "correctIndex",
  ],
};
const batchItemSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    grammar: stringField,
    sentence: stringField,
    sentenceRuby: stringField,
    sentenceVi: stringField,
    options: {
      type: "array",
      minItems: 4,
      maxItems: 4,
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          text: stringField,
          ruby: stringField,
          vi: stringField,
          grammarPoint: stringField,
        },
        required: ["text", "ruby", "vi", "grammarPoint"],
      },
    },
    answer: { type: "integer", minimum: 0, maximum: 3 },
    explanation: stringField,
  },
  required: [
    "grammar",
    "sentence",
    "sentenceRuby",
    "sentenceVi",
    "options",
    "answer",
    "explanation",
  ],
};
const mockItemSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    grammar: stringField,
    promptJp: stringField,
    promptRuby: stringField,
    fullJp: stringField,
    vi: stringField,
    options: {
      type: "array",
      minItems: 4,
      maxItems: 4,
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          grammar: stringField,
          grammarPoint: stringField,
          vi: stringField,
        },
        required: ["grammar", "grammarPoint", "vi"],
      },
    },
    correctIndex: { type: "integer", minimum: 0, maximum: 3 },
    explanation: stringField,
  },
  required: [
    "grammar",
    "promptJp",
    "promptRuby",
    "fullJp",
    "vi",
    "options",
    "correctIndex",
    "explanation",
  ],
};

const mockExamItemSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    section: {
      type: "string",
      enum: ["vocabulary", "grammar", "reading", "listening"],
    },
    itemType: stringField,
    prompt: stringField,
    fullJp: stringField,
    grammar: stringField,
    grammarType: {
      type: "string",
      enum: ["bunpou1", "bunpou2", "bunshou", ""],
    },
    optionGrammarPoints: {
      type: "array",
      minItems: 0,
      maxItems: 4,
      items: stringField,
    },
    passage: stringField,
    listeningScript: stringField,
    options: { type: "array", minItems: 4, maxItems: 4, items: stringField },
    answer: { type: "integer", minimum: 0, maximum: 3 },
    explanation: stringField,
  },
  required: [
    "section",
    "itemType",
    "prompt",
    "passage",
    "listeningScript",
    "options",
    "answer",
    "explanation",
  ],
};

const cleanText = (value) =>
  sanitizeHtml(String(value ?? ""), { allowedTags: [], allowedAttributes: {} });
const cleanRuby = (value) =>
  sanitizeHtml(String(value ?? ""), {
    allowedTags: ["ruby", "rt", "rp", "span", "b", "strong", "em"],
    allowedAttributes: { span: ["class"] },
    allowedSchemes: [],
  });
function validateGrammarCard(card) {
  return (
    card &&
    typeof card === "object" &&
    ["grammar", "meaning", "formation"].every(
      (key) =>
        typeof card[key] === "string" &&
        card[key].trim() &&
        card[key].length <= 300,
    ) &&
    ["nuance", "commonMistake", "memoryCore"].every(
      (key) =>
        card[key] === undefined ||
        (typeof card[key] === "string" && card[key].length <= 900),
    )
  );
}
function parseJson(text) {
  let value = String(text)
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const firstObject = value.indexOf("{");
  const firstArray = value.indexOf("[");
  const first =
    firstObject < 0
      ? firstArray
      : firstArray < 0
        ? firstObject
        : Math.min(firstObject, firstArray);
  const last = Math.max(value.lastIndexOf("}"), value.lastIndexOf("]"));
  if (first >= 0 && last > first) value = value.slice(first, last + 1);
  return JSON.parse(value);
}
function safeSingleQuestion(q) {
  if (
    !q ||
    !["promptJp", "fullJp", "vi"].every(
      (k) => typeof q[k] === "string" && q[k].trim(),
    ) ||
    !Array.isArray(q.options) ||
    q.options.length !== 4 ||
    !Number.isInteger(q.correctIndex) ||
    q.correctIndex < 0 ||
    q.correctIndex > 3 ||
    q.options.some(
      (o) => !o || typeof o.grammar !== "string" || !o.grammar.trim(),
    )
  ) {
    throw new Error("Local AI trả về câu hỏi sai định dạng.");
  }
  return {
    promptJp: cleanText(q.promptJp),
    promptRuby: cleanRuby(q.promptRuby),
    fullJp: cleanText(q.fullJp),
    rubyHtml: cleanRuby(q.rubyHtml),
    vi: cleanText(q.vi),
    options: q.options.map((o) => ({
      grammar: cleanText(o.grammar),
      grammarPoint: cleanText(o.grammarPoint),
      vi: cleanText(o.vi),
      whyWrong: cleanText(o.whyWrong),
      rubyHtml: cleanRuby(o.rubyHtml),
    })),
    correctIndex: q.correctIndex,
  };
}

/**
 * Quality gate dùng chung cho toàn bộ 139 cấu trúc và các dạng bài AI.
 * Lưu ý: heuristic chỉ bắt lỗi hình thức rõ ràng; sắc thái/ngữ nghĩa phải được
 * AI tự rà soát theo meaning + formation của từng grammar card.
 */
function grammarQualityInstructions(card) {
  return `
KIỂM ĐỊNH NGỮ PHÁP TOÀN CỤC — ÁP DỤNG CHO MỌI CẤU TRÚC TRONG KHO 139 MẪU:
- Cấu trúc trọng tâm: "${card.grammar}". Nghĩa: "${card.meaning}". Cách kết hợp: "${card.formation}".
- Sắc thái riêng của thẻ: "${card.nuance || "Không có ghi chú sắc thái riêng; suy luận từ nghĩa và cách kết hợp, không tự thêm nghĩa."}".
- Lỗi thường gặp cần tránh: "${card.commonMistake || "Không có ghi chú lỗi thường gặp; kiểm tra độc lập trợ từ, dạng từ và ngữ cảnh."}".
- Đọc đồng thời grammar + meaning + formation + nuance + commonMistake; không dùng một quy tắc cứng cho mọi mẫu.
- Trước khi xuất JSON, tự điền/ghép toàn bộ câu rồi kiểm tra như một câu tiếng Nhật độc lập: kết hợp từ, chia thể, trợ từ, bổ nghĩa danh từ, liên kết mệnh đề, thì, thể, chủ-vị và dấu câu.
- Không thêm な sau động từ thể thường để nối trực tiếp với danh từ. な chỉ dùng đúng vị trí của tính từ な hoặc cấu trúc ngữ pháp có yêu cầu rõ ràng; phân biệt な cuối câu cấm đoán/cảm thán với な liên kết.
- Kiểm tra sắc thái của mẫu với ngữ cảnh. Không dùng mẫu chỉ vì hình thức giống; nguyên nhân-kết quả, đối lập, nhượng bộ, giới hạn, thời điểm, điều kiện, mức độ, đánh giá và văn phong phải đúng nghĩa riêng của mẫu.
- Không tạo câu giải thích vòng quanh, lặp cùng một gốc từ hoặc lặp ý chỉ để nhét mẫu ngữ pháp. Tránh lặp từ đồng gốc trong cùng mệnh đề nếu không có dụng ý tự nhiên.
- Không dùng kết quả trung tính/tích cực cho mẫu mang sắc thái tiêu cực/đáng tiếc; không dùng kết quả tiêu cực cho mẫu mang sắc thái tích cực nếu trái nghĩa gốc.
- Mỗi câu phải tự nhiên với người Nhật bản ngữ, có ngữ cảnh đủ rõ để chỉ có một cách hiểu/đáp án đúng. Không đánh đổi tính tự nhiên để ép mẫu vào câu.
- Kiểm tra lại tất cả phương án nhiễu: mỗi phương án dùng một cấu trúc N2/N3 có thật, khác nhau từng đôi một và khác hẳn mẫu trọng tâm; sai rõ ràng trong đúng ngữ cảnh; không có phương án thứ hai cũng đúng.
- Bản dịch tiếng Việt phải phản ánh đúng sắc thái; giải thích phải nói rõ vì sao mẫu phù hợp với ngữ cảnh, không chỉ chép lại nghĩa.
- Nếu không thể tạo câu tự nhiên cho mẫu này, hãy đổi ngữ cảnh và viết lại; tuyệt đối không bịa cấu trúc hoặc sửa nghĩa của mẫu.
`;
}

/**
 * Chuẩn hóa, khử trùng lặp biên, đồng bộ fullJp và tự xáo trộn 4 mảnh cho 文の文法2.
 */
function buildBunpou2Question(q, cardOrGrammar) {
  const cardGrammar =
    typeof cardOrGrammar === "object" ? cardOrGrammar?.grammar : cardOrGrammar;
  const cardFormation =
    typeof cardOrGrammar === "object" ? cardOrGrammar?.formation : "";
  const cleanPiece = (v) =>
    cleanText(v)
      .normalize("NFKC")
      .replace(/[★☆＿_【】\[\]]/g, "")
      .replace(/\s+/g, "")
      .trim();

  const prefix = cleanPiece(q.prefix);
  const suffix = cleanPiece(q.suffix);
  const ordered = Array.isArray(q.orderedChunks)
    ? q.orderedChunks.map(cleanPiece)
    : [];

  if (
    ordered.length !== 4 ||
    ordered.some((c) => !c || !/[ぁ-んァ-ヶ一-龯]/.test(c))
  ) {
    return { error: "Cần đúng 4 mảnh tiếng Nhật có nghĩa và không được rỗng." };
  }
  if (new Set(ordered).size !== 4) {
    return { error: "Bốn mảnh ghép phải khác nhau hoàn toàn." };
  }

  const rawFull = cleanPiece(q.fullJp);
  const stripPunct = (s) => s.replace(/[、。，！？,.!?「」『』()（）]/g, "");

  if (
    prefix.length >= 1 &&
    ordered[0].startsWith(prefix.slice(-1)) &&
    ordered[0].length > 1
  ) {
    const candidate =
      prefix + ordered[0].slice(1) + ordered.slice(1).join("") + suffix;
    if (stripPunct(candidate) === stripPunct(rawFull)) {
      ordered[0] = ordered[0].slice(1);
    }
  }
  if (
    suffix.length >= 1 &&
    ordered[3].endsWith(suffix.slice(0, 1)) &&
    ordered[3].length > 1
  ) {
    const candidate =
      prefix + ordered.slice(0, 3).join("") + ordered[3].slice(0, -1) + suffix;
    if (stripPunct(candidate) === stripPunct(rawFull)) {
      ordered[3] = ordered[3].slice(0, -1);
    }
  }

  const assembled = `${prefix}${ordered.join("")}${suffix}`;
  if (
    !/[ぁ-んァ-ヶ一-龯]/.test(assembled) ||
    stripPunct(assembled).length < 6
  ) {
    return { error: "Câu hoàn chỉnh sau khi ghép quá ngắn hoặc không hợp lệ." };
  }
  if (
    !rawFull ||
    normalizeJapaneseForCompare(assembled) !==
      normalizeJapaneseForCompare(rawFull)
  ) {
    return {
      error:
        "fullJp không khớp chính xác với prefix + 4 mảnh theo đúng thứ tự + suffix. Hãy tạo lại đồng bộ.",
    };
  }
  const proposedStarSlot =
    Number.isInteger(q.starSlot) && q.starSlot >= 0 && q.starSlot <= 3
      ? q.starSlot
      : -1;
  // ★ belongs to the ordered sentence position where the target pattern is
  // completed. Derive it server-side so a Qwen off-by-one value is repaired
  // automatically instead of rejecting an otherwise valid sentence.
  const resolvedStar = resolveBunpou2StarSlot(
    ordered,
    cardGrammar,
    proposedStarSlot,
    cardFormation,
  );
  if (resolvedStar.starSlot < 0) {
    return {
      error: `Không tìm thấy mẫu trọng tâm ${cardGrammar} trong 4 mảnh đã ghép theo thứ tự. Hãy kiểm tra cách chia mảnh câu.`,
    };
  }
  const starSlot = resolvedStar.starSlot;
  const qualityErrors = validateJapaneseSentenceQuality(assembled);
  if (qualityErrors.length) {
    return { error: qualityErrors.join(" ") };
  }

  const fullJp = /[！？!?。]$/.test(assembled) ? assembled : `${assembled}。`;

  const indexed = ordered.map((text, origPos) => ({ text, origPos }));
  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  if (indexed.every((item, idx) => item.origPos === idx)) {
    [indexed[0], indexed[1]] = [indexed[1], indexed[0]];
  }

  const chunks = indexed.map((item) => item.text);
  const correctOrder = [0, 1, 2, 3].map((origPos) =>
    indexed.findIndex((item) => item.origPos === origPos),
  );
  return {
    question: {
      type: "bunpou2",
      grammar: cleanText(cardGrammar),
      prefix,
      suffix,
      chunks,
      correctOrder,
      starSlot,
      fullJp,
      vi: cleanText(q.vi),
      explanation: cleanText(q.explanation),
    },
  };
}

function validateMockExamQuestions(raw, items, recentQuestions = []) {
  if (!Array.isArray(raw) || raw.length !== 18) {
    throw new Error(
      `AI chỉ tạo ${Array.isArray(raw) ? raw.length : 0}/18 câu.`,
    );
  }
  const expectedSections = [
    ...Array(4).fill("vocabulary"),
    ...Array(5).fill("grammar"),
    ...Array(4).fill("reading"),
    ...Array(5).fill("listening"),
  ];
  const expectedGrammarTypes = [
    "bunpou1",
    "bunpou1",
    "bunpou1",
    "bunpou2",
    "bunshou",
  ];
  const seen = new Set(
    recentQuestions.map(sentenceFingerprint).filter(Boolean),
  );
  const hasVietnamese = (value) =>
    /[ăâđêôơưĂÂĐÊÔƯàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(
      String(value || ""),
    );

  return raw.map((q, index) => {
    if (
      !q ||
      q.section !== expectedSections[index] ||
      typeof q.itemType !== "string" ||
      !q.itemType.trim() ||
      typeof q.prompt !== "string" ||
      !q.prompt.trim() ||
      !Array.isArray(q.options) ||
      q.options.length !== 4 ||
      q.options.some(
        (option) => typeof option !== "string" || !option.trim(),
      ) ||
      new Set(q.options.map(normalizeJapaneseForCompare)).size !== 4 ||
      !Number.isInteger(q.answer) ||
      q.answer < 0 ||
      q.answer > 3 ||
      typeof q.explanation !== "string" ||
      !hasVietnamese(q.explanation)
    ) {
      throw new Error(
        `Câu ${index + 1} không đạt kiểm định định dạng/đáp án hoặc sai phân bố phần thi.`,
      );
    }

    if (q.section === "grammar") {
      const expectedType = expectedGrammarTypes[index - 4];
      if (q.grammarType !== expectedType) {
        throw new Error(
          `Câu ngữ pháp ${index + 1} phải là dạng ${expectedType}, nhưng AI trả ${q.grammarType || "không khai báo"}.`,
        );
      }
      const card = items.find(
        (item) =>
          normalizeJapaneseForCompare(item.grammar) ===
          normalizeJapaneseForCompare(q.grammar),
      );
      if (!card)
        throw new Error(
          `Câu ngữ pháp ${index + 1} không trỏ đến một cấu trúc hợp lệ trong kho 139 mẫu.`,
        );
      const sentenceCandidate = String(q.fullJp || q.prompt || "");
      const qualityErrors = validateJapaneseSentenceQuality(sentenceCandidate);
      if (qualityErrors.length)
        throw new Error(
          `Câu ngữ pháp ${index + 1}: ${qualityErrors.join(" ")}`,
        );
      if (
        !matchesGrammarPattern(sentenceCandidate, card.grammar, card.formation)
      ) {
        throw new Error(
          `Câu ngữ pháp ${index + 1} không thực sự sử dụng cấu trúc ${card.grammar}.`,
        );
      }
      if (expectedType === "bunpou1") {
        const points = Array.isArray(q.optionGrammarPoints)
          ? q.optionGrammarPoints
          : [];
        const strictErrors = validateBunpou1Candidate({
          sentence: q.prompt,
          options: q.options.map((text, optionIndex) => ({
            text,
            grammarPoint: points[optionIndex],
          })),
          answer: q.answer,
          grammar: card.grammar,
          formation: card.formation,
        });
        if (strictErrors.length) {
          throw new Error(
            `Câu 文の文法1 ${index + 1}: ${strictErrors.join(" ")}`,
          );
        }
        const expectedFull = String(q.prompt).replace(
          /[（(][^）)]*[）)]|＿+|_+|\[[\s]*\]/,
          q.options[q.answer],
        );
        if (
          normalizeJapaneseForCompare(expectedFull) !==
          normalizeJapaneseForCompare(q.fullJp)
        ) {
          throw new Error(
            `Câu 文の文法1 ${index + 1}: fullJp không khớp câu sau khi điền phương án đúng.`,
          );
        }
      }
      if (expectedType === "bunpou2") {
        if (
          normalizeJapaneseForCompare(q.fullJp) !==
          normalizeJapaneseForCompare(q.options[q.answer])
        ) {
          throw new Error(
            `Câu 文の文法2 ${index + 1}: fullJp phải khớp chính xác lựa chọn đúng về thứ tự mảnh câu.`,
          );
        }
        const matchingOptions = q.options.filter(
          (option) =>
            normalizeJapaneseForCompare(option) ===
            normalizeJapaneseForCompare(q.fullJp),
        );
        if (matchingOptions.length !== 1) {
          throw new Error(
            `Câu 文の文法2 ${index + 1}: chỉ một cách sắp xếp được khớp câu hoàn chỉnh.`,
          );
        }
      }
      if (expectedType === "bunshou") {
        const passage = String(q.passage || "");
        const blankPattern = /\[1\]|[（(][^）)]*[）)]|＿+|_+|\[[\s]*\]/g;
        const blanks = passage.match(blankPattern) || [];
        if (blanks.length !== 1) {
          throw new Error(
            `Câu 文章の文法 ${index + 1}: đoạn văn phải có đúng một vị trí trống để kiểm tra mạch ý.`,
          );
        }
        const filledPassage = passage.replace(
          blankPattern,
          q.options[q.answer],
        );
        if (
          normalizeJapaneseForCompare(filledPassage) !==
          normalizeJapaneseForCompare(q.fullJp)
        ) {
          throw new Error(
            `Câu 文章の文法 ${index + 1}: fullJp không khớp đoạn văn sau khi điền đáp án.`,
          );
        }
        if (
          !matchesOptionGrammarPattern(
            {
              text: q.options[q.answer],
              grammarPoint: q.optionGrammarPoints?.[q.answer] || "",
            },
            card.grammar,
            card.formation,
          )
        ) {
          throw new Error(
            `Câu 文章の文法 ${index + 1}: phương án đúng không dùng cấu trúc trọng tâm ${card.grammar}.`,
          );
        }
      }
    }
    if (q.section === "reading" && !String(q.passage || "").trim()) {
      throw new Error(`Câu đọc hiểu ${index + 1} thiếu văn bản.`);
    }
    if (q.section === "listening" && !String(q.listeningScript || "").trim()) {
      throw new Error(`Câu nghe ${index + 1} thiếu lời thoại.`);
    }
    const contentFingerprints = [q.prompt, q.passage, q.listeningScript]
      .map(sentenceFingerprint)
      .filter(Boolean);
    const fingerprint = sentenceFingerprint(
      `${q.section}:${q.prompt}${q.passage}${q.listeningScript}`,
    );
    if (
      contentFingerprints.some((value) => seen.has(value)) ||
      seen.has(fingerprint)
    ) {
      throw new Error(
        `Câu ${index + 1} bị trùng với câu khác hoặc câu đã luyện gần đây.`,
      );
    }
    contentFingerprints.forEach((value) => seen.add(value));
    seen.add(fingerprint);
    return {
      section: q.section,
      itemType: cleanText(q.itemType),
      prompt: cleanText(q.prompt),
      fullJp: cleanText(q.fullJp || ""),
      grammar: cleanText(q.grammar || ""),
      grammarType: cleanText(q.grammarType || ""),
      optionGrammarPoints: Array.isArray(q.optionGrammarPoints)
        ? q.optionGrammarPoints.map(cleanText)
        : [],
      passage: cleanText(q.passage),
      listeningScript: cleanText(q.listeningScript),
      options: q.options.map(cleanText),
      answer: q.answer,
      explanation: cleanText(q.explanation),
    };
  });
}

app.get("/api/health", async (_req, res) => {
  if (GEMINI_API_KEY) {
    return res.json({
      ok: true,
      provider: "gemini",
      model: GEMINI_MODEL,
      connected: true,
      modelAvailable: true,
      installedModels: [GEMINI_MODEL],
    });
  }

  try {
    const response = await fetch(`${OLLAMA_URL}/api/tags`, {
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`Ollama HTTP ${response.status}`);
    const data = await response.json();
    const models = (data.models || []).map((m) => m.name);
    const modelAvailable = models.some(
      (name) => name === OLLAMA_MODEL || name.startsWith(`${OLLAMA_MODEL}:`),
    );
    return res.json({
      ok: true,
      provider: "ollama",
      model: OLLAMA_MODEL,
      connected: true,
      modelAvailable,
      installedModels: models,
    });
  } catch (error) {
    return res.status(503).json({
      ok: false,
      provider: "ollama",
      model: OLLAMA_MODEL,
      connected: false,
      error: `Không kết nối được Ollama: ${error.message}`,
    });
  }
});

app.post("/api/ai/test", async (_req, res) => {
  try {
    const result = await ollamaChat(
      [{ role: "user", content: "Trả lời đúng một từ: OK" }],
      {
        type: "object",
        properties: { result: { type: "string" } },
        required: ["result"],
      },
      { numPredict: 20, temperature: 0 },
    );
    return res.json({ ok: true, provider: "ollama", model: result.model });
  } catch (error) {
    return res.status(error.status || 503).json({ error: error.message });
  }
});

app.post("/api/ai/question", async (req, res) => {
  const card = req.body?.card;
  const difficulty = String(req.body?.difficulty || "intermediate");
  const recentQuestions = req.body?.recentQuestions ?? [];
  if (!validateGrammarCard(card))
    return res
      .status(400)
      .json({ error: "Dữ liệu mẫu ngữ pháp không hợp lệ." });
  if (!/^[a-z0-9_-]{1,30}$/i.test(difficulty))
    return res.status(400).json({ error: "Độ khó không hợp lệ." });
  if (
    !Array.isArray(recentQuestions) ||
    recentQuestions.length > 100 ||
    recentQuestions.some(
      (value) => typeof value !== "string" || value.length > 2000,
    )
  )
    return res
      .status(400)
      .json({ error: "Danh sách câu hỏi gần đây không hợp lệ." });
  const prompt =
    `Bạn là giáo viên tiếng Nhật chuyên luyện thi JLPT N2. Tạo đúng MỘT câu hỏi 文の文法1 cho cấu trúc được cung cấp.\n` +
    `Mẫu: ${card.grammar}\nNghĩa: ${card.meaning}\nCấu trúc: ${card.formation}\nĐộ khó: ${difficulty}\n` +
    `Tạo câu tiếng Nhật tự nhiên có đúng một chỗ trống, 4 lựa chọn ngắn. Mỗi options[] phải có grammar là cụm điền, grammarPoint là tên cấu trúc thực sự được dùng trong cụm đó. Cả bốn grammarPoint phải khác nhau; đúng một lựa chọn dùng mẫu trọng tâm và ba lựa chọn còn lại phải dùng ba cấu trúc khác nhau. correctIndex phải trỏ đúng lựa chọn duy nhất. fullJp là câu đã điền đáp án. Furigana dạng ruby HTML an toàn; giải thích ngắn bằng tiếng Việt. Không thêm nội dung ngoài JSON.\n` +
    grammarQualityInstructions(card);
  try {
    let question = null;
    let model = OLLAMA_MODEL;
    let validationError = "Chưa có kết quả.";
    const seenQuestions = new Set(
      recentQuestions.map(sentenceFingerprint).filter(Boolean),
    );
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const result = await ollamaChat(
        [
          {
            role: "system",
            content:
              "Bạn là chuyên gia JLPT N2. Ưu tiên tính tự nhiên và chính xác ngữ pháp hơn việc cố nhét mẫu vào câu. Luôn tự kiểm tra câu hoàn chỉnh trước khi trả JSON.",
          },
          {
            role: "user",
            content:
              prompt +
              (attempt
                ? `\\nLần trước bị từ chối: ${validationError}. Hãy viết lại toàn bộ câu và tự rà soát theo bộ quy tắc chất lượng.`
                : ""),
          },
        ],
        questionSchema,
        { numPredict: 1000, temperature: attempt ? 0.1 : 0.2 },
      );
      model = result.model || model;
      try {
        const candidate = safeSingleQuestion(parseJson(result.text));
        const expectedFull = String(candidate.promptJp).replace(
          /[（(][^）)]*[）)]|＿+|_+|\[[\s]*\]/,
          candidate.options[candidate.correctIndex]?.grammar || "",
        );
        const fingerprint = sentenceFingerprint(candidate.promptJp);
        const errors = [
          ...validateFuriganaMarkup(
            candidate.promptJp,
            candidate.promptRuby,
            "Câu hỏi",
          ),
          ...validateFuriganaMarkup(
            candidate.fullJp,
            candidate.rubyHtml,
            "Câu hoàn chỉnh",
          ),
          ...candidate.options.flatMap((option, index) =>
            validateFuriganaMarkup(
              option.grammar,
              option.rubyHtml,
              `Phương án ${index + 1}`,
            ),
          ),
          ...validateJapaneseSentenceQuality(candidate.fullJp),
          ...(seenQuestions.has(fingerprint)
            ? ["Câu hỏi trùng với nội dung đã luyện gần đây."]
            : []),
          ...validateBunpou1Candidate({
            sentence: candidate.promptJp,
            options: candidate.options.map((option) => ({
              text: option.grammar,
              grammarPoint: option.grammarPoint,
            })),
            answer: candidate.correctIndex,
            grammar: card.grammar,
            formation: card.formation,
          }),
          ...(normalizeJapaneseForCompare(expectedFull) ===
          normalizeJapaneseForCompare(candidate.fullJp)
            ? []
            : ["fullJp không khớp câu sau khi điền phương án đúng."]),
        ];
        if (errors.length) throw new Error(errors.join(" "));
        question = candidate;
        seenQuestions.add(fingerprint);
        break;
      } catch (error) {
        validationError = error.message;
      }
    }
    if (!question)
      throw new Error(
        `Không tạo được câu đạt kiểm định sau 3 lần: ${validationError}`,
      );
    question.type = "bunpou1";
    if (typeof card.id === "string") question.grammarId = card.id;
    return res.json({ question, model, provider: "ollama" });
  } catch (error) {
    console.error("Local AI question failed:", error.message);
    return res.status(error.status || 502).json({
      error: error.message || "Không thể tạo câu hỏi.",
      model: OLLAMA_MODEL,
    });
  }
});

app.post("/api/ai/batch", async (req, res) => {
  const {
    topicLabel = "Chuyên đề ngữ pháp",
    items,
    count = 10,
    questionType = "bunpou1",
    difficulty = "intermediate",
    recentQuestions = [],
  } = req.body || {};
  const allowedTypes = ["mixed", "bunpou1", "bunpou2", "bunshou"];
  if (
    typeof topicLabel !== "string" ||
    topicLabel.length > 120 ||
    !Array.isArray(items) ||
    items.length < 1 ||
    items.length > 139 ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 20 ||
    !allowedTypes.includes(questionType) ||
    !["basic", "intermediate", "advanced"].includes(difficulty) ||
    !Array.isArray(recentQuestions) ||
    recentQuestions.length > 100 ||
    recentQuestions.some(
      (value) => typeof value !== "string" || value.length > 2000,
    ) ||
    !items.every(validateGrammarCard)
  ) {
    return res.status(400).json({
      error:
        "Cấu hình không hợp lệ. Chọn 1–20 câu, chuyên đề hợp lệ và một trong 4 dạng bài JLPT N2.",
    });
  }

  const types =
    questionType === "mixed"
      ? Array.from({ length: count }, (_, i) => (i % 2 ? "bunpou2" : "bunpou1"))
      : Array(count).fill(questionType);
  const schemas = {
    bunpou1: batchItemSchema,
    bunpou2: {
      type: "object",
      additionalProperties: false,
      properties: {
        grammar: stringField,
        prefix: stringField,
        orderedChunks: {
          type: "array",
          minItems: 4,
          maxItems: 4,
          items: stringField,
        },
        suffix: stringField,
        starSlot: { type: "integer", minimum: 0, maximum: 3 },
        fullJp: stringField,
        vi: stringField,
        explanation: stringField,
      },
      required: [
        "grammar",
        "prefix",
        "orderedChunks",
        "suffix",
        "starSlot",
        "fullJp",
        "vi",
        "explanation",
      ],
    },
    bunshou: {
      type: "object",
      additionalProperties: false,
      properties: {
        grammar: stringField,
        title: stringField,
        passage: stringField,
        viFull: stringField,
        blanks: {
          type: "array",
          minItems: 3,
          maxItems: 3,
          items: {
            type: "object",
            additionalProperties: false,
            properties: {
              options: {
                type: "array",
                minItems: 4,
                maxItems: 4,
                items: stringField,
              },
              grammarPoints: {
                type: "array",
                minItems: 4,
                maxItems: 4,
                items: stringField,
              },
              correctIndex: { type: "integer", minimum: 0, maximum: 3 },
              explanation: stringField,
            },
            required: [
              "options",
              "grammarPoints",
              "correctIndex",
              "explanation",
            ],
          },
        },
      },
      required: ["grammar", "title", "passage", "viFull", "blanks"],
    },
  };
  const allQuestions = [];
  const seenQuestionFingerprints = new Set(
    recentQuestions.map(sentenceFingerprint).filter(Boolean),
  );
  const vietnameseRegex =
    /[ăâđêôơưĂÂĐÊÔƠƯàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;

  try {
    for (let offset = 0; offset < count; offset += 1) {
      const type = types[offset];
      const card = items[offset % items.length];
      const ctx = `${card.grammar} | ${card.formation} | ${card.meaning}`;
      const typeInstructions =
        type === "bunpou1"
          ? `Tạo dạng 文の文法1: một câu tiếng Nhật tự nhiên có đúng một chỗ trống （ ）. Tạo đúng 4 lựa chọn là các CỤM TỪ điền trực tiếp vào chỗ trống. Mẫu trọng tâm: "${card.grammar}"; cách dùng: ${card.meaning}; cấu trúc: ${card.formation}; sắc thái: ${card.nuance || "đọc theo nghĩa và cách kết hợp"}; lỗi thường gặp: ${card.commonMistake || "tự kiểm tra"}. Toàn bộ mẫu trọng tâm (dạng điền tự nhiên, không chứa 〜/N) phải nằm gọn trong đúng 1 lựa chọn. 3 lựa chọn sai phải dùng 3 cấu trúc ngữ pháp N2/N3 khác nhau từng đôi một, không chứa hoặc chỉ chia lại mẫu trọng tâm. Mỗi options[] bắt buộc có text, ruby, vi, grammarPoint (tên cấu trúc thực sự được dùng). correctIndex phải trỏ vào lựa chọn duy nhất chứa mẫu trọng tâm; grammarPoint của nó phải là mẫu trọng tâm. Ba grammarPoint còn lại phải là ba cấu trúc khác nhau. Không khai báo sai tên cấu trúc so với cụm từ. sentenceVi, options[].vi, explanation bằng tiếng Việt có dấu. FURIGANA BẮT BUỘC: sentenceRuby phải giữ nguyên toàn bộ chữ hiển thị của sentence, chỉ thêm markup ruby; bọc TẤT CẢ từ/cụm có Kanji bằng <ruby>Kanji<rt>かな</rt></ruby>, không bỏ sót Kanji nào. Mỗi options[].ruby cũng phải giữ nguyên chữ hiển thị của options[].text và bọc tất cả Kanji bằng ruby/rt; phần rt phải có cách đọc kana thật, không để trống. Không thay câu bằng bản viết toàn kana và không chèn cách đọc dưới dạng ngoặc thường. Trả grammar, sentence, sentenceRuby, sentenceVi, options[{text,ruby,vi,grammarPoint}], answer (0-3), explanation.`
          : type === "bunpou2"
            ? `Tạo dạng 文の文法2 ★ đúng chuẩn JLPT N2: viết một câu tiếng Nhật hoàn chỉnh (fullJp) sử dụng đúng sắc thái cấu trúc trọng tâm "${card.grammar}" (${card.meaning} | ${card.formation}), sau đó tách câu đó thành 6 phần liên tiếp từ trái sang phải gồm: prefix + orderedChunks[0] + orderedChunks[1] + orderedChunks[2] + orderedChunks[3] + suffix (hệ thống sẽ tự xáo trộn 4 mảnh sau, bạn KHÔNG tự xáo trộn). Không đặt ký hiệu ★ hay dấu gạch dưới vào các chuỗi; không lặp lại trợ từ giữa prefix và orderedChunks[0] hoặc giữa orderedChunks[3] và suffix. starSlot là chỉ số 0-3 đánh dấu vị trí trong 4 mảnh theo thứ tự đúng, tại mảnh mà cấu trúc trọng tâm được hoàn tất (nếu cấu trúc trải qua nhiều mảnh thì dùng mảnh chứa phần kết thúc cấu trúc). Hệ thống sẽ tự tính lại và sửa starSlot nếu bạn trả sai. vi là bản dịch TIẾNG VIỆT có dấu tự nhiên, explanation là giải thích bằng TIẾNG VIỆT có dấu.`
            : "Tạo dạng 文章の文法: viết đoạn văn tiếng Nhật tự nhiên 4-6 câu, có đúng 3 vị trí trống. BẮT BUỘC ghi chính xác marker ASCII [1], [2], [3] trong passage. Mỗi vị trí có đúng 4 lựa chọn khác nhau; grammarPoints có 4 tên cấu trúc khác nhau khớp theo cùng chỉ số với options; correctIndex là chỉ số 0-3. Cấu trúc trọng tâm của thẻ phải xuất hiện đúng một lần trong toàn bộ 12 lựa chọn và phải là đáp án đúng của vị trí tương ứng. Hãy điền đồng thời cả ba đáp án rồi đọc lại toàn đoạn, kiểm tra mạch ý, trợ từ, sắc thái và tính duy nhất của từng đáp án. Trả title, passage, viFull và blanks gồm options, grammarPoints, correctIndex, explanation.";
      const prompt =
        `Bạn là hội đồng biên soạn JLPT N2. Tạo CHÍNH XÁC 1 câu theo dạng ${type} cho chuyên đề "${topicLabel}". Độ khó: ${difficulty}. Cấu trúc trọng tâm: ${ctx}. ${typeInstructions}\nQUY TẮC CHẤT LƯỢNG BẮT BUỘC: nội dung phải đúng ngữ pháp N2; các lựa chọn trong cùng câu phải khác nhau rõ ràng, không trùng chữ, không chỉ đổi dấu câu/kanji; distractor phải là cấu trúc có thật nhưng sai ngữ cảnh; không lặp câu hoặc bộ lựa chọn. Chỉ xuất đúng JSON theo schema.\n` +
        grammarQualityInstructions(card);
      const schema = {
        type: "array",
        minItems: 1,
        maxItems: 1,
        items: schemas[type],
      };
      let parsed;
      let builtBunpou2 = null;
      let lastValidationError = "AI trả về JSON không đúng schema.";

      for (let attempt = 0; attempt < 3; attempt++) {
        const retryHint = attempt
          ? type === "bunpou2"
            ? ` Lần trước không đạt kiểm định: ${lastValidationError}. Hãy viết một câu tiếng Nhật hoàn chỉnh dùng mẫu "${card.grammar}", tách đúng thứ tự trái sang phải thành prefix + 4 mảnh orderedChunks + suffix. starSlot phải là chỉ số 0-3 của mảnh nơi cấu trúc trọng tâm hoàn tất; nếu cấu trúc đi qua nhiều mảnh, chọn mảnh chứa phần kết thúc cấu trúc. Máy chủ vẫn sẽ tự sửa chỉ số này nếu cần. Viết vi/explanation bằng tiếng Việt có dấu.`
            : ` Lần trước không đạt kiểm định: ${lastValidationError}. Hãy tạo lại từ đầu và sửa đúng lỗi được nêu, không lặp lại cùng bộ phương án. ` +
              grammarQualityInstructions(card) +
              ` Với bunpou1, khóa đúng MỘT phương án theo cấu trúc trọng tâm "${card.grammar}"; ba phương án còn lại phải có ba grammarPoint độc lập, khác nhau từng đôi một và không phải alias/biến thể/chia thể của mẫu trọng tâm. grammarPoint phải ghi tên đầy đủ của cấu trúc thực sự được dùng, không sao chép nhãn mẫu trọng tâm sang phương án nhiễu. Trước khi trả JSON, tự liệt kê 4 grammarPoint và xác nhận chỉ nhãn của answer trùng chính xác với cấu trúc trọng tâm. Mọi bản dịch/giải thích phải bằng tiếng Việt có dấu.`
          : "";

        const result = await ollamaChat(
          [
            {
              role: "system",
              content:
                "Bạn là chuyên gia ra đề JLPT N2. Ưu tiên tính chính xác ngữ pháp hơn sự sáng tạo. Chỉ xuất JSON đúng schema.",
            },
            { role: "user", content: prompt + retryHint },
          ],
          schema,
          {
            numPredict: type === "bunshou" ? 2400 : 1100,
            temperature: attempt ? 0.1 : 0.15,
          },
        );

        try {
          parsed = parseJson(result.text);
        } catch {
          parsed = null;
          lastValidationError = "JSON không phân tích được hoặc bị cắt cụt.";
        }
        if (!Array.isArray(parsed) || parsed.length !== 1) {
          lastValidationError =
            "Cần trả về một mảng JSON chỉ có đúng một câu hỏi.";
          parsed = null;
          continue;
        }
        const q = parsed[0];

        if (type === "bunpou1") {
          const opts = Array.isArray(q.options) ? q.options : [];
          const blankRegex = /[（(][^）)]*[）)]|＿+|_+|\[[\s ]*\]/g;
          const blankMatches = String(q.sentence || "").match(blankRegex) || [];
          const hasSentence = Boolean(q.sentence?.trim());
          const unique = new Set(
            opts.map((o) => normalizeJapaneseForCompare(o?.text)),
          );
          const furiganaErrors = [
            ...validateFuriganaMarkup(q.sentence, q.sentenceRuby, "Câu hỏi"),
            ...opts.flatMap((option, index) =>
              validateFuriganaMarkup(
                option?.text,
                option?.ruby,
                `Phương án ${index + 1}`,
              ),
            ),
          ];
          if (furiganaErrors.length)
            lastValidationError = furiganaErrors.join(" ");
          const basicStructureOk =
            hasSentence &&
            blankMatches.length === 1 &&
            opts.length === 4 &&
            unique.size === 4 &&
            !unique.has("") &&
            opts.every(
              (o) =>
                o &&
                typeof o.text === "string" &&
                typeof o.vi === "string" &&
                o.vi.trim() &&
                typeof o.grammarPoint === "string" &&
                o.grammarPoint.trim(),
            ) &&
            typeof q.sentenceVi === "string" &&
            vietnameseRegex.test(q.sentenceVi) &&
            vietnameseRegex.test(q.explanation) &&
            furiganaErrors.length === 0;

          if (basicStructureOk) {
            const strictErrors = validateBunpou1Candidate({
              sentence: q.sentence,
              options: opts,
              answer: q.answer,
              grammar: card.grammar,
              formation: card.formation,
            });
            if (!strictErrors.length) {
              const fingerprint = sentenceFingerprint(q.sentence);
              if (seenQuestionFingerprints.has(fingerprint)) {
                lastValidationError =
                  "Câu hỏi trùng với câu đã tạo gần đây; hãy đổi ngữ cảnh, chủ thể, từ vựng và cách diễn đạt.";
              } else {
                q.grammar = card.grammar;
                seenQuestionFingerprints.add(fingerprint);
                break;
              }
            }
            if (strictErrors.length)
              lastValidationError = strictErrors.join(" ");
          }
          if (
            !furiganaErrors.length &&
            (!lastValidationError ||
              lastValidationError === "AI trả về JSON không đúng schema.")
          ) {
            lastValidationError = !hasSentence
              ? "Thiếu câu tiếng Nhật."
              : blankMatches.length !== 1
                ? "Câu phải có đúng một chỗ trống （ ）."
                : opts.length !== 4
                  ? "Phải có đúng 4 lựa chọn."
                  : unique.size !== 4 || unique.has("")
                    ? "Bốn lựa chọn phải khác nhau và không được rỗng."
                    : "Thiếu grammarPoint hoặc bản dịch/giải thích tiếng Việt có dấu.";
          }
        } else if (type === "bunpou2") {
          if (
            !vietnameseRegex.test(q.vi) ||
            !String(q.explanation || "").trim()
          ) {
            lastValidationError =
              "Thiếu bản dịch tiếng Việt có dấu hoặc lời giải thích.";
          } else {
            const built = buildBunpou2Question(q, card);
            if (built.question) {
              const fingerprint = sentenceFingerprint(built.question.fullJp);
              if (seenQuestionFingerprints.has(fingerprint)) {
                lastValidationError =
                  "Câu 文の文法2 bị trùng với câu đã tạo gần đây; hãy đổi hoàn toàn tình huống và câu gốc.";
              } else {
                builtBunpou2 = built.question;
                seenQuestionFingerprints.add(fingerprint);
                break;
              }
            } else {
              lastValidationError = built.error;
            }
          }
        } else if (type === "bunshou") {
          const normalizedPassage = String(q.passage || "")
            .replace(/[［【]/g, "[")
            .replace(/[］】]/g, "]")
            .replace(/[０-９]/g, (ch) =>
              String.fromCharCode(ch.charCodeAt(0) - 0xfee0),
            )
            .replace(/\[\s*([123])\s*\]/g, "[$1]");
          const markerOk = [1, 2, 3].every((n) =>
            normalizedPassage.includes(`[${n}]`),
          );
          const blanksOk =
            Array.isArray(q.blanks) &&
            q.blanks.length === 3 &&
            q.blanks.every((b) => {
              const opts = Array.isArray(b.options) ? b.options : [];
              const normalized = opts.map((x) =>
                String(x).normalize("NFKC").replace(/\s/g, "").toLowerCase(),
              );
              return (
                opts.length === 4 &&
                normalized.every(Boolean) &&
                new Set(normalized).size === 4 &&
                Array.isArray(b.grammarPoints) &&
                b.grammarPoints.length === 4 &&
                b.grammarPoints.every((point) => String(point || "").trim()) &&
                new Set(
                  b.grammarPoints.map((point) =>
                    String(point)
                      .normalize("NFKC")
                      .replace(/[\s〜～]/g, ""),
                  ),
                ).size === 4 &&
                Number.isInteger(b.correctIndex) &&
                b.correctIndex >= 0 &&
                b.correctIndex < 4 &&
                String(b.explanation || "").trim()
              );
            });
          const safeBlanks = Array.isArray(q.blanks) ? q.blanks : [];
          const completedPassage = normalizedPassage.replace(
            /\[([123])\]/g,
            (_match, number) => {
              const blank = safeBlanks[Number(number) - 1];
              return blank && Number.isInteger(blank.correctIndex)
                ? String(blank.options?.[blank.correctIndex] || "")
                : "";
            },
          );
          const targetOccurrences = safeBlanks.flatMap((blank, blankIndex) =>
            (Array.isArray(blank.options) ? blank.options : [])
              .map((option, optionIndex) =>
                matchesOptionGrammarPattern(
                  {
                    text: option,
                    grammarPoint: blank.grammarPoints?.[optionIndex] || "",
                  },
                  card.grammar,
                  card.formation,
                )
                  ? { blankIndex, optionIndex }
                  : null,
              )
              .filter(Boolean),
          );
          const targetOptionOk =
            targetOccurrences.length === 1 &&
            safeBlanks[targetOccurrences[0].blankIndex]?.correctIndex ===
              targetOccurrences[0].optionIndex;
          const passageQualityErrors = [
            ...validateJapaneseSentenceQuality(completedPassage),
            ...safeBlanks.flatMap((blank, index) =>
              validateDistinctOptions(blank.options, `chỗ trống ${index + 1}`),
            ),
            ...(!targetOptionOk
              ? [
                  `Cấu trúc trọng tâm ${card.grammar} phải xuất hiện đúng một lần và là đáp án đúng của một vị trí trong đoạn.`,
                ]
              : []),
          ];
          if (
            markerOk &&
            blanksOk &&
            String(q.title || "").trim() &&
            String(q.viFull || "").trim() &&
            (normalizedPassage.match(/\[[123]\]/g) || []).length === 3 &&
            passageQualityErrors.length === 0
          ) {
            const fingerprint = sentenceFingerprint(normalizedPassage);
            if (seenQuestionFingerprints.has(fingerprint)) {
              lastValidationError =
                "Đoạn văn bị trùng với nội dung đã tạo gần đây; hãy đổi chủ đề và lập luận.";
            } else {
              q.passage = normalizedPassage;
              seenQuestionFingerprints.add(fingerprint);
              break;
            }
          }
          lastValidationError = passageQualityErrors.length
            ? passageQualityErrors.join(" ")
            : !markerOk
              ? "Đoạn văn phải có đủ marker [1], [2], [3] đúng một lần."
              : !blanksOk
                ? "Mỗi vị trí phải có 4 lựa chọn duy nhất, đáp án 0-3 và giải thích."
                : "Thiếu tiêu đề hoặc bản dịch tiếng Việt của đoạn văn.";
        }
        parsed = null;
      }

      if (!parsed) {
        const label =
          type === "bunpou1"
            ? "文の文法1 (câu trắc nghiệm)"
            : type === "bunpou2"
              ? "文の文法2 (sắp xếp câu)"
              : "文章の文法 (đục lỗ đoạn văn)";
        throw new Error(
          `AI tạo câu ${offset + 1} không đạt kiểm định ${label} sau 3 lần thử. Lỗi cuối: ${lastValidationError} Hãy thử tạo lại hoặc kiểm tra cấu trúc ngữ pháp trong kho dữ liệu.`,
        );
      }

      const q = parsed[0];
      if (type === "bunpou1")
        allQuestions.push({
          type,
          grammar: cleanText(card.grammar),
          sentence: cleanText(q.sentence),
          sentenceRuby: cleanRuby(q.sentenceRuby),
          sentenceVi: cleanText(q.sentenceVi),
          options: q.options.map((o) => ({
            text: cleanText(o.text),
            ruby: cleanRuby(o.ruby),
            vi: cleanText(o.vi),
            grammarPoint: cleanText(o.grammarPoint),
          })),
          answer: q.answer,
          explanation: cleanText(q.explanation),
        });
      else if (type === "bunpou2") allQuestions.push(builtBunpou2);
      else
        allQuestions.push({
          type,
          grammar: cleanText(card.grammar),
          title: cleanText(q.title),
          passage: cleanText(q.passage),
          viFull: cleanText(q.viFull),
          blanks: q.blanks.map((b) => ({
            options: b.options.map(cleanText),
            grammarPoints: b.grammarPoints.map(cleanText),
            correctIndex: b.correctIndex,
            explanation: cleanText(b.explanation),
          })),
        });
    }
    const fingerprints = allQuestions.map((q) =>
      q.type === "bunpou1"
        ? q.sentence.replace(/\s/g, "")
        : q.type === "bunpou2"
          ? q.fullJp.replace(/\s/g, "")
          : q.passage.replace(/\s/g, ""),
    );
    if (new Set(fingerprints).size !== fingerprints.length)
      throw new Error("AI tạo câu bị trùng lặp. Vui lòng tạo lại.");
    return res.json({
      questions: allQuestions,
      model: OLLAMA_MODEL,
      provider: "ollama",
      topicLabel,
      questionType,
    });
  } catch (error) {
    console.error("Local AI batch failed:", error.message);
    return res.status(error.status || 502).json({
      error: error.message || "Không thể tạo bộ câu hỏi.",
      model: OLLAMA_MODEL,
    });
  }
});

app.post("/api/ai/mock-exam", async (req, res) => {
  const { items, recentQuestions = [] } = req.body || {};
  if (
    !Array.isArray(items) ||
    items.length < 1 ||
    items.length > 139 ||
    !Array.isArray(recentQuestions) ||
    recentQuestions.length > 100 ||
    recentQuestions.some(
      (value) => typeof value !== "string" || value.length > 2000,
    ) ||
    !items.every(validateGrammarCard)
  ) {
    return res
      .status(400)
      .json({ error: "Thiếu kho dữ liệu ngữ pháp N2 hợp lệ." });
  }
  const grammarSample = Array.from(
    { length: Math.min(32, items.length) },
    (_, index) =>
      items[Math.floor((index * items.length) / Math.min(32, items.length))],
  );
  const grammarPool = grammarSample
    .map(
      (g) =>
        `${g.grammar} — ${g.meaning} — ${g.formation} — sắc thái: ${g.nuance || "đọc theo meaning/formation"} — lưu ý: ${g.commonMistake || "tự kiểm tra"}`,
    )
    .join("\n");
  const prompt =
    `Bạn là nhóm biên soạn đề luyện thi JLPT N2. Hãy tạo MỘT đề thi thử rút gọn mới hoàn toàn gồm đúng 18 câu, theo phong cách và năng lực đánh giá của JLPT N2. Đây là blueprint mô phỏng rút gọn, KHÔNG phải đề chính thức và không được chép câu chữ từ đề mẫu có bản quyền.\n` +
    `PHÂN BỐ BẮT BUỘC theo đúng thứ tự: 4 vocabulary, 5 grammar, 4 reading, 5 listening. Mỗi câu có 4 lựa chọn A-D, chỉ một đáp án đúng.\n` +
    `VOCABULARY (4 câu): lần lượt kiểm tra 漢字読み, 表記, 文脈規定, 言い換え類義/用法. Dùng từ vựng N2 tự nhiên, không hỏi mẹo vô nghĩa.\n` +
    `GRAMMAR (5 câu): đúng thứ tự 3 文の文法1, 1 文の文法2, 1 文章の文法. Mỗi câu grammar BẮT BUỘC trả grammar là tên chính xác của một cấu trúc trong kho, grammarType tương ứng (bunpou1/bunpou2/bunshou), và fullJp là câu/đoạn đã điền đáp án hoàn chỉnh. Với 3 文の文法1, prompt là một câu tiếng Nhật có đúng một chỗ trống （ ） (không chèn hướng dẫn làm bài vào prompt); optionGrammarPoints phải có 4 nhãn cấu trúc tương ứng chính xác từng phương án; bốn nhãn khác nhau và chỉ nhãn đúng ứng với grammar nguồn; fullJp phải khớp prompt sau khi điền options[answer]. Với 文の文法2, prompt hỏi chọn trật tự/ghép câu; bốn lựa chọn phải là bốn cách ghép khác nhau, fullJp phải khớp DUY NHẤT options[answer]. Với 文章の文法, passage là toàn đoạn có đúng một marker [1] (hoặc （ ）); fullJp phải khớp toàn đoạn sau khi thay marker bằng options[answer]. Tất cả phải đối chiếu meaning, formation, nuance, commonMistake của cấu trúc.\n` +
    `READING (4 câu): 1 短文, 1 中文章, 1 統合理解 (hai mẩu thông tin ngắn đặt trong passage), 1 情報検索 (thông báo/lịch/bảng thông tin dạng văn bản). Độ dài tương xứng đề N2 nhưng phù hợp bài rút gọn; câu hỏi phải suy luận từ passage, không dựa kiến thức ngoài.\n` +
    `LISTENING (5 câu): lần lượt 課題理解, ポイント理解, 概要理解, 即時応答, 統合理解. Viết listeningScript tiếng Nhật tự nhiên dạng hội thoại/lời nói. prompt là câu hỏi/ngữ cảnh trước khi nghe; options là phản hồi hoặc kết luận. Script phải đủ dữ kiện để xác định duy nhất đáp án.\n` +
    `Với mọi câu: itemType ghi đúng tên dạng tiếng Nhật; prompt là tiếng Nhật; passage chỉ dùng cho reading (các phần khác để chuỗi rỗng); listeningScript chỉ dùng cho listening (các phần khác để chuỗi rỗng); giải thích ngắn bằng tiếng Việt, nêu vì sao đáp án đúng. Không lặp prompt, passage, script hoặc đáp án. Các lựa chọn phải khác nhau thực chất, tự nhiên, có nhiễu hợp lý nhưng chỉ một lựa chọn đúng. Trước khi trả JSON, tự giải lại từng câu, nếu có hơn một đáp án có thể chấp nhận thì phải sửa câu hỏi hoặc phương án. Tránh N3 quá dễ; hướng đến N2 trung-cao.\n` +
    `Kho ngữ pháp tham chiếu (dùng linh hoạt, không bắt buộc mọi câu):\n${grammarPool}\n` +
    `Với câu không thuộc phần grammar, bỏ qua các trường grammar/grammarType/fullJp/optionGrammarPoints. Chỉ trả JSON array đúng 18 object theo schema. Không thêm markdown hay văn bản ngoài JSON.\n` +
    `KIỂM ĐỊNH CHẤT LƯỢNG CHO TOÀN BỘ ĐỀ: câu tiếng Nhật phải tự nhiên, đúng kết hợp từ/trợ từ/chia thể; mẫu ngữ pháp phải khớp nghĩa và formation của từng cấu trúc trong kho; không ghép động từ + な + danh từ; không lặp gốc từ/lặp ý; kiểm tra ngữ cảnh, sắc thái và tính duy nhất của đáp án. Với câu grammar, tự ghép/điền đáp án rồi đọc lại toàn câu. Với reading/listening, kiểm tra mạch logic và đảm bảo đáp án chỉ suy ra từ văn bản/lời thoại. Nếu có điểm bất thường, viết lại câu trước khi trả JSON.`;
  const schema = {
    type: "array",
    minItems: 18,
    maxItems: 18,
    items: mockExamItemSchema,
  };
  try {
    let lastValidationError = "Chưa có kết quả từ Ollama.";
    let result = null;
    let questions = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        result = await ollamaChat(
          [
            {
              role: "system",
              content:
                "Bạn là chuyên gia thiết kế bài thi JLPT N2. Kiểm định cả ngữ pháp, ngữ nghĩa, độ tự nhiên, tính duy nhất của đáp án và cấu trúc JSON. Nếu có lỗi, phải tự sửa trước khi xuất.",
            },
            {
              role: "user",
              content:
                prompt +
                (recentQuestions.length
                  ? `\nKhông lặp lại các câu/đoạn đã dùng gần đây:\n${recentQuestions.slice(0, 40).join("\n")}`
                  : "") +
                (attempt
                  ? `\nLẦN TRƯỚC BỊ TỪ CHỐI: ${lastValidationError}. Hãy tạo lại toàn bộ đề, sửa đúng lỗi nêu trên và tự kiểm tra lại từng đáp án.`
                  : ""),
            },
          ],
          schema,
          { numPredict: 8192, temperature: attempt ? 0.1 : 0.2 },
        );
        questions = validateMockExamQuestions(
          parseJson(result.text),
          items,
          recentQuestions,
        );
        break;
      } catch (error) {
        lastValidationError =
          error.message || "Không vượt qua bộ kiểm định đề thi.";
        questions = null;
        if (error.status === 503 || error.status === 504) throw error;
      }
    }
    if (!questions)
      throw new Error(
        `Đề thi không đạt kiểm định sau 3 lần tự sửa: ${lastValidationError}`,
      );
    return res.json({
      questions,
      model: result?.model || OLLAMA_MODEL,
      provider: "ollama",
      durationMinutes: 40,
      source:
        "JLPT Official Practice Workbook và blueprint chính thức về mục tiêu dạng câu hỏi; nội dung câu hỏi được AI sáng tác mới",
      sourceGrammarCount: grammarSample.length,
      blueprint: { vocabulary: 4, grammar: 5, reading: 4, listening: 5 },
    });
  } catch (error) {
    console.error("Local AI mock exam failed:", error.message);
    return res.status(error.status || 502).json({
      error: error.message || "Không thể tạo đề thi thử N2.",
      model: OLLAMA_MODEL,
    });
  }
});

app.post("/api/ai/mock-test", async (req, res) => {
  const { items, count = 20, recentQuestions = [] } = req.body || {};
  if (
    !Array.isArray(items) ||
    items.length < 1 ||
    items.length > 139 ||
    !Number.isInteger(count) ||
    count < 10 ||
    count > 30 ||
    !Array.isArray(recentQuestions) ||
    recentQuestions.length > 100 ||
    recentQuestions.some(
      (value) => typeof value !== "string" || value.length > 2000,
    ) ||
    !items.every(validateGrammarCard)
  ) {
    return res.status(400).json({
      error:
        "Dữ liệu đề thi không hợp lệ (10–30 câu, tối đa 139 cấu trúc nguồn).",
    });
  }
  const sourceItems = Array.from(
    { length: count },
    (_, index) => items[Math.floor((index * items.length) / count)],
  );
  const context = sourceItems
    .map(
      (g, i) =>
        `${i + 1}. ${g.grammar} — ${g.meaning} — ${g.formation} — sắc thái: ${g.nuance || "đọc theo meaning/formation"} — lưu ý: ${g.commonMistake || "tự kiểm tra"}`,
    )
    .join("\n");
  const prompt =
    `Soạn đề luyện tập mô phỏng JLPT N2 phần ngữ pháp gồm đúng ${count} câu trắc nghiệm. Nguồn đầu vào là các cấu trúc được chọn trải đều từ kho 139 cấu trúc ngữ pháp N2 của ứng dụng:\n${context}\n` +
    `Phân bố cấu trúc đa dạng, tránh lặp câu; câu Nhật tự nhiên, chỉ một đáp án đúng, 4 đáp án nhiễu hợp lý. Tạo câu gốc, không tuyên bố là đề JLPT chính thức và không chép nguyên văn đề có bản quyền. ` +
    `Với mỗi câu, trả promptJp có đúng một chỗ trống, promptRuby dạng 漢字(かな), fullJp đã điền đáp án, grammar là đúng cấu trúc của sourceItems cùng chỉ số, bản dịch Việt, 4 lựa chọn gồm grammar (cụm điền), grammarPoint (tên cấu trúc thực tế) và vi, correctIndex 0-3, giải thích ngắn. Bốn grammarPoint phải khác nhau; đúng một grammarPoint trùng cấu trúc nguồn và phải đúng chỉ số correctIndex. Ba distractor phải dùng ba cấu trúc khác nhau, không chia lại cùng mẫu. Chỉ JSON array.\n` +
    `BỘ KIỂM ĐỊNH DÙNG CHO MỌI MẪU TRONG 139 CẤU TRÚC: đối chiếu grammar với meaning/formation; kiểm tra câu đã điền hoàn chỉnh về trợ từ, chia thể, bổ nghĩa danh từ, liên kết mệnh đề, sắc thái và ngữ cảnh; không thêm な sau động từ để nối danh từ; không lặp cùng gốc từ/lặp ý; bảo đảm chỉ một lựa chọn đúng và bản dịch phản ánh đúng sắc thái. Tự đọc lại fullJp như người Nhật bản ngữ trước khi xuất.`;
  const schema = {
    type: "array",
    minItems: count,
    maxItems: count,
    items: mockItemSchema,
  };
  try {
    const hasVietnamese = (value) =>
      /[ăâđêôơưĂÂĐÔƯàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểệìíỉịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(
        String(value || ""),
      );
    const seen = new Set(
      recentQuestions.map(sentenceFingerprint).filter(Boolean),
    );
    let result = null;
    let questions = null;
    let lastValidationError = "Chưa có kết quả từ Ollama.";
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        result = await ollamaChat(
          [
            {
              role: "system",
              content:
                "Bạn là hội đồng biên soạn JLPT N2. Phải tạo câu mới, chính xác, câu Nhật tự nhiên và chỉ một đáp án; khi bị báo lỗi thì sửa từ đầu.",
            },
            {
              role: "user",
              content:
                prompt +
                (recentQuestions.length
                  ? `\nKhông lặp những câu gần đây:\n${recentQuestions.slice(0, 40).join("\n")}`
                  : "") +
                (attempt
                  ? `\nLẦN TRƯỚC KHÔNG ĐẠT: ${lastValidationError}. Hãy viết lại toàn bộ các câu bị lỗi và kiểm tra từng lựa chọn.`
                  : ""),
            },
          ],
          schema,
          {
            numPredict: Math.min(8192, Math.max(1800, count * 250)),
            temperature: attempt ? 0.1 : 0.2,
          },
        );
        const generated = parseJson(result.text);
        if (!Array.isArray(generated) || generated.length !== count) {
          throw new Error(
            `AI chỉ tạo ${Array.isArray(generated) ? generated.length : 0}/${count} câu.`,
          );
        }
        const attemptSeen = new Set(seen);
        questions = generated.map((q, index) => {
          const card = sourceItems[index];
          if (
            !q ||
            typeof q.promptJp !== "string" ||
            !q.promptJp.trim() ||
            typeof q.fullJp !== "string" ||
            !q.fullJp.trim() ||
            normalizeJapaneseForCompare(q.grammar) !==
              normalizeJapaneseForCompare(card.grammar) ||
            !Array.isArray(q.options) ||
            q.options.length !== 4 ||
            !Number.isInteger(q.correctIndex) ||
            q.correctIndex < 0 ||
            q.correctIndex > 3 ||
            q.options.some(
              (option) =>
                !option ||
                typeof option.grammar !== "string" ||
                !option.grammar.trim() ||
                typeof option.grammarPoint !== "string" ||
                !option.grammarPoint.trim() ||
                !hasVietnamese(option.vi),
            ) ||
            !hasVietnamese(q.vi) ||
            !hasVietnamese(q.explanation)
          ) {
            throw new Error(
              `Câu ${index + 1} thiếu dữ liệu, sai cấu trúc nguồn hoặc bản dịch tiếng Việt.`,
            );
          }
          const expectedFull = String(q.promptJp).replace(
            /[（(][^）)]*[）)]|＿+|_+|\[[\s]*\]/,
            q.options[q.correctIndex]?.grammar || "",
          );
          const errors = [
            ...validateJapaneseSentenceQuality(q.fullJp),
            ...validateBunpou1Candidate({
              sentence: q.promptJp,
              options: q.options.map((option) => ({
                text: option.grammar,
                grammarPoint: option.grammarPoint,
              })),
              answer: q.correctIndex,
              grammar: card.grammar,
              formation: card.formation,
            }),
            ...(normalizeJapaneseForCompare(expectedFull) ===
            normalizeJapaneseForCompare(q.fullJp)
              ? []
              : ["fullJp không khớp câu sau khi điền phương án đúng."]),
          ];
          if (errors.length)
            throw new Error(`Câu ${index + 1}: ${errors.join(" ")}`);
          const fingerprint = sentenceFingerprint(q.promptJp);
          if (attemptSeen.has(fingerprint))
            throw new Error(
              `Câu ${index + 1} bị lặp với câu khác hoặc lịch sử gần đây.`,
            );
          attemptSeen.add(fingerprint);
          return {
            type: "bunpou1",
            grammar: cleanText(card.grammar),
            promptJp: cleanText(q.promptJp),
            promptRuby: cleanRuby(q.promptRuby),
            fullJp: cleanText(q.fullJp),
            vi: cleanText(q.vi),
            options: q.options.map((option) => ({
              grammar: cleanText(option.grammar),
              grammarPoint: cleanText(option.grammarPoint),
              vi: cleanText(option.vi),
            })),
            correctIndex: q.correctIndex,
            explanation: cleanText(q.explanation),
          };
        });
        break;
      } catch (error) {
        questions = null;
        lastValidationError = error.message || "Câu hỏi không đạt kiểm định.";
        if (error.status === 503 || error.status === 504) throw error;
      }
    }
    if (!questions)
      throw new Error(
        `Đề luyện tập không đạt kiểm định sau 3 lần tự sửa: ${lastValidationError}`,
      );
    return res.json({
      questions,
      model: result?.model || OLLAMA_MODEL,
      provider: "ollama",
      source:
        "139 cấu trúc ngữ pháp N2 trong ứng dụng; mẫu nguồn được chọn trải đều; câu hỏi do Local AI tạo mới",
      sourceCount: sourceItems.length,
    });
  } catch (error) {
    console.error("Local AI mock-test failed:", error.message);
    return res.status(error.status || 502).json({
      error: error.message || "Không thể tạo đề thi AI.",
      model: OLLAMA_MODEL,
    });
  }
});

app.use((err, _req, res, _next) => {
  if (err.message === "Origin not allowed by CORS")
    return res.status(403).json({ error: "Origin không được phép." });
  if (err instanceof SyntaxError && "body" in err)
    return res.status(400).json({ error: "JSON request không hợp lệ." });
  console.error("Unhandled backend error:", err.message);
  return res.status(500).json({ error: "Lỗi máy chủ nội bộ." });
});

app.listen(PORT, () =>
  console.log(
    `N2 Bunpou Studio Local AI backend: http://localhost:${PORT} | provider=Ollama | model=${OLLAMA_MODEL}`,
  ),
);
