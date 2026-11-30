// =========================================================================
// PYTHON LAB v8.9 — OEI MASCOT GIF & INTERACTION ENGINE
// Strict scenario-to-GIF mapping, 15s idle peek watch, single-GIF guard
// =========================================================================
(function () {
  'use strict';

  const STORAGE_KEY = 'pl_v7_oei_enabled';
  const GIF_BASE_URL = './assets/img/oei';
  const IDLE_TIMEOUT_MS = 15000;

  const OEI_GIFS = {
    eureka: `${GIF_BASE_URL}/eureka.gif`,       // 答對、靈光一閃、理解概念
    research: `${GIF_BASE_URL}/research.gif`,   // 載入中、分析題目、雲端批改、Dry-Run
    peek: `${GIF_BASE_URL}/peek.gif`,           // 閒置提醒、小提示、等待輸入
    thumbsUp: `${GIF_BASE_URL}/thumbs_up.gif`,  // 讚好、程式跑通、提交成功
    cheer: `${GIF_BASE_URL}/cheer.gif`,         // 加油打氣、答錯鼓勵
    alert: `${GIF_BASE_URL}/alert.gif`,         // 重要提醒、語法/系統錯誤、防貼上
    welcome: `${GIF_BASE_URL}/welcome.gif`      // 登入歡迎
  };

  // Reaction presets -> strict GIF pairing, Chinese alt text, motion, tone, Cantonese lines
  const OEI_REACTIONS = {
    welcome: {
      gif: OEI_GIFS.welcome,
      alt: '吉祥物 OEI：揮手歡迎登入',
      anim: 'oei-anim-bob',
      tone: 'lemon',
      duration: 3800,
      lines: [
        '哈囉！我係 OEI，今日一齊寫 Python！',
        '歡迎返嚟！準備好挑戰新題目未？',
        '加油！卡關記得用「提示」或者「Dry-Run」睇下！'
      ]
    },
    research: {
      gif: OEI_GIFS.research,
      alt: '吉祥物 OEI：認真閱讀與分析題目中',
      anim: 'oei-anim-bob',
      tone: 'cyan',
      duration: 9000,
      lines: [
        '正在認真分析你嘅答案，請稍候...',
        '等我逐行檢查下你嘅程式邏輯...',
        '正在連線雲端評分系統，好快出結果！'
      ]
    },
    dry_run: {
      gif: OEI_GIFS.research,
      alt: '吉祥物 OEI：認真追蹤程式碼變數變化',
      anim: 'oei-anim-bob',
      tone: 'cyan',
      duration: 4200,
      lines: [
        '一齊用 Dry-Run 逐行追蹤變數變化！',
        '慢慢睇清楚每一步記憶體入面嘅數值！'
      ]
    },
    run_ok: {
      gif: OEI_GIFS.thumbsUp,
      alt: '吉祥物 OEI：豎起大拇指讚好',
      anim: 'oei-anim-bob',
      tone: 'mint',
      duration: 3400,
      lines: [
        '程式跑得通！睇下輸出啱唔啱，準備好就提交批改！',
        '順利執行！再核對一下格式就可以交卷啦！',
        '冇語法錯誤，好開始！'
      ]
    },
    thumbs_up: {
      gif: OEI_GIFS.thumbsUp,
      alt: '吉祥物 OEI：豎起大拇指讚好',
      anim: 'oei-anim-bob',
      tone: 'mint',
      duration: 3400,
      lines: [
        '做得好！繼續保持呢個節奏！',
        '正呀！進度又向前邁進一大步！'
      ]
    },
    pass: {
      gif: OEI_GIFS.eureka,
      alt: '吉祥物 OEI：靈光一閃答對了',
      anim: 'oei-anim-jump',
      tone: 'mint',
      sparkles: true,
      duration: 4200,
      lines: [
        '過關！邏輯好清晰，做得好！',
        '勁呀！你完全掌握呢個概念，已同步雲端進度！',
        '一 Take 過！繼續衝下一題！',
        '完全正確！你越寫越熟手啦！',
        '好犀利！呢題難唔到你！'
      ]
    },
    eureka: {
      gif: OEI_GIFS.eureka,
      alt: '吉祥物 OEI：靈光一閃理解概念',
      anim: 'oei-anim-jump',
      tone: 'mint',
      sparkles: true,
      duration: 4200,
      lines: [
        '靈光一閃！完全答對！',
        '太棒了！你已經打通呢個概念！'
      ]
    },
    lesson_clear: {
      gif: OEI_GIFS.eureka,
      alt: '吉祥物 OEI：靈光一閃慶祝全課通關',
      anim: 'oei-anim-jump',
      tone: 'lemon',
      sparkles: true,
      duration: 4600,
      lines: [
        '全課清晒！太強啦，正式解鎖新課題！',
        '完美通關！你已經完全掌握呢一課！'
      ]
    },
    wrong: {
      gif: OEI_GIFS.cheer,
      alt: '吉祥物 OEI：握拳加油打氣鼓勵再試',
      anim: 'oei-anim-bob',
      tone: 'amber',
      duration: 4000,
      lines: [
        '差少少！試下用 Dry-Run 逐行睇下變數變化，加油！',
        '唔緊要，檢查下縮排、大小寫同空格再試一次！',
        '未完全符合預期，細心對照一下題目要求，你可以嘅！',
        '再試多次，你一定搵到個 Bug 喺邊！'
      ]
    },
    cheer: {
      gif: OEI_GIFS.cheer,
      alt: '吉祥物 OEI：雙手握拳為你打氣',
      anim: 'oei-anim-bob',
      tone: 'amber',
      duration: 3800,
      lines: [
        '加油！慢慢拆解問題，一定搞得掂！',
        '深呼吸再檢查一次步驟，就快成功啦！'
      ]
    },
    hint: {
      gif: OEI_GIFS.peek,
      alt: '吉祥物 OEI：探頭提供解題小提示',
      anim: 'oei-anim-bob',
      tone: 'cyan',
      duration: 4200,
      lines: [
        '睇下提示或者逐行追蹤，好快就諗通！',
        '慢慢拆解步驟，睇清楚每個變數點樣變！',
        '善用提示同 Dry-Run，寫碼事半功倍！'
      ]
    },
    peek: {
      gif: OEI_GIFS.peek,
      alt: '吉祥物 OEI：偷偷探頭提醒互動',
      anim: 'oei-anim-bob',
      tone: 'lemon',
      duration: 5200,
      lines: [
        '卡關了嗎？試下開「提示」或者「Dry-Run」睇下線索！',
        '諗緊點寫好？可以先寫出一兩行再按「執行測試」試下！',
        '需要幫手嗎？睇下題目例子同輸入輸出格式！'
      ]
    },
    ast_warn: {
      gif: OEI_GIFS.alert,
      alt: '吉祥物 OEI：驚嘆號提醒注意語法規範',
      anim: 'oei-anim-shake',
      tone: 'err',
      duration: 4400,
      lines: [
        '咦！記得用標準 Python 寫法（例如 x = x + 1，唔好用 +=）！',
        '檢查下語法，係咪漏咗冒號 : 或者括號未配對？',
        'AST 檢查提提你：每行一句，唔好寫簡寫運算符！'
      ]
    },
    paste_block: {
      gif: OEI_GIFS.alert,
      alt: '吉祥物 OEI：警告攔截複製貼上',
      anim: 'oei-anim-shake',
      tone: 'err',
      duration: 4200,
      lines: [
        '捉到你！唔准複製貼上，親手打先學到嘢！',
        '系統已攔截貼上，自己逐隻字打更有成功感！'
      ]
    },
    alert: {
      gif: OEI_GIFS.alert,
      alt: '吉祥物 OEI：提醒注意系統或執行錯誤',
      anim: 'oei-anim-shake',
      tone: 'err',
      duration: 4200,
      lines: [
        '連線或者執行出咗少少問題，檢查一下再試多次！',
        '注意錯誤訊息提示嘅行數，好快就修正到！'
      ]
    }
  };

  let enabled = (() => { try { return localStorage.getItem(STORAGE_KEY) !== '0'; } catch (e) { return true; } })();
  let hideTimer = null;
  let idleTimer = null;
  let idleShownInCurrentCycle = false;
  const lastLineIdx = {};

  function preloadSprites() {
    Object.values(OEI_GIFS).forEach((url) => {
      const g = new Image();
      g.src = url;
    });
  }

  function isModalGifVisible() {
    const cb = document.getElementById('crystalBadgeOverlay');
    return Boolean(cb && !cb.classList.contains('hidden'));
  }

  function pickLine(key, lines) {
    if (!Array.isArray(lines) || !lines.length) return '';
    if (lines.length === 1) return lines[0];
    let idx = Math.floor(Math.random() * lines.length);
    if (idx === lastLineIdx[key]) idx = (idx + 1) % lines.length;
    lastLineIdx[key] = idx;
    return lines[idx];
  }

  function hide() {
    clearTimeout(hideTimer);
    const stage = document.getElementById('oeiMascotStage');
    if (stage) stage.classList.remove('is-visible');
  }

  function spawnSparkles(container) {
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#E4FA28', '#2CD889', '#00C2E0', '#FFFFFF'];
    for (let i = 0; i < 8; i++) {
      const sp = document.createElement('span');
      sp.className = 'oei-sparkle';
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.4 - 0.2);
      const dist = 42 + Math.random() * 28;
      sp.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
      sp.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist - 14)}px`);
      sp.style.background = colors[i % colors.length];
      container.appendChild(sp);
    }
  }

  function show(cfg, customText, overrideDuration) {
    // Enforce single-GIF-per-screen rule: never show floating GIF while celebration modal is open
    if (isModalGifVisible()) return;

    const stage = document.getElementById('oeiMascotStage');
    const imgEl = document.getElementById('oeiMascotImg');
    const bubbleEl = document.getElementById('oeiSpeechBubble');
    const textEl = document.getElementById('oeiSpeechText');
    const sparkEl = document.getElementById('oeiSparkles');
    if (!stage || !imgEl || !bubbleEl || !textEl) return;

    clearTimeout(hideTimer);

    // Restart CSS motion cleanly
    imgEl.className = 'oei-sprite';
    void imgEl.offsetWidth;
    if (cfg.anim) imgEl.classList.add(cfg.anim);

    imgEl.src = cfg.gif || OEI_GIFS.peek;
    imgEl.alt = cfg.alt || '吉祥物 OEI 學習夥伴';

    // Speech bubble tone & text
    bubbleEl.dataset.tone = cfg.tone || 'lemon';
    textEl.textContent = customText || '';

    if (sparkEl) {
      if (cfg.sparkles) spawnSparkles(sparkEl);
      else sparkEl.innerHTML = '';
    }

    stage.classList.add('is-visible');
    const dur = (typeof overrideDuration === 'number' && overrideDuration >= 0)
      ? overrideDuration
      : (cfg.duration || 3800);
    if (dur > 0) {
      hideTimer = setTimeout(hide, dur);
    }
  }

  function react(type, customText, overrideDuration) {
    if (!enabled) return;
    const key = String(type || 'welcome');
    const cfg = OEI_REACTIONS[key] || OEI_REACTIONS.welcome;
    const msg = customText || pickLine(key, cfg.lines);
    show(cfg, msg, overrideDuration);
  }

  // Alias matching setState(state, message, autoHideMs)
  function setState(stateKey, message = '', autoHideMs) {
    react(stateKey, message, autoHideMs);
  }

  function startIdleWatch() {
    const resetTimer = () => {
      clearTimeout(idleTimer);
      idleShownInCurrentCycle = false;
      idleTimer = setTimeout(() => {
        if (!enabled || idleShownInCurrentCycle) return;
        // Only gently peek on active practice workspaces, and never while a modal is open
        const onPracticeTab = (typeof state !== 'undefined' && state && state.tab && state.tab !== 'home');
        const loginOpen = !document.getElementById('loginModal')?.classList.contains('hidden');
        if (!onPracticeTab || loginOpen || isModalGifVisible()) return;
        const stage = document.getElementById('oeiMascotStage');
        if (stage && stage.classList.contains('is-visible')) return;
        idleShownInCurrentCycle = true;
        react('peek');
      }, IDLE_TIMEOUT_MS);
    };

    ['mousemove', 'keydown', 'click', 'touchstart', 'input'].forEach((evt) => {
      document.addEventListener(evt, resetTimer, { passive: true });
    });
    resetTimer();
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (e) {}
    if (!enabled) hide();
  }

  function toggleEnabled() {
    setEnabled(!enabled);
    if (enabled) react('welcome', 'OEI 吉祥物反應已開啟！');
  }

  window.addEventListener('DOMContentLoaded', () => {
    preloadSprites();
    startIdleWatch();
    const stage = document.getElementById('oeiMascotStage');
    if (stage) {
      stage.addEventListener('click', hide);
    }
  });

  window.MascotOEI = {
    GIFS: OEI_GIFS,
    react,
    setState,
    hide,
    setEnabled,
    toggleEnabled,
    isEnabled: () => enabled
  };
})();
