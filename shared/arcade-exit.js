(function () {
  'use strict';

  const HUB_HREF = '../../index.html';
  const STYLE_ID = 'arcade-exit-styles';
  const FLOAT_ID = 'arcade-floating-exit';
  const ESC_BAR_ID = 'arcade-esc-confirm';

  if (document.getElementById(STYLE_ID)) return;

  // 1. Browser Back / Mobile Swipe-Back Guard:
  // If user opened this game directly (not from the hub), swiping back or clicking Browser Back
  // takes them smoothly to the Game Hall instead of leaving the site!
  try {
    const ref = document.referrer || '';
    const sameOrigin = ref && ref.startsWith(location.origin);
    const fromHub = sameOrigin && (
      /\/english-games-arcade\/(index\.html)?(\?.*)?$/.test(ref) ||
      /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/(index\.html)?(\?.*)?$/.test(ref)
    );
    if (!fromHub && !history.state?.arcadeBackGuard) {
      history.pushState({ arcadeBackGuard: true }, '', location.href);
      window.addEventListener('popstate', () => {
        location.replace(HUB_HREF);
      });
    }
  } catch {}

  // 2. Self-contained styles
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    #${FLOAT_ID} {
      position: fixed;
      top: 14px;
      left: 14px;
      z-index: 2147483640;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.88);
      color: #f8fafc !important;
      border: 1.5px solid rgba(251, 191, 36, 0.62);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
      font-size: 13.5px;
      font-weight: 700;
      line-height: 1;
      text-decoration: none !important;
      cursor: pointer;
      opacity: 0;
      pointer-events: none;
      transition: opacity 180ms ease, background 160ms ease, border-color 160ms ease;
    }
    #${FLOAT_ID}.visible {
      opacity: 1;
      pointer-events: auto;
    }
    #${FLOAT_ID}:hover {
      background: rgba(30, 41, 59, 0.96);
      border-color: #fbbf24;
      color: #fef08a !important;
    }

    .arcade-modal-exit-wrap {
      width: 100%;
      display: flex;
      justify-content: center;
      margin-top: 12px;
    }
    .arcade-modal-exit {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 9px 18px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.78);
      color: #f8fafc !important;
      border: 1.5px solid rgba(251, 191, 36, 0.45);
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
      text-decoration: none !important;
      cursor: pointer;
      transition: background 160ms ease, border-color 160ms ease, color 160ms ease;
    }
    .arcade-modal-exit:hover {
      background: rgba(30, 41, 59, 0.96);
      border-color: #fbbf24;
      color: #fef08a !important;
    }

    #${ESC_BAR_ID} {
      position: fixed;
      top: 16px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2147483645;
      display: none;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.95);
      color: #f8fafc;
      border: 1.5px solid rgba(251, 191, 36, 0.65);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.48);
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
      font-size: 13.5px;
      font-weight: 700;
    }
    #${ESC_BAR_ID}.open {
      display: inline-flex;
    }
    #${ESC_BAR_ID} a.esc-go {
      padding: 6px 14px;
      border-radius: 999px;
      background: linear-gradient(135deg, #f5b951, #f59e0b);
      color: #161822 !important;
      text-decoration: none !important;
      font-weight: 800;
    }
    #${ESC_BAR_ID} button.esc-stay {
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      color: #cbd5e1;
      border: 1px solid rgba(255, 255, 255, 0.18);
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  // 3. Persistent floating exit pill (shown whenever native top-left link is obscured or off-screen)
  const floatBtn = document.createElement('a');
  floatBtn.id = FLOAT_ID;
  floatBtn.href = HUB_HREF;
  floatBtn.setAttribute('data-arcade-injected', 'float');
  floatBtn.setAttribute('aria-label', '返回游戏大厅');
  floatBtn.innerHTML = '<span>←</span><span>返回游戏大厅</span>';
  document.body.appendChild(floatBtn);

  // 4. Desktop Esc quick-exit confirm bar
  const escBar = document.createElement('div');
  escBar.id = ESC_BAR_ID;
  escBar.setAttribute('data-arcade-injected', 'esc-bar');
  escBar.innerHTML = `
    <span>退出当前游戏？</span>
    <a class="esc-go" href="${HUB_HREF}">🏠 返回游戏大厅</a>
    <button class="esc-stay" type="button">继续玩</button>
  `;
  document.body.appendChild(escBar);
  escBar.querySelector('.esc-stay').addEventListener('click', () => escBar.classList.remove('open'));

  // Normalize terse native links like "← 大厅" -> "← 返回大厅"
  document.querySelectorAll('a[href*="index.html"]:not([data-arcade-injected])').forEach((a) => {
    const t = (a.textContent || '').trim();
    if (t === '← 大厅' || t === '大厅') a.textContent = '← 返回大厅';
  });

  function isElementVisible(el) {
    if (!el || el.hidden) return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.08) return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  }

  function isNativeBackClickable() {
    const links = document.querySelectorAll('a[href*="index.html"]:not([data-arcade-injected])');
    for (const a of links) {
      if (!isElementVisible(a)) continue;
      const r = a.getBoundingClientRect();
      if (r.top < -4 || r.top > 150 || r.left < -4 || r.right > window.innerWidth + 4) continue;
      const cx = Math.min(window.innerWidth - 2, Math.max(2, r.left + r.width / 2));
      const cy = Math.min(window.innerHeight - 2, Math.max(2, r.top + r.height / 2));
      const hit = document.elementFromPoint(cx, cy);
      if (hit && (hit === a || a.contains(hit))) return true;
    }
    return false;
  }

  function isStartOrEndContainer(el) {
    const sig = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase();
    if (/glossary|handbook|codex|encyclopedia|dict|manual|help|guide|book|collection|atlas|pedia|toast|hud/.test(sig)) {
      return false;
    }
    if (/startoverlay|start-overlay|endoverlay|end-overlay|gameover|victory|resultoverlay|summaryoverlay|completeoverlay|pauseoverlay|finishedbar|deductionsummary/.test(sig.replace(/[\s_-]+/g, ''))) {
      return true;
    }
    if (/start|title|intro|welcome|end|over|win|victory|result|summary|complete|finish|pause|cert|report|recap/.test(sig)) {
      const btns = el.querySelectorAll('button');
      for (const b of btns) {
        const txt = (b.textContent || '').trim();
        if (/再来|重玩|再玩|重新开始|开启新|下一局|再猜|再战|开始|出发|开局|发射|点火|开炮|开庭|继续|恢复|返回首页|返回选|拿起|打开|对焦|启动|闭合|点燃|戴上|探索|展开|提灯|校准|点亮|领取|执笔|开窗/.test(txt)) {
          return true;
        }
      }
    }
    return false;
  }

  let hasActiveOverlay = false;

  function ensureModalExitButtons() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    hasActiveOverlay = false;
    const candidates = document.querySelectorAll('div, section');
    for (const el of candidates) {
      if (el.id === FLOAT_ID || el.id === ESC_BAR_ID) continue;
      if (!isElementVisible(el)) continue;
      if (!isStartOrEndContainer(el)) continue;

      const cs = window.getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const isOverlay = (cs.position === 'fixed' || cs.position === 'absolute') && r.width >= vw * 0.45 && r.height >= vh * 0.35;
      const isInlineEnd = /finishedbar|deductionsummary|victoryscreen/i.test((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : ''));
      if (!isOverlay && !isInlineEnd) continue;

      if (isOverlay) hasActiveOverlay = true;
      if (el.querySelector('a[href*="index.html"]')) continue;

      const actionRow = el.querySelector(
        '.modal-actions, .end-actions, .overlay-actions, .start-actions, .end-btns, .result-actions, .btn-row, .actions, .cta-group, .summary-actions'
      );
      if (actionRow && isElementVisible(actionRow)) {
        const a = document.createElement('a');
        a.className = 'arcade-modal-exit';
        a.href = HUB_HREF;
        a.setAttribute('data-arcade-injected', 'modal');
        a.textContent = '🏠 返回游戏大厅';
        actionRow.appendChild(a);
        continue;
      }

      const btns = Array.from(el.querySelectorAll('button')).filter(isElementVisible);
      if (!btns.length) continue;
      const anchorBtn = btns[btns.length - 1];
      const host = anchorBtn.closest('[class*="card"], [class*="panel"], [class*="box"], [class*="modal"], [class*="scroll"], [class*="dialog"]') || anchorBtn.parentElement;
      if (host && !host.querySelector('a[href*="index.html"]')) {
        const wrap = document.createElement('div');
        wrap.className = 'arcade-modal-exit-wrap';
        wrap.setAttribute('data-arcade-injected', 'modal-wrap');
        const a = document.createElement('a');
        a.className = 'arcade-modal-exit';
        a.href = HUB_HREF;
        a.setAttribute('data-arcade-injected', 'modal');
        a.textContent = '🏠 返回游戏大厅';
        wrap.appendChild(a);
        host.appendChild(wrap);
      }
    }
  }

  let rafPending = false;
  function syncExitUI() {
    rafPending = false;
    ensureModalExitButtons();
    const wasVis = floatBtn.classList.contains('visible');
    if (wasVis) floatBtn.style.pointerEvents = 'none';
    const nativeOk = isNativeBackClickable();
    if (wasVis) floatBtn.style.pointerEvents = '';
    floatBtn.classList.toggle('visible', !nativeOk);
  }

  function scheduleSync() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(syncExitUI);
  }

  // Esc key quick-exit helper
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (escBar.classList.contains('open')) {
        escBar.classList.remove('open');
        return;
      }
      if (hasActiveOverlay) {
        location.href = HUB_HREF;
      } else {
        escBar.classList.add('open');
      }
    } else if (e.key === 'Enter' && escBar.classList.contains('open')) {
      e.preventDefault();
      location.href = HUB_HREF;
    }
  });

  const observer = new MutationObserver(scheduleSync);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'style', 'hidden', 'aria-hidden']
  });

  window.addEventListener('resize', scheduleSync, { passive: true });
  window.addEventListener('scroll', scheduleSync, { passive: true });
  document.addEventListener('click', () => setTimeout(scheduleSync, 60), true);

  setTimeout(scheduleSync, 50);
  setTimeout(scheduleSync, 350);
})();
