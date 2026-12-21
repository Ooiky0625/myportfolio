// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Update this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Ooi Kwong Yang",
  handle: "ooiky",
  role: "Java backend developer",
  intro:
    "Java backend developer and Computer Science (Multimedia) student at Universiti Malaya. Previously a backend engineering intern at Ant International.",
  location: "Butterworth, Penang, Malaysia",
  university: "Universiti Malaya",
  status: "Looking for graduate roles in software, AI and automation engineering",
  email: "kwongyang78@gmail.com",
  photo: "/assets/images/portrait.jpg",
  // resume: "/resume.pdf", // ← drop a PDF into /public and uncomment to show a "Resume" link
  socials: {
    github: "https://github.com/Ooiky0625",
    linkedin: "https://www.linkedin.com/in/ooiky0625/",
    instagram: "https://www.instagram.com/oky_0625/",
  },
}

export const about = [
  "I build software end to end — from the interface people touch to the backend services behind it.",
  "Outside of work I tinker with VR, computer vision and UI design, and I'm always up for building something with good people.",
]

// shown as key / value rows under the About text
export const quickFacts = [
  { label: "based", value: "Penang, Malaysia" },
  { label: "studying", value: "B.CS (Multimedia), Universiti Malaya" },
  { label: "cgpa", value: "3.90" },
  { label: "previously", value: "Java Backend Engineer Intern, Ant International" },
]

export const experience = [
  {
    period: "Jul 2025 — Jan 2026",
    company: "Ant International",
    role: "Java Backend Engineer Intern",
    description:
      "Six months on the FX & settlement backend at Ant International (Alipay+, Antom, WorldFirst), shipping Java microservice features and production fixes.",
    // first `highlights` points are always visible; the rest sit behind "Show all"
    highlights: 3,
    points: [
      "Built RPC interfaces and a secure HTTP endpoint for a new middleware service that brings FX settlement orders from a separate trading system into the Antom merchant platform, without touching Antom's existing UI.",
      "Developed a new RPC interface for client-specific currency pairs and settlement tenors (T0/T1/T2) in the RFQ (Request-for-Quote) FX service, replacing a one-size-fits-all contract to make onboarding new clients easier.",
      "Root-caused a production incident where RFQ settlements ran a day early, then reworked the settlement-fetching logic behind a validation guard so other applications were unaffected.",
      "Carried settlement order IDs end-to-end — HTTP → RPC → repository → customer email attachments — so merchants can trace and filter settlement orders placed via API.",
      "Extended a dynamic FX pricing service with customer-aware queries and internal/external user handling that hides sensitive data from external users.",
      "Fixed missing T1 settlement summary emails by re-timing a scheduled job (validated from dev through pre-prod, grey and production) and wrote an automation test that checks settlement triggers update status records correctly.",
    ],
    stack: ["Java", "SOFABoot", "MyBatis", "SQL", "RPC", "REST", "JSON / XML"],
    certs: [
      "Basic Technical Competency",
      "Global Funds Network Business Knowledge",
      "Requirements R&D Process Management",
      "R&D Technology Risk Management",
    ],
  },
]

export const skillGroups = [
  { title: "Backend", items: ["Java", "SOFABoot", "Spring Boot", "MyBatis", "SQL", "RPC", "REST APIs"] },
  { title: "Automation", items: ["Scheduled jobs", "Automated testing", "Multi-environment release (dev → grey → prod)"] },
  { title: "AI & Vision", items: ["Python", "OpenCV", "Computer vision", "On-device ML (Android)"] },
  { title: "Languages", items: ["JavaScript", "C#", "HTML", "CSS"] },
  { title: "Frontend & Mobile", items: ["React", "Android Studio", "Firebase", "Responsive UI"] },
  { title: "XR", items: ["Unity", "VR development"] },
  { title: "Design & Tools", items: ["Figma", "UI/UX Design", "Git & GitHub", "Vercel"] },
]

