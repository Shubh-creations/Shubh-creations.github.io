/**
 * js/main.js — Single-Schema Driven Portfolio Engine
 * Zero external dependencies, zero inline event handlers, WCAG focus trapping.
 */

(function () {
  "use strict";

  let lastFocusedEl = null;

  document.addEventListener("DOMContentLoaded", function () {
    hydrateStaticIcons();
    initFromConfig();
    setupHeroConsole();
    if (window.mountSystemsLab) window.mountSystemsLab("systems-lab-container");

    setupSpecDrawer();
    setupCommandPalette();
    setupDossierModal();
    setupContactModal();
    setupKeyboardNav();
    setupCopyButtons();
    setupSoundToggle();
    setupLiveClock();
    setupScrollEffects();
    setupRevealObserver();

    if (window.initSpringSpotlights) window.initSpringSpotlights();

    // Defer WebGL contour shader until after first paint for instant FCP
    const bootCanvas = function () {
      if (window.initSpatialField) window.spatialField = window.initSpatialField("spatial-webgl");
    };
    if ("requestIdleCallback" in window) {
      requestIdleCallback(bootCanvas, { timeout: 600 });
    } else {
      setTimeout(bootCanvas, 60);
    }

    consoleSignature();
  });

  function icon(name) {
    return window.getIcon ? window.getIcon(name) : "";
  }

  function hydrateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach(function (el) {
      const name = el.getAttribute("data-icon");
      if (name && window.getIcon) el.innerHTML = icon(name);
    });
  }

  /* ==========================================================================
     1. Single-Schema Data Rendering (SITE_CONFIG)
     ========================================================================== */
  function initFromConfig() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;
    const id = cfg.identity;

    document.title = `${id.name} — ${id.title} | Suranyx, Vadhu-Var, Rodimus Tech`;
    const setText = function (sel, val) {
      const el = document.getElementById(sel);
      if (el && val) el.textContent = val;
    };
    setText("hero-eyebrow", id.eyebrow);
    setText("hero-headline", id.headline);
    setText("hero-highlight", id.highlight);
    setText("hero-bio", id.bio);
    setText("horizon-email", id.email);
    setText("horizon-phone", id.phone);

    renderProofRibbon(cfg);
    renderVentures(cfg);
    renderVelocity(cfg);
    renderExperience(cfg);
    renderRepositories(cfg);
    renderContactModalRows(cfg);
  }

  function renderProofRibbon(cfg) {
    const el = document.getElementById("proof-ribbon");
    if (!el || !cfg.proofMetrics) return;
    el.innerHTML = cfg.proofMetrics.map(function (m) {
      const countAttr = m.countTarget != null
        ? ` data-count-target="${m.countTarget}" data-count-suffix="${m.countSuffix || ""}"`
        : "";
      return `
        <div class="proof-item">
          <div class="proof-val${m.accent ? " txt-sand" : ""}"${countAttr}>${escapeHtml(m.value)}${m.suffix ? `<span class="proof-unit">${escapeHtml(m.suffix)}</span>` : ""}</div>
          <div class="proof-label">${escapeHtml(m.label)}</div>
        </div>
      `;
    }).join("");
  }

  function renderVentures(cfg) {
    const container = document.getElementById("ventures-grid");
    if (!container || !cfg.ventures) return;
    const showSarva = cfg.showSarvaFlowName !== false;
    const graphics = window.VENTURE_GRAPHICS || {};
    const getLogo = window.getVentureLogo || function () { return ""; };

    container.innerHTML = cfg.ventures.map(function (v, idx) {
      const name = (v.id === "sarva-flow" && !showSarva) ? v.stealthName : v.name;
      const graphic = graphics[v.id] || "";
      const delay = idx % 3 === 1 ? " reveal-delay-1" : (idx % 3 === 2 ? " reveal-delay-2" : "");

      const actionsHtml = `
        <div class="card-actions">
          ${v.url ? `<a href="${v.url}" target="_blank" rel="noopener noreferrer" class="btn-sand"><span>${escapeHtml(v.ctaLabel || "Open")}</span>${icon("arrowUpRight")}</a>` : ""}
          <button type="button" data-open-spec="${v.id}" class="${v.url ? "btn-ghost" : "btn-sand"}">
            <span class="${v.url ? "txt-sand" : ""}">${icon("terminal")}</span>
            <span>Architecture</span>
          </button>
        </div>`;

      if (v.layout === "wide") {
        return `
          <article class="reveal ${v.colSpan} bento-card venture-card">
            <div class="wide-grid">
              <div>${graphic}</div>
              <div>
                <div class="venture-head">
                  <div class="venture-brand">${getLogo(v.id)}<span class="live-dot" aria-hidden="true"></span><span class="venture-role">${escapeHtml(v.role)}</span></div>
                </div>
                <h3 class="venture-title venture-title-lg">${escapeHtml(name)}</h3>
                <p class="venture-desc">${escapeHtml(v.tagline)}</p>
                <div class="tag-row">${v.tags.map(function (t) { return `<span class="tag">${escapeHtml(t)}</span>`; }).join("")}</div>
                ${actionsHtml}
              </div>
            </div>
          </article>`;
      }

      return `
        <article class="reveal${delay} ${v.colSpan} bento-card venture-card">
          <div>
            <div class="venture-head">
              <div class="venture-brand">${getLogo(v.id)}<span class="venture-role">${escapeHtml(v.role)}</span></div>
              <span class="status-chip${v.isLive ? " status-chip-live" : ""}">
                <span class="${v.isLive ? "dot-live-sm" : "dot-sand"}" style="width:6px;height:6px;" aria-hidden="true"></span>
                <span>${escapeHtml(v.status)}</span>
              </span>
            </div>
            ${graphic ? `<div class="venture-stage-wrap">${graphic}</div>` : ""}
            <h3 class="venture-title">${escapeHtml(name)}</h3>
            <p class="venture-desc">${escapeHtml(v.tagline)}</p>
          </div>
          <div>
            <div class="tag-row">${v.tags.map(function (t) { return `<span class="tag">${escapeHtml(t)}</span>`; }).join("")}</div>
            ${actionsHtml}
          </div>
        </article>`;
    }).join("");
  }

  function renderVelocity(cfg) {
    const el = document.getElementById("velocity-strip-container");
    if (!el || !cfg.velocity) return;
    const svgs = [
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-linejoin="round"/></svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="17" r="1" fill="currentColor"/></svg>`
    ];
    el.innerHTML = cfg.velocity.map(function (item, i) {
      return `
        <div class="reveal${i ? ` reveal-delay-${i}` : ""} bento-card velocity-card">
          <div>
            <div class="velocity-top">
              <div class="velocity-icon-box">${svgs[i] || ""}</div>
              <span class="velocity-step">${escapeHtml(item.step)}</span>
            </div>
            <h3 class="velocity-title">${escapeHtml(item.title)}</h3>
            <p class="velocity-desc">${escapeHtml(item.desc)}</p>
          </div>
          <div class="velocity-track" aria-hidden="true">
            <div class="velocity-sweep anim-scanline" style="animation-delay:${i * 0.6}s"></div>
          </div>
        </div>`;
    }).join("");
  }

  function renderExperience(cfg) {
    const el = document.getElementById("founder-experience-list");
    if (!el || !cfg.experience) return;
    const logos = window.PORTFOLIO_LOGOS || {};
    el.innerHTML = cfg.experience.map(function (item) {
      const org = item.url
        ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.organization)} ↗</a>`
        : escapeHtml(item.organization);
      return `
        <div class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-row">
            <div class="timeline-logo">${logos[item.logoKey] || ""}</div>
            <div style="min-width:0;flex:1;">
              <div class="timeline-period">${escapeHtml(item.period)}</div>
              <h3 class="timeline-role">${escapeHtml(item.role)} <span class="txt-muted" style="font-weight:400;">·</span> <span class="timeline-org">${org}</span></h3>
              <p class="timeline-detail">${escapeHtml(item.detail)}</p>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  async function renderRepositories(cfg) {
    const el = document.getElementById("opensource-index-list");
    if (!el || !cfg.repositories) return;
    const logos = window.PORTFOLIO_LOGOS || {};

    el.innerHTML = cfg.repositories.map(function (r) {
      const mark = r.name.toLowerCase() === "supercare" && logos.supercare
        ? logos.supercare
        : `<span class="repo-icon-box">${icon("folderGit")}</span>`;

      const inner = `
        <div>
          <div class="repo-top">
            <div class="repo-name-row">${mark}<span class="repo-name">${escapeHtml(r.name)}</span></div>
            <span class="repo-badge${r.isPrivate ? " repo-badge-private" : ""}">${escapeHtml(r.language)}</span>
          </div>
          <p class="repo-desc">${escapeHtml(r.desc)}</p>
        </div>
        <div class="repo-foot">
          <span class="repo-meta${r.isPrivate ? "" : " txt-sand"}">
            ${r.isPrivate ? `${icon("lock")}<span>Private Repository</span>` : `${icon("star")}<span class="repo-star-count" data-repo="${escapeHtml(r.name)}">Public Repo</span>`}
          </span>
          <span class="repo-cta">${r.ctaLabel || (r.url ? "View Source ↗" : (r.specId ? "Architecture ↗" : "Access on request"))}</span>
        </div>`;

      if (r.url) {
        return `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="bento-card repo-card">${inner}</a>`;
      }
      if (r.specId) {
        return `<button type="button" data-open-spec="${r.specId}" class="bento-card repo-card">${inner}</button>`;
      }
      return `<div class="bento-card repo-card">${inner}</div>`;
    }).join("");

    // Live GitHub star count sync (rate-limit safe)
    try {
      const res = await fetch("https://api.github.com/users/Shubh-creations/repos?per_page=20");
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos)) return;
      repos.forEach(function (repo) {
        const star = document.querySelector(`.repo-star-count[data-repo="${repo.name}"]`);
        if (star && typeof repo.stargazers_count === "number") {
          star.textContent = `${repo.stargazers_count} ${repo.stargazers_count === 1 ? "star" : "stars"}`;
        }
      });
    } catch (e) {}
  }

  function renderContactModalRows(cfg) {
    const el = document.getElementById("contact-modal-rows");
    if (!el || !cfg.identity) return;
    const id = cfg.identity;
    el.innerHTML = `
      <button type="button" data-copy-email class="contact-row">
        <div class="contact-row-left">${icon("mail")}<div style="min-width:0;"><div class="contact-row-title">${escapeHtml(id.email)}</div><div class="contact-row-sub">Click to copy email</div></div></div>
        <span class="contact-row-tag">COPY</span>
      </button>
      <button type="button" data-copy-phone class="contact-row">
        <div class="contact-row-left">${icon("phone")}<div style="min-width:0;"><div class="contact-row-title">${escapeHtml(id.phone)}</div><div class="contact-row-sub">WhatsApp / Direct Line</div></div></div>
        <span class="contact-row-tag">COPY</span>
      </button>
      <a href="${id.social.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-row">
        <div class="contact-row-left">${icon("linkedin")}<div style="min-width:0;"><div class="contact-row-title">LinkedIn</div><div class="contact-row-sub">${escapeHtml(id.social.linkedinLabel)}</div></div></div>
        <span class="txt-muted">${icon("arrowUpRight")}</span>
      </a>
      <a href="${id.social.x}" target="_blank" rel="noopener noreferrer" class="contact-row">
        <div class="contact-row-left">${icon("xSocial")}<div style="min-width:0;"><div class="contact-row-title">X (${escapeHtml(id.social.xHandle)})</div><div class="contact-row-sub">x.com/builtfor101</div></div></div>
        <span class="txt-muted">${icon("arrowUpRight")}</span>
      </a>
    `;
  }

  /* ==========================================================================
     2. Hero 3D Console (Derived Directly from SITE_CONFIG.ventures)
     ========================================================================== */
  function setupHeroConsole() {
    const container = document.getElementById("hero-device-screen");
    const cfg = window.SITE_CONFIG;
    const svgs = window.CONSOLE_SVGS || {};
    if (!container || !cfg || !cfg.ventures) return;

    const views = cfg.ventures.filter(function (v) { return Boolean(v.consoleView); }).map(function (v) {
      return Object.assign({ id: v.id, svg: svgs[v.id] || "" }, v.consoleView);
    });
    if (!views.length) return;

    let idx = 0;
    let paused = false;

    function render(i) {
      const v = views[i];
      container.innerHTML = `
        <div class="console-head">
          <span class="console-title">${escapeHtml(v.title)}</span>
          <span class="console-badge">${escapeHtml(v.badge)}</span>
        </div>
        <div class="console-panel" role="tabpanel">
          <div class="console-metric-row">
            <div><span class="console-metric-val">${escapeHtml(v.metric)}</span><span class="console-metric-unit">${escapeHtml(v.metricUnit)}</span></div>
            <span class="console-metric-label">${escapeHtml(v.metricLabel)}</span>
          </div>
          ${v.svg}
        </div>
        <div class="console-foot">${escapeHtml(v.foot)}</div>
        <div class="console-tabs" role="tablist" aria-label="Telemetry views">
          ${views.map(function (item, k) {
            return `<button type="button" class="console-tab" role="tab" aria-selected="${k === i}" data-console-idx="${k}">${escapeHtml(item.tab)}</button>`;
          }).join("")}
        </div>`;

      container.querySelectorAll("[data-console-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          idx = Number(btn.getAttribute("data-console-idx"));
          if (window.soundEngine) window.soundEngine.playClick(780, 0.02);
          render(idx);
        });
      });
    }

    container.addEventListener("pointerenter", function () { paused = true; });
    container.addEventListener("pointerleave", function () { paused = false; });
    render(idx);

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      setInterval(function () {
        if (document.hidden || paused) return;
        idx = (idx + 1) % views.length;
        render(idx);
      }, 6500);
    }
  }

  /* ==========================================================================
     3. Accessible Modal / Drawer Focus Trap Helpers
     ========================================================================== */
  function openDialog(el, focusSel) {
    if (!el) return;
    lastFocusedEl = document.activeElement;
    el.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.soundEngine) window.soundEngine.playOpen();
    requestAnimationFrame(function () {
      const target = focusSel ? el.querySelector(focusSel) : el.querySelector("button, a, input");
      if (target) target.focus();
    });
  }

  function closeDialog(el) {
    if (!el || el.hidden) return;
    el.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && lastFocusedEl.focus) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function getActiveDialog() {
    const ids = ["cmd-modal", "architecture-drawer", "deck-modal", "contact-modal"];
    for (let i = 0; i < ids.length; i++) {
      const el = document.getElementById(ids[i]);
      if (el && !el.hidden) return el;
    }
    return null;
  }

  /* ==========================================================================
     4. Architecture Spec Drawer (Delegated [data-open-spec])
     ========================================================================== */
  function setupSpecDrawer() {
    const drawer = document.getElementById("architecture-drawer");
    if (!drawer) return;

    document.getElementById("close-spec-drawer")?.addEventListener("click", function () { closeDialog(drawer); });
    drawer.addEventListener("click", function (e) { if (e.target === drawer) closeDialog(drawer); });

    document.addEventListener("click", function (e) {
      const trigger = e.target.closest("[data-open-spec]");
      if (trigger) openSpecDrawer(trigger.getAttribute("data-open-spec"));
    });

    window.openSpecDrawer = function openSpecDrawer(id) {
      const cfg = window.SITE_CONFIG;
      if (!cfg || !cfg.ventures) return;
      const v = cfg.ventures.find(function (x) { return x.id === id; });
      if (!v || !v.architecture) return;
      const s = v.architecture;
      const content = document.getElementById("spec-drawer-content");
      if (!content) return;

      content.innerHTML = `
        <div class="spec-stack">
          <div style="padding-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.08);">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-family:var(--font-mono);font-size:0.65rem;color:var(--accent);text-transform:uppercase;letter-spacing:0.12em;">
              <span class="dot-sand" style="width:6px;height:6px;"></span><span>${escapeHtml(s.badge)}</span>
            </div>
            <h3 style="font-size:clamp(1.25rem,2.4vw,1.6rem);font-weight:700;color:var(--text-primary);letter-spacing:-0.025em;">${escapeHtml(s.title)}</h3>
            <p style="font-size:0.8125rem;color:var(--text-secondary);margin-top:4px;">${escapeHtml(s.subtitle)}</p>
          </div>
          <div>
            <div class="spec-label">Topology &amp; Data Flow</div>
            <pre class="spec-topology"><code>${escapeHtml(s.topology)}</code></pre>
          </div>
          <div>
            <div class="spec-label">Core Invariants</div>
            ${s.invariants.map(function (inv) {
              return `<div class="spec-inv"><h5>${escapeHtml(inv.name)}</h5><p>${escapeHtml(inv.desc)}</p></div>`;
            }).join("")}
          </div>
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <span class="spec-label" style="margin:0;">${escapeHtml(s.codeTitle)}</span>
              <button type="button" id="drawer-copy-code-btn" style="font-family:var(--font-mono);font-size:0.6875rem;color:var(--accent);text-decoration:underline;">Copy Code</button>
            </div>
            <pre class="code-well"><code id="drawer-code-block">${escapeHtml(s.code)}</code></pre>
          </div>
        </div>`;

      content.querySelector("#drawer-copy-code-btn")?.addEventListener("click", function () {
        const block = document.getElementById("drawer-code-block");
        if (block) copyText(block.innerText, "Snippet copied.");
      });

      openDialog(drawer, "#close-spec-drawer");
    };
  }

  /* ==========================================================================
     5. Command Palette (Dynamically Generated from SITE_CONFIG)
     ========================================================================== */
  function setupCommandPalette() {
    const modal = document.getElementById("cmd-modal");
    const input = document.getElementById("cmd-search-input");
    const listEl = document.getElementById("cmd-items-list");
    const cfg = window.SITE_CONFIG;
    if (!modal || !input || !listEl || !cfg) return;

    const id = cfg.identity;
    const showSarva = cfg.showSarvaFlowName !== false;

    const commands = [
      { title: "Ventures & Production Systems", section: "Jump", shortcut: "G V", action: function () { scrollTo("#ventures"); } },
      { title: "Execution Engine & Stack", section: "Jump", shortcut: "G S", action: function () { scrollTo("#velocity"); } },
      { title: "Interactive Systems Lab", section: "Jump", shortcut: "G L", action: function () { scrollTo("#lab"); } },
      { title: "Track Record & Repositories", section: "Jump", shortcut: "G E", action: function () { scrollTo("#experience"); } },
      { title: "Direct Contact", section: "Jump", shortcut: "G C", action: function () { scrollTo("#contact"); } }
    ];

    cfg.ventures.forEach(function (v) {
      const name = (v.id === "sarva-flow" && !showSarva) ? v.stealthName : v.name;
      if (v.url) commands.push({ title: `Open ${name} ↗`, section: "Live", shortcut: "↵", action: function () { openExt(v.url); } });
      if (v.architecture) commands.push({ title: `Spec: ${name}`, section: "Arch", shortcut: "SPEC", action: function () { window.openSpecDrawer(v.id); } });
    });

    commands.push(
      { title: `GitHub (${id.social.githubHandle}) ↗`, section: "Links", shortcut: "G G", action: function () { openExt(id.social.github); } },
      { title: "LinkedIn Profile ↗", section: "Links", shortcut: "↵", action: function () { openExt(id.social.linkedin); } },
      { title: `X (${id.social.xHandle}) ↗`, section: "Links", shortcut: "↵", action: function () { openExt(id.social.x); } },
      { title: `Copy Email: ${id.email}`, section: "Action", shortcut: "COPY", action: function () { copyText(id.email, "Email copied."); } },
      { title: `Copy Phone: ${id.phone}`, section: "Action", shortcut: "COPY", action: function () { copyText(id.phone, "Phone copied."); } },
      { title: "Open Executive Founder Dossier", section: "Action", shortcut: "D", action: function () { if (window.openDeckModal) window.openDeckModal(); } },
      { title: "Toggle Tactile Audio SFX", section: "Pref", shortcut: "SFX", action: toggleSoundUI }
    );

    let sel = 0;
    let filtered = commands.slice();

    function open() {
      input.value = "";
      filtered = commands.slice();
      sel = 0;
      render();
      openDialog(modal, "#cmd-search-input");
    }

    function render() {
      if (!filtered.length) {
        listEl.innerHTML = `<div style="padding:24px;text-align:center;font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);">No matching command. Press Esc.</div>`;
        return;
      }
      listEl.innerHTML = filtered.map(function (c, i) {
        return `
          <button type="button" role="option" aria-selected="${i === sel}" data-cmd-idx="${i}" class="cmd-item${i === sel ? " is-selected" : ""}">
            <span class="cmd-item-left">
              <span class="dot-sand" style="width:6px;height:6px;opacity:${i === sel ? 1 : 0.22};" aria-hidden="true"></span>
              <span class="cmd-item-title">${escapeHtml(c.title)}</span>
              <span class="cmd-item-sec">${escapeHtml(c.section)}</span>
            </span>
            <span class="kbd-badge">${escapeHtml(c.shortcut)}</span>
          </button>`;
      }).join("");

      listEl.querySelectorAll(".cmd-item").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const cmd = filtered[Number(btn.getAttribute("data-cmd-idx"))];
          closeDialog(modal);
          if (cmd) cmd.action();
        });
      });
    }

    input.addEventListener("input", function () {
      const q = input.value.toLowerCase().trim();
      filtered = q ? commands.filter(function (c) {
        return c.title.toLowerCase().includes(q) || c.section.toLowerCase().includes(q);
      }) : commands.slice();
      sel = 0;
      render();
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(1, filtered.length); render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + filtered.length) % Math.max(1, filtered.length); render(); }
      else if (e.key === "Enter") { e.preventDefault(); const c = filtered[sel]; closeDialog(modal); if (c) c.action(); }
    });

    document.querySelectorAll("[data-open-cmd]").forEach(function (b) { b.addEventListener("click", open); });
    document.getElementById("close-cmd-modal")?.addEventListener("click", function () { closeDialog(modal); });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeDialog(modal); });

    window.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.hidden) open(); else closeDialog(modal);
      }
    });
  }

  /* ==========================================================================
     6. Dossier & Contact Modals
     ========================================================================== */
  function setupDossierModal() {
    const modal = document.getElementById("deck-modal");
    const cfg = window.SITE_CONFIG;
    if (!modal || !cfg || !cfg.dossier) return;
    let idx = 0;
    const slides = cfg.dossier;

    function render() {
      const s = slides[idx];
      const ind = document.getElementById("slide-indicator");
      const bar = document.getElementById("slide-progress-bar");
      const body = document.getElementById("deck-slide-content");
      if (ind) ind.textContent = `0${idx + 1} / 0${slides.length}`;
      if (bar) bar.style.width = `${((idx + 1) / slides.length) * 100}%`;
      if (body) {
        body.innerHTML = `
          <div class="spec-stack" style="gap:18px;">
            <div style="padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.08);">
              <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--accent);text-transform:uppercase;letter-spacing:0.14em;font-weight:600;">${escapeHtml(s.keyMetric)}</div>
              <h3 style="font-size:1.5rem;font-weight:700;color:var(--text-primary);margin-top:4px;">${escapeHtml(s.title)}</h3>
              <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">${escapeHtml(s.subtitle)}</p>
            </div>
            <p style="font-size:0.9rem;color:var(--text-primary);line-height:1.65;">${escapeHtml(s.content)}</p>
            <ul class="slide-bullets">${s.bullets.map(function (b) { return `<li><span class="txt-sand">→</span><span>${escapeHtml(b)}</span></li>`; }).join("")}</ul>
          </div>`;
      }
    }

    window.openDeckModal = function () { idx = 0; render(); openDialog(modal, "#close-deck-modal"); };
    document.querySelectorAll("[data-open-deck]").forEach(function (b) { b.addEventListener("click", window.openDeckModal); });
    document.getElementById("close-deck-modal")?.addEventListener("click", function () { closeDialog(modal); });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeDialog(modal); });
    document.getElementById("prev-slide-btn")?.addEventListener("click", function () { idx = (idx - 1 + slides.length) % slides.length; render(); });
    document.getElementById("next-slide-btn")?.addEventListener("click", function () { idx = (idx + 1) % slides.length; render(); });
  }

  function setupContactModal() {
    const modal = document.getElementById("contact-modal");
    if (!modal) return;
    document.querySelectorAll("[data-open-contact]").forEach(function (b) {
      b.addEventListener("click", function () { openDialog(modal, "#close-contact-modal"); });
    });
    document.getElementById("close-contact-modal")?.addEventListener("click", function () { closeDialog(modal); });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeDialog(modal); });
  }

  /* ==========================================================================
     7. Keyboard Nav, Focus Trapping, Copy, Audio & Clock
     ========================================================================== */
  function setupKeyboardNav() {
    let lastKey = "";
    let timer = null;

    window.addEventListener("keydown", function (e) {
      const activeDlg = getActiveDialog();

      if (e.key === "Escape" && activeDlg) {
        e.preventDefault();
        closeDialog(activeDlg);
        return;
      }

      // Focus trap inside active modal/drawer
      if (e.key === "Tab" && activeDlg) {
        const focusables = activeDlg.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])');
        if (focusables.length) {
          const first = focusables[0], last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        return;
      }

      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const deck = document.getElementById("deck-modal");
      if (deck && !deck.hidden) {
        if (e.key === "ArrowRight") document.getElementById("next-slide-btn")?.click();
        if (e.key === "ArrowLeft") document.getElementById("prev-slide-btn")?.click();
        return;
      }

      const k = e.key.toLowerCase();
      if (k === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) { if (window.openDeckModal) window.openDeckModal(); return; }
      if (lastKey === "g") {
        if (k === "v") scrollTo("#ventures");
        else if (k === "s") scrollTo("#velocity");
        else if (k === "l") scrollTo("#lab");
        else if (k === "e") scrollTo("#experience");
        else if (k === "c") scrollTo("#contact");
        else if (k === "t") scrollTo("#top");
        else if (k === "g") openExt(window.SITE_CONFIG.identity.social.github);
        lastKey = ""; clearTimeout(timer); return;
      }
      if (k === "g") { lastKey = "g"; timer = setTimeout(function () { lastKey = ""; }, 900); }
    });
  }

  function setupCopyButtons() {
    document.addEventListener("click", function (e) {
      const emailBtn = e.target.closest("[data-copy-email]");
      if (emailBtn) {
        const em = window.SITE_CONFIG.identity.email;
        copyText(em, `Copied: ${em}`);
        return;
      }
      const phoneBtn = e.target.closest("[data-copy-phone]");
      if (phoneBtn) {
        const ph = window.SITE_CONFIG.identity.phone;
        copyText(ph, `Copied: ${ph}`);
      }
    });
  }

  function updateSoundUI() {
    const label = document.getElementById("sound-label");
    const iconWrap = document.getElementById("sound-icon");
    if (!window.soundEngine || !label) return;
    const on = !window.soundEngine.isMuted();
    label.textContent = on ? "SFX On" : "SFX Off";
    if (iconWrap) iconWrap.innerHTML = icon(on ? "volumeOn" : "volumeOff");
  }

  function toggleSoundUI() {
    if (!window.soundEngine) return;
    const on = window.soundEngine.toggleSound();
    updateSoundUI();
    showToast(on ? "Tactile audio enabled." : "Tactile audio muted.");
  }

  function setupSoundToggle() {
    updateSoundUI();
    document.getElementById("sound-toggle-btn")?.addEventListener("click", toggleSoundUI);
  }

  function setupLiveClock() {
    const el = document.getElementById("live-ist-clock");
    if (!el) return;
    function tick() {
      try {
        el.textContent = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false
        }).format(new Date()) + " IST";
      } catch (e) { el.textContent = "IST"; }
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ==========================================================================
     8. Scroll Progress, Scroll-Spy & Reveal
     ========================================================================== */
  function setupScrollEffects() {
    const bar = document.getElementById("scroll-progress");
    const nav = document.getElementById("site-nav");
    const links = Array.from(document.querySelectorAll("[data-nav-link]"));
    const ids = ["ventures", "velocity", "lab", "experience"];
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, y / max).toFixed(4)})`;
      if (nav) nav.classList.toggle("is-scrolled", y > 24);
      let active = "";
      for (let i = 0; i < ids.length; i++) {
        const s = document.getElementById(ids[i]);
        if (s && s.getBoundingClientRect().top <= 160) active = ids[i];
      }
      links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-nav-link") === active); });
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  function setupRevealObserver() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          en.target.querySelectorAll("[data-count-target]").forEach(animateCounter);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  function animateCounter(el) {
    if (el._done) return;
    el._done = true;
    const target = Number(el.getAttribute("data-count-target") || 0);
    const suffix = el.getAttribute("data-count-suffix") || "";
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / 620);
      el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ==========================================================================
     9. Utilities
     ========================================================================== */
  function scrollTo(sel) {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
  function openExt(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(msg);
        if (window.soundEngine) window.soundEngine.playSuccess();
      }).catch(function () { showToast(msg); });
    } else { showToast(msg); }
  }

  let t1 = null, t2 = null;
  function showToast(msg) {
    const toast = document.getElementById("toast-notification");
    const msgEl = document.getElementById("toast-message");
    if (!toast || !msgEl) return;
    clearTimeout(t1); clearTimeout(t2);
    msgEl.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(function () { toast.classList.add("show"); });
    t1 = setTimeout(function () {
      toast.classList.remove("show");
      t2 = setTimeout(function () { toast.hidden = true; }, 260);
    }, 2400);
  }

  function consoleSignature() {
    try {
      console.log("%c SHUBHAM PAWAR // 4x AI FOUNDER & SYSTEMS ARCHITECT ", "background:#000;color:#D8CBB3;font-family:monospace;font-size:11px;padding:6px 10px;border:1px solid #D8CBB3;");
    } catch (e) {}
  }

  window.showToast = showToast;
  window.copyText = copyText;
})();
