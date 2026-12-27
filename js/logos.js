/**
 * js/logos.js — Zero-Dependency Inline Icon Library, Brand Marks & Bespoke Venture Artwork
 * Self-contained crisp inline SVG icon & brand mark library.
 */

const ICONS = {
  command: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>`,
  mail: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  arrowUpRight: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`,
  copy: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  terminal: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>`,
  folderGit: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><circle cx="12" cy="13" r="2"/><path d="M14 13h3"/><path d="M7 13h3"/></svg>`,
  lock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  star: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  phone: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  volumeOff: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`,
  volumeOn: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  x: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  search: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  presentation: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg>`,
  chevronLeft: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
  chevronRight: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
  check: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  refresh: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>`,
  github: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
  linkedin: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
  xSocial: `<svg class="icon icon-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
};

const LOGOS = {
  suranyx: `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <path d="M9 19.5L13.8 14.7L17.4 18.2L23 11.5" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="23" cy="11.5" r="2.2" fill="#E9DFCC"/>
    <path d="M9 23H23" stroke="#D8CBB3" stroke-opacity="0.28" stroke-width="1" stroke-linecap="round"/>
  </svg>`,
  vadhuVar: `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <circle cx="13.2" cy="16" r="5.2" stroke="#D8CBB3" stroke-width="1.75"/>
    <circle cx="18.8" cy="16" r="5.2" stroke="#E9DFCC" stroke-opacity="0.72" stroke-width="1.75"/>
  </svg>`,
  cuas: `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <circle cx="16" cy="16" r="7.5" stroke="#D8CBB3" stroke-opacity="0.45" stroke-width="1.2"/>
    <circle cx="16" cy="16" r="3.4" stroke="#D8CBB3" stroke-width="1.4"/>
    <path d="M16 6V10M16 22V26M6 16H10M22 16H26" stroke="#D8CBB3" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="20.5" cy="11.5" r="1.6" fill="#E9DFCC"/>
  </svg>`,
  "ai-shorts-factory": `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <rect x="8.5" y="9" width="15" height="14" rx="2.5" stroke="#D8CBB3" stroke-opacity="0.55" stroke-width="1.4"/>
    <path d="M14 13.2L19.5 16L14 18.8V13.2Z" fill="#D8CBB3"/>
  </svg>`,
  "sarva-flow": `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <circle cx="9.5" cy="16" r="2.2" fill="#D8CBB3"/>
    <circle cx="22.5" cy="10.5" r="2.2" stroke="#D8CBB3" stroke-width="1.5"/>
    <circle cx="22.5" cy="21.5" r="2.2" stroke="#D8CBB3" stroke-width="1.5"/>
    <path d="M11.6 15L20.4 11.4M11.6 17L20.4 20.6" stroke="#D8CBB3" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,
  rodimus: `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <path d="M16 7.8L23.2 12V20L16 24.2L8.8 20V12L16 7.8Z" stroke="#D8CBB3" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M16 16L23.2 12M16 16L8.8 12M16 16V24.2" stroke="#D8CBB3" stroke-opacity="0.45" stroke-width="1.2"/>
    <circle cx="16" cy="16" r="2" fill="#E9DFCC"/>
  </svg>`,
  supercare: `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <path d="M16 10V22M10 16H22" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  postman: `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.32" stroke-width="1.2"/>
    <path d="M16 8L23.5 12.6L16 17.2L8.5 12.6L16 8Z" fill="#D8CBB3"/>
    <path d="M8.5 12.6V19.4L16 24V17.2L8.5 12.6Z" fill="#D8CBB3" fill-opacity="0.58"/>
    <path d="M23.5 12.6V19.4L16 24V17.2L23.5 12.6Z" fill="#D8CBB3" fill-opacity="0.35"/>
  </svg>`,
  dypatil: `<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.32" stroke-width="1.2"/>
    <path d="M16 9L7.5 13.5L16 18L24.5 13.5L16 9Z" stroke="#D8CBB3" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M11.2 15.8V20.5C11.2 22.1 13.3 23.2 16 23.2C18.7 23.2 20.8 22.1 20.8 20.5V15.8" stroke="#D8CBB3" stroke-width="1.5"/>
  </svg>`
};

