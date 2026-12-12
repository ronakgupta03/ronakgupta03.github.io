export interface WorkProject {
  id: string;
  title: string;
  shortTitle?: string;
  stack: string;
  date: string;
  status?: string;
  image: string;
  summary: string;
  result?: string;
  slug?: string;
  sourceUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  details: string[];
}

export interface WorkSection {
  id: string;
  title: string;
  subtitle: string;
  projects: WorkProject[];
}

export const workSections: WorkSection[] = [
  {
    id: "ai-agents",
    title: "AI Tooling & Agents",
    subtitle: "Local inference, deterministic code forensics, and ops automation.",
    projects: [
      {
        id: "litmus",
        title: "Litmus — Evidence-Grounded Local AI Interview Engine",
        shortTitle: "Litmus",
        stack: "python · llama-cpp · tree-sitter",
        date: "Dec 2026",
        status: "In progress",
        image: "/images/projects/litmus.svg",
        summary:
          "Offline technical interviewer that inspects real Git history, AST symbols, and build logs before asking a single question. Pairs zero-VRAM deterministic code forensics with grammar-constrained local GGUF inference (Qwen2.5-Coder-7B) on a single T4 GPU — zero cloud APIs, exact file/line/commit citations, prompt-injection isolation, and bit-for-bit reproducible verdicts under 20s/turn.",
        result: "< 20s/turn on 1× T4 GPU · zero cloud APIs · reproducible verdicts",
        sourceUrl: "https://github.com/ronakgupta03/litmus",
        details: [
          "Zero-VRAM deterministic forensics extracts Git commit diffs, Tree-sitter AST symbols, and build/test logs into a cited evidence bundle before the LLM is ever invoked.",
          "Grammar-constrained local GGUF inference (llama-cpp + Qwen2.5-Coder-7B) enforces strict JSON schemas and exact file/line/commit grounding on a single T4 GPU in under 20 seconds per turn.",
          "Untrusted repository contents are isolated against prompt injection, producing deterministic, bit-for-bit reproducible interview verdicts with zero cloud API calls.",
        ],
      },
      {
        id: "linux-incident-triage-agent",
        title: "Linux Incident Triage Agent",
        shortTitle: "Incident Triage Agent",
        stack: "python · openai sdk · linux logs",
        date: "Dec 2026",
        status: "In progress",
        image: "/images/projects/linux-incident-triage-agent.svg",
        summary:
          "Incident triage and ops agent for parsing Linux system and application error logs, correlating failure signatures to root causes, and inspecting validated structured LLM response envelopes.",
        sourceUrl: "https://github.com/ronakgupta03/Linux-Incident-Triage-Agent",
        details: [
          "Parses Linux system, service, and kernel logs to isolate recurring error signatures, failing units, and timeline anomalies before synthesis.",
          "Wraps OpenAI SDK tool calls with strict structured response envelopes so root-cause hypotheses, severity classifications, and remediation commands remain inspectable and auditable.",
          "Designed for repeatable CLI-driven triage workflows with clear separation between raw log evidence and model-generated diagnostic steps.",
        ],
      },
    ],
  },
  {
    id: "systems",
    title: "Systems, Networking & Infrastructure",
    subtitle: "Kernel-level routing, DNS wire protocols, storage engines, and cryptographic analysis.",
    projects: [
      {
        id: "netweaver",
        title: "NetWeaver",
        stack: "go · cgroups v2 · ebpf · nftables · bubbletea",
        date: "Nov 2026",
        image: "/images/projects/netweaver.svg",
        slug: "netweaver",
        sourceUrl: "https://github.com/ronakgupta03/netweaver",
        summary:
          "Per-application Linux network interface routing system in Go. Places process trees into cgroups v2 and steers traffic via eBPF cgroup_skb (with automatic nftables fallback) and policy-based routing — controlled via Bubbletea TUI, CLI, Waybar module, or embedded SSE web dashboard.",
        result: "Per-app interface routing without restarting apps or changing default gateway",
        details: [
          "Split architecture: unprivileged client (Bubbletea TUI, CLI, Waybar JSON module, embedded SSE web dashboard on 127.0.0.1:8088) communicates over a Unix domain socket to the root daemon (netweaverd).",
          "Assigns apps and process trees to per-interface cgroups v2; eBPF cgroup_skb classifier (with automatic nftables fallback) sets fwmarks, enforces token-bucket egress rate caps and kill-switch drops, and routes via PBR.",
          "Includes a zero-leak first-packet launcher (netweaver run), smart virtual profiles (@low-latency, @high-bandwidth, @unmetered, @bulk), RTNetlink hotplug, active RTT/jitter/loss probing, and failover/strict policies.",
          "Supports gateway-less L3 VPN/tunnel routing (wg0/tun0), per-interface DNS DNAT isolation, domain/CIDR split-tunneling, and daily metered quotas with auto-quarantine.",
        ],
      },
      {
        id: "dns-sinkhole",
        title: "DNS Sinkhole",
        stack: "go · rfc 1035 · udp · lru cache",
        date: "Nov 2026",
        image: "/images/projects/dns-sinkhole.svg",
        slug: "dns-sinkhole",
        sourceUrl: "https://github.com/ronakgupta03/dns-sinkhole",
        summary:
          "Concurrent Go UDP DNS sinkhole built on pure stdlib networking with a custom RFC 1035 binary packet parser, O(1) wildcard blocklist/whitelist engine, TTL-aware LRU cache, JSONL telemetry, and an embedded live web dashboard.",
        result: "Pure Go stdlib RFC 1035 parser · O(1) blocklist · embedded live dashboard",
        details: [
          "Custom RFC 1035 wire parser and builder handling 12-byte header bitwise flags, 0xC0 name-compression pointer decoding, and transaction ID/TTL rewriting.",
          "O(1) map + parent-subdomain wildcard blocklist/whitelist engine with offline fallback and online hosts updater, answering blocked queries with 0.0.0.0 / :: or NXDOMAIN.",
          "Thread-safe TTL-aware LRU response cache paired with an upstream UDP forwarder supporting secondary failover (8.8.8.8:53, 1.1.1.1:53).",
          "Ships with a bundled CLI probe, hex packet inspector, and benchmark tool (dnsprobe), JSONL telemetry logging, and an embedded real-time web dashboard.",
        ],
      },
      {
        id: "schemaforge",
        title: "SchemaForge",
        stack: "python · postgresql · ast · alembic",
        date: "Aug 2026",
        image: "/images/projects/schemaforge.svg",
        slug: "schemaforge",
        sourceUrl: "https://github.com/ronakgupta03/schemaforge",
        summary:
          "Autonomous AST-aware database migration and refactoring agent that builds deterministic impact graphs across PostgreSQL catalogs and Python application call-sites, verifies migrations in isolated sandboxes, and coordinates zero-downtime rollouts.",
        result: "Zero-Downtime Safe",
        details: [
          "Pairs live PostgreSQL catalog inspection (constraints, indexes, EXPLAIN ANALYZE plans) with static Python AST and SQL traversal to build a deterministic schema-to-code impact graph.",
          "Drafts Alembic migrations and backward-compatible views/dual-write triggers, validating parity and zero query regressions inside an isolated Daytona sandbox.",
          "Enforces a mandatory human approval gate showing exact DDL diffs and single-transaction rollback plans before any production cutover.",
        ],
      },
      {
        id: "minireldb",
        title: "MiniRelDB",
        stack: "java · b+ trees · wal · sql",
        date: "Aug 2026",
        image: "/images/projects/minireldb.svg",
        slug: "minireldb",
        sourceUrl: "https://github.com/ronakgupta03/MiniRelDB",
        summary:
          "Relational database engine built from scratch in Java, implementing SQL parsing and Volcano-model query execution, fixed-size page storage with buffer pool eviction, B+ Tree indexing, hash joins, and WAL-based crash recovery.",
        result: "10K+ records · page storage, B+ Tree indexing & WAL recovery",
        details: [
          "Fixed-size heap page storage and buffer manager mapping disk blocks to memory frames with dirty-page tracking and eviction.",
          "B+ Tree indexing for O(log n) point and range lookups alongside an in-memory hash join operator benchmarked on 10K+ records.",
          "Write-Ahead Logging (WAL) with Log Sequence Numbers (LSNs) and an ARIES-style Analysis/Redo/Undo recovery protocol for transactional durability.",
        ],
      },
      {
        id: "rng-security",
        title: "Random Number Generators: Security Analysis",
        shortTitle: "RNG Security Analysis",
        stack: "python · c/c++ · blake3 · nist sp 800-22",
        date: "Jul 2026",
        image: "/images/projects/rng-security.svg",
        slug: "rng-security",
        summary:
          "Security and statistical analysis of standard-library PRNGs across C/C++, Python, and Java, paired with custom BLAKE3 counter-mode cryptographic generators (B3CTR & B3GUARD) with entropy mixing, reseeding, and bias-free sampling.",
        result: "17/17 NIST SP 800-22 statistical tests",
        details: [
          "Evaluated predictability and state-recovery weaknesses in default non-cryptographic PRNGs across C/C++, Python, and Java.",
          "Implemented B3CTR (counter-mode BLAKE3 CSPRNG) and B3GUARD (continuous entropy mixing and automatic reseeding for post-compromise recovery).",
          "Eliminated modulo bias via rejection sampling and validated output bitstreams across all 17 statistical tests in the NIST SP 800-22 suite.",
        ],
      },
    ],
  },
  {
    id: "desktop-web",
    title: "Desktop, Hardware & Web",
    subtitle: "Wayland compositing, embedded LED hardware, native graphics, and web platforms.",
    projects: [
      {
        id: "hyprland-dotfiles",
        title: "Hyprland Dotfiles",
        stack: "hyprland · quickshell · qml · matugen · waybar · swayfx",
        date: "Oct 2026 – Present",
        status: "Ongoing",
        image: "/images/projects/hyprland-dotfiles.svg",
        slug: "hyprland-dotfiles",
        sourceUrl: "https://github.com/ronakgupta03/hyprland-dotfiles",
        summary:
          "Continuously updated Material You Hyprland & SwayFX desktop environment themed end-to-end from the wallpaper via matugen — combining Waybar, rofi, and a custom Quickshell QML shell layer with zero-restart live recoloring.",
        result:
          "Live Material You theming across bar, shell, GTK/Qt, terminals, lock screen & cava visualizer · dual Hyprland/SwayFX parity",
        details: [
          "Wallpaper carousel (Super+Shift+W) cross-fades previews and live-recolors the bar, window borders, GTK/Qt apps, and terminals via matugen with no restart.",
          "Custom Quickshell QML layer provides a Dashboard (media, 7-day weather, system gauges, focus timer, GitHub tab), Control Centre, notification daemon, OSD, and PAM ext-session-lock with hyprlock fallback.",
          "Includes a live Settings hub (gaps, blur, display scale/VRR), searchable keybind cheatsheet, gpu-screen-recorder capture menu, NVIDIA RTX 2050 tuning, and 1:1 SwayFX keybind coexistence.",
        ],
      },
      {
        id: "quickshell-fight-lock",
        title: "Quickshell Fight Lock",
        stack: "qml · wayland · pam · canvas",
        date: "Nov 2026",
        image: "/images/projects/quickshell-fight-lock.png",
        slug: "quickshell-fight-lock",
        sourceUrl: "https://github.com/ronakgupta03/quickshell-fight-lock",
        summary:
          "Fighting-game Wayland lock screen for Quickshell where every keystroke lands a strike and chains combos, submitting the right password delivers a finisher to unlock, and a wrong password triggers an antagonist counter-attack.",
        result: "60 FPS QML Canvas skeletal fighter · ext-session-lock-v1 + PAM",
        details: [
          "Extracts 24 FPS skeletal choreography (Idle, Hit, Windup) from fighters.glb via Python into JSON and interpolates at 60 FPS in pure QML Canvas — no Bevy or QtQuick3D plugin required.",
          "Rapid password typing chains HIT / SUPER COMBO! / HYPER COMBO! states with impact frames, shockwaves, sparks, and trauma-based camera and login-card shake.",
          "Secured via Wayland ext-session-lock-v1 (WlSessionLock) and PamContext (hyprlock PAM) with IPC commands (lock, preview, toggleFight, status) and hypridle integration.",
        ],
      },
      {
        id: "diy-monitor-ambient-light",
        title: "DIY Monitor Ambient Light",
        shortTitle: "Monitor Ambient Light",
        stack: "esp32 · ws2812b · wled · hyperhdr",
        date: "Oct 2026",
        image: "/images/projects/diy-monitor-ambient-light.svg",
        slug: "diy-monitor-ambient-light",
        sourceUrl: "https://github.com/ronakgupta03/diy-monitor-ambient-light",
        summary:
          "Real-time monitor-synced Ambilight built with an ESP32, 60 LED/m WS2812B LEDs, WLED firmware, and HyperHDR — streaming screen-edge colors over local Wi-Fi via low-latency UDP/DDP with Linux Wayland PipeWire scripts.",
        result: "< 50 ms real-time edge color sync over Wi-Fi UDP/DDP",
        details: [
          "Captures real-time screen edges through HyperHDR (hardware-accelerated PipeWire on Linux Wayland, X11, Windows DXGI, macOS) and streams color frames via UDP/DDP to an ESP32 running WLED.",
          "Circuit drives a 60 LED/m WS2812B strip from ESP32 GPIO 18 through a 330–470 Ω damping resistor on a shared-ground 5V DC supply with software current limiting.",
          "Includes tuned HyperHDR/WLED JSON presets, Wayland launcher and serial-permission helper scripts, and standalone WLED bias lighting when the PC is off.",
        ],
      },
      {
        id: "tuxpages",
        title: "TuxPages",
        stack: "postgresql · smtp/tls · auth",
        date: "Jul 2026",
        image: "/images/projects/tuxpages.svg",
        slug: "tuxpages",
        liveUrl: "https://www.tuxpages.tech/",
        liveLabel: "Visit website",
        summary:
          "Technical research journal and publishing platform co-developed without BaaS — featuring custom session authentication, role-based content management, PostgreSQL persistence, and secure SMTP/TLS transactional email delivery.",
        result: "50+ registered users · 20+ published blogs",
        details: [
          "Custom stateful session authentication built with HTTP-only cookies, bcrypt password hashing, and role-based access control for publishing workflows.",
          "PostgreSQL relational schema managing users, sessions, and concurrent article updates without external BaaS dependencies.",
          "Hand-configured SMTP over TLS transporter for password resets and notifications with strict input sanitization and environment-isolated secrets.",
        ],
      },
      {
        id: "games-sdl2",
        title: "Games Using SDL2",
        stack: "c · sdl2 · graphics",
        date: "Jun 2026",
        image: "/images/projects/games-sdl2.svg",
        slug: "games-sdl2",
        sourceUrl: "https://github.com/ronakgupta03/Games_in_SDL2",
        summary:
          "Collection of native C games built from scratch with SDL2, implementing fixed-structure game loops, real-time keyboard and window event handling, custom collision detection, and manual memory management.",
        details: [
          "Modular C architecture separating event handling, state updates, physics, and SDL2 texture/shape rendering into dedicated compilation units.",
          "Implemented custom AABB collision detection and resolution for a 2D platformer alongside a state-machine-driven Tic-Tac-Toe UI pipeline.",
          "Explicit lifecycle tracking and teardown of all dynamically allocated textures and entities to eliminate heap leaks on exit.",
        ],
      },
    ],
  },
];