// Projects are shown in this order; the first one gets the big slot.
// To add your FYP, copy one entry below, put it FIRST in this list, and add its images under
// public/assets/images/. Fields: id (unique), slug, title, year, kind, summary, cover, hero, stack,
// overview[], features[[title, text]], challenges[[title, text]], outcome, github, media { videos[], images[] }.
export const projects = [
  {
    id: "1",
    slug: "rhythm-of-ages",
    title: "Rhythm of Ages",
    year: "2024",
    kind: "VR Game",
    summary:
      "A VR rhythm game where players slice incoming blocks to the beat — built solo in Unity for Pesta Tanglung Universiti Malaya.",
    cover: "/assets/images/RythmOfAges-web.jpg",
    hero: "/assets/images/RythmProject.png",
    stack: ["Unity", "C#", "VR", "Android"],
    overview: [
      "Rhythm of Ages drops you into an immersive virtual world with a lightsaber in each hand. Coloured blocks fly towards you in sync with the music, and you slice each one in the right direction to score.",
      "Inspired by rhythm games like Beat Saber, it blends Chinese cultural motifs with neon, futuristic environments. The pace and angles ramp up as the track goes on, testing timing and coordination.",
    ],
    features: [
      ["Immersive VR environment", "A sci-fi world that reacts to the rhythm of the music, from glowing neon cities to futuristic landscapes."],
      ["Precision & timing", "Blocks are spawned on the beat; accurate, well-timed cuts and combos earn more points."],
      ["Live score counter", "Real-time feedback on accuracy and timing as you play."],
    ],
    challenges: [
      ["Starting from zero", "No prior VR experience — learned the whole pipeline through documentation, open-source projects and tutorials."],
      ["Solo delivery on a deadline", "Broke the project into small milestones to ship it in time for the event."],
      ["Deploying to the headset", "Tuned Unity's Android build settings and SDK versions until the APK installed and ran reliably on the VR device."],
    ],
    outcome:
      "Delivered for Pesta Tanglung Universiti Malaya, where the mix of cultural visuals and VR gameplay got strong positive feedback from players and organisers.",
    github: "https://github.com/Ooiky0625/RythmOfAges.git",
    media: {
      videos: [{ src: "/assets/videos/RythmOfAges.mp4", caption: "Gameplay demo" }],
    },
  },
  {
    id: "2",
    slug: "navai",
    title: "NavAi",
    year: "2024",
    kind: "AI, Android",
    summary:
      "An AI-powered driving assistant with smart navigation, an auto-recording dashcam, and real-time lane and object detection to make roads safer.",
    cover: "/assets/images/NavAI.png",
    hero: "/assets/images/NavAiProfile.png",
    stack: ["Android Studio", "Firebase", "OpenCV", "Maps API"],
    overview: [
      "NavAi is an Android app that combines navigation, a dashcam and on-device computer vision in one place, with the goal of reducing road accidents and supporting smarter, safer transport.",
      "While driving, the camera feed is analysed in real time to detect cars and lane markings, the trip is recorded with speed and timestamp overlays, and the dashcam view stays in sync with the map.",
    ],
    features: [
      ["Real-time object detection", "Detects vehicles and other obstacles from the camera feed using OpenCV and a lightweight ML model."],
      ["Lane detection", "Tracks lane markings to help the driver stay in lane."],
      ["Integrated dashcam", "Auto-records trips with timestamp and speed overlays, synced with the live map position."],
      ["Voice & hands-free", "Voice guidance plus Google Assistant integration for hands-free commands."],
    ],
    challenges: [
      ["Battery drain", "Running navigation, recording and AI together is expensive — switched to a lightweight model that keeps good accuracy with less compute."],
      ["Unreliable lane markings", "Detection depends heavily on road condition, so a real-time feedback system tells the driver when confidence is low."],
      ["Lag on low-end phones", "Fixed the dashcam frame rate so AI inference and recording can run together smoothly."],
    ],
    outcome:
      "A working prototype that runs detection, recording and navigation simultaneously on a phone — showing how affordable devices can add a layer of driver assistance.",
    github: null, // repo is private (ZYLIM0702/NavAi); add the URL back if it is made public
    media: {
      videos: [
        { src: "/assets/videos/CarDetection.mp4", caption: "Real-time car detection" },
        { src: "/assets/videos/LaneDetector.mp4", caption: "Lane detection" },
        { src: "/assets/videos/DashcamRecording.mp4", caption: "Dashcam recording with speed overlay" },
        { src: "/assets/videos/Map&Dashcam.mp4", caption: "Dashcam synced with the live map" },
      ],
    },
  },
  {
    id: "3",
    slug: "nba-gmanager",
    title: "NBA GManager",
    year: "2024",
    kind: "Full-stack Web",
    summary:
      "A basketball team-management system built on Spring Boot, where classic data structures power team building, route planning and injury tracking.",
    cover: "/assets/images/NBA.png",
    hero: "/assets/images/NBAProfile.jpeg",
    stack: ["Java", "Spring Boot", "JavaScript", "HTML/CSS"],
    overview: [
      "Built for the WIA1002 Data Structures course at Universiti Malaya, NBA GManager simulates running a real NBA team: managing players and contracts, building a roster under the salary cap and tracking performance.",
      "Admins manage the whole team, while guests get a fan site with rankings, player info and updates.",
    ],
    features: [
      ["Team builder", "Player profiles with radar charts for detailed stats, editable by admins."],
      ["Drag-and-drop roster", "Move players from the scouting pool into G/F/C slots with live salary-cap validation."],
      ["Journey planner", "DFS-based search for the shortest tour route starting from San Antonio."],
      ["Performance ranking", "Players ranked by an overall score computed from real NBA season stats."],
      ["Injury reserve stack", "A stack-based injury list for managing sidelined players."],
    ],
    challenges: [
      ["API limits", "The free balldontlie API tier couldn't return everything in one call, so data from several endpoints was merged into a clean CSV dataset."],
      ["Modelling city routes", "Stored NBA cities as an adjacency list and applied DFS to find the shortest path visiting each city once."],
      ["Enforcing team rules", "Built validation into roster formation with clear error prompts whenever a rule is broken."],
    ],
    outcome:
      "A big step towards real-world development — integrating several technologies, solving practical problems and collaborating as a team on a maintainable app.",
    github: "https://github.com/ZYLIM0702/WIA1002_Basketball.git",
    media: {
      images: [
        { src: "/assets/images/PlayerDetail.jpeg", caption: "Player detail view" },
        { src: "/assets/images/PlayerProfile.jpeg", caption: "Player profile" },
        { src: "/assets/images/LocationGraph.jpeg", caption: "City graph for the journey planner" },
        { src: "/assets/images/PlayerSelection.jpeg", caption: "Drag-and-drop player selection" },
        { src: "/assets/images/InjuryStack.jpeg", caption: "Injury reserve stack" },
      ],
    },
  },
]

