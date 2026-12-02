(() => {
  const origFetch = window.fetch.bind(window);
  let activeRequests = 0;
  let timer = null;
  let box = null;

  function ensureUI() {
    if (box) return box;
    box = document.createElement("div");
    box.id = "n2-ai-progress";
    box.style.cssText = [
      "position:fixed",
      "left:50%",
      "bottom:24px",
      "transform:translateX(-50%)",
      "z-index:99999",
      "min-width:290px",
      "max-width:90vw",
      "padding:12px 16px",
      "border-radius:14px",
      "background:#23201d",
      "color:#f6f2ea",
      "box-shadow:0 10px 28px rgba(0,0,0,0.28)",
      "font-family:system-ui,-apple-system,sans-serif",
      "font-size:13.5px",
      "display:none",
      "transition:opacity 0.2s ease",
    ].join(";");

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:7px;">
        <span id="n2-ai-label" style="font-weight:500;">Đang tạo câu hỏi AI...</span>
        <strong id="n2-ai-pct" style="color:#34d399;font-variant-numeric:tabular-nums;">0%</strong>
      </div>
      <div style="width:100%;height:6px;background:rgba(255,255,255,0.14);border-radius:999px;overflow:hidden;">
        <div id="n2-ai-bar" style="width:0%;height:100%;background:#34d399;border-radius:999px;transition:width 0.25s ease;"></div>
      </div>
    `;
    document.body.appendChild(box);
    return box;
  }

  function updateUI(pct, text) {
    const el = ensureUI();
    el.style.display = "block";
    el.style.opacity = "1";
    el.querySelector("#n2-ai-pct").textContent = `${pct}%`;
    el.querySelector("#n2-ai-bar").style.width = `${pct}%`;
    if (text) el.querySelector("#n2-ai-label").textContent = text;
  }

  function hideUI(completed) {
    clearInterval(timer);
    timer = null;
    if (!box) return;
    if (completed) {
      updateUI(100, "Hoàn tất tạo câu hỏi AI!");
      setTimeout(() => {
        if (activeRequests === 0 && box) {
          box.style.opacity = "0";
          setTimeout(() => {
            if (activeRequests === 0 && box) box.style.display = "none";
          }, 200);
        }
      }, 350);
    } else {
      box.style.display = "none";
    }
  }

  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input?.url || "";
    if (!url.includes("/api/ai/")) {
      return origFetch(input, init);
    }

    let count = url.includes("mock") ? 18 : 1;
    try {
      if (init && typeof init.body === "string") {
        const body = JSON.parse(init.body);
        if (Number(body.count) > 0) count = Number(body.count);
      }
    } catch {}

    const isLocal =
      location.hostname === "localhost" || location.hostname === "127.0.0.1";
    const estimatedMs = Math.max(3000, count * (isLocal ? 2500 : 4600));
    const startedAt = Date.now();

    activeRequests += 1;
    clearInterval(timer);
    updateUI(
      1,
      count > 1
        ? `Đang tạo câu 1/${count} bằng AI...`
        : "Đang tạo câu hỏi AI...",
    );

    timer = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const ratio = elapsed / estimatedMs;
      const pct =
        ratio <= 1
          ? Math.max(1, Math.round(ratio * 90))
          : Math.min(97, 90 + Math.floor((elapsed - estimatedMs) / 3000));
      const step = Math.min(count, Math.floor((pct / 100) * count) + 1);
      const label =
        count > 1
          ? `Đang tạo câu ${step}/${count} bằng AI...`
          : "Đang tạo câu hỏi AI...";
      updateUI(pct, label);
    }, 150);

    try {
      const res = await origFetch(input, init);
      activeRequests = Math.max(0, activeRequests - 1);
      if (activeRequests === 0) hideUI(res.ok);
      return res;
    } catch (err) {
      activeRequests = Math.max(0, activeRequests - 1);
      if (activeRequests === 0) hideUI(false);
      throw err;
    }
  };
})();
