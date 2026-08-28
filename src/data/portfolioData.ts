import { DeveloperProfile, ProjectItem, ExperienceItem, AchievementItem, PatentItem, CertificationItem, SkillGroup } from '../types';

export const developerProfile: DeveloperProfile = {
  name: "Sowdeeswari K",
  role: "Full Stack Developer & ECE Engineer",
  subtitle: "Building resilient distributed web systems, IoT telemetry pipelines & AI workflows",
  email: "sowdeeswari282@gmail.com",
  linkedin: "https://www.linkedin.com/in/sowdeeswari-k-59a6742b5/",
  github: "https://github.com/Sowdeeswarikrishnasamy",
  githubUsername: "Sowdeeswarikrishnasamy",
  phone: "+91-8838864734",
  location: "Coimbatore & Dindigul, Tamil Nadu, India",
  educationSummary: "B.E. Electronics & Communication Engineering (2023 - 2027) • CGPA 8.40",
  cgpa: "8.40 / 10.0",
  openToWork: true,
  avatarUrl: "https://github.com/Sowdeeswarikrishnasamy.png",
  careerObjective: "Extremely motivated and technically sound Electronics and Communication Engineering student with a strong foundation in technology, analytical thinking, and problem-solving. Dedicated to ongoing learning, technology adaptation, and delivering cutting-edge, high-quality full-stack and embedded solutions.",
  bio: "Full Stack Engineer & Hardware Explorer with hands-on experience building real-world spatial verification platforms (IIT Madras), low-latency WebSockets messaging, CRM automation systems, and patented AI triage kiosks. National Finalist at IIT Madras DPI Innovation Hackathon."
};