export const education = [
  {
    period: "2023 — Present",
    school: "Universiti Malaya",
    degree: "Bachelor of Computer Science (Multimedia)",
    logo: "/assets/images/UM.png",
    highlight: "CGPA 3.90",
    description:
      "Specialising in multimedia computing — web development, UI/UX design and VR game development, with coursework in AI and advanced programming.",
    points: [
      "Committee, Pesta Tanglung UM 2023 — Multimedia & Technical",
      "Committee, Pesta Tanglung UM 2024 — Multimedia & Technical",
      "Committee, MyTech Career Fair 2025 — Sponsorship & Public Relations",
    ],
  },
  {
    period: "2022 — 2023",
    school: "Penang Matriculation College",
    degree: "Pre-University Programme",
    logo: "/assets/images/kmpp.png",
    highlight: "CGPA 4.00",
    description: "Mathematics, physics, chemistry and computer science.",
    points: [
      "Peer-Assisted Learning (PAL) tutor — Physics",
      "Top Scorer, Physics Alert 2022/2023",
      "President, Woodball Club",
      "1st Runner-up, Basketball — KAKOM 2022",
    ],
  },
  {
    period: "2017 — 2021",
    school: "SMJK Chung Ling Butterworth",
    degree: "Sijil Pelajaran Malaysia (SPM)",
    logo: "/assets/images/clb.png",
    highlight: "10A",
    description: "Robotics club and mathematics olympiad competitions alongside school.",
    points: [
      "Champion, IET Faraday Challenge (Penang) — 2018 & 2019",
      "5th place, IET Faraday Challenge (National) — 2019",
      "Sergeant & Vice President, Police Cadet Unit",
      "School librarian",
    ],
  },
]

