/**
 * js/logos.js — Precision Vector Logo System & Bespoke Venture Micro-Graphics
 * Palette: Pure Matte Black (#000000) + Warm Sand (#D8CBB3)
 */

const LOGOS = {
  // Social & Brand
  github: `<svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,

  linkedin: `<svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,

  xTwitter: `<svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,

  // Venture & Organization Marks (Cohesive Warm Sand / Machined Black)
  suranyx: `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <path d="M9 19.5L13.8 14.7L17.4 18.2L23 11.5" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="23" cy="11.5" r="2.2" fill="#E9DFCC"/>
    <path d="M9 23H23" stroke="#D8CBB3" stroke-opacity="0.28" stroke-width="1" stroke-linecap="round"/>
  </svg>`,

  vadhuVar: `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <circle cx="13.2" cy="16" r="5.2" stroke="#D8CBB3" stroke-width="1.75"/>
    <circle cx="18.8" cy="16" r="5.2" stroke="#E9DFCC" stroke-opacity="0.72" stroke-width="1.75"/>
  </svg>`,

  cuas: `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <circle cx="16" cy="16" r="7.5" stroke="#D8CBB3" stroke-opacity="0.45" stroke-width="1.2"/>
    <circle cx="16" cy="16" r="3.4" stroke="#D8CBB3" stroke-width="1.4"/>
    <path d="M16 6V10M16 22V26M6 16H10M22 16H26" stroke="#D8CBB3" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="20.5" cy="11.5" r="1.6" fill="#E9DFCC"/>
  </svg>`,

  "ai-shorts-factory": `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <rect x="8.5" y="9" width="15" height="14" rx="2.5" stroke="#D8CBB3" stroke-opacity="0.55" stroke-width="1.4"/>
    <path d="M14 13.2L19.5 16L14 18.8V13.2Z" fill="#D8CBB3"/>
  </svg>`,

  "sarva-flow": `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <circle cx="9.5" cy="16" r="2.2" fill="#D8CBB3"/>
    <circle cx="22.5" cy="10.5" r="2.2" stroke="#D8CBB3" stroke-width="1.5"/>
    <circle cx="22.5" cy="21.5" r="2.2" stroke="#D8CBB3" stroke-width="1.5"/>
    <path d="M11.6 15L20.4 11.4M11.6 17L20.4 20.6" stroke="#D8CBB3" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,

  rodimus: `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <path d="M16 7.8L23.2 12V20L16 24.2L8.8 20V12L16 7.8Z" stroke="#D8CBB3" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M16 16L23.2 12M16 16L8.8 12M16 16V24.2" stroke="#D8CBB3" stroke-opacity="0.45" stroke-width="1.2"/>
    <circle cx="16" cy="16" r="2" fill="#E9DFCC"/>
  </svg>`,

  supercare: `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.38" stroke-width="1.2"/>
    <path d="M16 10V22M10 16H22" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  postman: `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.32" stroke-width="1.2"/>
    <path d="M16 8L23.5 12.6L16 17.2L8.5 12.6L16 8Z" fill="#D8CBB3"/>
    <path d="M8.5 12.6V19.4L16 24V17.2L8.5 12.6Z" fill="#D8CBB3" fill-opacity="0.58"/>
    <path d="M23.5 12.6V19.4L16 24V17.2L23.5 12.6Z" fill="#D8CBB3" fill-opacity="0.35"/>
  </svg>`,

  dypatil: `<svg class="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.25" fill="#050505" stroke="#D8CBB3" stroke-opacity="0.32" stroke-width="1.2"/>
    <path d="M16 9L7.5 13.5L16 18L24.5 13.5L16 9Z" stroke="#D8CBB3" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M11.2 15.8V20.5C11.2 22.1 13.3 23.2 16 23.2C18.7 23.2 20.8 22.1 20.8 20.5V15.8" stroke="#D8CBB3" stroke-width="1.5"/>
  </svg>`
};

/* ==========================================================================
   Bespoke Architectural Micro-Graphics for Every Bento Venture Card
   ========================================================================== */
const VENTURE_GRAPHICS = {
  // 1. Suranyx — Cash Runway Spline + Hash-Chained Ledger Blocks
  suranyx: `
    <div class="card-visual-stage h-44 sm:h-48 p-4 flex flex-col justify-between">
      <div class="relative z-10 flex items-center justify-between text-[10px] font-mono">
        <span class="text-[#71717A] tracking-wider uppercase">RUNWAY &amp; AUDIT LEDGER</span>
        <span class="inline-flex items-center gap-1.5 text-emerald-400">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>CHAIN OK</span>
        </span>
      </div>

      <svg class="relative z-10 w-full h-24 overflow-visible" viewBox="0 0 420 96" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="sxArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.30"/>
            <stop offset="100%" stop-color="#D8CBB3" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <path d="M0 72 L420 72" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
        <path d="M0 40 L420 40" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
        <path d="M0 76 C55 70, 82 54, 130 58 C178 62, 205 32, 260 35 C315 38, 355 18, 420 14 L420 96 L0 96 Z" fill="url(#sxArea)"/>
        <path class="anim-spark-trace" d="M0 76 C55 70, 82 54, 130 58 C178 62, 205 32, 260 35 C315 38, 355 18, 420 14" stroke="#D8CBB3" stroke-width="2" stroke-linecap="round"/>
        <circle class="anim-node-ping" cx="260" cy="35" r="7" fill="#D8CBB3" fill-opacity="0.18"/>
        <circle cx="260" cy="35" r="3" fill="#E9DFCC"/>
        <line x1="260" y1="35" x2="260" y2="90" stroke="#D8CBB3" stroke-opacity="0.28" stroke-dasharray="2 3"/>
        <rect x="270" y="14" width="96" height="20" rx="5" fill="#050505" stroke="rgba(216,203,179,0.35)"/>
        <text x="278" y="27" fill="#E9DFCC" font-family="JetBrains Mono, monospace" font-size="9">RLS ISOLATED</text>
      </svg>

      <div class="relative z-10 grid grid-cols-3 gap-2 text-[9px] font-mono">
        <div class="px-2 py-1.5 rounded-md bg-white/[0.025] border border-white/[0.07] flex items-center justify-between">
          <span class="text-[#71717A]">TX-091</span>
          <span class="text-[#D8CBB3]">a4f9…</span>
        </div>
        <div class="px-2 py-1.5 rounded-md bg-white/[0.025] border border-white/[0.07] flex items-center justify-between">
          <span class="text-[#71717A]">TX-092</span>
          <span class="text-[#D8CBB3]">7c2e…</span>
        </div>
        <div class="px-2 py-1.5 rounded-md bg-[#D8CBB3]/[0.07] border border-[#D8CBB3]/30 flex items-center justify-between">
          <span class="text-[#E9DFCC]">TX-093</span>
          <span class="text-emerald-400">✓ SHA</span>
        </div>
      </div>
    </div>
  `,

  // 2. Vadhu-Var — Trilingual Pill Stack & B-Tree InitPlan Probe
  "vadhu-var": `
    <div class="card-visual-stage h-44 sm:h-48 p-4 flex flex-col justify-between">
      <div class="relative z-10 flex items-center justify-between text-[10px] font-mono">
        <span class="text-[#71717A] tracking-wider uppercase">INITPLAN B-TREE</span>
        <span class="text-[#D8CBB3]">&lt;0.42 ms</span>
      </div>

      <svg class="relative z-10 w-full h-24" viewBox="0 0 320 96" fill="none" aria-hidden="true">
        <!-- Edges -->
        <path d="M160 22 L80 54" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
        <path d="M160 22 L240 54" stroke="#D8CBB3" stroke-opacity="0.7" stroke-width="1.4" class="anim-dash-flow"/>
        <path d="M240 54 L196 82" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>
        <path d="M240 54 L284 82" stroke="#D8CBB3" stroke-opacity="0.85" stroke-width="1.5" class="anim-dash-flow-fast"/>
        <!-- Root -->
        <rect x="112" y="6" width="96" height="22" rx="6" fill="#0A0A0A" stroke="rgba(216,203,179,0.5)"/>
        <text x="160" y="20" text-anchor="middle" fill="#E9DFCC" font-family="JetBrains Mono, monospace" font-size="8.5">SELECT auth.uid()</text>
        <!-- Children -->
        <rect x="44" y="46" width="72" height="18" rx="5" fill="#050505" stroke="rgba(255,255,255,0.10)"/>
        <text x="80" y="58" text-anchor="middle" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="8">skip 49k</text>
        <rect x="200" y="46" width="80" height="18" rx="5" fill="#050505" stroke="rgba(216,203,179,0.4)"/>
        <text x="240" y="58" text-anchor="middle" fill="#D8CBB3" font-family="JetBrains Mono, monospace" font-size="8">idx_profiles</text>
        <!-- Leaves -->
        <circle cx="196" cy="84" r="4" fill="#1A1A1A" stroke="rgba(255,255,255,0.18)"/>
        <circle class="anim-node-ping" cx="284" cy="84" r="7" fill="#10B981" fill-opacity="0.2"/>
        <circle cx="284" cy="84" r="3.5" fill="#10B981"/>
      </svg>

      <div class="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono">
        <div class="flex items-center gap-1.5">
          <span class="px-2 py-0.5 rounded bg-[#D8CBB3]/12 border border-[#D8CBB3]/30 text-[#E9DFCC]">EN</span>
          <span class="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.08] text-[#A1A1AA]">मराठी</span>
          <span class="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.08] text-[#A1A1AA]">हिन्दी</span>
        </div>
        <span class="text-[#71717A] text-[9px]">ACID RPC</span>
      </div>
    </div>
  `,

  // 3. CUAS — Polar Tactical Radar HUD
  cuas: `
    <div class="card-visual-stage h-36 p-3.5 flex items-center justify-between gap-3">
      <svg class="relative z-10 w-28 h-28 shrink-0" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="radarCone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#D8CBB3" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="50" stroke="rgba(216,203,179,0.22)" stroke-width="0.9"/>
        <circle cx="60" cy="60" r="34" stroke="rgba(255,255,255,0.09)" stroke-width="0.8" stroke-dasharray="2 3"/>
        <circle cx="60" cy="60" r="18" stroke="rgba(255,255,255,0.08)" stroke-width="0.8"/>
        <line x1="60" y1="6" x2="60" y2="114" stroke="rgba(255,255,255,0.07)" stroke-width="0.8"/>
        <line x1="6" y1="60" x2="114" y2="60" stroke="rgba(255,255,255,0.07)" stroke-width="0.8"/>
        <g class="anim-radar-sweep">
          <path d="M60 60 L60 10 A50 50 0 0 1 102 33 Z" fill="url(#radarCone)"/>
          <line x1="60" y1="60" x2="60" y2="10" stroke="#D8CBB3" stroke-width="1.2"/>
        </g>
        <circle class="anim-node-ping" cx="84" cy="38" r="6" fill="#D8CBB3" fill-opacity="0.22"/>
        <circle cx="84" cy="38" r="2.2" fill="#E9DFCC"/>
        <rect x="78" y="32" width="12" height="12" stroke="#D8CBB3" stroke-opacity="0.65" stroke-width="0.8"/>
        <circle cx="60" cy="60" r="2" fill="#D8CBB3"/>
      </svg>

      <div class="relative z-10 flex-1 min-w-0 font-mono space-y-2 text-[10px]">
        <div>
          <div class="text-[#71717A] text-[9px]">MAP@0.5</div>
          <div class="text-white font-bold text-sm">92.4%</div>
        </div>
        <div>
          <div class="text-[#71717A] text-[9px]">LOOP</div>
          <div class="text-[#D8CBB3] font-bold">&lt;100 ms</div>
        </div>
        <div class="text-[8.5px] text-[#71717A] truncate">AZ 042° · RF+EO/IR</div>
      </div>
    </div>
  `,

  // 4. AI-Shorts-Factory — Multi-Track Media Pipeline Timeline
  "ai-shorts-factory": `
    <div class="card-visual-stage h-36 p-3.5 flex flex-col justify-between">
      <div class="relative z-10 flex items-center justify-between text-[9px] font-mono">
        <span class="text-[#71717A] uppercase tracking-wider">NVENC PIPELINE</span>
        <span class="text-[#D8CBB3]">5x RT</span>
      </div>

      <svg class="relative z-10 w-full h-20" viewBox="0 0 260 72" fill="none" aria-hidden="true">
        <!-- Audio Waveform Track -->
        <rect x="4" y="6" width="252" height="16" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)"/>
        ${Array.from({ length: 28 }, (_, i) => {
          const h = 4 + ((i * 7 + 3) % 10);
          const delay = (i * 0.08).toFixed(2);
          return `<rect class="anim-eq" style="animation-delay:${delay}s" x="${10 + i * 8.6}" y="${14 - h / 2}" width="3" height="${h}" rx="1.5" fill="#D8CBB3" fill-opacity="${i % 3 === 0 ? '0.85' : '0.38'}"/>`;
        }).join("")}

        <!-- Subtitle Segments Track -->
        <rect x="4" y="28" width="76" height="14" rx="3" fill="rgba(216,203,179,0.14)" stroke="rgba(216,203,179,0.32)"/>
        <rect x="86" y="28" width="92" height="14" rx="3" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
        <rect x="184" y="28" width="72" height="14" rx="3" fill="rgba(216,203,179,0.10)" stroke="rgba(216,203,179,0.22)"/>

        <!-- Render Track -->
        <rect x="4" y="48" width="252" height="14" rx="3" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.06)"/>
        <rect x="4" y="48" width="188" height="14" rx="3" fill="rgba(216,203,179,0.22)"/>

        <!-- Gliding Playhead -->
        <g class="anim-playhead">
          <line x1="20" y1="0" x2="20" y2="70" stroke="#E9DFCC" stroke-width="1.3"/>
          <polygon points="16,0 24,0 20,6" fill="#E9DFCC"/>
        </g>
      </svg>

      <div class="relative z-10 flex items-center justify-between text-[9px] font-mono text-[#71717A]">
        <span>00:00.0</span>
        <span class="text-[#D8CBB3]">WHISPER → H.264</span>
        <span>00:58.4</span>
      </div>
    </div>
  `,

  // 5. Sarva Flow — Distributed DAG Node Graph
  "sarva-flow": `
    <div class="card-visual-stage h-36 p-3.5 flex flex-col justify-between">
      <div class="relative z-10 flex items-center justify-between text-[9px] font-mono">
        <span class="text-[#71717A] uppercase tracking-wider">DAG ORCHESTRATOR</span>
        <span class="text-[#D8CBB3]">IDEMPOTENT</span>
      </div>

      <svg class="relative z-10 w-full h-20" viewBox="0 0 260 72" fill="none" aria-hidden="true">
        <path class="anim-dash-flow" d="M38 36 C70 36, 72 16, 108 16" stroke="#D8CBB3" stroke-opacity="0.65" stroke-width="1.3"/>
        <path class="anim-dash-flow" d="M38 36 C70 36, 72 56, 108 56" stroke="#D8CBB3" stroke-opacity="0.45" stroke-width="1.2"/>
        <path class="anim-dash-flow-fast" d="M148 16 C180 16, 182 36, 214 36" stroke="#E9DFCC" stroke-opacity="0.8" stroke-width="1.4"/>
        <path class="anim-dash-flow" d="M148 56 C180 56, 182 36, 214 36" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>

        <rect x="8" y="24" width="32" height="24" rx="6" fill="#0A0A0A" stroke="rgba(216,203,179,0.5)"/>
        <circle cx="24" cy="36" r="3" fill="#E9DFCC"/>

        <rect x="108" y="5" width="42" height="22" rx="6" fill="#0A0A0A" stroke="rgba(216,203,179,0.4)"/>
        <text x="129" y="19" text-anchor="middle" fill="#D8CBB3" font-family="JetBrains Mono, monospace" font-size="7.5">STEP A</text>

        <rect x="108" y="45" width="42" height="22" rx="6" fill="#0A0A0A" stroke="rgba(255,255,255,0.16)"/>
        <text x="129" y="59" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="7.5">STEP B</text>

        <rect x="214" y="24" width="38" height="24" rx="6" fill="#D8CBB3" fill-opacity="0.14" stroke="#D8CBB3"/>
        <text x="233" y="39" text-anchor="middle" fill="#E9DFCC" font-family="JetBrains Mono, monospace" font-size="7.5">SYNC</text>
      </svg>

      <div class="relative z-10 flex items-center justify-between text-[9px] font-mono text-[#71717A]">
        <span>KAHN SORT</span>
        <span class="text-[#D8CBB3]">REDIS LEASE · 60s</span>
      </div>
    </div>
  `,

  // 6. Rodimus Tech — Wide Isometric 3D Spatial LiDAR Point Cloud Wireframe
  rodimus: `
    <div class="card-visual-stage h-48 sm:h-52 w-full p-4 flex flex-col justify-between">
      <div class="relative z-10 flex items-center justify-between text-[10px] font-mono">
        <span class="text-[#71717A] tracking-wider uppercase">SPATIAL OCCUPANCY GRID · 2CM VOXEL</span>
        <span class="text-[#D8CBB3]">SUB-50MS</span>
      </div>

      <svg class="relative z-10 w-full h-36" viewBox="0 0 540 130" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="lidarFade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#D8CBB3" stop-opacity="0.05"/>
            <stop offset="50%" stop-color="#D8CBB3" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#D8CBB3" stop-opacity="0.05"/>
          </linearGradient>
        </defs>
        <!-- Isometric Perspective Terrain Ridges -->
        <path d="M20 108 L150 64 L270 78 L390 52 L520 96" stroke="url(#lidarFade)" stroke-width="1"/>
        <path d="M40 94 L160 52 L270 64 L385 40 L500 84" stroke="url(#lidarFade)" stroke-width="1"/>
        <path d="M70 80 L175 40 L270 50 L375 28 L470 70" stroke="url(#lidarFade)" stroke-width="0.9"/>
        <path d="M105 118 L270 28 L435 118" stroke="rgba(255,255,255,0.06)" stroke-width="0.9"/>
        <path d="M165 120 L270 28 L375 120" stroke="rgba(255,255,255,0.06)" stroke-width="0.9"/>
        <path d="M225 122 L270 28 L315 122" stroke="rgba(255,255,255,0.06)" stroke-width="0.9"/>

        <!-- Floating 3D Volumetric Bounding Cube -->
        <g class="anim-float">
          <polygon points="270,24 316,44 270,64 224,44" fill="rgba(216,203,179,0.09)" stroke="#D8CBB3" stroke-width="1.2"/>
          <polygon points="224,44 270,64 270,96 224,76" fill="rgba(216,203,179,0.04)" stroke="#D8CBB3" stroke-opacity="0.65" stroke-width="1.1"/>
          <polygon points="316,44 270,64 270,96 316,76" fill="rgba(0,0,0,0.45)" stroke="#D8CBB3" stroke-opacity="0.65" stroke-width="1.1"/>
          <circle cx="270" cy="44" r="3" fill="#E9DFCC"/>
          <line x1="316" y1="44" x2="364" y2="30" stroke="#D8CBB3" stroke-opacity="0.55" stroke-dasharray="2 3"/>
          <rect x="364" y="18" width="112" height="24" rx="5" fill="#050505" stroke="rgba(216,203,179,0.42)"/>
          <text x="374" y="33" fill="#E9DFCC" font-family="JetBrains Mono, monospace" font-size="8.5">REALITY LAYER</text>
        </g>

        <!-- Sampled Point Cloud Dots -->
        <circle cx="148" cy="64" r="1.8" fill="#D8CBB3" fill-opacity="0.7"/>
        <circle cx="192" cy="76" r="1.5" fill="#D8CBB3" fill-opacity="0.45"/>
        <circle cx="348" cy="78" r="1.8" fill="#D8CBB3" fill-opacity="0.6"/>
        <circle cx="390" cy="52" r="2" fill="#E9DFCC" fill-opacity="0.8"/>
        <circle cx="422" cy="88" r="1.5" fill="#D8CBB3" fill-opacity="0.4"/>
        <circle cx="116" cy="84" r="1.4" fill="#D8CBB3" fill-opacity="0.35"/>
      </svg>

      <div class="relative z-10 flex items-center justify-between text-[9px] font-mono text-[#71717A]">
        <span>LIDAR · ToF · STEREO</span>
        <span class="text-[#D8CBB3]">ROS2 / C++</span>
      </div>
    </div>
  `
};

function getVentureLogo(id) {
  if (id === "vadhu-var") return LOGOS.vadhuVar;
  return LOGOS[id] || `<span class="w-3 h-3 rounded-full bg-[#D8CBB3]"></span>`;
}

if (typeof window !== "undefined") {
  window.PORTFOLIO_LOGOS = LOGOS;
  window.VENTURE_GRAPHICS = VENTURE_GRAPHICS;
  window.getVentureLogo = getVentureLogo;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { LOGOS, VENTURE_GRAPHICS, getVentureLogo };
}
