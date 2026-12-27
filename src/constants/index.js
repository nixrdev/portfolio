export const EXPERIENCES = [
  {
    year: "Feb 2026 – Present",
    role: "Product Engineer",
    company: "Figmenta",
    location: "Milan, Italy (remote)",
    progression: "Joined as an SDE intern and earned a promotion to Product Engineer in August 2026.",
    project: { name: "Cadence", href: "#project-cadence" },
    description: "is the content automation platform I built from the first product decisions through launch. I owned the frontend, backend, and production infrastructure that paying clients use today.",
    highlights: [
      "Designed the content calendar, automated planning and scheduling, and integrated Google Calendar into the client workspace.",
      "Built social publishing with the Instagram Graph API and the YouTube and TikTok APIs, including OAuth, media import, and per-workspace permissions.",
      "Built the analytics dashboard clients use to track post performance, along with their inbox and AI workflows.",
      "Designed the media job queues and built the workers that process uploads. Images and short videos are ready to publish in under 20 seconds on average.",
    ],
    earlierWork: [
      "Reduced AI agent inference costs by 40%.",
      "Automated support workflows, cutting manual resolution time by 60%.",
      "Built production APIs serving more than 90 fashion brands.",
    ],
  },
  {
    year: "Apr 2026 – Present",
    role: "Open Source Developer",
    company: "AOSSIE",
    location: "Canberra, Australia (remote)",
    description: "Won gold and earned a $1,500 bounty for open-source contributions during Spring of Code 2026.",
  },
  {
    year: "July 2025 – Present",
    role: "Full Stack Developer Intern",
    company: "Bitwrap Technologies",
    location: "Ambala, Haryana, India",
    description: "Build and integrate features across the frontend and backend for business applications.",
  },
];

export const PROJECTS = [
  {
    id: "project-cadence",
    name: "Cadence",
    description:
      "I built Cadence from idea to launch. Clients use its calendar to plan campaigns, automate scheduling, publish across channels, and see how their posts perform in the analytics dashboard.",
    longDescription:
      "I built the planning automation and Google Calendar integration, then connected the publishing workflow to the Instagram Graph API, YouTube, and TikTok using OAuth and workspace permissions. Behind the dashboard, I designed the media processing queues. Large files upload to Cloudflare R2 in parts, and Inngest dispatches FFmpeg jobs with retries, leases, heartbeats, and per-workspace concurrency limits.",
    technologies: ["FFmpeg", "Inngest", "Cloudflare R2", "TypeScript", "Node.js", "Instagram Graph API", "YouTube API", "TikTok API", "OAuth"],
    features: [
      "Sub-20s media readiness for images and short-form video",
      "Resilient FFmpeg + Inngest worker with retries and leases",
      "Reduced Cloudflare R2 storage costs",
      "End-to-end integrations: Instagram, YouTube, TikTok, Calendar",
    ],
    liveLink: "https://app.cadence.figmenta.site",
    githubLink: "",
    videoLink: "",
  },
  {
    name: "VoxCtrl",
    description:
      "On-device voice command daemon in Go with local audio capture and speech-to-text — all client-side for zero cloud dependency.",
    longDescription:
      "An on-device voice-command daemon in Go with local audio capture and speech-to-text, keeping command processing fully client-side with zero cloud dependency. Leverages Goroutines and Channels for concurrent audio processing, achieving sub-1.5s response latency for real-time voice interaction. Packaged as a systemd daemon with SQLite session logging for always-on background execution across Linux devices.",
    technologies: ["Go (Golang)", "SQLite", "Linux", "systemd", "Speech-to-Text"],
    features: [
      "Zero-cloud on-device processing",
      "Sub-1.5s response latency with concurrent Goroutine processing",
      "systemd daemon packaging for always-on Linux execution",
      "SQLite session logging",
    ],
    liveLink: "",
    githubLink: "https://github.com/nixrdev/voxctrl",
    videoLink: "",
  },
  {
    name: "Agentic Industrial IoT Anomaly Control",
    description:
      "Agentic industrial anomaly-diagnosis platform combining real-time IoT telemetry, statistical fault detection, incident correlation, and historical retrieval.",
    longDescription:
      "An agentic industrial anomaly-diagnosis platform that combines real-time IoT telemetry, statistical fault detection, incident correlation, and historical retrieval to transform raw sensor data into traceable maintenance decisions. A decision engine evaluates anomaly strength, detector agreement, retrieval similarity, and data quality to recommend actions or escalate uncertain cases for human review. Built with an LLM explanation and observability pipeline where OpenTelemetry and SigNoz trace retrieval, inference latency, abstention reasons, operator actions, and outcomes.",
    technologies: ["IoT", "Go (Golang)", "OpenTelemetry", "SigNoz", "LLM", "LangGraph"],
    features: [
      "Real-time telemetry-driven anomaly diagnosis",
      "Decision engine with escalation for uncertain cases",
      "LLM explanation pipeline with policy-bound answers",
      "Observability via OpenTelemetry and SigNoz",
    ],
    liveLink: "",
    githubLink: "https://github.com/nixrdev/AI-Powered-Industrial-Anomaly-Detection",
    videoLink: "",
  },
  {
    name: "Four-in-a-Row",
    description:
      "A full-stack implementation of the classic Connect Four game featuring a React client with canvas graphics and a Go backend.",
    longDescription:
      "This repository hosts a complete client-server implementation of the Four-in-a-Row game. The client is built with React and Vite, utilizing Konva for high-performance canvas rendering and Framer Motion for smooth visual effects. The backend is powered by Go, designed to handle game logic and state management efficiently.",
    technologies: [
      "React.js",
      "Vite",
      "TypeScript",
      "Konva (Canvas)",
      "Framer Motion",
      "Zustand",
      "Go (Golang)",
    ],
    features: [
      "Interactive Konva canvas-based game board",
      "Real-time game state management with Zustand",
      "Smooth animations using Framer Motion",
      "Client-server architecture",
      "Scalable Go backend structure",
    ],
    liveLink: "https://4-rows-game.vercel.app/",
    githubLink: "https://github.com/nixrdev/4_rows_game",
    videoLink: "",
  },
  {
    name: "DTIX",
    description:
      "Full Stack ticketing & NFT marketplace platform on Node.js, MongoDB, and Redis with a real-time auction engine and Stripe payments.",
    longDescription:
      "A ticketing platform with backend on Node.js, MongoDB, and Redis solving concurrent seat selection and race conditions during high-demand sales. Features a real-time auction engine over WebSockets (Socket.io) with sub-100ms bid propagation across distributed bidders. Integrated Stripe payments and a production NFT ticketing system on Vercel with payment flow and digital ownership verification.",
    technologies: [
      "Node.js",
      "MongoDB",
      "Redis",
      "Socket.io",
      "Stripe API",
      "WebSockets",
      "Vercel",
      "NFT",
    ],
    features: [
      "Concurrent seat selection handling under high-demand sales",
      "Real-time auction engine with sub-100ms bid propagation",
      "Stripe payment integration",
      "NFT ticketing with digital ownership verification",
    ],
    liveLink: "https://dtix.vercel.app/",
    githubLink: "https://github.com/nixrdev/dtix",
    videoLink: "",
  },
];
