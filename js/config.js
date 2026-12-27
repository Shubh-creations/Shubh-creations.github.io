/**
 * Single Source of Truth — Shubham Pawar Portfolio Data Schema
 * Add or update any venture, build, experience, or repository here.
 * Layout, command palette, telemetry console, and architecture drawers derive from this file.
 */

const SITE_CONFIG = {
  // Set false to mask Sarva Flow as "Stealth Venture" across all UI & specs
  showSarvaFlowName: true,

  identity: {
    name: "Shubham Pawar",
    shortName: "SP",
    title: "Founder & Systems Architect",
    eyebrow: "4x AI Founder · Pune, India / Global",
    headline: "Shubham Pawar.",
    highlight: "Founder & Systems Architect.",
    bio: "Building deterministic financial infrastructure, high-trust consumer platforms, and edge AI systems. Shipping production architecture through spec-driven AI engineering with zero-hallucination rigor.",
    location: "Pune, IN",
    domain: "https://shubhampawar.is-a.dev",
    email: "pawarshubham.0610@gmail.com",
    phone: "+918262985095",
    avatar: "assets/avatar.svg",
    social: {
      github: "https://github.com/Shubh-creations",
      githubHandle: "@Shubh-creations",
      linkedin: "https://www.linkedin.com/in/shubhampawar-in/",
      linkedinLabel: "linkedin.com/in/shubhampawar-in",
      x: "https://x.com/builtfor101",
      xHandle: "@builtfor101"
    }
  },

  // Hero 4-Column Proof Ribbon
  proofMetrics: [
    { value: "4x", suffix: "", countTarget: 4, countSuffix: "x", label: "AI Venture Founder", accent: false },
    { value: "<0.42", suffix: "ms", label: "RLS InitPlan Latency", accent: true },
    { value: "<100", suffix: "ms", label: "Edge CUAS Decision Loop", accent: false },
    { value: "100%", suffix: "", countTarget: 100, countSuffix: "%", label: "SHA-256 Audit Integrity", accent: false }
  ],

  // Unified Ventures & Active Systems (Card + Console View + Architecture Spec in ONE object)
  ventures: [
    {
      id: "suranyx",
      name: "Suranyx",
      role: "CEO & Co-Founder",
      status: "Live",
      isLive: true,
      colSpan: "span-7",
      url: "https://www.suranyx.com/",
      ctaLabel: "Live Platform",
      primaryHeroCta: "Launch Suranyx",
      tagline: "AI-native financial OS, 13-week cash runway intelligence, GST reconciliation & RBI Account Aggregator compliance for Indian SMEs.",
      tags: ["FastAPI", "SHA-256 Ledger", "Multi-Tenant RLS"],
      consoleView: {
        tab: "Suranyx",
        title: "Suranyx Financial OS",
        badge: "SHA-256 VERIFIED",
        metric: "100%",
        metricUnit: "invariant",
        metricLabel: "Multi-Tenant RLS Isolation",
        foot: "FastAPI · ReBIT AA · Audit Ledger"
      },
      architecture: {
        title: "Suranyx // System Architecture & Security",
        subtitle: "AI-Native Financial OS & Cash Runway Intelligence",
        badge: "FastAPI · PostgreSQL · Supabase RLS",
        topology: `[Client Browser / Next.js Dashboard]
       │
       ▼ (HTTPS / WSS / JWT)
[Vercel Edge Gateway / Reverse Proxy]
       │
       ▼ (Private API Token)
[FastAPI Asynchronous Gateway (Python 3.11)]
  ├── Idempotency Key Validator (Redis / PG Table)
  ├── ReBIT Account Aggregator Consent Bridge (Setu/Finvu)
  └── Reconciliation & Burn Modeling Worker (AsyncIO)
       │
       ▼ (Connection Pool / Prepared Statements)
[Supabase Managed PostgreSQL]
  ├── Multi-Tenant Row-Level Security (Tenant_ID JWT)
  ├── SHA-256 Hash-Chained Audit Ledger (Immutable Trigger)
  └── Daily Cash Balance Snapshots & Forecasting View`,
        invariants: [
          {
            name: "Multi-Tenant Row-Level Security (RLS)",
            desc: "Every database query executes within the authenticated tenant context: tenant_id = (SELECT auth.jwt() ->> 'tenant_id')::uuid, preventing cross-tenant leakage at the engine layer."
          },
          {
            name: "Cryptographic SHA-256 Hash-Chained Ledgers",
            desc: "Each balance mutation writes to an append-only ledger linking previous_hash to the new SHA-256 digest. Any out-of-band tampering breaks downstream verification immediately."
          },
          {
            name: "RBI ReBIT Account Aggregator Consent Pipeline",
            desc: "Consent artifacts strictly follow RBI Master Directions. Ephemeral session tokens retrieve encrypted financial data from FIPs without storing banking credentials."
          }
        ],
        codeTitle: "PostgreSQL — Multi-Tenant RLS & SHA-256 Trigger",
        code: `ALTER TABLE financial_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON financial_transactions
FOR ALL TO authenticated
USING (tenant_id = (SELECT auth.jwt() ->> 'tenant_id')::uuid)
WITH CHECK (tenant_id = (SELECT auth.jwt() ->> 'tenant_id')::uuid);

CREATE OR REPLACE FUNCTION verify_and_chain_ledger_entry()
RETURNS TRIGGER AS $$
DECLARE
  v_last_hash TEXT;
BEGIN
  SELECT hash INTO v_last_hash
  FROM financial_audit_ledger
  WHERE tenant_id = NEW.tenant_id
  ORDER BY sequence_id DESC LIMIT 1;

  NEW.previous_hash := COALESCE(v_last_hash, 'GENESIS_000000000000000000000000');
  NEW.hash := encode(digest(
    NEW.tenant_id::text || NEW.account_id::text ||
    NEW.amount::text || NEW.balance_after::text ||
    NEW.previous_hash || NEW.created_at::text, 'sha256'
  ), 'hex');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;`
      }
    },
    {
      id: "vadhu-var",
      name: "Vadhu-Var (VV)",
      role: "Solo Founder",
      status: "Live",
      isLive: true,
      colSpan: "span-5",
      url: "https://vadhu-var.vercel.app",
      ctaLabel: "Live Platform",
      secondaryHeroCta: "Explore VV",
      tagline: "Verified trilingual matrimony PWA (EN / MR / HI) engineered with atomic PostgreSQL RPCs and sub-millisecond RLS InitPlan policies.",
      tags: ["PostgreSQL", "Atomic RPCs", "<1ms InitPlan"],
      consoleView: {
        tab: "Vadhu-Var",
        title: "Vadhu-Var (VV) PWA",
        badge: "INITPLAN CACHED",
        metric: "<0.42",
        metricUnit: "ms",
        metricLabel: "PostgreSQL Query Planner",
        foot: "EN · मराठी · हिन्दी · Atomic RPCs"
      },
      architecture: {
        title: "Vadhu-Var (VV) // Database & RPC Specs",
        subtitle: "Culturally Grounded Trilingual Matrimony PWA",
        badge: "PostgreSQL · Atomic RPCs · RLS InitPlan",
        topology: `[Mobile Browser / Installed PWA]
       │
       ▼ (Edge Static Cache + Service Worker)
[Vercel Global Edge Network]
  └── Trilingual Runtime i18n Engine (English / Marathi / Hindi)
       │
       ▼ (Sub-50ms REST / RPC Request)
[Supabase Managed PostgreSQL]
  ├── RLS Engine with (SELECT auth.uid()) InitPlan Optimization
  ├── Atomic RPC: send_contextual_interest(...)
  ├── Atomic RPC: swap_or_replace_profile_media(...)
  └── Covering B-Tree Index: idx_interests_participants_status`,
        invariants: [
          {
            name: "Atomic PostgreSQL Stored Procedures (RPCs)",
            desc: "All matching state transitions (sending contextual interests, accepting, declining) run inside single ACID transactions to eliminate race conditions and partial writes."
          },
          {
            name: "Sub-Millisecond RLS InitPlan Optimization",
            desc: "Hoisting auth.uid() into (SELECT auth.uid()) lets PostgreSQL evaluate caller identity once per statement via InitPlan, dropping 50k-row feed latency from ~84.6ms to <0.42ms."
          },
          {
            name: "Schema-Level Media Constraints",
            desc: "Minimum 1 verified portrait required before activation, max 3 slots enforced at the database layer with atomic swap routines."
          }
        ],
        codeTitle: "PostgreSQL — Atomic RPC & Hoisted InitPlan",
        code: `CREATE POLICY pwa_profiles_read_policy ON user_profiles
FOR SELECT TO authenticated
USING (
  is_verified = TRUE
  AND user_id != (SELECT auth.uid()) -- Evaluated once via InitPlan
);

CREATE OR REPLACE FUNCTION send_contextual_interest(
  p_receiver_id UUID, p_prompt_id INT, p_contextual_note TEXT
) RETURNS JSONB AS $$
DECLARE
  v_sender_id UUID := auth.uid();
  v_id UUID;
BEGIN
  IF v_sender_id = p_receiver_id THEN
    RAISE EXCEPTION 'Self-interest is forbidden.';
  END IF;

  INSERT INTO match_interests (sender_id, receiver_id, prompt_id, note, status)
  VALUES (v_sender_id, p_receiver_id, p_prompt_id, p_contextual_note, 'PENDING')
  ON CONFLICT (sender_id, receiver_id) DO UPDATE SET updated_at = NOW()
  RETURNING id INTO v_id;

  RETURN jsonb_build_object('status', 'SUCCESS', 'interest_id', v_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;`
      }
    },
    {
      id: "supercare",
      name: "SuperCare",
      role: "On-Device Wellness PWA",
      status: "Live",
      isLive: true,
      colSpan: "span-6",
      url: "https://supercare-sepia.vercel.app/",
      ctaLabel: "Live App",
      tagline: "Private, on-device personal wellness intelligence PWA. Zero cloud, zero subscription — runs locally with schema-validated client state.",
      tags: ["React + PWA", "Zod", "Zero Cloud"],
      architecture: {
        title: "SuperCare // Local-First Architecture",
        subtitle: "Private, On-Device Personal Wellness Intelligence",
        badge: "React · Vite PWA · Zod · Offline-First",
        topology: `[User Browser / Installed PWA]
       │
       ▼ (Zero Cloud Egress)
[Service Worker Offline Shell (registerSW.js)]
  ├── Pre-Cached Static Assets & Manifest
  └── Strict On-Device Execution Sandbox
       │
       ▼ (Client Validation Layer)
[Zod Schema Boundary & Local State]
  └── Zero Server Storage · Zero Subscription`,
        invariants: [
          {
            name: "Zero Cloud & Zero Subscription",
            desc: "Personal wellness data stays strictly on the user's device with no cloud backend dependency or recurring paywall."
          },
          {
            name: "Offline-Capable Progressive Web App",
            desc: "Ships with a service worker and web manifest so the application loads and operates reliably without constant network access."
          },
          {
            name: "Schema-Validated Local State",
            desc: "Uses Zod runtime validation on the client to enforce structured state integrity across sessions."
          }
        ],
        codeTitle: "Local-First Invariant Summary",
        code: `// Architecture invariants verified at supercare-sepia.vercel.app
const SUPERCARE_INVARIANTS = {
  runtime: "Client-side PWA (React + Vite + Service Worker)",
  validation: "Zod runtime schemas",
  cloudDependency: false,
  subscriptionRequired: false,
  themeSupport: ["charcoal", "alabaster", "aaa-solid"]
};`
      }
    },
    {
      id: "cuas",
      name: "CUAS (Counter-UAS)",
      role: "Edge Defense AI",
      status: "Private",
      isLive: false,
      colSpan: "span-6",
      url: null,
      tagline: "Multi-sensor autonomous drone detection, tracking, and tactical C2 fusing mmWave radar, RF, and TensorRT YOLO/ViT on NVIDIA Jetson.",
      tags: ["Jetson / TensorRT", "mmWave + Vision", "<100ms Loop"],
      consoleView: {
        tab: "CUAS",
        title: "CUAS Edge Defense",
        badge: "TENSORRT 92.4%",
        metric: "<100",
        metricUnit: "ms",
        metricLabel: "Threat-to-Action Loop",
        foot: "Jetson Orin · mmWave + YOLOv8"
      },
      architecture: {
        title: "CUAS // Edge Autonomous Drone Defense",
        subtitle: "Multi-Sensor Fusion & C2 Decision Support on Jetson",
        badge: "NVIDIA Jetson · CUDA · YOLOv8 · TensorRT",
        topology: `[Payloads: mmWave Radar + EO/IR Camera + RF Triangulation]
       │
       ▼ (Raw DMA Frame Buffers / V4L2)
[NVIDIA Jetson Edge Inference (Orin / Xavier)]
  ├── TensorRT Pipeline (FP16 / INT8)
  ├── YOLOv8 Spatial Bounding Box & Centroid Tracker
  ├── RF Signal Peak Matching & Azimuth Estimator
  └── Temporal Fusion Filter (<100ms Acquisition)
       │
       ▼ (Zero-Copy Shared Memory / ROS2)
[Tactical Command & Control (C2) Decision Loop]`,
        invariants: [
          {
            name: "Sub-100ms Threat-to-Action Loop",
            desc: "Hardware-accelerated TensorRT inference holds end-to-end latency under 100ms from target entry through track lock."
          },
          {
            name: "Multi-Modal Sensor Disambiguation",
            desc: "Fusing mmWave radar point-clouds with visual and RF signatures cuts false positives from birds, clouds, and interference."
          }
        ],
        codeTitle: "Python / TensorRT — Async Zero-Copy Inference",
        code: `import pycuda.driver as cuda
import numpy as np

def execute_cuas_inference(context, d_input, d_output, stream, batch):
    cuda.memcpy_htod_async(d_input, batch, stream)
    context.execute_async_v2(
        bindings=[int(d_input), int(d_output)],
        stream_handle=stream.handle,
    )
    output = np.empty((1, 84, 8400), dtype=np.float32)
    cuda.memcpy_dtoh_async(output, d_output, stream)
    stream.synchronize()
    return output`
      }
    },
    {
      id: "ai-shorts-factory",
      name: "AI-Shorts-Factory",
      role: "Media Pipeline",
      status: "Internal",
      isLive: false,
      colSpan: "span-6",
      url: null,
      tagline: "Local Python, FFmpeg, and PyTorch automation pipeline for end-to-end remastering, compositing, and short/long-form video production.",
      tags: ["Python + FFmpeg", "NVENC", "Zero-Touch"],
      architecture: {
        title: "AI-Shorts-Factory // Media Pipeline Specs",
        subtitle: "High-Throughput Local Video Synthesis & Compositing",
        badge: "Python · FFmpeg · PyTorch · NVENC",
        topology: `[Structured JSON Scripts / Raw Source Media]
       │
       ▼
[Audio & Alignment Worker (PyTorch / Whisper)]
  ├── Loudness Normalization (EBU R128)
  └── Millisecond Word-Level Timestamp Alignment
       │
       ▼
[Hardware Transcoding Worker (FFmpeg / NVENC)]
  ├── Subtitle Styling & Dynamic B-Roll Compositing
  └── 9:16 & 16:9 Multi-Format Master Export`,
        invariants: [
          {
            name: "Zero-Touch Automated Rendering",
            desc: "Compiles graded, subtitled masters directly from structured scripts with zero manual timeline editing."
          },
          {
            name: "GPU-Accelerated NVENC Encoding",
            desc: "Executes scaling, compositing, and subtitle burning on NVENC hardware encoders at up to 5× real-time."
          }
        ],
        codeTitle: "Python — FFmpeg NVENC Filtergraph",
        code: `import ffmpeg

def assemble_short(video_track, voice_track, srt_file, output_path):
    video = ffmpeg.input(video_track, hwaccel='cuda')
    audio = ffmpeg.input(voice_track)
    graded = (
        video
        .filter('subtitles', srt_file, force_style='FontName=Inter,FontSize=18')
        .filter('scale', 1080, 1920)
    )
    ffmpeg.output(
        graded, audio, output_path,
        vcodec='h264_nvenc', cq=20, acodec='aac'
    ).run(overwrite_output=True)`
      }
    },
    {
      id: "sarva-flow",
      name: "Sarva Flow",
      stealthName: "Stealth Venture",
      role: "Venture Architecture",
      status: "Live",
      isLive: true,
      colSpan: "span-6",
      url: "https://sarvaflow-theta.vercel.app/",
      ctaLabel: "Live Platform",
      tagline: "Deterministic workflow automation and modular systems venture built for high-leverage operational execution.",
      tags: ["DAG Engine", "Idempotent", "AI-Native"],
      architecture: {
        title: "Sarva Flow // Venture Architecture Specs",
        subtitle: "Deterministic Distributed State Graphs & Orchestration",
        badge: "FastAPI · Redis · DAG Engine · Workers",
        topology: `[Webhook / API Trigger Ingestion]
       │
       ▼
[Deterministic DAG Compiler & Scheduler]
  ├── Topological Sort (Kahn's Algorithm)
  └── Distributed Idempotency Lease (Redis NX/EX)
       │
       ▼
[Fault-Tolerant Worker Pool]
  ├── Exponential Backoff Retries
  └── Durable Step Checkpointing`,
        invariants: [
          {
            name: "Idempotent Step Execution",
            desc: "Every DAG node enforces client-supplied idempotency keys so retries never produce duplicate side-effects."
          },
          {
            name: "Durable State Checkpointing",
            desc: "Step transitions persist immediately for deterministic resume across worker restarts."
          }
        ],
        codeTitle: "Python — Atomic Idempotency Lock",
        code: `class WorkflowEngine:
    def __init__(self, redis_pool, db):
        self.redis = redis_pool
        self.db = db

    async def execute_step(self, step_id: str, key: str, action):
        locked = await self.redis.set(f"lock:{key}", "1", nx=True, ex=60)
        if not locked:
            return {"status": "SKIPPED_DUPLICATE"}
        result = await action()
        await self.db.record_step_success(step_id, result)
        return {"status": "SUCCESS", "result": result}`
      }
    },
    {
      id: "rodimus",
      name: "Rodimus Tech",
      role: "Co-Founder & COO",
      status: "Live",
      isLive: true,
      layout: "wide",
      colSpan: "span-12",
      url: "https://www.rodimus-tech.com/",
      ctaLabel: "Live Platform",
      tagline: "Architecting the \"Reality Layer for AI\" — grounding spatial world models and physical perception in edge robotics hardware.",
      tags: ["Spatial AI", "Robotics Edge", "Operations"],
      architecture: {
        title: "Rodimus Tech // Reality Layer Architecture",
        subtitle: "Spatial World Modeling & Physical Perception Hardware",
        badge: "Spatial AI · Edge Robotics · Sensor Fusion",
        topology: `[Sensors: LiDAR, ToF, Stereo Vision]
       │
       ▼ (Low-Latency SPI / CAN / Ethernet)
[Edge Perception Preprocessor]
  ├── Temporal Point-Cloud Filtering & Voxel Downsampling
  └── Surface Normal & Depth Estimation
       │
       ▼
[Spatial World Model Engine]
  ├── Continuous 3D Occupancy Grid
  └── Grounded Action Interface (<50ms refresh)`,
        invariants: [
          {
            name: "Physical-to-Digital Grounding",
            desc: "Binds high-level AI reasoning to deterministic metric maps to eliminate perceptual hallucinations in robotic actuation."
          },
          {
            name: "Sub-50ms Volumetric Refresh",
            desc: "Maintains a live 3D occupancy grid of the operating envelope on edge compute."
          }
        ],
        codeTitle: "C++ / ROS2 — Voxel Grid Filter Node",
        code: `#include <rclcpp/rclcpp.hpp>
#include <sensor_msgs/msg/point_cloud2.hpp>
#include <pcl/filters/voxel_grid.h>

class RealityLayerVoxelNode : public rclcpp::Node {
public:
  RealityLayerVoxelNode() : Node("reality_layer_voxel") {
    sub_ = create_subscription<sensor_msgs::msg::PointCloud2>(
      "/sensors/lidar_raw", 10,
      [this](const sensor_msgs::msg::PointCloud2::SharedPtr msg) {
        process(msg);
      });
    pub_ = create_publisher<sensor_msgs::msg::PointCloud2>(
      "/spatial/world_model", 10);
  }
private:
  void process(const sensor_msgs::msg::PointCloud2::SharedPtr) {
    pcl::VoxelGrid<pcl::PointXYZ> sor;
    // Downsample to 2cm voxel grid in <15ms
  }
  rclcpp::Subscription<sensor_msgs::msg::PointCloud2>::SharedPtr sub_;
  rclcpp::Publisher<sensor_msgs::msg::PointCloud2>::SharedPtr pub_;
};`
      }
    }
  ],

  // Section 3: Execution Engine
  velocity: [
    {
      step: "01",
      title: "Spec-Driven Velocity",
      desc: "Structured specifications and autonomous agentic build loops compress weeks of full-stack and edge R&D into focused shipping cycles."
    },
    {
      step: "02",
      title: "Deterministic Rigor",
      desc: "Every AI-accelerated system is locked behind golden test sets, ACID database invariants, and tamper-evident cryptographic audit trails."
    },
    {
      step: "03",
      title: "Zero-Bloat Infra",
      desc: "Lean, self-hosted, and edge-native stacks (PostgreSQL, FastAPI, Jetson/CUDA, zero-dependency vanilla web) engineered to hold under load."
    }
  ],

  // Section 5 Left: Leadership & Academic Pedigree
  experience: [
    {
      logoKey: "suranyx",
      role: "CEO & Co-Founder",
      organization: "Suranyx",
      period: "2025 — Present",
      url: "https://www.suranyx.com/",
      detail: "AI-native financial OS & B2B compliance. Multi-tenant PostgreSQL/Supabase RLS, SHA-256 hash-chained ledgers, and RBI ReBIT AA consent architecture."
    },
    {
      logoKey: "vadhuVar",
      role: "Solo Founder",
      organization: "Vadhu-Var (VV)",
      period: "2024 — Present",
      url: "https://vadhu-var.vercel.app",
      detail: "Verified trilingual matrimony PWA. Atomic PostgreSQL RPCs (send_contextual_interest), sub-millisecond RLS InitPlan policies, and runtime i18n."
    },
    {
      logoKey: "rodimus",
      role: "Co-Founder & COO",
      organization: "Rodimus Tech",
      period: "2025 — Present",
      url: "https://www.rodimus-tech.com/",
      detail: "Building the Reality Layer for AI. Leading operations, spatial perception roadmap, robotics integration, and deep-tech partnerships."
    },
    {
      logoKey: "postman",
      role: "Postman API Student Instructor",
      organization: "Postman · Pune, IN",
      period: "Jan 2025 — Present",
      url: "https://www.postman.com",
      detail: "Mentoring engineers on REST API architecture, automated testing collections, and CI/CD verification workflows."
    },
    {
      logoKey: "dypatil",
      role: "B.E., Automation & Robotics",
      organization: "Dr. D. Y. Patil Institute of Technology, Pimpri, Pune",
      period: "Nov 2022 — Jun 2026",
      url: "",
      detail: "Core coursework in robotics, AI in autonomous systems, modeling & simulation, sensors & computer vision, and statistical analysis."
    }
  ],

  // Section 5 Right: Verified Repositories (accurate Public / Private flags — zero 404s)
  repositories: [
    {
      name: "Devprime-adk",
      desc: "RL Agent Dev Kit — DQN & PPO training, evaluation, and TorchScript export for real-time and simulated control.",
      language: "Python",
      isPrivate: false,
      url: "https://github.com/Shubh-creations/Devprime-adk"
    },
    {
      name: "Vehicle-detection-and-tracking",
      desc: "CUDA-accelerated >30 FPS real-time vehicle detection and centroid tracking metrics pipeline for ADAS.",
      language: "Python",
      isPrivate: false,
      url: "https://github.com/Shubh-creations/Vehicle-detection-and-tracking"
    },
    {
      name: "Counter-UAS",
      desc: "Multi-sensor autonomous UAV detection & C2 decision loop (<100ms on NVIDIA Jetson). Access on request.",
      language: "Private",
      isPrivate: true,
      url: null,
      specId: "cuas"
    },
    {
      name: "SuperCare",
      desc: "Private repo, live PWA — personal wellness intelligence. Zero cloud, zero subscription, on-device only.",
      language: "Live PWA",
      isPrivate: true,
      url: "https://supercare-sepia.vercel.app/",
      ctaLabel: "Live App ↗"
    }
  ],

  // Executive Dossier Slides
  dossier: [
    {
      title: "Suranyx: AI-Native Financial OS",
      subtitle: "Multi-Tenant B2B Compliance & Runway Intelligence",
      keyMetric: "suranyx.com",
      content: "Engineered for Indian SMEs and operators. Unifies real-time multi-bank liquidity telemetry, GST reconciliation, and predictive 13-week cash runway modeling.",
      bullets: [
        "Multi-tenant Row-Level Security isolating every tenant inside PostgreSQL",
        "Append-only SHA-256 hash-chained audit ledgers verifying every balance mutation",
        "RBI ReBIT Account Aggregator consent pipeline without storing credentials"
      ]
    },
    {
      title: "Vadhu-Var (VV): Trilingual Matrimony PWA",
      subtitle: "Culturally Grounded Matchmaking with Atomic RPCs",
      keyMetric: "vadhu-var.vercel.app",
      content: "Solo-founded progressive web app with runtime English / Marathi / Hindi localization, verified profiles, and transactional database guarantees.",
      bullets: [
        "Atomic PostgreSQL stored procedures eliminating race conditions",
        "Hoisted (SELECT auth.uid()) InitPlan cutting query latency to <0.42ms",
        "Schema-enforced media rules with atomic slot-swap routines"
      ]
    },
    {
      title: "CUAS: Edge Autonomous Drone Defense",
      subtitle: "Tactical Sensor Fusion on NVIDIA Jetson",
      keyMetric: "92.4% mAP · <100ms",
      content: "Counter-drone detection and tracking pipeline compiling YOLOv8 + ViT models with TensorRT alongside RF and mmWave telemetry.",
      bullets: [
        "Sub-100ms threat-to-action edge decision loop",
        "Zero-copy DMA frame ingestion and asynchronous CUDA streams",
        "Multi-modal disambiguation resilient to electronic interference"
      ]
    },
    {
      title: "Rodimus Tech: Reality Layer for AI",
      subtitle: "Co-Founder & COO",
      keyMetric: "rodimus-tech.com",
      content: "Building spatial world models that anchor generative AI reasoning in physical robotics perception hardware.",
      bullets: [
        "End-to-end operational leadership and spatial perception roadmap",
        "Sub-50ms volumetric occupancy mapping on edge compute",
        "Robotics integration strategy and deep-tech partner execution"
      ]
    },
    {
      title: "Direct Contact & Verified Channels",
      subtitle: "Shubham Pawar (@builtfor101)",
      keyMetric: "Pune, IN / Global",
      content: "Open to founder collaborations, architecture reviews, and deep-tech venture conversations.",
      bullets: [
        "Email: pawarshubham.0610@gmail.com  |  Phone: +918262985095",
        "GitHub: github.com/Shubh-creations",
        "LinkedIn: linkedin.com/in/shubhampawar-in  |  X: @builtfor101"
      ]
    }
  ]
};

if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_CONFIG;
}
