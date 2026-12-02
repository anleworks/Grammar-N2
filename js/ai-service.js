/* N2 Local AI service — communicates only with the local Express/Ollama backend. */
window.N2AIService = (function () {
  "use strict";
  function getBaseUrl() {
    const configured = window.N2_CONFIG && window.N2_CONFIG.API_BASE_URL;
    return String(configured || "http://localhost:3000").replace(/\/$/, "");
  }
  async function request(path, body, timeoutMs = 480000) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(`${getBaseUrl()}${path}`, {
        method: body === undefined ? "GET" : "POST",
        headers: body === undefined ? {} : { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error || `Local AI backend trả về HTTP ${response.status}`);
      return data;
    } catch (error) {
      if (error.name === "AbortError") throw new Error("Local AI chạy quá thời gian chờ. Hãy thử giảm số câu hoặc kiểm tra Ollama.");
      throw error;
    } finally { clearTimeout(timeout); }
  }
  async function generateGrammarQuestion(grammarCard, difficulty = "intermediate") {
    if (!grammarCard || !grammarCard.grammar || !grammarCard.meaning || !grammarCard.formation) throw new Error("Thẻ ngữ pháp thiếu dữ liệu cần thiết.");
    const recentQuestions = (window.N2Storage?.getGeneratedQuestions?.() || [])
      .slice(0, 60)
      .flatMap((record) => {
        const q = record?.question || {};
        return [q.fullJp, q.promptJp, q.sentence, q.passage, q.passageHtml].filter(Boolean);
      })
      .map((value) => String(value).replace(/<[^>]*>/g, " ").slice(0, 1800))
      .slice(0, 100);
    const data = await request("/api/ai/question", { card: {
      id: String(grammarCard.id || ""), grammar: String(grammarCard.grammar), meaning: String(grammarCard.meaning),
      formation: String(grammarCard.formation), memoryCore: String(grammarCard.memoryCore || ""),
      nuance: String(grammarCard.nuance || ""), commonMistake: String(grammarCard.commonMistake || ""),
    }, difficulty: String(difficulty || "intermediate"), recentQuestions });
    if (!data.question || typeof data.question !== "object") throw new Error("Local AI trả về dữ liệu câu hỏi không hợp lệ.");
    return data.question;
  }
  async function testConnection() {
    const health = await request("/api/health", undefined, 8000);
    if (!health.connected) throw new Error(health.error || "Ollama chưa chạy.");
    if (!health.modelAvailable) throw new Error(`Chưa cài model ${health.model}. Chạy: ollama pull ${health.model}`);
    return { ok: true, model: health.model, provider: "ollama" };
  }
  return { getBaseUrl, generateGrammarQuestion, testConnection, isConfigured: () => Boolean(getBaseUrl()) };
})();