// ─────────────────────────────────────────────────────────────
//  3D flow in the Experience section: the layered Java services I worked on.
//  Generic names only — no internal system names. `pos` is [x, y, z] in the scene.
//  Edges are [from, to] or [from, to, { rpc: true }] for calls between apps.
// ─────────────────────────────────────────────────────────────
export const systemFlow = {
  nodes: [
    { id: "portal", label: "merchant portal", pos: [-9, 1.2, 0], kind: "edge",
      text: "The merchant platform's frontend. It calls the app over HTTP. I worked with frontend developers to check that new fields and filters showed up correctly." },
    { id: "controller", label: "controller", pos: [-5.4, 1.2, 0.8],
      text: "Receives the HTTP request. I added settlement-order ID and trade-receive-mode parameters here so orders placed via API can be traced and filtered, and helped deliver an HTTP endpoint that serves settlement orders to the portal." },
    { id: "facade", label: "facade", pos: [-1.8, 1.2, -0.6],
      text: "The app's front desk: the interfaces it offers to its own controllers and, over RPC, to other apps. Callers only see this contract, so the services behind it can change freely." },
    { id: "service", label: "service", pos: [1.8, 1.2, 0.6],
      text: "Business logic. Mapped customers to their clients to return the right quote ID, returned client-specific currency-pair and tenor configuration, and hid sensitive fields from external users." },
    { id: "trading", label: "trading system", pos: [1.8, 3.8, -1.4], kind: "edge",
      text: "A separate app that holds FX settlement orders. Our service called it over RPC, then the orders went back up through the facade and controller to the merchant portal — without changing the portal's UI." },
    { id: "repository", label: "repository", pos: [5.4, 1.2, -0.4],
      text: "Data access with MyBatis. Customer IDs are passed down from the service so each client gets its own configuration." },
    { id: "database", label: "database", pos: [9, 1.2, 0.4], kind: "edge",
      text: "SQL for querying, validation and data-consistency checks." },
    { id: "scheduler", label: "scheduler", pos: [-3.6, -1.5, 0.4],
      text: "Re-timed a scheduled job so T1 settlement summary emails run after the orders exist — validated from dev through grey to production." },
    { id: "job", label: "settlement job", pos: [0.4, -1.5, -0.8],
      text: "After a production incident where settlements ran a day early, reworked the fetching logic behind a validation guard so other apps were unaffected." },
    { id: "email", label: "email service", pos: [4.4, -1.5, 0.6], kind: "edge",
      text: "Updated templates so customer emails carry settlement IDs for accurate record matching." },
    { id: "test", label: "automation test", pos: [0.4, -3.8, 0.6],
      text: "Wrote an automation test that checks settlement triggers update status records in the database." },
  ],
  edges: [
    ["portal", "controller"], ["controller", "facade"], ["facade", "service"],
    ["service", "trading", { rpc: true }],
    ["service", "repository"], ["repository", "database"],
    ["scheduler", "job"], ["job", "repository"], ["job", "email"], ["test", "job"],
  ],
  start: "service",
}