const VENTURE_GRAPHICS = {
  suranyx: `
    <div class="stage stage-lg">
      <div class="stage-row">
        <span class="stage-label">RUNWAY &amp; AUDIT LEDGER</span>
        <span class="stage-status-ok"><span class="dot-live-sm"></span>CHAIN OK</span>
      </div>
      <svg class="stage-svg stage-svg-md" viewBox="0 0 420 96" fill="none" aria-hidden="true">
        <defs><linearGradient id="sxArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.30"/><stop offset="100%" stop-color="#D8CBB3" stop-opacity="0"/></linearGradient></defs>
        <path d="M0 72H420M0 40H420" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
        <path d="M0 76C55 70,82 54,130 58C178 62,205 32,260 35C315 38,355 18,420 14V96H0Z" fill="url(#sxArea)"/>
        <path class="anim-spark-trace" d="M0 76C55 70,82 54,130 58C178 62,205 32,260 35C315 38,355 18,420 14" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round"/>
        <circle class="anim-node-ping" cx="260" cy="35" r="7" fill="#D8CBB3" fill-opacity="0.20"/>
        <circle cx="260" cy="35" r="3" fill="#E9DFCC"/>
        <line x1="260" y1="35" x2="260" y2="90" stroke="#D8CBB3" stroke-opacity="0.3" stroke-dasharray="2 3"/>
        <rect x="270" y="14" width="96" height="20" rx="5" fill="#050505" stroke="rgba(216,203,179,0.38)"/>
        <text x="279" y="27" fill="#E9DFCC" font-family="JetBrains Mono,ui-monospace,monospace" font-size="9">RLS ISOLATED</text>
      </svg>
      <div class="ledger-mini-grid">
        <div class="ledger-mini-cell"><span>TX-091</span><span class="txt-sand">a4f9…</span></div>
        <div class="ledger-mini-cell"><span>TX-092</span><span class="txt-sand">7c2e…</span></div>
        <div class="ledger-mini-cell ledger-mini-cell-ok"><span class="txt-sand-hi">TX-093</span><span class="txt-ok">✓ SHA</span></div>
      </div>
    </div>`,
  "vadhu-var": `
    <div class="stage stage-lg">
      <div class="stage-row">
        <span class="stage-label">INITPLAN B-TREE</span>
        <span class="txt-sand">&lt;0.42 ms</span>
      </div>
      <svg class="stage-svg stage-svg-md" viewBox="0 0 320 96" fill="none" aria-hidden="true">
        <path d="M160 22L80 54" stroke="rgba(255,255,255,0.14)"/>
        <path d="M160 22L240 54" stroke="#D8CBB3" stroke-opacity="0.75" stroke-width="1.4" class="anim-dash-flow"/>
        <path d="M240 54L196 82" stroke="rgba(255,255,255,0.12)"/>
        <path d="M240 54L284 82" stroke="#D8CBB3" stroke-opacity="0.88" stroke-width="1.5" class="anim-dash-flow-fast"/>
        <rect x="108" y="6" width="104" height="22" rx="6" fill="#0B0B0B" stroke="rgba(216,203,179,0.52)"/>
        <text x="160" y="20" text-anchor="middle" fill="#E9DFCC" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8.5">SELECT auth.uid()</text>
        <rect x="44" y="46" width="72" height="18" rx="5" fill="#050505" stroke="rgba(255,255,255,0.12)"/>
        <text x="80" y="58" text-anchor="middle" fill="#8E8E98" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8">skip 49k</text>
        <rect x="200" y="46" width="80" height="18" rx="5" fill="#050505" stroke="rgba(216,203,179,0.42)"/>
        <text x="240" y="58" text-anchor="middle" fill="#D8CBB3" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8">idx_profiles</text>
        <circle cx="196" cy="84" r="4" fill="#18181B" stroke="rgba(255,255,255,0.22)"/>
        <circle class="anim-node-ping" cx="284" cy="84" r="7" fill="#34D399" fill-opacity="0.22"/>
        <circle cx="284" cy="84" r="3.5" fill="#34D399"/>
      </svg>
      <div class="stage-row">
        <div class="pill-row">
          <span class="lang-pill lang-pill-active">EN</span>
          <span class="lang-pill">मराठी</span>
          <span class="lang-pill">हिन्दी</span>
        </div>
        <span class="stage-label">ACID RPC</span>
      </div>
    </div>`,
  cuas: `
    <div class="stage stage-radar">
      <svg class="radar-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <defs><linearGradient id="radarCone" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.34"/><stop offset="100%" stop-color="#D8CBB3" stop-opacity="0"/></linearGradient></defs>
        <circle cx="60" cy="60" r="50" stroke="rgba(216,203,179,0.26)" stroke-width="0.9"/>
        <circle cx="60" cy="60" r="34" stroke="rgba(255,255,255,0.12)" stroke-width="0.8" stroke-dasharray="2 3"/>
        <circle cx="60" cy="60" r="18" stroke="rgba(255,255,255,0.1)" stroke-width="0.8"/>
        <path d="M60 6V114M6 60H114" stroke="rgba(255,255,255,0.08)" stroke-width="0.8"/>
        <g class="anim-radar-sweep">
          <path d="M60 60L60 10A50 50 0 0 1 102 33Z" fill="url(#radarCone)"/>
          <line x1="60" y1="60" x2="60" y2="10" stroke="#D8CBB3" stroke-width="1.2"/>
        </g>
        <circle class="anim-node-ping" cx="84" cy="38" r="6" fill="#D8CBB3" fill-opacity="0.24"/>
        <circle cx="84" cy="38" r="2.2" fill="#E9DFCC"/>
        <rect x="78" y="32" width="12" height="12" stroke="#D8CBB3" stroke-opacity="0.7" stroke-width="0.8"/>
        <circle cx="60" cy="60" r="2" fill="#D8CBB3"/>
      </svg>
      <div class="radar-meta">
        <div><span class="stage-label">MAP@0.5</span><div class="radar-val">92.4%</div></div>
        <div><span class="stage-label">LOOP</span><div class="radar-val txt-sand">&lt;100 ms</div></div>
        <div class="stage-label">AZ 042° · RF+EO/IR</div>
      </div>
    </div>`,
  supercare: `
    <div class="stage stage-sm">
      <div class="stage-row">
        <span class="stage-label">LOCAL-FIRST ENCLAVE</span>
        <span class="stage-status-ok"><span class="dot-live-sm"></span>ON-DEVICE</span>
      </div>
      <svg class="stage-svg stage-svg-sm" viewBox="0 0 260 72" fill="none" aria-hidden="true">
        <path d="M0 36H260" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
        <path class="anim-spark-trace" d="M6 38H52L64 38L74 18L88 54L100 28L110 38H156L168 38L178 22L190 50L202 32L210 38H254" stroke="#D8CBB3" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="anim-node-ping" cx="178" cy="22" r="6" fill="#34D399" fill-opacity="0.2"/>
        <circle cx="178" cy="22" r="2.6" fill="#34D399"/>
        <rect x="8" y="52" width="84" height="15" rx="4" fill="#050505" stroke="rgba(216,203,179,0.32)"/>
        <text x="16" y="62.5" fill="#E9DFCC" font-family="JetBrains Mono,ui-monospace,monospace" font-size="7.5">ZERO CLOUD</text>
      </svg>
      <div class="stage-row stage-label"><span>ZOD + SW PWA</span><span class="txt-sand">NO SUBSCRIPTION</span></div>
    </div>`,
  "ai-shorts-factory": `
    <div class="stage stage-sm">
      <div class="stage-row">
        <span class="stage-label">NVENC PIPELINE</span>
        <span class="txt-sand">5x RT</span>
      </div>
      <svg class="stage-svg stage-svg-sm" viewBox="0 0 260 72" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="252" height="16" rx="4" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)"/>
        ${Array.from({ length: 28 }, (_, i) => {
          const h = 4 + ((i * 7 + 3) % 10);
          return `<rect class="anim-eq" style="animation-delay:${(i * 0.08).toFixed(2)}s" x="${10 + i * 8.6}" y="${14 - h / 2}" width="3" height="${h}" rx="1.5" fill="#D8CBB3" fill-opacity="${i % 3 === 0 ? "0.88" : "0.4"}"/>`;
        }).join("")}
        <rect x="4" y="28" width="76" height="14" rx="3" fill="rgba(216,203,179,0.16)" stroke="rgba(216,203,179,0.34)"/>
        <rect x="86" y="28" width="92" height="14" rx="3" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
        <rect x="184" y="28" width="72" height="14" rx="3" fill="rgba(216,203,179,0.11)" stroke="rgba(216,203,179,0.24)"/>
        <rect x="4" y="48" width="252" height="14" rx="3" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)"/>
        <rect x="4" y="48" width="188" height="14" rx="3" fill="rgba(216,203,179,0.24)"/>
        <g class="anim-playhead"><line x1="20" y1="0" x2="20" y2="70" stroke="#E9DFCC" stroke-width="1.3"/><polygon points="16,0 24,0 20,6" fill="#E9DFCC"/></g>
      </svg>
      <div class="stage-row stage-label"><span>00:00.0</span><span class="txt-sand">WHISPER → H.264</span><span>00:58.4</span></div>
    </div>`,
  "sarva-flow": `
    <div class="stage stage-sm">
      <div class="stage-row">
        <span class="stage-label">DAG ORCHESTRATOR</span>
        <span class="txt-sand">IDEMPOTENT</span>
      </div>
      <svg class="stage-svg stage-svg-sm" viewBox="0 0 260 72" fill="none" aria-hidden="true">
        <path class="anim-dash-flow" d="M38 36C70 36,72 16,108 16" stroke="#D8CBB3" stroke-opacity="0.7" stroke-width="1.3"/>
        <path class="anim-dash-flow" d="M38 36C70 36,72 56,108 56" stroke="#D8CBB3" stroke-opacity="0.48" stroke-width="1.2"/>
        <path class="anim-dash-flow-fast" d="M148 16C180 16,182 36,214 36" stroke="#E9DFCC" stroke-opacity="0.85" stroke-width="1.4"/>
        <path class="anim-dash-flow" d="M148 56C180 56,182 36,214 36" stroke="rgba(255,255,255,0.3)" stroke-width="1.2"/>
        <rect x="8" y="24" width="32" height="24" rx="6" fill="#0B0B0B" stroke="rgba(216,203,179,0.55)"/>
        <circle cx="24" cy="36" r="3" fill="#E9DFCC"/>
        <rect x="108" y="5" width="42" height="22" rx="6" fill="#0B0B0B" stroke="rgba(216,203,179,0.45)"/>
        <text x="129" y="19" text-anchor="middle" fill="#D8CBB3" font-family="JetBrains Mono,ui-monospace,monospace" font-size="7.5">STEP A</text>
        <rect x="108" y="45" width="42" height="22" rx="6" fill="#0B0B0B" stroke="rgba(255,255,255,0.2)"/>
        <text x="129" y="59" text-anchor="middle" fill="#A8A8B2" font-family="JetBrains Mono,ui-monospace,monospace" font-size="7.5">STEP B</text>
        <rect x="214" y="24" width="38" height="24" rx="6" fill="rgba(216,203,179,0.14)" stroke="#D8CBB3"/>
        <text x="233" y="39" text-anchor="middle" fill="#E9DFCC" font-family="JetBrains Mono,ui-monospace,monospace" font-size="7.5">SYNC</text>
      </svg>
      <div class="stage-row stage-label"><span>KAHN SORT</span><span class="txt-sand">REDIS LEASE · 60s</span></div>
    </div>`,
  rodimus: `
    <div class="stage stage-wide">
      <div class="stage-row">
        <span class="stage-label">SPATIAL OCCUPANCY GRID · 2CM VOXEL</span>
        <span class="txt-sand">SUB-50MS</span>
      </div>
      <svg class="stage-svg stage-svg-lg" viewBox="0 0 540 130" fill="none" aria-hidden="true">
        <defs><linearGradient id="lidarFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.06"/><stop offset="50%" stop-color="#D8CBB3" stop-opacity="0.5"/><stop offset="100%" stop-color="#D8CBB3" stop-opacity="0.06"/></linearGradient></defs>
        <path d="M20 108L150 64L270 78L390 52L520 96M40 94L160 52L270 64L385 40L500 84M70 80L175 40L270 50L375 28L470 70" stroke="url(#lidarFade)" stroke-width="1"/>
        <path d="M105 118L270 28L435 118M165 120L270 28L375 120M225 122L270 28L315 122" stroke="rgba(255,255,255,0.07)" stroke-width="0.9"/>
        <g class="anim-float">
          <polygon points="270,24 316,44 270,64 224,44" fill="rgba(216,203,179,0.1)" stroke="#D8CBB3" stroke-width="1.2"/>
          <polygon points="224,44 270,64 270,96 224,76" fill="rgba(216,203,179,0.045)" stroke="#D8CBB3" stroke-opacity="0.68" stroke-width="1.1"/>
          <polygon points="316,44 270,64 270,96 316,76" fill="rgba(0,0,0,0.5)" stroke="#D8CBB3" stroke-opacity="0.68" stroke-width="1.1"/>
          <circle cx="270" cy="44" r="3" fill="#E9DFCC"/>
          <line x1="316" y1="44" x2="364" y2="30" stroke="#D8CBB3" stroke-opacity="0.58" stroke-dasharray="2 3"/>
          <rect x="364" y="18" width="112" height="24" rx="5" fill="#050505" stroke="rgba(216,203,179,0.45)"/>
          <text x="374" y="33" fill="#E9DFCC" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8.5">REALITY LAYER</text>
        </g>
        <circle cx="148" cy="64" r="1.8" fill="#D8CBB3" fill-opacity="0.72"/>
        <circle cx="192" cy="76" r="1.5" fill="#D8CBB3" fill-opacity="0.48"/>
        <circle cx="348" cy="78" r="1.8" fill="#D8CBB3" fill-opacity="0.62"/>
        <circle cx="390" cy="52" r="2" fill="#E9DFCC" fill-opacity="0.85"/>
        <circle cx="422" cy="88" r="1.5" fill="#D8CBB3" fill-opacity="0.44"/>
      </svg>
      <div class="stage-row stage-label"><span>LIDAR · ToF · STEREO</span><span class="txt-sand">ROS2 / C++</span></div>
    </div>`
};

