// =========================================================================
// PYTHON LAB v7.2 — OEI MASCOT POP-UP REACTION ENGINE
// Uses 9 transparent WebP sprites extracted from OEI action sheet
// =========================================================================
(function () {
  'use strict';

  const STORAGE_KEY = 'pl_v7_oei_enabled';

  // Reaction presets -> sprite frames (0..8), CSS motion, accent color, Cantonese lines
  const OEI_REACTIONS = {
    welcome: {
      gif: './assets/img/oei/welcome.gif',
      frames: [0, 1],
      anim: 'oei-anim-bob',
      tone: 'lemon',
      duration: 3600,
      lines: [
        '哈囉！我係 OEI，今日一齊寫 Python！',
        '歡迎返嚟！準備好挑戰新題目未？',
        '加油！有唔明可以開「提示」或者「Dry-Run」睇下！'
      ]
    },
    run_ok: {
      frames: [2, 4],
      anim: 'oei-anim-bob',
      tone: 'cyan',
      duration: 3000,
      lines: [
        '程式跑得通！睇下輸出啱唔啱，準備好就提交批改！',
        '順利執行！再核對一下格式就可以交卷啦！',
        '冇語法錯誤，好開始！'
      ]
    },
    pass: {
      gif: './assets/img/oei/like.gif',
      frames: [3, 2],
      anim: 'oei-anim-jump',
      tone: 'mint',
      sparkles: true,
      duration: 3800,
      lines: [
        '過關！邏輯好清晰，做得好！',
        '勁呀！成功同步雲端進度！',
        '一 Take 過！繼續衝下一題！',
        '完全正確！你越寫越熟手啦！',
        '好犀利！呢題難唔到你！'
      ]
    },
    lesson_clear: {
      gif: './assets/img/oei/like.gif',
      frames: [3],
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
      frames: [6, 5],
      anim: 'oei-anim-shake',
      tone: 'err',
      duration: 3800,
      lines: [
        '差少少！試下用 Dry-Run 逐行睇下變數變化？',
        '唔緊要，檢查下縮排、大小寫同空格再試一次！',
        '未完全符合預期，細心對照一下題目要求！',
        '再試多次，你一定搵到個 Bug 喺邊！'
      ]
    },
    ast_warn: {
      frames: [8, 6],
      anim: 'oei-anim-shake',
      tone: 'err',
      duration: 4000,
      lines: [
        '咦！記得用標準 Python 寫法（例如 x = x + 1，唔好用 +=）！',
        '檢查下語法，係咪漏咗冒號 : 或者括號未配對？',
        'AST 檢查提提你：每行一句，唔好寫簡寫運算符！'
      ]
    },
    hint: {
      frames: [1, 5],
      anim: 'oei-anim-bob',
      tone: 'cyan',
      duration: 3200,
      lines: [
        '睇下提示或者逐行追蹤，好快就諗通！',
        '慢慢拆解步驟，睇清楚每個變數點樣變！',
        '善用筆記同 Dry-Run，寫碼事半功倍！'
      ]
    },
    paste_block: {
      frames: [8],
      anim: 'oei-anim-shake',
      tone: 'err',
      duration: 3800,
      lines: [
        '捉到你！唔准複製貼上，親手打先學到嘢！',
        '系統已攔截貼上，自己逐隻字打更有成功感！'
      ]
    }
  };

  let enabled = (() => { try { return localStorage.getItem(STORAGE_KEY) !== '0'; } catch (e) { return true; } })();

  let hideTimer = null;
  let frameTimer = null;
  const lastLineIdx = {};

  function spriteUrl(idx) {
    const safe = Math.max(0, Math.min(8, Number(idx) || 0));
    return `./assets/img/oei/oei-${safe}.webp`;
  }

  function preloadSprites() {
    ['./assets/img/oei/welcome.gif', './assets/img/oei/like.gif'].forEach((u) => { const g = new Image(); g.src = u; });
    for (let i = 0; i <= 8; i++) {
      const img = new Image();
      img.src = spriteUrl(i);
    }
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
    clearInterval(frameTimer);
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

  function show(cfg, customText) {
    const stage = document.getElementById('oeiMascotStage');
    const imgEl = document.getElementById('oeiMascotImg');
    const bubbleEl = document.getElementById('oeiSpeechBubble');
    const textEl = document.getElementById('oeiSpeechText');
    const sparkEl = document.getElementById('oeiSparkles');
    if (!stage || !imgEl || !bubbleEl || !textEl) return;

    clearTimeout(hideTimer);
    clearInterval(frameTimer);

    // Restart sprite animation cleanly
    imgEl.className = 'oei-sprite';
    void imgEl.offsetWidth;
    if (cfg.anim) imgEl.classList.add(cfg.anim);

    if (cfg.gif) {
      imgEl.src = cfg.gif;
    } else {
      const frames = cfg.frames && cfg.frames.length ? cfg.frames : [0];
      let fIdx = 0;
      imgEl.src = spriteUrl(frames[0]);
      if (frames.length > 1) {
        frameTimer = setInterval(() => {
          fIdx = (fIdx + 1) % frames.length;
          imgEl.src = spriteUrl(frames[fIdx]);
        }, 420);
      }
    }

    // Speech bubble tone & text
    bubbleEl.dataset.tone = cfg.tone || 'lemon';
    textEl.textContent = customText || '';

    if (sparkEl) {
      if (cfg.sparkles) spawnSparkles(sparkEl);
      else sparkEl.innerHTML = '';
    }

    stage.classList.add('is-visible');
    hideTimer = setTimeout(hide, cfg.duration || 3600);
  }

  function react(type, customText) {
    if (!enabled) return;
    const cfg = OEI_REACTIONS[type] || OEI_REACTIONS.welcome;
    const msg = customText || pickLine(type, cfg.lines);
    show(cfg, msg);
  }

  function previewFrame(frameIdx) {
    const idx = Math.max(0, Math.min(8, Number(frameIdx) || 0));
    show({
      frames: [idx],
      anim: 'oei-anim-bob',
      tone: 'lemon',
      duration: 3200
    }, `OEI 動作預覽 #${idx}`);
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (e) {}
    const sw = document.getElementById('sw-mascotOei');
    if (sw) sw.classList.toggle('is-on', enabled);
    if (!enabled) hide();
  }

  function toggleEnabled() {
    setEnabled(!enabled);
    if (enabled) react('welcome', 'OEI 吉祥物反應已開啟！');
  }

  window.addEventListener('DOMContentLoaded', () => {
    preloadSprites();
    const sw = document.getElementById('sw-mascotOei');
    if (sw) sw.classList.toggle('is-on', enabled);
    const stage = document.getElementById('oeiMascotStage');
    if (stage) {
      stage.addEventListener('click', hide);
    }
  });

  window.MascotOEI = {
    react,
    previewFrame,
    hide,
    setEnabled,
    toggleEnabled,
    isEnabled: () => enabled
  };
})();
