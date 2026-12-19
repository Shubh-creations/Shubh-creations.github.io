/**
 * js/main.js — Shubham Pawar // 4x AI Founder & Systems Architect
 * Pure Matte Black + Warm Sand Precision Instrument Engine
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // 1. GPU WebGL Spatial Topographic Field
    if (window.initSpatialField) {
      window.spatialField = window.initSpatialField("spatial-webgl");
    }

    // 2. Render Data Sections First so Observers Attach Cleanly
    initSiteData();
    setupHeroDeviceSwitcher();

    // 3. Systems Lab (2 Live Interactive Proofs)
    if (window.mountSystemsLab) {
      window.mountSystemsLab("systems-lab-container");
    }

    // 4. Interactive Controls & Modals
    setupArchitectureDrawer();
    setupCommandPalette();
    setupVimNavigation();
    setupDossierModal();
    setupContactModal();
    setupCopyButtons();
    setupSoundToggle();
    setupLiveClock();

    // 5. Scroll Choreography & Physics
    setupScrollEffects();
    setupRevealObserver();
    if (window.initSpringSpotlights) {
      window.initSpringSpotlights();
    }

    // 6. Vector Icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // 7. Subtle Console Signature
    setupConsoleSignature();
  });

  window.addEventListener("load", function () {
    if (window.lucide) window.lucide.createIcons();
  });

  /* ==========================================================================
     1. Data Renderers
     ========================================================================== */
  function initSiteData() {
    const config = window.SITE_CONFIG;
    if (!config) return;
    document.title = `${config.founder.name} — ${config.founder.title} | Suranyx, Vadhu-Var, Rodimus Tech`;
    renderVenturesAndBuilds();
    renderVelocityStrip();
    renderFounderTrackRecord();
    renderOpenSourceIndex();
  }

  function renderVenturesAndBuilds() {
    const container = document.getElementById("ventures-grid");
    const config = window.SITE_CONFIG;
    if (!container || !config || !config.venturesAndBuilds) return;

    const showSarvaFlow = config.showSarvaFlowName !== false;
    const graphics = window.VENTURE_GRAPHICS || {};
    const getLogo = window.getVentureLogo || function () { return ""; };

    const spanMap = {
      "suranyx": "md:col-span-7",
      "vadhu-var": "md:col-span-5",
      "cuas": "md:col-span-4",
      "ai-shorts-factory": "md:col-span-4",
      "sarva-flow": "md:col-span-4",
      "rodimus": "md:col-span-12"
    };

    container.innerHTML = config.venturesAndBuilds.map(function (item, idx) {
      const displayName = (item.id === "sarva-flow" && !showSarvaFlow)
        ? item.stealthName
        : item.name;
      const isLive = item.isLive;
      const isGithub = item.url && item.url.includes("github.com");
      const linkLabel = isGithub ? "GitHub" : (isLive ? "Live Platform" : "View System");
      const colSpan = spanMap[item.id] || "md:col-span-6";
      const graphic = graphics[item.id] || "";
      const delayClass = idx % 3 === 1 ? "reveal-delay-1" : (idx % 3 === 2 ? "reveal-delay-2" : "");

      // Wide horizontal showcase card for Rodimus Tech
      if (item.id === "rodimus") {
        return `
          <article class="reveal ${colSpan} bento-card p-6 sm:p-7">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div class="lg:col-span-7 min-w-0">
                ${graphic}
              </div>
              <div class="lg:col-span-5 flex flex-col justify-between h-full min-w-0">
                <div>
                  <div class="flex items-center justify-between gap-3 mb-4">
                    <div class="flex items-center gap-2.5 min-w-0">
                      ${getLogo(item.id)}
                      <div class="flex items-center gap-2 min-w-0">
                        <span class="live-dot" aria-hidden="true"></span>
                        <span class="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wider truncate">${item.role}</span>
                      </div>
                    </div>
                  </div>
                  <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-[-0.03em] mb-2.5">${displayName}</h3>
                  <p class="text-sm text-[#A1A1AA] leading-relaxed mb-5">${item.tagline}</p>
                  <div class="flex flex-wrap gap-1.5 mb-6 font-mono text-[10.5px]">
                    ${item.tags.map(function (t) {
                      return `<span class="px-2.5 py-1 rounded-md bg-white/[0.03] text-[#D8CBB3] border border-white/[0.08]">${t}</span>`;
                    }).join("")}
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/[0.07]">
                  <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-sand text-xs py-2 px-4">
                    <span>${linkLabel}</span>
                    <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
                  </a>
                  <button onclick="openSpecDrawer('${item.specId}')" class="btn-ghost text-xs py-2 px-3.5">
                    <i data-lucide="terminal" class="w-3.5 h-3.5 text-[#D8CBB3]"></i>
                    <span>Architecture</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      }

      return `
        <article class="reveal ${delayClass} ${colSpan} bento-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <!-- Top Metadata Row -->
            <div class="flex items-center justify-between gap-2 mb-4">
              <div class="flex items-center gap-2.5 min-w-0">
                ${getLogo(item.id)}
                <span class="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wider truncate">${item.role}</span>
              </div>
              <span class="shrink-0 inline-flex items-center gap-1.5 text-[10px] font-mono text-[#71717A] bg-white/[0.025] px-2 py-0.5 rounded-full border border-white/[0.07]">
                ${isLive ? `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>` : `<span class="w-1.5 h-1.5 rounded-full bg-[#D8CBB3]/70"></span>`}
                <span>${item.status}</span>
              </span>
            </div>

            <!-- Bespoke Micro-Graphic Stage -->
            ${graphic ? `<div class="mb-5">${graphic}</div>` : ""}

            <!-- Title & Copy -->
            <h3 class="text-xl font-bold text-white tracking-[-0.025em] mb-2">${displayName}</h3>
            <p class="text-[13px] text-[#A1A1AA] leading-relaxed mb-5">${item.tagline}</p>
          </div>

          <div>
            <div class="flex flex-wrap gap-1.5 mb-4 font-mono text-[10.5px]">
              ${item.tags.map(function (t) {
                return `<span class="px-2 py-0.5 rounded-md bg-white/[0.03] text-[#D8CBB3] border border-white/[0.07]">${t}</span>`;
              }).join("")}
            </div>

            <div class="flex items-center gap-2 pt-4 border-t border-white/[0.07]">
              <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-sand text-xs py-1.5 px-3.5">
                <span>${linkLabel}</span>
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </a>
              <button onclick="openSpecDrawer('${item.specId}')" class="btn-ghost text-xs py-1.5 px-3">
                <i data-lucide="terminal" class="w-3.5 h-3.5 text-[#D8CBB3]"></i>
                <span>Architecture</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderVelocityStrip() {
    const container = document.getElementById("velocity-strip-container");
    const config = window.SITE_CONFIG;
    if (!container || !config || !config.velocityPrinciples) return;

    const icons = [
      `<svg class="w-5 h-5 text-[#D8CBB3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-linejoin="round"/></svg>`,
      `<svg class="w-5 h-5 text-[#D8CBB3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      `<svg class="w-5 h-5 text-[#D8CBB3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="17" r="1" fill="currentColor"/></svg>`
    ];

    container.innerHTML = config.velocityPrinciples.map(function (item, idx) {
      return `
        <div class="reveal reveal-delay-${idx} bento-card p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-5">
              <div class="w-10 h-10 rounded-xl bg-black border border-white/[0.09] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                ${icons[idx] || ""}
              </div>
              <span class="text-[11px] font-mono text-[#D8CBB3] tracking-[0.12em]">${item.step}</span>
            </div>
            <h3 class="text-lg font-bold text-white tracking-tight mb-2">${item.title}</h3>
            <p class="text-[13px] text-[#A1A1AA] leading-relaxed">${item.desc}</p>
          </div>
          <div class="mt-5 h-[1px] w-full bg-white/[0.06] overflow-hidden rounded-full">
            <div class="h-full w-1/3 bg-gradient-to-r from-transparent via-[#D8CBB3]/70 to-transparent anim-scanline" style="animation-delay:${idx * 0.6}s"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderFounderTrackRecord() {
    const container = document.getElementById("founder-experience-list");
    const config = window.SITE_CONFIG;
    if (!container || !config || !config.founderExperience) return;

    const logos = window.PORTFOLIO_LOGOS || {};
    function pickLogo(org) {
      const n = (org || "").toLowerCase();
      if (n.includes("suranyx")) return logos.suranyx || "";
      if (n.includes("vadhu")) return logos.vadhuVar || "";
      if (n.includes("rodimus")) return logos.rodimus || "";
      if (n.includes("postman")) return logos.postman || "";
      if (n.includes("patil")) return logos.dypatil || "";
      return "";
    }

    container.innerHTML = config.founderExperience.map(function (item) {
      const orgHtml = item.url
        ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="text-[#A1A1AA] hover:text-[#D8CBB3] transition-colors">${item.organization} ↗</a>`
        : `<span class="text-[#71717A]">${item.organization}</span>`;

      return `
        <div class="relative pl-6 pb-6 last:pb-1 border-l border-white/[0.08] group">
          <div class="absolute -left-[4.5px] top-2 w-2 h-2 rounded-full bg-[#D8CBB3] ring-4 ring-[#050505] group-hover:scale-125 transition-transform"></div>
          <div class="flex items-start gap-3">
            <div class="mt-0.5 hidden sm:block">${pickLogo(item.organization)}</div>
            <div class="min-w-0 flex-1">
              <div class="text-[10.5px] font-mono text-[#D8CBB3] mb-0.5 tracking-wide">${item.period}</div>
              <h4 class="text-sm font-bold text-white leading-snug">
                ${item.role} <span class="font-normal text-[#71717A]">·</span> <span class="font-medium text-xs">${orgHtml}</span>
              </h4>
              <p class="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed">${item.detail}</p>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  async function renderOpenSourceIndex() {
    const container = document.getElementById("opensource-index-list");
    const config = window.SITE_CONFIG;
    if (!container || !config || !config.openSourceIndex) return;

    const logos = window.PORTFOLIO_LOGOS || {};

    container.innerHTML = config.openSourceIndex.map(function (repo) {
      const isPrivate = repo.language === "Private";
      const iconMark = repo.name.toLowerCase() === "supercare" && logos.supercare
        ? logos.supercare
        : `<div class="w-7 h-7 rounded-[8px] bg-black border border-white/[0.1] flex items-center justify-center shrink-0"><i data-lucide="folder-git-2" class="w-3.5 h-3.5 text-[#D8CBB3]"></i></div>`;

      return `
        <a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="bento-card p-4 sm:p-5 flex flex-col justify-between group block">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <div class="flex items-center gap-2.5 min-w-0">
                ${iconMark}
                <span class="font-mono font-semibold text-sm text-white group-hover:text-[#D8CBB3] transition-colors truncate">${repo.name}</span>
              </div>
              <span class="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                isPrivate
                  ? "border-[#D8CBB3]/30 bg-[#D8CBB3]/[0.07] text-[#D8CBB3]"
                  : "border-white/[0.08] bg-white/[0.03] text-[#A1A1AA]"
              }">
                ${isPrivate ? "Private" : repo.language}
              </span>
            </div>
            <p class="text-xs text-[#A1A1AA] leading-relaxed mb-3.5">${repo.desc}</p>
          </div>
          <div class="flex items-center justify-between text-[10.5px] font-mono text-[#71717A] pt-2.5 border-t border-white/[0.06]">
            <span class="inline-flex items-center gap-1.5 ${isPrivate ? "text-[#A1A1AA]" : "text-[#D8CBB3]"}">
              ${isPrivate
                ? `<i data-lucide="lock" class="w-3 h-3"></i><span>Restricted Access</span>`
                : `<i data-lucide="star" class="w-3 h-3"></i><span class="repo-star-count" data-repo="${repo.name}">Public Repo</span>`
              }
            </span>
            <span class="group-hover:text-white transition-colors">${isPrivate ? "Repository ↗" : "View Source ↗"}</span>
          </div>
        </a>
      `;
    }).join("");

    if (window.lucide) window.lucide.createIcons();

    try {
      const res = await fetch("https://api.github.com/users/Shubh-creations/repos?sort=updated&per_page=20");
      if (!res.ok) return;
      const repos = await res.json();
      if (Array.isArray(repos)) {
        repos.forEach(function (r) {
          const el = document.querySelector(`.repo-star-count[data-repo="${r.name}"]`);
          if (el && typeof r.stargazers_count === "number") {
            el.textContent = `${r.stargazers_count} ${r.stargazers_count === 1 ? "star" : "stars"}`;
          }
        });
      }
    } catch (e) {
      // Silent static fallback
    }
  }

  /* ==========================================================================
     2. Hero 3D Hardware Console Live Graphics Switcher
     ========================================================================== */
  function setupHeroDeviceSwitcher() {
    const container = document.getElementById("hero-device-screen");
    if (!container) return;

    const views = [
      {
        tab: "Suranyx",
        title: "Suranyx Financial OS",
        badge: "SHA-256 VERIFIED",
        metric: "100%",
        metricUnit: "invariant",
        metricLabel: "Multi-Tenant RLS Isolation",
        foot: "FastAPI · ReBIT AA · Audit Ledger",
        svg: `
          <svg class="w-full h-24" viewBox="0 0 320 90" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="hSx" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.34"/>
                <stop offset="100%" stop-color="#D8CBB3" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <line x1="0" y1="68" x2="320" y2="68" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
            <line x1="0" y1="36" x2="320" y2="36" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
            <path d="M0 74 C48 66, 70 46, 118 52 C166 58, 196 22, 244 26 C276 29, 298 16, 320 12 L320 90 L0 90 Z" fill="url(#hSx)"/>
            <path class="anim-spark-trace" d="M0 74 C48 66, 70 46, 118 52 C166 58, 196 22, 244 26 C276 29, 298 16, 320 12" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round"/>
            <circle class="anim-node-ping" cx="244" cy="26" r="7" fill="#D8CBB3" fill-opacity="0.22"/>
            <circle cx="244" cy="26" r="3" fill="#E9DFCC"/>
            <rect x="6" y="72" width="60" height="14" rx="3" fill="#050505" stroke="rgba(216,203,179,0.28)"/>
            <text x="12" y="82" fill="#D8CBB3" font-family="JetBrains Mono, monospace" font-size="7">TX-091 OK</text>
            <rect x="74" y="72" width="60" height="14" rx="3" fill="#050505" stroke="rgba(16,185,129,0.35)"/>
            <text x="80" y="82" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="7">TX-092 OK</text>
          </svg>
        `
      },
      {
        tab: "Vadhu-Var",
        title: "Vadhu-Var (VV) PWA",
        badge: "INITPLAN CACHED",
        metric: "<0.42",
        metricUnit: "ms",
        metricLabel: "PostgreSQL Query Planner",
        foot: "EN · मराठी · हिन्दी · Atomic RPCs",
        svg: `
          <svg class="w-full h-24" viewBox="0 0 320 90" fill="none" aria-hidden="true">
            <text x="0" y="18" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="8.5">NAIVE auth.uid() · 84.6 ms</text>
            <rect x="0" y="24" width="300" height="10" rx="5" fill="rgba(255,255,255,0.06)"/>
            <rect x="0" y="24" width="288" height="10" rx="5" fill="rgba(255,255,255,0.20)"/>
            <text x="0" y="54" fill="#E9DFCC" font-family="JetBrains Mono, monospace" font-size="8.5">INITPLAN (SELECT auth.uid()) · &lt;0.42 ms</text>
            <rect x="0" y="60" width="300" height="10" rx="5" fill="rgba(255,255,255,0.06)"/>
            <rect x="0" y="60" width="12" height="10" rx="5" fill="#D8CBB3"/>
            <text x="20" y="68.5" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="8">201× SPEEDUP</text>
            <text x="0" y="85" fill="#52525B" font-family="JetBrains Mono, monospace" font-size="7.5">Index Only Scan · 1 InitPlan eval across 50,000 rows</text>
          </svg>
        `
      },
      {
        tab: "CUAS",
        title: "CUAS Edge Defense",
        badge: "TENSORRT 92.4%",
        metric: "<100",
        metricUnit: "ms",
        metricLabel: "Threat-to-Action Loop",
        foot: "Jetson Orin · mmWave + YOLOv8",
        svg: `
          <svg class="w-full h-24" viewBox="0 0 320 90" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="hRad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.38"/>
                <stop offset="100%" stop-color="#D8CBB3" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <g transform="translate(52, 45)">
              <circle r="38" stroke="rgba(216,203,179,0.28)" stroke-width="0.9"/>
              <circle r="24" stroke="rgba(255,255,255,0.09)" stroke-dasharray="2 3"/>
              <circle r="11" stroke="rgba(255,255,255,0.09)"/>
              <line x1="-40" y1="0" x2="40" y2="0" stroke="rgba(255,255,255,0.08)"/>
              <line x1="0" y1="-40" x2="0" y2="40" stroke="rgba(255,255,255,0.08)"/>
              <g class="anim-radar-sweep">
                <path d="M0 0 L0 -38 A38 38 0 0 1 32 -20 Z" fill="url(#hRad)"/>
                <line x1="0" y1="0" x2="0" y2="-38" stroke="#D8CBB3" stroke-width="1.2"/>
              </g>
              <circle class="anim-node-ping" cx="18" cy="-16" r="5" fill="#D8CBB3" fill-opacity="0.25"/>
              <circle cx="18" cy="-16" r="2" fill="#E9DFCC"/>
            </g>
            <text x="116" y="24" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="8">TRACK ACQUISITION</text>
            <text x="116" y="42" fill="#F5F5F7" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">AZ 042.8° · EL 11.4°</text>
            <text x="116" y="58" fill="#D8CBB3" font-family="JetBrains Mono, monospace" font-size="8.5">RF + mmWave + EO/IR FUSED</text>
            <text x="116" y="74" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="8">● LOCK CONFIRMED · 11.8ms GPU</text>
          </svg>
        `
      }
    ];

    let currentIdx = 0;
    let paused = false;

    function render(idx) {
      const v = views[idx];
      container.innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold text-white">${v.title}</span>
            <span class="text-[9.5px] font-mono text-[#D8CBB3] px-2 py-0.5 rounded-full bg-[#D8CBB3]/[0.08] border border-[#D8CBB3]/25">${v.badge}</span>
          </div>

          <div class="p-3.5 rounded-xl bg-black border border-white/[0.07]">
            <div class="flex items-baseline justify-between mb-2">
              <div class="flex items-baseline gap-1">
                <span class="text-3xl font-extrabold font-mono text-white tracking-tight">${v.metric}</span>
                <span class="text-xs font-mono text-[#D8CBB3]">${v.metricUnit}</span>
              </div>
              <span class="text-[10px] font-mono text-[#71717A]">${v.metricLabel}</span>
            </div>
            ${v.svg}
          </div>

          <div class="text-[10px] font-mono text-[#71717A] flex items-center justify-between">
            <span class="truncate">${v.foot}</span>
          </div>

          <div class="pt-3 border-t border-white/[0.08] grid grid-cols-3 gap-1.5 text-[10.5px] font-mono">
            ${views.map(function (item, i) {
              return `
                <button data-console-idx="${i}" class="py-1.5 rounded-lg transition-all ${
                  i === idx
                    ? "bg-[#D8CBB3] text-black font-bold"
                    : "bg-white/[0.03] text-[#71717A] hover:text-white border border-white/[0.06]"
                }">${item.tab}</button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      container.querySelectorAll("[data-console-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          currentIdx = Number(btn.getAttribute("data-console-idx"));
          if (window.soundEngine) window.soundEngine.playClick(780, 0.02);
          render(currentIdx);
        });
      });
    }

    container.addEventListener("pointerenter", function () { paused = true; });
    container.addEventListener("pointerleave", function () { paused = false; });

    render(currentIdx);

    setInterval(function () {
      if (document.hidden || paused) return;
      currentIdx = (currentIdx + 1) % views.length;
      render(currentIdx);
    }, 6500);
  }

  /* ==========================================================================
     3. Architecture Spec Drawer
     ========================================================================== */
  function setupArchitectureDrawer() {
    const drawer = document.getElementById("architecture-drawer");
    const closeBtn = document.getElementById("close-spec-drawer");
    if (!drawer) return;

    function close() {
      drawer.classList.add("hidden");
      drawer.classList.remove("flex");
      document.body.style.overflow = "";
    }

    closeBtn && closeBtn.addEventListener("click", close);
    drawer.addEventListener("click", function (e) { if (e.target === drawer) close(); });

    window.openSpecDrawer = function (specId) {
      const config = window.SITE_CONFIG;
      if (!config || !config.architectureSpecs) return;
      const spec = config.architectureSpecs[specId];
      if (!spec) return;

      const content = document.getElementById("spec-drawer-content");
      if (!content) return;

      content.innerHTML = `
        <div class="space-y-6">
          <div class="pb-4 border-b border-white/[0.08]">
            <div class="flex items-center gap-2 mb-2">
              <span class="w-1.5 h-1.5 rounded-full bg-[#D8CBB3]"></span>
              <span class="text-[10.5px] font-mono text-[#D8CBB3] uppercase tracking-[0.12em]">${spec.badge}</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-bold text-white tracking-tight">${spec.title}</h3>
            <p class="text-xs sm:text-sm text-[#A1A1AA] mt-1">${spec.subtitle}</p>
          </div>

          <div>
            <div class="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#71717A] mb-2">Topology &amp; Data Flow</div>
            <pre class="spec-topology-diagram"><code>${escapeHtml(spec.topologyText)}</code></pre>
          </div>

          <div>
            <div class="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#71717A] mb-3">Core Invariants</div>
            <div class="space-y-2.5">
              ${spec.invariants.map(function (inv) {
                return `
                  <div class="p-4 rounded-xl bg-black border border-white/[0.07]">
                    <h5 class="text-sm font-semibold text-white mb-1">${inv.name}</h5>
                    <p class="text-xs text-[#A1A1AA] leading-relaxed">${inv.desc}</p>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#71717A] truncate">${spec.codeSnippetTitle}</span>
              <button id="drawer-copy-code-btn" class="text-[11px] font-mono text-[#D8CBB3] hover:underline shrink-0">Copy Code</button>
            </div>
            <pre class="p-4 rounded-xl bg-black border border-white/[0.08] text-xs font-mono text-[#A1A1AA] overflow-x-auto leading-relaxed"><code id="drawer-code-block">${escapeHtml(spec.codeSnippet)}</code></pre>
          </div>
        </div>
      `;

      content.querySelector("#drawer-copy-code-btn")?.addEventListener("click", function () {
        const block = document.getElementById("drawer-code-block");
        if (block) copyText(block.innerText, "Snippet copied to clipboard.");
      });

      drawer.classList.remove("hidden");
      drawer.classList.add("flex");
      document.body.style.overflow = "hidden";
      if (window.soundEngine) window.soundEngine.playOpen();
    };
  }

  /* ==========================================================================
     4. Command Palette (⌘K / Ctrl+K)
     ========================================================================== */
  function setupCommandPalette() {
    const modal = document.getElementById("cmd-modal");
    const input = document.getElementById("cmd-search-input");
    const listEl = document.getElementById("cmd-items-list");
    if (!modal || !input || !listEl) return;

    const commands = [
      { title: "Ventures & Production Systems", section: "Jump", shortcut: "G V", action: function () { scrollToSection("#ventures"); } },
      { title: "Active Builds & Tooling", section: "Jump", shortcut: "G B", action: function () { scrollToSection("#builds"); } },
      { title: "Interactive Systems Lab", section: "Jump", shortcut: "G L", action: function () { scrollToSection("#lab"); } },
      { title: "Founder Track Record & GitHub", section: "Jump", shortcut: "G E", action: function () { scrollToSection("#experience"); } },
      { title: "Direct Contact", section: "Jump", shortcut: "G C", action: function () { scrollToSection("#contact"); } },

      { title: "Launch Suranyx ↗", section: "Live", shortcut: "↵", action: function () { openExt("https://suranyx.com"); } },
      { title: "Explore Vadhu-Var (VV) ↗", section: "Live", shortcut: "↵", action: function () { openExt("https://vadhu-var.vercel.app"); } },
      { title: "Visit Rodimus Tech ↗", section: "Live", shortcut: "↵", action: function () { openExt("https://rodimus-tech.com"); } },
      { title: "GitHub (@Shubh-creations) ↗", section: "Links", shortcut: "G G", action: function () { openExt("https://github.com/Shubh-creations"); } },
      { title: "LinkedIn Profile ↗", section: "Links", shortcut: "↵", action: function () { openExt("https://www.linkedin.com/in/shubhampawar-in/"); } },
      { title: "X (@builtfor101) ↗", section: "Links", shortcut: "↵", action: function () { openExt("https://x.com/builtfor101"); } },

      { title: "Spec: Suranyx (RLS & SHA-256)", section: "Arch", shortcut: "SPEC", action: function () { close(); window.openSpecDrawer("suranyx"); } },
      { title: "Spec: Vadhu-Var (Atomic RPCs)", section: "Arch", shortcut: "SPEC", action: function () { close(); window.openSpecDrawer("vadhu-var"); } },
      { title: "Spec: CUAS (Jetson TensorRT)", section: "Arch", shortcut: "SPEC", action: function () { close(); window.openSpecDrawer("cuas"); } },
      { title: "Spec: AI-Shorts-Factory", section: "Arch", shortcut: "SPEC", action: function () { close(); window.openSpecDrawer("ai-shorts-factory"); } },
      { title: "Spec: Sarva Flow (DAG Engine)", section: "Arch", shortcut: "SPEC", action: function () { close(); window.openSpecDrawer("sarva-flow"); } },
      { title: "Spec: Rodimus Tech (Spatial AI)", section: "Arch", shortcut: "SPEC", action: function () { close(); window.openSpecDrawer("rodimus"); } },

      { title: "Copy Email: pawarshubham.0610@gmail.com", section: "Action", shortcut: "COPY", action: function () { copyText("pawarshubham.0610@gmail.com", "Email copied."); } },
      { title: "Copy Phone: +918262985095", section: "Action", shortcut: "COPY", action: function () { copyText("+918262985095", "Phone copied."); } },
      { title: "Open Executive Founder Dossier", section: "Action", shortcut: "D", action: function () { close(); if (window.openDeckModal) window.openDeckModal(); } },
      { title: "Toggle Tactile Audio SFX", section: "Pref", shortcut: "SFX", action: function () { toggleSoundUI(); } }
    ];

    let selectedIdx = 0;
    let filtered = commands.slice();

    function open() {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      input.value = "";
      filtered = commands.slice();
      selectedIdx = 0;
      render();
      document.body.style.overflow = "hidden";
      setTimeout(function () { input.focus(); }, 30);
      if (window.soundEngine) window.soundEngine.playOpen();
    }

    function close() {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    }

    function render() {
      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="p-6 text-center text-xs font-mono text-[#71717A]">No commands match. Press Esc.</div>`;
        return;
      }
      listEl.innerHTML = filtered.map(function (c, i) {
        const active = i === selectedIdx;
        return `
          <div data-cmd-idx="${i}" class="cmd-item ${active ? "is-selected" : ""} px-3.5 py-2.5 flex items-center justify-between cursor-pointer rounded-lg text-xs font-mono text-[#A1A1AA]">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-1.5 h-1.5 rounded-full shrink-0 ${active ? "bg-[#D8CBB3]" : "bg-white/10"}"></span>
              <span class="truncate text-white font-medium">${c.title}</span>
              <span class="text-[10px] text-[#52525B] hidden sm:inline shrink-0">${c.section}</span>
            </div>
            <span class="kbd-badge shrink-0 ml-2">${c.shortcut}</span>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll(".cmd-item").forEach(function (row) {
        row.addEventListener("click", function () {
          const i = Number(row.getAttribute("data-cmd-idx"));
          const cmd = filtered[i];
          close();
          if (cmd) cmd.action();
        });
      });
    }

    input.addEventListener("input", function () {
      const q = input.value.toLowerCase().trim();
      filtered = q
        ? commands.filter(function (c) {
            return c.title.toLowerCase().includes(q) || c.section.toLowerCase().includes(q);
          })
        : commands.slice();
      selectedIdx = 0;
      render();
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % Math.max(1, filtered.length);
        render();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + filtered.length) % Math.max(1, filtered.length);
        render();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = filtered[selectedIdx];
        close();
        if (cmd) cmd.action();
      } else if (e.key === "Escape") {
        close();
      }
    });

    document.querySelectorAll("[data-open-cmd]").forEach(function (btn) {
      btn.addEventListener("click", open);
    });
    document.getElementById("close-cmd-modal")?.addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });

    window.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.classList.contains("hidden")) open(); else close();
      }
    });
  }

  /* ==========================================================================
     5. Keyboard / Vim Navigation & Modal Esc Handling
     ========================================================================== */
  function setupVimNavigation() {
    let lastKey = "";
    let timer = null;

    window.addEventListener("keydown", function (e) {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }

      if (e.key === "Escape") {
        ["cmd-modal", "architecture-drawer", "deck-modal", "contact-modal"].forEach(function (id) {
          const el = document.getElementById(id);
          if (el) { el.classList.add("hidden"); el.classList.remove("flex"); }
        });
        document.body.style.overflow = "";
        return;
      }

      // Slide navigation when Dossier modal is open
      const deckModal = document.getElementById("deck-modal");
      if (deckModal && !deckModal.classList.contains("hidden")) {
        if (e.key === "ArrowRight") document.getElementById("next-slide-btn")?.click();
        if (e.key === "ArrowLeft") document.getElementById("prev-slide-btn")?.click();
        return;
      }

      const key = e.key.toLowerCase();
      if (key === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (window.openDeckModal) window.openDeckModal();
        return;
      }

      if (lastKey === "g") {
        if (key === "v") scrollToSection("#ventures");
        else if (key === "b") scrollToSection("#builds");
        else if (key === "l") scrollToSection("#lab");
        else if (key === "e") scrollToSection("#experience");
        else if (key === "c") scrollToSection("#contact");
        else if (key === "t") scrollToSection("#top");
        else if (key === "g") openExt("https://github.com/Shubh-creations");
        lastKey = "";
        clearTimeout(timer);
        return;
      }

      if (key === "g") {
        lastKey = "g";
        timer = setTimeout(function () { lastKey = ""; }, 900);
      }
    });
  }

  /* ==========================================================================
     6. Executive Dossier Modal
     ========================================================================== */
  function setupDossierModal() {
    const modal = document.getElementById("deck-modal");
    const config = window.SITE_CONFIG;
    if (!modal || !config || !config.founderDossier) return;

    let idx = 0;
    const slides = config.founderDossier;

    function render() {
      const s = slides[idx];
      const content = document.getElementById("deck-slide-content");
      const ind = document.getElementById("slide-indicator");
      const bar = document.getElementById("slide-progress-bar");
      if (ind) ind.textContent = `0${idx + 1} / 0${slides.length}`;
      if (bar) bar.style.width = `${((idx + 1) / slides.length) * 100}%`;
      if (content) {
        content.innerHTML = `
          <div class="space-y-5">
            <div class="pb-4 border-b border-white/[0.08]">
              <div class="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#D8CBB3] font-semibold">${s.keyMetric}</div>
              <h3 class="text-2xl font-bold text-white tracking-tight mt-1">${s.title}</h3>
              <p class="text-xs text-[#A1A1AA] mt-0.5">${s.subtitle}</p>
            </div>
            <p class="text-sm text-[#F5F5F7] leading-relaxed">${s.content}</p>
            <div class="p-4 rounded-xl bg-black border border-white/[0.08] space-y-2.5">
              <div class="text-[10px] font-mono uppercase tracking-[0.12em] text-[#71717A]">Key Invariants</div>
              <ul class="space-y-2 text-xs text-[#A1A1AA]">
                ${s.bullets.map(function (b) {
                  return `<li class="flex items-start gap-2.5"><span class="text-[#D8CBB3] shrink-0">→</span><span>${b}</span></li>`;
                }).join("")}
              </ul>
            </div>
          </div>
        `;
      }
    }

    window.openDeckModal = function () {
      idx = 0;
      render();
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
      if (window.soundEngine) window.soundEngine.playOpen();
    };
    window.closeDeckModal = function () {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    };

    document.querySelectorAll("[data-open-deck]").forEach(function (b) {
      b.addEventListener("click", window.openDeckModal);
    });
    document.getElementById("close-deck-modal")?.addEventListener("click", window.closeDeckModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) window.closeDeckModal(); });
    document.getElementById("prev-slide-btn")?.addEventListener("click", function () {
      idx = (idx - 1 + slides.length) % slides.length;
      render();
      if (window.soundEngine) window.soundEngine.playClick(620, 0.02);
    });
    document.getElementById("next-slide-btn")?.addEventListener("click", function () {
      idx = (idx + 1) % slides.length;
      render();
      if (window.soundEngine) window.soundEngine.playClick(820, 0.02);
    });
  }

  /* ==========================================================================
     7. Contact Modal, Copy, Audio Toggle & Live Clock
     ========================================================================== */
  function setupContactModal() {
    const modal = document.getElementById("contact-modal");
    if (!modal) return;
    window.openContactModal = function () {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
      if (window.soundEngine) window.soundEngine.playOpen();
    };
    window.closeContactModal = function () {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    };
    document.querySelectorAll("[data-open-contact]").forEach(function (b) {
      b.addEventListener("click", window.openContactModal);
    });
    document.getElementById("close-contact-modal")?.addEventListener("click", window.closeContactModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) window.closeContactModal(); });
  }

  function setupCopyButtons() {
    document.querySelectorAll("[data-copy-email]").forEach(function (b) {
      b.addEventListener("click", function () {
        copyText("pawarshubham.0610@gmail.com", "Copied: pawarshubham.0610@gmail.com");
      });
    });
    document.querySelectorAll("[data-copy-phone]").forEach(function (b) {
      b.addEventListener("click", function () {
        copyText("+918262985095", "Copied: +918262985095");
      });
    });
  }

  function updateSoundUI() {
    const label = document.getElementById("sound-label");
    const icon = document.getElementById("sound-icon");
    if (!window.soundEngine || !label) return;
    const on = !window.soundEngine.isMuted();
    label.textContent = on ? "SFX On" : "SFX Off";
    if (icon) icon.setAttribute("data-lucide", on ? "volume-2" : "volume-x");
    if (window.lucide) window.lucide.createIcons();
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
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        el.textContent = `${formatted} IST`;
      } catch (e) {
        el.textContent = "IST";
      }
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ==========================================================================
     8. Scroll Progress, Navbar Glass State, Scroll-Spy & Reveal Choreography
     ========================================================================== */
  function setupScrollEffects() {
    const bar = document.getElementById("scroll-progress");
    const nav = document.getElementById("site-nav");
    const links = Array.from(document.querySelectorAll("[data-nav-link]"));
    const sectionIds = ["ventures", "builds", "lab", "experience"];

    let ticking = false;
    function update() {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, y / max).toFixed(4)})`;
      if (nav) nav.classList.toggle("is-scrolled", y > 24);

      let current = "";
      for (let i = 0; i < sectionIds.length; i++) {
        const sec = document.getElementById(sectionIds[i]);
        if (sec && sec.getBoundingClientRect().top <= 160) {
          current = sectionIds[i];
        }
      }
      links.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("data-nav-link") === current);
      });
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function setupRevealObserver() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll("[data-count-target]").forEach(animateCounter);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    items.forEach(function (el) { observer.observe(el); });
  }

  function animateCounter(el) {
    if (el._counted) return;
    el._counted = true;
    const target = Number(el.getAttribute("data-count-target") || 0);
    const suffix = el.getAttribute("data-count-suffix") || "";
    const duration = 680;
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ==========================================================================
     9. Utilities
     ========================================================================== */
  function scrollToSection(sel) {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function openExt(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (s) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s];
    });
  }

  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(msg);
        if (window.soundEngine) window.soundEngine.playSuccess();
      }).catch(function () {
        showToast(msg);
      });
    } else {
      showToast(msg);
    }
  }

  let toastHideTimer = null;
  let toastRemoveTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast-notification");
    const msgEl = document.getElementById("toast-message");
    if (!toast || !msgEl) return;

    clearTimeout(toastHideTimer);
    clearTimeout(toastRemoveTimer);

    msgEl.textContent = message;
    toast.classList.remove("hidden");
    requestAnimationFrame(function () {
      toast.classList.add("show");
    });

    toastHideTimer = setTimeout(function () {
      toast.classList.remove("show");
      toastRemoveTimer = setTimeout(function () {
        toast.classList.add("hidden");
      }, 280);
    }, 2400);
  }

  function setupConsoleSignature() {
    try {
      console.log(
        "%c SHUBHAM PAWAR // 4x AI FOUNDER & SYSTEMS ARCHITECT ",
        "background:#000;color:#D8CBB3;font-family:monospace;font-size:11px;padding:6px 10px;border:1px solid #D8CBB3;"
      );
      console.log("Press Cmd/Ctrl+K for quick jump · Suranyx / Vadhu-Var / Rodimus Tech");
    } catch (e) {}
  }

  window.showToast = showToast;
  window.copyText = copyText;
})();