const CONSOLE_SVGS = {
  suranyx: `<svg class="console-svg" viewBox="0 0 320 90" fill="none" aria-hidden="true">
    <defs><linearGradient id="hSx" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.34"/><stop offset="100%" stop-color="#D8CBB3" stop-opacity="0"/></linearGradient></defs>
    <path d="M0 68H320M0 36H320" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 4"/>
    <path d="M0 74C48 66,70 46,118 52C166 58,196 22,244 26C276 29,298 16,320 12V90H0Z" fill="url(#hSx)"/>
    <path class="anim-spark-trace" d="M0 74C48 66,70 46,118 52C166 58,196 22,244 26C276 29,298 16,320 12" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round"/>
    <circle class="anim-node-ping" cx="244" cy="26" r="7" fill="#D8CBB3" fill-opacity="0.24"/>
    <circle cx="244" cy="26" r="3" fill="#E9DFCC"/>
    <rect x="6" y="72" width="60" height="14" rx="3" fill="#050505" stroke="rgba(216,203,179,0.32)"/>
    <text x="12" y="82" fill="#D8CBB3" font-family="JetBrains Mono,ui-monospace,monospace" font-size="7">TX-091 OK</text>
    <rect x="74" y="72" width="60" height="14" rx="3" fill="#050505" stroke="rgba(52,211,153,0.4)"/>
    <text x="80" y="82" fill="#34D399" font-family="JetBrains Mono,ui-monospace,monospace" font-size="7">TX-092 OK</text>
  </svg>`,
  "vadhu-var": `<svg class="console-svg" viewBox="0 0 320 90" fill="none" aria-hidden="true">
    <text x="0" y="18" fill="#8E8E98" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8.5">NAIVE auth.uid() · 84.6 ms</text>
    <rect x="0" y="24" width="300" height="10" rx="5" fill="rgba(255,255,255,0.07)"/>
    <rect x="0" y="24" width="288" height="10" rx="5" fill="rgba(255,255,255,0.22)"/>
    <text x="0" y="54" fill="#E9DFCC" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8.5">INITPLAN (SELECT auth.uid()) · &lt;0.42 ms</text>
    <rect x="0" y="60" width="300" height="10" rx="5" fill="rgba(255,255,255,0.07)"/>
    <rect x="0" y="60" width="12" height="10" rx="5" fill="#D8CBB3"/>
    <text x="20" y="68.5" fill="#34D399" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8">201× SPEEDUP</text>
    <text x="0" y="85" fill="#8E8E98" font-family="JetBrains Mono,ui-monospace,monospace" font-size="7.5">Index Only Scan · 1 InitPlan eval across 50,000 rows</text>
  </svg>`,
  cuas: `<svg class="console-svg" viewBox="0 0 320 90" fill="none" aria-hidden="true">
    <defs><linearGradient id="hRad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.38"/><stop offset="100%" stop-color="#D8CBB3" stop-opacity="0"/></linearGradient></defs>
    <g transform="translate(52,45)">
      <circle r="38" stroke="rgba(216,203,179,0.28)" stroke-width="0.9"/>
      <circle r="24" stroke="rgba(255,255,255,0.1)" stroke-dasharray="2 3"/>
      <circle r="11" stroke="rgba(255,255,255,0.1)"/>
      <path d="M-40 0H40M0 -40V40" stroke="rgba(255,255,255,0.08)"/>
      <g class="anim-radar-sweep"><path d="M0 0L0 -38A38 38 0 0 1 32 -20Z" fill="url(#hRad)"/><line x1="0" y1="0" x2="0" y2="-38" stroke="#D8CBB3" stroke-width="1.2"/></g>
      <circle class="anim-node-ping" cx="18" cy="-16" r="5" fill="#D8CBB3" fill-opacity="0.25"/>
      <circle cx="18" cy="-16" r="2" fill="#E9DFCC"/>
    </g>
    <text x="116" y="24" fill="#8E8E98" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8">TRACK ACQUISITION</text>
    <text x="116" y="42" fill="#F5F5F7" font-family="JetBrains Mono,ui-monospace,monospace" font-size="11" font-weight="700">AZ 042.8° · EL 11.4°</text>
    <text x="116" y="58" fill="#D8CBB3" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8.5">RF + mmWave + EO/IR FUSED</text>
    <text x="116" y="74" fill="#34D399" font-family="JetBrains Mono,ui-monospace,monospace" font-size="8">● LOCK CONFIRMED · 11.8ms GPU</text>
  </svg>`
};

function getVentureLogo(id) {
  if (id === "vadhu-var") return LOGOS.vadhuVar;
  return LOGOS[id] || `<span class="dot-sand"></span>`;
}

function getIcon(name) {
  return ICONS[name] || "";
}

if (typeof window !== "undefined") {
  window.ICONS = ICONS;
  window.PORTFOLIO_LOGOS = LOGOS;
  window.VENTURE_GRAPHICS = VENTURE_GRAPHICS;
  window.CONSOLE_SVGS = CONSOLE_SVGS;
  window.getVentureLogo = getVentureLogo;
  window.getIcon = getIcon;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { ICONS, LOGOS, VENTURE_GRAPHICS, CONSOLE_SVGS, getVentureLogo, getIcon };
}
