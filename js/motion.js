/**
 * js/motion.js — Critically Damped Spring Physics Controller
 * - Specular hairline border tracking (mask-composite: exclude)
 * - 3D perspective tilt on hero centerpiece hardware console
 * - Subtle magnetic pull on primary CTA buttons (fine pointers only)
 * - Idle-sleeping rAF loop (zero background CPU cost)
 */

(function () {
  "use strict";

  function initSpringSpotlights() {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    const cardSelector = ".bento-card, .minimal-card, .flagship-card, .hero-console-shell";
    const tiltSelector = "[data-tilt-console]";
    const magnetSelector = "[data-magnetic]";

    let activeCards = new Set();
    let rafId = null;

    function wakeLoop() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function attachCard(el) {
      if (el._springCard) return;
      const isTilt = el.matches(tiltSelector) && isFinePointer;

      const card = {
        el: el,
        isTilt: isTilt,
        targetX: 0,
        targetY: 0,
        currentX: 0,
        currentY: 0,
        targetRx: 0,
        targetRy: 0,
        currentRx: 0,
        currentRy: 0,
        active: false,
        initialized: false
      };

      el.addEventListener("pointerenter", function (e) {
        const rect = el.getBoundingClientRect();
        card.targetX = e.clientX - rect.left;
        card.targetY = e.clientY - rect.top;
        if (!card.initialized) {
          card.currentX = card.targetX;
          card.currentY = card.targetY;
          card.initialized = true;
        }
        card.active = true;
        el.style.setProperty("--spotlight-opacity", "1");
        activeCards.add(card);
        wakeLoop();
      });

      el.addEventListener("pointermove", function (e) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.targetX = x;
        card.targetY = y;

        if (card.isTilt && rect.width > 0 && rect.height > 0) {
          const nx = x / rect.width - 0.5;
          const ny = y / rect.height - 0.5;
          card.targetRy = nx * 6.5;
          card.targetRx = -ny * 5.2;
        }
        activeCards.add(card);
        wakeLoop();
      }, { passive: true });

      el.addEventListener("pointerleave", function () {
        card.active = false;
        card.targetRx = 0;
        card.targetRy = 0;
        el.style.setProperty("--spotlight-opacity", isTilt ? "0.42" : "0");
        activeCards.add(card);
        wakeLoop();
      });

      el._springCard = card;
    }

    function attachMagnet(el) {
      if (!isFinePointer || el._magnetAttached) return;
      el._magnetAttached = true;

      el.addEventListener("pointermove", function (e) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.14;
        const dy = (e.clientY - cy) * 0.18;
        const clampedX = Math.max(-5, Math.min(5, dx));
        const clampedY = Math.max(-4, Math.min(4, dy));
        el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
      }, { passive: true });

      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    }

    function scan() {
      document.querySelectorAll(cardSelector).forEach(attachCard);
      document.querySelectorAll(magnetSelector).forEach(attachMagnet);
    }

    function tick() {
      const toRemove = [];
      activeCards.forEach(function (card) {
        card.currentX += (card.targetX - card.currentX) * 0.18;
        card.currentY += (card.targetY - card.currentY) * 0.18;

        card.el.style.setProperty("--mouse-x", card.currentX.toFixed(1) + "px");
        card.el.style.setProperty("--mouse-y", card.currentY.toFixed(1) + "px");

        if (card.isTilt) {
          card.currentRx += (card.targetRx - card.currentRx) * 0.14;
          card.currentRy += (card.targetRy - card.currentRy) * 0.14;
          const settled =
            !card.active &&
            Math.abs(card.currentRx) < 0.03 &&
            Math.abs(card.currentRy) < 0.03;
          if (settled) {
            card.el.style.transform = "";
            toRemove.push(card);
          } else {
            card.el.style.transform =
              `rotateX(${card.currentRx.toFixed(2)}deg) rotateY(${card.currentRy.toFixed(2)}deg)`;
          }
        } else {
          const settled =
            !card.active &&
            Math.abs(card.targetX - card.currentX) < 0.4 &&
            Math.abs(card.targetY - card.currentY) < 0.4;
          if (settled) toRemove.push(card);
        }
      });

      toRemove.forEach(function (c) { activeCards.delete(c); });

      if (activeCards.size > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    scan();

    const observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.initSpringSpotlights = initSpringSpotlights;
})();
