(function () {
  'use strict';

  const HUB_HREF = '../../index.html';
  const STYLE_ID = 'arcade-exit-styles';
  const FLOAT_ID = 'arcade-floating-exit';

  if (document.getElementById(STYLE_ID)) return;

  // Inject crisp, self-contained styles for both the floating pill and modal exit button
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
      background: rgba(15, 23, 42, 0.86);
      color: #f8fafc;
      border: 1.5px solid rgba(251, 191, 36, 0.55);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.36);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
      font-size: 13.5px;
      font-weight: 700;
      line-height: 1;
      text-decoration: none;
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
      color: #fef08a;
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
      background: rgba(15, 23, 42, 0.72);
      color: #f8fafc !important;
      border: 1.5px solid rgba(248, 250, 252, 0.32);
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
      text-decoration: none !important;
      cursor: pointer;
      transition: background 160ms ease, border-color 160ms ease, color 160ms ease;
    }
    .arcade-modal-exit:hover {
      background: rgba(30, 41, 59, 0.94);
      border-color: #fbbf24;
      color: #fef08a !important;
    }
  `;
  document.head.appendChild(style);

  // Create persistent floating exit button (shown automatically whenever native top-left link is hidden or covered)
  const floatBtn = document.createElement('a');
  floatBtn.id = FLOAT_ID;
  floatBtn.href = HUB_HREF;
  floatBtn.setAttribute('data-arcade-injected', 'float');
  floatBtn.setAttribute('aria-label', '返回游戏大厅');
  floatBtn.innerHTML = '<span>←</span><span>返回游戏大厅</span>';
  document.body.appendChild(floatBtn);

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

  function isStartOrEndOverlay(el) {
    const sig = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase();
    if (/glossary|handbook|codex|encyclopedia|dict|manual|help|guide|book|collection|atlas|pedia|quiz|choice|feedback/.test(sig)) {
      return false;
    }
    if (/start|title|intro|welcome|end|over|win|victory|result|summary|complete|finish|pause|cert|report|recap/.test(sig)) {
      return true;
    }
    const btns = el.querySelectorAll('button');
    for (const b of btns) {
      const txt = (b.textContent || '').trim();
      if (/再来|重玩|再玩|重新开始|开启新|下一局|再猜|再战|开始|出发|开局|发射|点火|开炮|开庭|继续游戏|恢复/.test(txt)) {
        return true;
      }
    }
    return false;
  }

  function ensureModalExitButtons() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const candidates = document.querySelectorAll('div, section');
    for (const el of candidates) {
      if (el.id === FLOAT_ID) continue;
      if (!isElementVisible(el)) continue;
      const cs = window.getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
      const r = el.getBoundingClientRect();
      if (r.width < vw * 0.72 || r.height < vh * 0.65) continue;
      if (!isStartOrEndOverlay(el)) continue;

      // Already has a native or injected return-to-hub link inside this overlay
      if (el.querySelector('a[href*="index.html"]')) continue;

      // Find the best action row or card inside the overlay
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

      // Otherwise locate the inner card holding the primary button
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
    // Temporarily hide floatBtn during hit-test so it never blocks native button detection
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

  // Observe DOM & class/style changes when overlays open or close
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

  // Initial sync after layout settles
  setTimeout(scheduleSync, 50);
  setTimeout(scheduleSync, 350);
})();
