(function () {
  "use strict";

  let loopTimer = null;
  let isPlaying = true;
  let currentAct = 0;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function clipText(str, maxLen) {
    const s = String(str || "").trim();
    if (s.length <= maxLen) return s;
    return s.slice(0, Math.max(1, maxLen - 1)).trim() + "…";
  }

  function getCardImageUrl(card) {
    if (card.imageUrl) return card.imageUrl;
    const num = String(card.number || 1).padStart(3, "0");
    return `images/grammar_${num}.png`;
  }

  function analyzeExampleScene(card) {
    const ex = (card.examples && card.examples[0]) || {
      jp: card.example || card.grammar,
      vi: card.situation || card.meaning,
      context: "Thực tế",
    };
    const fullText = `${ex.context || ""} ${ex.jp || ""} ${ex.vi || ""}`;

    let setting = {
      bg: ["#F7F1E5", "#EADCC6"],
      icon: "💬",
      prop: "desk",
      mood: "think",
    };
    if (/雨|台風|天気|雪|風|雷|空|傘|山|海|桜/.test(fullText)) {
      setting = {
        bg: ["#E8F1F5", "#CFE0EA"],
        icon: "🌦️",
        prop: "weather",
        mood: "shock",
      };
    } else if (
      /電車|駅|遅刻|運転|飛行機|空港|旅行|海外|道|車|バス|終電|新幹線/.test(
        fullText,
      )
    ) {
      setting = {
        bg: ["#EDF4F8", "#D6E5F0"],
        icon: "🚆",
        prop: "transit",
        mood: "hurry",
      };
    } else if (
      /試験|勉強|大学|漢字|本|図書館|先生|授業|卒業|学生|生徒|宿題|合格|不合格/.test(
        fullText,
      )
    ) {
      setting = {
        bg: ["#EEF5F0", "#D7E8DD"],
        icon: "📚",
        prop: "study",
        mood: "think",
      };
    } else if (
      /会議|仕事|会社|部長|社長|資料|プレゼン|システム|パソコン|勤務|店|営業|給料|残業/.test(
        fullText,
      )
    ) {
      setting = {
        bg: ["#F2EFEA", "#E2DBD0"],
        icon: "💼",
        prop: "office",
        mood: "hurry",
      };
    } else if (
      /料理|食べ|ケーキ|寿司|美味しい|値段|レストラン|カフェ|食事|飲|酒|野菜/.test(
        fullText,
      )
    ) {
      setting = {
        bg: ["#FDF3EA", "#F5E1CE"],
        icon: "🍽️",
        prop: "food",
        mood: "happy",
      };
    } else if (
      /病気|入院|歯|薬|健康|運動|試合|優勝|マラソン|選手|監督|病院|熱|怪我/.test(
        fullText,
      )
    ) {
      setting = {
        bg: ["#FDF0F0", "#F5DADA"],
        icon: "🏥",
        prop: "health",
        mood: "shock",
      };
    } else if (
      /母|父|子供|家族|結婚|友達|彼|彼女|家|部屋|引越|掃除/.test(fullText)
    ) {
      setting = {
        bg: ["#FFF5EC", "#F6E3D2"],
        icon: "🏠",
        prop: "home",
        mood: "happy",
      };
    }
    return { ex, setting };
  }

  function renderPropSvg(prop, actIdx) {
    if (prop === "weather") {
      return `<g transform="translate(345, 56)"><g class="anim-float">
        <ellipse cx="0" cy="0" rx="26" ry="12" fill="#78909C"/>
        <ellipse cx="-14" cy="4" rx="16" ry="10" fill="#90A4AE"/>
        <ellipse cx="14" cy="4" rx="16" ry="10" fill="#90A4AE"/>
        <line x1="-10" y1="16" x2="-15" y2="28" stroke="#4A90E2" stroke-width="2.2" stroke-linecap="round" class="anim-drop"/>
        <line x1="2" y1="16" x2="-3" y2="28" stroke="#4A90E2" stroke-width="2.2" stroke-linecap="round" class="anim-drop"/>
        <line x1="14" y1="16" x2="9" y2="28" stroke="#4A90E2" stroke-width="2.2" stroke-linecap="round" class="anim-drop"/>
      </g></g>`;
    }
    if (prop === "transit") {
      return `<g transform="translate(340, 86)"><g class="${actIdx === 1 ? "anim-shake" : "anim-float"}">
        <rect x="-42" y="-22" width="84" height="44" rx="8" fill="#FFFDF9" stroke="#3D6B5E" stroke-width="2.2"/>
        <rect x="-34" y="-14" width="20" height="14" rx="2" fill="#CFE5EE"/>
        <rect x="-8" y="-14" width="20" height="14" rx="2" fill="#CFE5EE"/>
        <rect x="18" y="-14" width="16" height="14" rx="2" fill="#CFE5EE"/>
        <rect x="-42" y="6" width="84" height="6" fill="#D96B43"/>
        <circle cx="-24" cy="24" r="5" fill="#2D2622"/><circle cx="24" cy="24" r="5" fill="#2D2622"/>
      </g></g>`;
    }
    if (prop === "study") {
      return `<g transform="translate(344, 84)"><g class="anim-float">
        <rect x="-32" y="-22" width="64" height="44" rx="5" fill="#FFFDF9" stroke="#3D6B5E" stroke-width="2"/>
        <line x1="0" y1="-22" x2="0" y2="22" stroke="#3D6B5E" stroke-width="1.8"/>
        <line x1="-24" y1="-10" x2="-6" y2="-10" stroke="#D96B43" stroke-width="2.2"/>
        <line x1="6" y1="-10" x2="24" y2="-10" stroke="#3D6B5E" stroke-width="2.2"/>
        <line x1="-24" y1="0" x2="-6" y2="0" stroke="#8C7A6B" stroke-width="1.8"/>
        <line x1="6" y1="0" x2="24" y2="0" stroke="#8C7A6B" stroke-width="1.8"/>
      </g></g>`;
    }
    if (prop === "office") {
      return `<g transform="translate(344, 86)"><g class="anim-pulse">
        <rect x="-34" y="-22" width="68" height="40" rx="5" fill="#2D2622"/>
        <rect x="-29" y="-17" width="58" height="30" rx="2" fill="#E4EFEA"/>
        <rect x="-42" y="18" width="84" height="6" rx="3" fill="#8C7A6B"/>
      </g></g>`;
    }
    if (prop === "food") {
      return `<g transform="translate(344, 92)"><g class="anim-float">
        <path d="M-28,0 Q0,26 28,0 Z" fill="#D96B43" stroke="#2D2622" stroke-width="2"/>
        <path d="M-12,-8 Q-15,-18 -9,-24 M0,-10 Q-3,-20 3,-26 M12,-8 Q9,-18 15,-24" fill="none" stroke="#8C7A6B" stroke-width="2" stroke-linecap="round"/>
      </g></g>`;
    }
    if (prop === "health") {
      return `<g transform="translate(344, 86)"><g class="anim-heartbeat">
        <rect x="-24" y="-24" width="48" height="48" rx="12" fill="#FFFDF9" stroke="#D64545" stroke-width="2.4"/>
        <rect x="-5" y="-14" width="10" height="28" rx="2" fill="#D64545"/>
        <rect x="-14" y="-5" width="28" height="10" rx="2" fill="#D64545"/>
      </g></g>`;
    }
    return `<g transform="translate(344, 84)"><g class="anim-pulse">
      <rect x="-34" y="-24" width="68" height="48" rx="10" fill="#FFFDF9" stroke="#D96B43" stroke-width="2"/>
      <text x="0" y="6" text-anchor="middle" font-size="22">🎬</text>
    </g></g>`;
  }

  function buildFallbackExampleSVG(card, actIdx) {
    const { ex, setting } = analyzeExampleScene(card);
    const [bgTop, bgBot] = setting.bg;
    const hueShift = (Number(card.number || 1) * 37) % 360;
    const shirtColor = `hsl(${hueShift}, 36%, 38%)`;
    const mood = actIdx === 0 ? "think" : actIdx === 1 ? setting.mood : "happy";
    const charMotion =
      actIdx === 0 ? "anim-float" : actIdx === 1 ? "anim-bounce" : "anim-pulse";

    const eyes =
      mood === "shock"
        ? `<circle cx="-6" cy="-22" r="2.4" fill="#2D2622"/><circle cx="6" cy="-22" r="2.4" fill="#2D2622"/>
           <path d="M-10,-28 L-3,-25 M10,-28 L3,-25" stroke="#2D2622" stroke-width="2"/>`
        : mood === "happy"
          ? `<path d="M-9,-22 Q-6,-26 -3,-22 M3,-22 Q6,-26 9,-22" fill="none" stroke="#2D2622" stroke-width="2.1" stroke-linecap="round"/>`
          : `<circle cx="-6" cy="-22" r="2.1" fill="#2D2622"/><circle cx="6" cy="-22" r="2.1" fill="#2D2622"/>`;

    const mouth =
      mood === "shock"
        ? `<ellipse cx="0" cy="-13" rx="3.6" ry="4.5" fill="#D64545"/>`
        : mood === "happy"
          ? `<path d="M-6,-15 Q0,-9 6,-15 Z" fill="#D96B43"/>`
          : `<line x1="-4.5" y1="-14" x2="4.5" y2="-14" stroke="#2D2622" stroke-width="1.9" stroke-linecap="round"/>`;

    const jpLine = clipText(ex.jp, 34);
    const viLine = clipText(ex.vi, 58);
    const bubbleText =
      actIdx === 0 ? ex.context : actIdx === 1 ? card.grammar : card.meaning;

    return `
      <svg viewBox="0 0 440 232" class="anim-svg-canvas" role="img" aria-label="Minh họa ${esc(card.grammar)}">
        <defs>
          <linearGradient id="exGrad_${card.id}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${bgTop}"/>
            <stop offset="100%" stop-color="${bgBot}"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="440" height="232" rx="12" fill="url(#exGrad_${card.id})"/>
        <rect x="12" y="8" width="416" height="23" rx="7" fill="rgba(255,253,249,0.92)" stroke="#E2D6C3"/>
        <text x="22" y="23" font-size="9.5" font-weight="800" fill="#3D6B5E">${setting.icon} #${card.number} · Bối cảnh: ${esc(clipText(ex.context, 22))}</text>
        <text x="418" y="23" text-anchor="end" font-family="Noto Sans JP, sans-serif" font-size="9.5" font-weight="800" fill="#D96B43">${esc(clipText(card.grammar, 18))}</text>
        <rect x="20" y="146" width="400" height="5" rx="2.5" fill="rgba(45,38,34,0.16)"/>
        <g transform="translate(82, 110)">
          <g class="${charMotion}">
            <ellipse cx="0" cy="34" rx="20" ry="4.5" fill="rgba(45,38,34,0.12)"/>
            <path d="M-16,32 L-12,0 Q0,-5 12,0 L16,32 Z" fill="${shirtColor}" stroke="#2D2622" stroke-width="1.9"/>
            <circle cx="0" cy="-20" r="14.5" fill="#FDE4CE" stroke="#2D2622" stroke-width="1.9"/>
            <path d="M-14.5,-22 Q-11,-37 0,-36 Q11,-37 14.5,-22 Q7,-28 0,-27 Q-7,-28 -14.5,-22 Z" fill="#2D2622"/>
            ${eyes}
            ${mouth}
          </g>
        </g>
        <g transform="translate(212, 74)">
          <g class="anim-float">
            <rect x="-78" y="-22" width="156" height="44" rx="11" fill="#FFFDF9" stroke="#D96B43" stroke-width="2"/>
            <polygon points="-78,4 -88,10 -78,15" fill="#FFFDF9" stroke="#D96B43" stroke-width="2"/>
            <line x1="-78" y1="5" x2="-78" y2="14" stroke="#FFFDF9" stroke-width="3"/>
            <text x="0" y="-4" text-anchor="middle" font-size="8.6" font-weight="800" fill="#3D6B5E">CẢNH ${actIdx + 1}/3</text>
            <text x="0" y="12" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="10.2" font-weight="800" fill="#2D2622">${esc(clipText(bubbleText, 22))}</text>
          </g>
        </g>
        ${renderPropSvg(setting.prop, actIdx)}
        <rect x="12" y="164" width="416" height="58" rx="9" fill="rgba(255,253,249,0.96)" stroke="#DFD2BE"/>
        <text x="22" y="182" font-family="Noto Sans JP, sans-serif" font-size="10.6" font-weight="800" fill="#2D2622">📝 ${esc(jpLine)}</text>
        <text x="22" y="200" font-size="9.5" font-weight="600" fill="#5A5049">🇻🇳 ${esc(viLine)}</text>
        <text x="22" y="215" font-size="8.4" font-weight="700" fill="#9A6414">💡 Ảnh AI riêng: ${esc(getCardImageUrl(card))}</text>
      </svg>
    `;
  }

  function buildTheaterHtml(card, actIdx, acts) {
    const { ex } = analyzeExampleScene(card);
    const imgUrl = getCardImageUrl(card);
    const activeAct = acts[actIdx] || acts[0];

    return `
      <div class="anim-theater-wrap">
        <div class="ai-scene-stage" data-act="${actIdx}">
          <div class="ai-scene-topbar">
            <span class="ai-pill-context">🎬 #${card.number} · ${esc(ex.context || "Ngữ cảnh ví dụ")}</span>
            <span class="ai-pill-grammar jp">${esc(card.grammar)}</span>
          </div>
          <img src="${esc(imgUrl)}" alt="Minh họa: ${esc(ex.vi)}" class="ai-scene-img" id="ai-scene-img-el"/>
          <div class="ai-scene-caption-overlay">
            <div class="ai-caption-jp">${esc(ex.jp)}</div>
            <div class="ai-caption-vi">${esc(ex.vi)}</div>
          </div>
        </div>
        <div class="anim-controls-bar">
          <div class="anim-step-pills">
            ${acts.map((a, idx) => `<button type="button" class="step-pill ${idx === actIdx ? "active" : ""}" data-act="${idx}">Cảnh ${idx + 1}: ${esc(a.title)}</button>`).join("")}
          </div>
          <div class="anim-transport-btns">
            <button type="button" class="btn btn-outline btn-xs" id="anim-btn-toggle">${isPlaying ? "⏸ Tạm dừng" : "▶ Tiếp tục"}</button>
            <button type="button" class="btn btn-outline btn-xs" id="anim-btn-replay">🔄 Phát lại</button>
          </div>
        </div>
        <div class="anim-caption-box">
          <span class="anim-caption-badge">Cảnh ${actIdx + 1}/3</span>
          <span>${esc(activeAct.caption)}</span>
        </div>
      </div>
    `;
  }

  window.N2AnimEngine = {
    stopLoop() {
      if (loopTimer) {
        clearInterval(loopTimer);
        loopTimer = null;
      }
    },
    mount(container, card) {
      this.stopLoop();
      currentAct = 0;
      isPlaying = true;
      let useFallbackSvg = false;

      const primaryEx = (card.examples && card.examples[0]) || {};
      const acts = (card.animSpec && card.animSpec.acts) || [
        {
          title: "Bối cảnh câu ví dụ",
          caption: primaryEx.vi || card.situation || card.memoryCore,
        },
        {
          title: `Điểm ngữ pháp ${card.grammar}`,
          caption: `${card.grammar} (${card.formation}) — ${card.meaning}`,
        },
        {
          title: "Sắc thái & Ghi nhớ",
          caption: card.nuance || card.memoryCore,
        },
      ];

      const render = () => {
        if (!container || !document.body.contains(container)) {
          this.stopLoop();
          return;
        }
        if (useFallbackSvg) {
          const activeAct = acts[currentAct] || acts[0];
          container.innerHTML = `
            <div class="anim-theater-wrap">
              <div id="anim-svg-slot">${buildFallbackExampleSVG(card, currentAct)}</div>
              <div class="anim-controls-bar">
                <div class="anim-step-pills">
                  ${acts.map((a, idx) => `<button type="button" class="step-pill ${idx === currentAct ? "active" : ""}" data-act="${idx}">Cảnh ${idx + 1}: ${esc(a.title)}</button>`).join("")}
                </div>
                <div class="anim-transport-btns">
                  <button type="button" class="btn btn-outline btn-xs" id="anim-btn-toggle">${isPlaying ? "⏸ Tạm dừng" : "▶ Tiếp tục"}</button>
                  <button type="button" class="btn btn-outline btn-xs" id="anim-btn-replay">🔄 Phát lại</button>
                </div>
              </div>
              <div class="anim-caption-box">
                <span class="anim-caption-badge">Cảnh ${currentAct + 1}/3</span>
                <span>${esc(activeAct.caption)}</span>
              </div>
            </div>
          `;
        } else {
          container.innerHTML = buildTheaterHtml(card, currentAct, acts);
          const imgEl = container.querySelector("#ai-scene-img-el");
          if (imgEl) {
            imgEl.onerror = () => {
              useFallbackSvg = true;
              render();
            };
          }
        }

        container.querySelectorAll(".step-pill").forEach((btn) => {
          btn.onclick = () => {
            currentAct = Number(btn.dataset.act) || 0;
            render();
          };
        });
        const toggleBtn = container.querySelector("#anim-btn-toggle");
        if (toggleBtn) {
          toggleBtn.onclick = () => {
            isPlaying = !isPlaying;
            if (isPlaying) startAuto();
            else this.stopLoop();
            render();
          };
        }
        const replayBtn = container.querySelector("#anim-btn-replay");
        if (replayBtn) {
          replayBtn.onclick = () => {
            currentAct = 0;
            isPlaying = true;
            startAuto();
            render();
          };
        }
      };

      const startAuto = () => {
        this.stopLoop();
        loopTimer = setInterval(() => {
          if (!isPlaying) return;
          currentAct = (currentAct + 1) % 3;
          render();
        }, 3800);
      };

      render();
      startAuto();
    },
  };
})();


;(function enableN2VideoStage() {
  const checked = new Map();
  function upgradeStageMedia(root) {
    const imgs = (root || document).querySelectorAll('img[src*="images/grammar_"]');
    imgs.forEach((img) => {
      if (img.dataset.videoChecked) return;
      img.dataset.videoChecked = '1';
      const match = img.getAttribute('src').match(/images\/grammar_(\d+)\.png/i);
      if (!match) return;
      const mp4Src = 'images/grammar_' + match[1] + '.mp4';

      const trySwap = () => {
        const video = document.createElement('video');
        video.src = mp4Src;
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.className = img.className;
        video.style.cssText = img.style.cssText + ';width:100%;height:100%;object-fit:cover;display:block;';
        video.onloadeddata = () => {
          checked.set(mp4Src, true);
          if (img.parentNode) img.parentNode.replaceChild(video, img);
        };
        video.onerror = () => {
          checked.set(mp4Src, false);
        };
      };

      if (checked.get(mp4Src) !== false) trySwap();
    });
  }

  if (typeof MutationObserver !== 'undefined') {
    const obs = new MutationObserver(() => upgradeStageMedia(document));
    window.addEventListener('DOMContentLoaded', () => {
      upgradeStageMedia(document);
      obs.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