export const projectsData: ProjectItem[] = [
  {
    id: "holosense",
    title: "HoloSense Spatial Address Verification System",
    subtitle: "IIT Madras DPI Innovation Hackathon Finalist Project",
    affiliation: "IIT Madras Hackathon",
    date: "Jan 2026",
    category: "Full Stack",
    description: "A high-precision web platform that verifies real-world physical addresses globally using OpenStreetMap API, renders interactive geocoding with confidence scoring, and executes batch multi-address validations with instant audit reports.",
    highlights: [
      "Engineered global address resolution algorithms with confidence rating & fuzzy string scoring.",
      "Integrated OpenStreetMap API & Leaflet.js for interactive geo-fenced pin-drops and spatial boundary inspection.",
      "Implemented a 5G Edge simulation dashboard, containerized with Docker, and deployed on Render cloud infrastructure.",
      "Enabled batch validation workflows capable of exporting detailed forensic verification reports."
    ],
    tools: ["Java", "JavaScript", "OpenStreetMap API", "Leaflet.js", "Chart.js", "Docker", "Render", "HTML5", "CSS3"],
    githubUrl: "https://github.com/Sowdeeswarikrishnasamy/Holosense-global-server",
    liveUrl: "https://holosense-global-server.onrender.com",
    featured: true,
    stars: 12,
    iconName: "MapPin",
    architectureDetails: "Client (Leaflet.js/Tailwind) -> Java Core Routing Engine -> OpenStreetMap Geocoder -> Docker Container on Render -> 5G Edge Telemetry Simulation",
    metrics: [
      { label: "Confidence Accuracy", value: "98.4%" },
      { label: "Batch Process Speed", value: "< 250ms/req" },
      { label: "Deployment", value: "Docker / Render" }
    ]
  },
  {
    id: "realtime-chat",
    title: "Real-Time Secure Chat Application",
    subtitle: "Low-Latency Concurrency & JWT Authentication Engine",
    affiliation: "Codec Technologies",
    date: "Feb 2026",
    category: "Realtime",
    description: "An instant messaging ecosystem architected with Node.js and WebSocket technology, featuring sub-50ms message propagation, bidirectional event streaming, and cryptographically verified JWT user sessions.",
    highlights: [
      "Architected bidirectional persistent WebSocket connections with automatic heartbeat reconnect logic.",
      "Integrated JWT authentication guards with tamper-proof token rotation and user session isolation.",
      "Optimized backend buffer throughput to support dozens of concurrent chat rooms with zero message drops.",
      "Designed an elegant dark-mode UI with typing indicators, presence tracking, and delivery receipts."
    ],
    tools: ["Node.js", "WebSocket", "Socket.io", "JavaScript", "JWT", "Express", "Tailwind CSS"],
    githubUrl: "https://github.com/Sowdeeswarikrishnasamy/Real-Time-Secure-Chat-Application-JWT-Socket.io-",
    featured: true,
    stars: 8,
    iconName: "MessageSquare",
    architectureDetails: "React Client -> Secure WS / WSS Gateway -> Node.js Event Loop -> JWT Auth Middleware -> Room Broadcast Broker",
    metrics: [
      { label: "Message Latency", value: "< 45ms" },
      { label: "Concurrency", value: "Multi-room" },
      { label: "Security", value: "JWT + SSL" }
    ]
  },
  {
    id: "mini-crm",
    title: "Client Lead Management System (Mini CRM)",
    subtitle: "Data-Driven Customer Lifecycle & Sales Pipeline Engine",
    affiliation: "Codec Technologies",
    date: "Feb 2026",
    category: "Full Stack",
    description: "A database-driven CRM automation platform designed to centralize client interactions, track lead conversion velocity, manage multi-stage sales pipelines, and eliminate manual followup overhead.",
    highlights: [
      "Built relational SQL schema models for rapid query indexing, lead segmentation, and interaction logging.",
      "Automated sales task scheduling and deadline alerts to improve pipeline velocity by 40%.",
      "Created dynamic visual reporting tables with search, multi-column sorting, and lead status toggling.",
      "Implemented secure role authorization for sales representatives and managerial oversight."
    ],
    tools: ["HTML5", "CSS3", "JavaScript", "SQL", "Node.js", "Express", "RESTful API"],
    githubUrl: "https://github.com/Sowdeeswarikrishnasamy/FUTURE_FS_02",
    featured: true,
    stars: 6,
    iconName: "TrendingUp",
    architectureDetails: "Frontend Dashboard -> Express REST Endpoints -> SQL Database Layer -> Automated Lead Tracker & Exporter",
    metrics: [
      { label: "Pipeline Stages", value: "5 Custom Stages" },
      { label: "Query Efficiency", value: "Indexed SQL" },
      { label: "Lead Tracking", value: "Real-time" }
    ]
  },
  {
    id: "patent-civic-kiosk",
    title: "AI-Powered Smart Civic Complaint System",
    subtitle: "Patented Automated Grievance Classifier & Router",
    affiliation: "Suvidha Hackathon / Patent Filed",
    date: "Mar 2026",
    category: "AI & System",
    description: "An intelligent public administration platform leveraging Java & JS automation to parse citizen complaints, auto-classify urgency levels, predict municipal department assignments, and track lifecycle resolution.",
    highlights: [
      "Filed Intellectual Property Patent for automated complaint classification, prioritization, and tracking workflows.",
      "Integrated natural language parsing heuristics to detect emergency levels and municipal routing tags.",
      "Eliminated manual dispatch delays through automatic municipal department dispatch pipelines.",
      "Constructed citizen transparency kiosk views with ticket lookup, SMS alert hooks, and SLA countdowns."
    ],
    tools: ["JavaScript", "Java", "AI NLP Routing", "Backend Integration", "SQL", "HTML5/CSS3"],
    githubUrl: "https://github.com/Sowdeeswarikrishnasamy/smartcivickiosk_suvidha",
    featured: true,
    stars: 15,
    iconName: "Cpu",
    architectureDetails: "Citizen Kiosk UI -> Intelligent NLP Classifier -> Priority Queue -> Departmental Dispatch Engine -> Resolution Audit Log",
    metrics: [
      { label: "Patent Status", value: "Filed (Mar 2026)" },
      { label: "Hackathon Standing", value: "Rank 10 National" },
      { label: "Classification", value: "Auto Categorized" }
    ]
  },
  {
    id: "classroom-automation",
    title: "High-Tech Smart Classroom Automation",
    subtitle: "Embedded IoT Microcontroller Power Optimization",
    affiliation: "V.S.B College of Engineering",
    date: "Dec 2024",
    category: "IoT & Hardware",
    description: "An embedded IoT automation system utilizing Arduino microcontrollers and optimized Embedded C firmware to regulate classroom electrical appliances intelligently based on real-time environmental sensory feedback.",
    highlights: [
      "Programmed Arduino hardware controllers in Embedded C for PIR motion detection and ambient lux sensors.",
      "Engineered automated relay switching algorithms to reduce idle classroom energy consumption by up to 35%.",
      "Calibrated fault-tolerant sensor interrupt routines for continuous, uninterrupted operation.",
      "Integrated manual override fail-safes alongside automated power conservation modes."
    ],
    tools: ["Embedded C", "Arduino IDE", "Microcontrollers", "Relay Logic", "PIR & Lux Sensors", "Hardware Interfacing"],
    githubUrl: "https://github.com/Sowdeeswarikrishnasamy",
    featured: false,
    stars: 4,
    iconName: "Radio",
    architectureDetails: "Sensor Array (PIR, LDR) -> Arduino Microcontroller (Embedded C) -> Optocoupler Relays -> Classroom Load Management",
    metrics: [
      { label: "Energy Saved", value: "~35%" },
      { label: "Firmware", value: "Embedded C" },
      { label: "Response Time", value: "< 100ms" }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "codec-tech",
    role: "Full Stack Developer Intern",
    company: "Codec Technologies",
    location: "Mumbai, Maharashtra, India",
    mode: "Remote",
    period: "Jan 2026 – Feb 2026",
    type: "Internship",
    highlights: [
      "Developed 3 full-stack enterprise applications independently using Java, JavaScript, React, Node.js, and SQL.",
      "Implemented end-to-end software lifecycles including UI UX design, RESTful API architecture, state management, and database normalization.",
      "Engineered real-time WebSocket communication channels and modular CRM automation pipelines with strict code review standards."
    ],
    skills: ["Java", "JavaScript", "React", "Node.js", "Express", "SQL", "WebSockets", "REST APIs"]
  },
  {
    id: "bsnl-intel",
    role: "Industrial Trainee",
    company: "Intel Bharat – BSNL",
    location: "Udumalpet, Tamil Nadu, India",
    mode: "On-site",
    period: "Jan 2024 – Feb 2024",
    type: "Industrial Training",
    highlights: [
      "Completed comprehensive industrial training in modern telecom network infrastructure, optical routing, and switching equipment.",
      "Observed network operations and guided practice across multiple active BSNL deployment sites and telecom central exchanges.",
      "Strengthened practical understanding of RF propagation, high-capacity multiplexing, and communication system failover designs."
    ],
    skills: ["Telecom Networks", "Optical Fiber", "Network Infrastructure", "Switching & Routing", "Signal Systems"]
  }
];

export const achievementsData: AchievementItem[] = [
  {
    id: "iit-madras-hackathon",
    title: "National Finalist — Digital Address DPI Innovation Hackathon",
    organizer: "IIT Madras",
    date: "Jan 2026",
    badgeType: "National Finalist",
    description: "Selected among top nationwide engineering teams for creating HoloSense, a high-throughput spatial geocoding and 5G edge verification framework for India's Digital Public Infrastructure.",
    tags: ["IIT Madras", "DPI Innovation", "National Finalist", "Spatial Systems"]
  },
  {
    id: "suvidha-hackathon",
    title: "Rank 10 — Suvidha National Level Hackathon (Phase 1)",
    organizer: "Suvidha Innovation Challenge",
    date: "Mar 2026",
    rank: "Rank 10 Nationally",
    badgeType: "Top 10 Rank",
    description: "Achieved Top 10 national ranking with the Smart Civic Kiosk project, presenting automated AI complaint triage and municipality routing to an expert jury panel.",
    tags: ["National Rank 10", "AI Civic Tech", "Patent Backed", "GovTech"]
  },
  {
    id: "quantumard-hackathon",
    title: "Hackathon Participant — Phase 2 Final Round",
    organizer: "Quantumard Technologies",
    date: "Feb 2026",
    badgeType: "Participant",
    description: "Competed in high-intensity software architecture hackathon developing full-stack distributed web tools and real-time backend integrations.",
    tags: ["Hackathon", "Quantumard", "Distributed Systems"]
  }
];

export const patentData: PatentItem = {
  id: "patent-2026",
  title: "AI-Powered Complaint Management System",
  date: "March 2026",
  status: "Patent Filed & Documented",
  description: "An architected multi-tiered AI and algorithmic decision system using Java and JavaScript backend pipelines to automate complaint classification, prioritization scoring, dynamic municipal routing, and resolution SLA audits without human latency.",
  keyFeatures: [
    "Algorithmic urgency heuristic detection & severity indexing",
    "Automated routing matrix to respective civic departments",
    "Real-time ticket state progression & public audit trail",
    "Reduces triage overhead and dispatch latency by > 70%"
  ],
  tools: ["Java", "JavaScript", "AI Decision Trees", "SQL", "REST API", "Docker"],
  repoUrl: "https://github.com/Sowdeeswarikrishnasamy/smartcivickiosk_suvidha"
};

export const certificationsData: CertificationItem[] = [
  {
    id: "cert-frontend",
    title: "Complete Front End Development Journey",
    issuer: "Infosys Springboard",
    date: "Jan 2026",
    skills: ["HTML5", "CSS3", "JavaScript ES6+", "Responsive UI", "DOM Manipulation", "Web Standards"]
  },
  {
    id: "cert-iot",
    title: "Internet of Things (IoT) Specialization",
    issuer: "Infosys Springboard",
    date: "May 2025",
    skills: ["IoT Architectures", "Sensor Networks", "Microcontroller Interfacing", "MQTT", "Hardware Protocols"]
  },
  {
    id: "cert-genai",
    title: "Generative AI in Data Analytics",
    issuer: "Coursera",
    date: "May 2025",
    skills: ["Generative AI", "Data Analytics", "Prompt Engineering", "Predictive Modeling", "Workflow Automation"]
  }
];

export const skillGroupsData: SkillGroup[] = [
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Java", level: 88, experience: "Core Java, OOP, Multi-threading, Backend Engines", featured: true },
      { name: "JavaScript (ES6+)", level: 92, experience: "Modern Async/Await, WebSockets, DOM, Node.js", featured: true },
      { name: "SQL", level: 85, experience: "Relational Design, Complex Queries, Indexing", featured: true },
      { name: "Embedded C", level: 80, experience: "Arduino firmware, sensor interrupts, microcontrollers" }
    ]
  },
  {
    category: "Full Stack & Web Technologies",
    icon: "Globe",
    skills: [
      { name: "React 19 & TypeScript", level: 90, experience: "SPA architecture, Hooks, state management, Motion", featured: true },
      { name: "Node.js & Express", level: 88, experience: "REST API engineering, middleware, JWT auth", featured: true },
      { name: "WebSocket & Socket.io", level: 86, experience: "Real-time bidirectional low-latency events", featured: true },
      { name: "HTML5 & Tailwind CSS", level: 95, experience: "Responsive interfaces, accessibility, CSS grid", featured: true }
    ]
  },
  {
    category: "Hardware, Telecom & Cloud",
    icon: "Cpu",
    skills: [
      { name: "Docker & Cloud Deploy", level: 82, experience: "Containerization, Render deployment, 5G simulation", featured: true },
      { name: "OpenStreetMap & Leaflet.js", level: 90, experience: "Geocoding, interactive maps, spatial analysis", featured: true },
      { name: "Arduino & IoT Hardware", level: 84, experience: "Sensor integration, automation, energy efficiency" },
      { name: "Telecom Infrastructure", level: 80, experience: "BSNL optical networking, RF basics, switching" }
    ]
  },
  {
    category: "Tools & Engineering Practices",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: 94, experience: "Version control, branching, PR workflows, CI/CD", featured: true },
      { name: "VS Code & Debugging", level: 92, experience: "Full dev environment, linting, extensions" },
      { name: "Data Structures & Algorithms", level: 80, experience: "Arrays, LinkedLists, Trees, HashMaps, Search" },
      { name: "Agile & Team Leadership", level: 88, experience: "Hackathon project pitching, problem solving" }
    ]
  }
];

export const educationData = [
  {
    degree: "B.E. Electronics and Communication Engineering",
    institution: "V.S.B College of Engineering Technical Campus",
    location: "Coimbatore, Tamil Nadu",
    period: "2023 - 2027",
    score: "CGPA: 8.40 / 10.0",
    status: "Currently Pursuing (3rd Year)",
    highlights: "Focus on Embedded Systems, Signal Processing, Computer Networks, and Full Stack Software Systems."
  },
  {
    degree: "XII - Higher Secondary Certificate",
    institution: "Government Girls Higher Secondary School",
    location: "Dindigul, Tamil Nadu",
    period: "2022 - 2023",
    score: "Percentage: 80.5%",
    status: "Completed",
    highlights: "Higher Secondary with distinction in Physics, Chemistry, Mathematics, and Computer Science."
  }
];
