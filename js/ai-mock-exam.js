/* AI JLPT N2 compact mock exam: official blueprint-inspired, original AI questions. */
(function () {
  "use strict";
  const root = document.getElementById("ai-mock-stage");
  if (!root) return;
  const HISTORY_KEY = "n2_ai_mock_history_v1";
  const API = String(window.N2_CONFIG?.API_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
  const SECTION = { vocabulary:"文字・語彙", grammar:"文法", reading:"読解", listening:"聴解" };
  let questions = [], answers = {}, submitted = false, examStarted = false, busy = false, fallbackMode = false, payloadModel = "Ollama", generationError = "";
  let durationMinutes = 40, deadline = 0, clockHandle = null;
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"})[c]);
  const history = () => {
    try { const stored = window.N2Storage?.getAIMockHistory?.(); if (Array.isArray(stored)) return stored;
      const old = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); return Array.isArray(old) ? old : [];
    } catch (_) { return []; }
  };
  const saveHistory = entry => {
    if (window.N2Storage?.recordAIMockResult) return window.N2Storage.recordAIMockResult(entry);
    const all = history(); all.unshift(entry); localStorage.setItem(HISTORY_KEY, JSON.stringify(all.slice(0,50)));
  };
  const deleteHistory = id => {
    if (window.N2Storage?.deleteAIMockResult) return window.N2Storage.deleteAIMockResult(id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history().filter(x => x.id !== id)));
  };
  const clearHistory = () => {
    if (window.N2Storage?.deleteAllAIMockHistory) return window.N2Storage.deleteAllAIMockHistory();
    localStorage.setItem(HISTORY_KEY, "[]");
  };
  const stopClock = () => { if (clockHandle) clearInterval(clockHandle); clockHandle = null; };
  const stopSpeech = () => { if (window.speechSynthesis) window.speechSynthesis.cancel(); };
  const remaining = () => Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const formatTime = seconds => `${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
  const status = (message, loading = true) => {
    const el = root.querySelector("#ai-mock-status");
    if (el) el.innerHTML = message ? `${loading ? '<span class="ai-spinner" aria-hidden="true"></span>' : "ℹ️"}<span>${esc(message)}</span>` : "";
  };
  function startClock() {
    stopClock(); deadline = Date.now() + durationMinutes * 60000;
    clockHandle = setInterval(() => {
      const el = root.querySelector("#ai-mock-clock");
      if (el) el.textContent = formatTime(remaining());
      if (remaining() <= 0) submit(true);
    }, 500);
  }
  function render() {
    const past = history();
    root.innerHTML = `
      <div class="ai-mock-header"><div><span class="g-cat-tag">✨ AI POWERED · JLPT N2</span>
        <h2>${fallbackMode ? "Luyện tập ngữ pháp N2 · Offline" : "Thi thử JLPT N2 · Đề rút gọn"}</h2>
        <p>${fallbackMode ? `${questions.length} câu từ ngân hàng nội bộ · Không cần kết nối Ollama` : "18 câu · 4 phần thi · 30–45 phút · Câu hỏi mới theo blueprint JLPT"}</p></div>
        <div class="ai-mock-actions"><label for="ai-mock-duration">Thời gian</label>
          <select id="ai-mock-duration" class="form-select" ${questions.length && !submitted ? "disabled" : ""}>
            ${[30,35,40,45].map(n=>`<option value="${n}" ${n===durationMinutes?"selected":""}>${n} phút</option>`).join("")}
          </select>
          <button type="button" class="btn btn-primary" id="ai-mock-generate" ${busy || (questions.length && !submitted) ? "disabled" : ""}>${busy?"⏳ Đang tạo...":questions.length&&!submitted?"Đang làm bài":"✨ Tạo đề thi thử"}</button>
        </div></div>
      <div class="ai-mock-blueprint">${fallbackMode ? `<span>NGÂN HÀNG OFFLINE <b>${questions.length}</b></span><span>文法 <b>139 mẫu</b></span>` : `<span>文字・語彙 <b>4</b></span><span>文法 <b>5</b></span><span>読解 <b>4</b></span><span>聴解 <b>5</b></span>`}</div>
      <div id="ai-mock-status" class="ai-generation-status" role="status" aria-live="polite"></div>
      ${questions.length ? renderExam() : `<div class="ai-mock-hint"><h3>Đề thi mô phỏng N2</h3><p>AI tạo câu hỏi mới theo mục tiêu đánh giá và dạng bài trong tài liệu JLPT Official Practice Workbook. Không sao chép nguyên văn đề có bản quyền.</p><p><b>Phân bố:</b> 4 từ vựng · 5 ngữ pháp · 4 đọc hiểu · 5 nghe hiểu.</p><p>Phần nghe dùng lời thoại tiếng Nhật và chức năng đọc tiếng Nhật của trình duyệt (nếu thiết bị hỗ trợ).</p></div>`}
      <details class="ai-mock-history" ${past.length?"":"open"}><summary>📚 Lịch sử thi thử (${past.length})</summary>
        ${past.length?`<div class="ai-mock-history-tools"><button type="button" class="btn btn-sm btn-outline-danger" id="ai-mock-clear-history">Xóa toàn bộ lịch sử</button></div>`+past.map(entry=>`<div class="ai-mock-history-item"><div><b>${new Date(entry.date).toLocaleString("vi-VN")}</b> · ${entry.score}/${entry.total} (${entry.percent}%)<p>${esc(entry.duration||40)} phút · Model: ${esc(entry.model||"Ollama")}</p></div><button type="button" class="btn btn-sm btn-outline-danger" data-delete-history="${esc(entry.id)}">Xóa</button></div>`).join(""):`<p>Chưa có lịch sử thi.</p>`}
      </details>
      <p class="ai-mock-disclaimer">Đây là đề mô phỏng rút gọn do AI tạo mới, không phải đề thi chính thức. Cấu trúc tham khảo JLPT Official Practice Workbook và tài liệu mục tiêu dạng câu hỏi N2. Điểm luyện tập không quy đổi trực tiếp thành điểm JLPT chính thức.</p>`;
    root.querySelector("#ai-mock-generate")?.addEventListener("click", generate);
    root.querySelector("#ai-mock-duration")?.addEventListener("change", e=>{durationMinutes=Number(e.target.value)||40;});
    root.querySelectorAll("[data-ai-answer]").forEach(btn=>btn.addEventListener("click",()=>{
      if(submitted)return; const [qi,oi]=btn.dataset.aiAnswer.split(":").map(Number); answers[qi]=oi; render();
    }));
    root.querySelector("#ai-mock-start")?.addEventListener("click",()=>{examStarted=true;startClock();render();});
    root.querySelector("#ai-mock-submit")?.addEventListener("click",()=>submit(false));
    root.querySelector("#ai-mock-again")?.addEventListener("click",()=>{stopClock();stopSpeech();questions=[];answers={};submitted=false;examStarted=false;fallbackMode=false;generationError="";render();});
    root.querySelectorAll("[data-play-listening]").forEach(btn=>btn.addEventListener("click",()=>playListening(Number(btn.dataset.playListening))));
    root.querySelectorAll("[data-delete-history]").forEach(btn=>btn.addEventListener("click",()=>{
      if(!confirm("Xóa kết quả thi này khỏi lịch sử?"))return; deleteHistory(btn.dataset.deleteHistory); render();
    }));
    root.querySelector("#ai-mock-clear-history")?.addEventListener("click",()=>{
      if(!confirm("Xóa toàn bộ lịch sử thi thử đã lưu?"))return; clearHistory(); render();
    });
  }
  function renderExam() {
    const score=questions.reduce((sum,q,i)=>sum+(answers[i]===q.answer?1:0),0);
    const groups=fallbackMode?["grammar"]:["vocabulary","grammar","reading","listening"];
    return `${submitted?`<div class="ai-mock-result"><strong>Kết quả: ${score}/${questions.length} câu (${Math.round(score/questions.length*100)}%)</strong><p>${remaining()===0&&deadline?"Hết giờ — hệ thống đã tự động nộp bài.":"Đã lưu kết quả vào lịch sử thi thử."}</p><button class="btn btn-primary" id="ai-mock-again">🔄 Tạo đề mới</button></div>`:
      !examStarted?`<div class="ai-mock-toolbar"><strong>Đề đã sẵn sàng · ${durationMinutes} phút</strong><button class="btn btn-primary" id="ai-mock-start">▶ Bắt đầu làm bài</button></div>`:
      `<div class="ai-mock-toolbar"><strong>Đã trả lời ${Object.keys(answers).length}/${questions.length}</strong><div class="ai-mock-timer">⏱ <span id="ai-mock-clock">${formatTime(remaining())}</span></div><button class="btn btn-primary" id="ai-mock-submit">Nộp bài & chấm điểm</button></div>`}
      ${groups.map(section=>`<section class="ai-mock-section"><h3>${SECTION[section]} <small>${questions.filter(q=>q.section===section).length} câu</small></h3>
        ${questions.map((q,i)=>q.section!==section?"":`<article class="ai-mock-question"><div class="ai-mock-q-label">Câu ${i+1} · ${esc(q.itemType)}</div>
          ${q.passage?`<div class="ai-mock-passage jp">${esc(q.passage)}</div>`:""}
          ${q.section==="listening"?`<div class="ai-mock-listen"><button type="button" class="btn btn-outline-primary" data-play-listening="${i}" ${!examStarted?"disabled":""}>▶ Nghe hội thoại</button><small>Nghe trước khi chọn đáp án</small></div>`:""}
          <div class="jp ai-mock-prompt">${esc(q.prompt)}</div>
          <div class="ai-mock-options">${q.options.map((opt,j)=>{const selected=answers[i]===j;const cls=submitted&&j===q.answer?" correct":submitted&&selected?" wrong":selected?" selected":"";return `<button type="button" class="option-btn${cls}" data-ai-answer="${i}:${j}" ${submitted||!examStarted?"disabled":""}>${String.fromCharCode(65+j)}. <span class="jp">${esc(opt)}</span></button>`;}).join("")}</div>
          ${submitted?`<div class="ai-mock-feedback"><p>${answers[i]===q.answer?"✅ Chính xác":`❌ Đáp án đúng: ${String.fromCharCode(65+q.answer)}. ${esc(q.options[q.answer])}`}</p>${q.section==="listening"?`<p><b>Lời thoại:</b> ${esc(q.listeningScript)}</p>`:""}<p>${esc(q.explanation)}</p></div>`:""}
        </article>`).join("")}</section>`).join("")}`;
  }
  function playListening(index) {
    const q=questions[index]; if(!q?.listeningScript)return;
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){status("Trình duyệt này chưa hỗ trợ đọc tiếng Nhật. Bạn có thể xem lời thoại sau khi nộp bài.",false);return;}
    stopSpeech(); const utterance=new SpeechSynthesisUtterance(q.listeningScript); utterance.lang="ja-JP"; utterance.rate=0.88;
    const voices=window.speechSynthesis.getVoices(); const ja=voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith("ja")); if(ja)utterance.voice=ja;
    window.speechSynthesis.speak(utterance);
  }
  function buildOfflineFallbackQuestions() {
    const bank = window.N2ExerciseEngine?.buildMockExam?.() || [];
    const output = [];
    const shuffle = (values) => {
      const copy = [...values];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    bank.forEach((q, sourceIndex) => {
      if (q.type === "bunpou1") {
        output.push({
          section: "grammar", itemType: "文の文法1 · Offline", prompt: q.promptJp || q.fullJp || "次の文の（ ）に入る最も適切なものを選びなさい。",
          passage: "", listeningScript: "", options: (q.options || []).map(option => option.grammar || option.text || ""),
          answer: Number.isInteger(q.correctIndex) ? q.correctIndex : q.options?.findIndex(option => option.isCorrect) ?? 0,
          explanation: q.options?.[q.correctIndex]?.whyWrong || q.vi || "Đáp án được lấy từ ngân hàng luyện tập tích hợp.",
        });
      } else if (q.type === "bunpou2") {
        const correctOrder = Array.isArray(q.correctOrder) ? q.correctOrder : [0,1,2,3];
        const orderSet = [
          correctOrder,
          [correctOrder[1], correctOrder[0], correctOrder[2], correctOrder[3]],
          [correctOrder[0], correctOrder[2], correctOrder[1], correctOrder[3]],
          [correctOrder[0], correctOrder[1], correctOrder[3], correctOrder[2]],
        ];
        const uniqueOrders = orderSet.filter((order, index, all) => all.findIndex(other => other.join(",") === order.join(",")) === index).slice(0,4);
        const optionRows = uniqueOrders.map(order => `${q.prefix || ""}${order.map(index => q.chunks?.[index] || "").join("")}${q.suffix || ""}`);
        const correctText = `${q.prefix || ""}${correctOrder.map(index => q.chunks?.[index] || "").join("")}${q.suffix || ""}`;
        const answer = optionRows.indexOf(correctText);
        const indexes = shuffle(optionRows.map((text, index) => ({ text, index })));
        output.push({
          section: "grammar", itemType: "文の文法2 ★ · Offline", prompt: `${q.prefix || ""}［　］${q.suffix || ""} — 正しい語順を選びなさい。`,
          passage: "", listeningScript: "", options: indexes.map(item => item.text),
          answer: indexes.findIndex(item => item.index === answer), explanation: q.explanation || q.vi || "Sắp xếp theo thứ tự được lưu trong ngân hàng luyện tập.",
        });
      } else if (q.type === "bunshou" && Array.isArray(q.blanks)) {
        const passage = String(q.passageHtml || q.passage || "")
          .replace(/<span[^>]*data-blank="(\d+)"[^>]*>[\s\S]*?<\/span>/gi, (_match, index) => `[${Number(index) + 1}]`)
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        q.blanks.forEach((blank, blankIndex) => {
          output.push({
            section: "grammar", itemType: `文章の文法 · Offline · [${blankIndex + 1}]`, prompt: `次の文章の [${blankIndex + 1}] に入る最も適切なものを選びなさい。`,
            passage, listeningScript: "", options: blank.options || [], answer: blank.correctIndex,
            explanation: blank.explanation || q.viFull || "Đáp án dựa trên mạch văn của đoạn.",
          });
        });
      }
    });
    return output.filter(q => Array.isArray(q.options) && q.options.length === 4 && q.options.every(Boolean) && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
  }

  async function generate() {
    if(busy)return;
    const corpus=window.N2Data?.items||[]; if(!corpus.length){status("Không tìm thấy kho dữ liệu ngữ pháp N2.",false);return;}
    durationMinutes=Number(root.querySelector("#ai-mock-duration")?.value||durationMinutes); busy=true;questions=[];answers={};submitted=false;fallbackMode=false;generationError="";stopClock();stopSpeech();render();
    status("Đang tạo đề theo blueprint JLPT N2: từ vựng, ngữ pháp, đọc hiểu và nghe hiểu...");
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),490000);
    try{
      const recentQuestions = history()
        .flatMap(entry => Array.isArray(entry.details) ? entry.details : [])
        .flatMap(detail => [detail.prompt, detail.passage, detail.listeningScript].filter(Boolean))
        .map(value => String(value).replace(/<[^>]*>/g, " ").slice(0, 1800))
        .slice(0, 100);
      const response=await fetch(`${API}/api/ai/mock-exam`,{method:"POST",headers:{"Content-Type":"application/json"},signal:controller.signal,
        body:JSON.stringify({recentQuestions,items:corpus.map(g=>({grammar:g.grammar,meaning:g.meaning,formation:g.formation,nuance:g.nuance||"",commonMistake:g.commonMistake||"",memoryCore:g.memoryCore||""}))})});
      const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||`AI server HTTP ${response.status}`);
      if(!Array.isArray(payload.questions)||payload.questions.length!==18)throw new Error("Đề thi trả về không đủ 18 câu.");
      const counts={vocabulary:4,grammar:5,reading:4,listening:5};
      for(const [section,count] of Object.entries(counts))if(payload.questions.filter(q=>q.section===section).length!==count)throw new Error(`Phân bố phần ${SECTION[section]} không đúng blueprint.`);
      questions=payload.questions;payloadModel=payload.model||"Ollama";answers={};submitted=false;examStarted=false;
    }catch(error){
      generationError = error.name==="AbortError" ? "AI chạy quá thời gian chờ 8 phút. Kiểm tra Ollama hoặc model." : `AI không tạo được đề hợp lệ: ${error.message}`;
      const offlineQuestions = buildOfflineFallbackQuestions();
      if (offlineQuestions.length) {
        questions = offlineQuestions;
        answers = {};
        submitted = false;
        examStarted = false;
        fallbackMode = true;
        payloadModel = "Ngân hàng Offline";
        generationError += " Đã chuyển sang ngân hàng luyện tập Offline.";
      }
    }finally{
      clearTimeout(timeout);busy=false;render();
      if(questions.length)status(fallbackMode?generationError:"Đề đã sẵn sàng. Nhấn Bắt đầu làm bài để khởi động đồng hồ.",false);
      else status(generationError || "Không thể tạo đề thi.",false);
    }
  }
  function submit(auto=false){
    if(submitted||!questions.length||!examStarted)return;submitted=true;stopClock();stopSpeech();
    const details=questions.map((q,i)=>({section:SECTION[q.section],grammar:q.itemType,prompt:q.prompt||"",passage:q.passage||"",listeningScript:q.listeningScript||"",selected:Number.isInteger(answers[i])?q.options[answers[i]]:"",expected:q.options[q.answer],correct:answers[i]===q.answer}));
    const score=details.filter(d=>d.correct).length;
    try{saveHistory({id:`ai_mock_exam_${Date.now()}`,date:new Date().toISOString(),score,total:questions.length,percent:Math.round(score/questions.length*100),duration:durationMinutes,model:payloadModel,source:"JLPT official blueprint + AI-generated original questions",autoSubmitted:auto,details});}
    catch(error){console.error("Mock exam history save failed",error);status("Không thể lưu lịch sử thi. Kiểm tra dung lượng lưu trữ.",false);}
    render();
  }
  render();
})();
