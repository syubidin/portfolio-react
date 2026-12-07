const SITE = {
  name: "Syuby Alwi Akbar Attala",
  headline: ["Building", "digital", "solutions", "with purpose"],
  roles: ["Full Stack Developer", "Backend & Systems Developer", "Requirement Analysis"],
  status: "Open to entry-level roles",
  coords: "6.2397° S, 107.0015° E",

  photo: "assets/face.png",
  about: [
    "I wanted to make things that can solve real-world problems.",
    "Proficient in Java, Python, React and web development while also having a strong foundation in cloud technologies, database design, and software engineering principles.",
    "Would love to work in a collaborative environment where I can contribute to meaningful projects. Open to entry-level Backend, Full Stack, or Software Engineer roles."
  ],
  facts: [
    ["Based in", "Bekasi, Indonesia"],
    ["Studied", "Informatics Management, Politeknik LP3I Jakarta"],
    ["GPA", "3.70 / 4.00"],
    ["Languages", "English (TOEIC 945), Indonesian"]
  ],

  resume: "assets/resume.pdf",
  whatsapp: "https://wa.me/6289519850089?text=Halo%20Syuby,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi.",

  projects: [
    {
      year: "2026",
      category: "Freelance",
      title: "TechRevive: Refurbished Tech Storefront & Back-Office",
      text: "A bilingual (ID/EN), WhatsApp-assisted e-commerce storefront and admin back-office built for a Jabodetabek refurbished electronics reseller. Features spec-aware catalog filtering, typo-tolerant pg_trgm search, public order tracking with warranty claims and buyer reviews, plus an RBAC admin suite with zero-dependency Excel import and an automated pricing engine.",
      stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Prisma 6", "PostgreSQL", "Three.js", "GSAP", "Zod", "Cloudinary"],
      image: "assets/projects/techrevive.png",
      preview: "assets/projects/techrevive.mp4",
      demo: "https://techrevive-demo.vercel.app",
      repo: "https://github.com/syubidin/techrevive",
      caseStudy: {
        role: "Lead Full Stack Developer & Systems Architect",
        timeline: "Nov 2026 - Dec 2026",
        overview: "TechRevive transforms informal chat-and-spreadsheet second-hand electronics sales into a structured, transparent commerce platform without forcing a payment gateway on customers who prefer human consultation. Every unit goes through a Check QC pipeline, carries an honest A/B/C grade and 1-month warranty, and flows seamlessly from WhatsApp inquiry to public order tracking, invoice sharing, and post-delivery reviews.",
        challenges: [
          "Structuring multi-attribute hardware sales (RAM, storage, CPU, condition, A/B/C grading) into a fast storefront without adding payment gateway checkout friction.",
          "Delivering typo-tolerant product discovery and side-by-side unit comparison while keeping public pages cached and responsive on shared/budget hosting.",
          "Supporting bulk inventory onboarding via Excel and CSV templates without heavyweight spreadsheet dependencies or partial-import data corruption.",
          "Enforcing strict security, RBAC, and media storage hygiene across public tracking/review/warranty flows and multi-role admin operations."
        ],
        solutions: [
          "Built a bilingual (/id, /en) Next.js 15 App Router storefront with URL-synced spec filters, a 4-step Needs Finder, up-to-4-unit comparison, and pre-filled WhatsApp inquiry links.",
          "Implemented public order tracking (order code + WhatsApp verification) with a milestone stepper, shareable invoices, moderated buyer reviews (aggregateRating JSON-LD), and warranty claim tracking.",
          "Engineered a dependency-free .xlsx reader and writer on node:zlib with zip-bomb limits, styled dropdown templates, dry-run validation, and all-or-nothing database commits alongside a Rp 1.000-rounded pricing engine.",
          "Hardened authentication and forms using jose JWTs in __Host- cookies, Argon2 password hashing, per-request CSP nonces on admin/API routes, Cloudflare Turnstile, Zod validation, and server-side RBAC with Audit Logs.",
          "Optimized performance with ISR (unstable_cache) and centralized storefront revalidation, SQL-level WIB monthly aggregations for Chart.js, Cloudinary content-hash deduplication with PNG/WebP alpha-channel sniffing, and lazy-loaded Three.js/GSAP/anime.js motion."
        ],
        highlights: [
          "171 automated unit and integration tests passing on Node's built-in test runner (node --test)",
          "Zero-dependency Excel import/export engine with zip-bomb limits and atomic all-or-nothing transactions",
          "Typo-tolerant PostgreSQL pg_trgm search, 4-unit comparison, order tracking, warranty claims, and verified buyer reviews",
          "Multi-role RBAC back-office (Admin/Developer, Owner, Staff) with SLA alerts, scheduled cron maintenance, and full audit logging"
        ]
      }
    },
    {
      year: "2026",
      category: "Independent",
      title: "TETHER: Telemetry Integrity Gate",
      text: "A lightweight, CPU-first motorsport telemetry integrity prototype combining a compact Random Forest classifier, deterministic dropout/stuck rules, trusted cross-sensor baseline verification, and real-time streaming packet ingestion. Identifies when sensor signals may no longer be reliable before they reach downstream engineering decisions.",
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit", "FastAPI", "C++17", "Docker"],
      image: "assets/projects/tether.png?v=2",
      preview: "assets/projects/tether.mp4?v=2",
      demo: "https://tether-telemetry-integrity.streamlit.app/",
      repo: "https://github.com/syubidin/tether-telemetry-integrity",
      caseStudy: {
        role: "Lead ML & Systems Engineer",
        timeline: "Nov 2026",
        overview: "TETHER (Telemetry Health & Event Reliability Engine) is an integrity gate designed to sit upstream of race engineering analytics. It detects when sensor channels become unreliable — from packet dropouts and frozen values to sensor drift, isolated spikes, and electrical noise — before they cause false alarms or wasted trackside investigations.",
        challenges: [
          "Distinguishing legitimate vehicle dynamics (RPM varying with speed and gear) from genuine sensor faults without triggering overwhelming false positives.",
          "Detecting subtle sensor drift confidently when a single-channel trend alone is ambiguous and could represent real vehicle behavior.",
          "Keeping the integrity gate CPU-first, low-latency, and portable without GPU or external infrastructure dependencies.",
          "Ensuring real-time streaming ingestion correctly detects packet-sequence gaps and timestamp regressions without buffering an entire session."
        ],
        solutions: [
          "Implemented dual-layer architecture: deterministic rules (≥20% missing = DROPOUT; ≥72% flatline = STUCK) for hard alerts, plus a compact 64-tree Random Forest for ambiguous signal patterns.",
          "Built gear-conditioned RPM–speed cross-sensor baseline verification using robust linear regression; a healthy cross-sensor residual de-escalates false ML positives.",
          "Architected a one-packet-at-a-time bounded sliding-window streaming engine and optional FastAPI bearer-token ingestion REST endpoint.",
          "Developed optional C++17 native residual kernel via ctypes with automatic NumPy fallback for portability."
        ],
        highlights: [
          "32 automated unit and integration tests passing across Python 3.11 and 3.12",
          "94.5% macro-averaged accuracy on synthetic hold-out evaluation (330 windows, 6 classes)",
          "1.00 precision/recall on DROPOUT, STUCK, SPIKE, NOISE, RPM-drift, and accelerometer-bias controlled fault injections",
          "Real-time streaming with sequence gap detection, timestamp regression diagnosis, and duplicate packet rejection"
        ]
      }
    },
    {
      year: "2026",
      category: "Freelance",
      title: "Lectura AI: Academic Copilot & Cognitive Learning Engine",
      text: "A cognitive learning copilot built with Next.js 16, TypeScript, Tailwind CSS, GSAP, and Google Gemini AI. Deconstructs dense lecture slides into 15-minute bite-sized modules, predicts tricky exam traps from a professor's mindset, generates Pareto 80/20 cram schedules, and explains complex theories via the Feynman Technique.",
      stack: ["Next.js 16", "React 18", "TypeScript", "Tailwind CSS", "GSAP", "Google Gemini AI", "Zod", "REST APIs"],
      image: "assets/projects/lectura-ai.png",
      preview: "assets/projects/lectura-ai.mp4",
      demo: "https://lectura-ai-demo.vercel.app",
      repo: "https://github.com/syubidin/lectura-ai",
      caseStudy: {
        role: "Lead Full Stack & AI Prompt Architect",
        timeline: "Nov 2026",
        overview: "Lectura AI is a modern academic copilot and cognitive learning engine built to eliminate student cognitive overload, exam trap pitfalls, and late-night cram panics through evidence-based learning methodologies.",
        challenges: [
          "Parsing and structuring messy, unstructured, and diverse lecture notes without losing crucial academic semantics.",
          "Preventing runtime crashes caused by upstream LLM rate limits, network timeouts, or sudden API failures during live demos.",
          "Preventing cognitive overload through the UI: designing a minimalist, mobile-friendly interface with zero visual clutter.",
          "Enforcing strict output data integrity and type safety across all 4 distinct learning instruments."
        ],
        solutions: [
          "Architected Google Gemini 3 Flash REST integration with strict JSON MIME response enforcement and Zod runtime schema validation.",
          "Engineered a resilient Graceful Fallback Mode providing curated high-yield academic outputs when offline or during API quota limits.",
          "Formulated prompts grounded in cognitive science: Miller's Chunking Theory (15-min modules), Error-Driven Learning (exam trap prediction), and Pareto 80/20 time matrices.",
          "Implemented the Academic App Color Palette (Chambray, Bermuda Gray, Pigeon Post, Ronchi, Zest) with Space Grotesk typography, lightweight GSAP transitions, and responsive Segmented Control navigation.",
          "Built full Markdown (.md) export and clipboard synchronization for seamless workflows into Notion and Obsidian."
        ],
        highlights: [
          "Sub-2s end-to-end response latency with edge route handlers and multi-model failover",
          "100% strict TypeScript type coverage and zero client-side layout shifts",
          "Graceful offline demo capability guaranteeing uninterrupted presentation reliability",
          "Windows 1-click launcher automation (start-app.bat) for zero-friction client onboarding"
        ]
      }
    },
    {
      year: "2026",
      category: "Freelance",
      title: "PT Intimart Elang Perkasa Company Profile",
      text: "A corporate website built for PT Intimart Elang Perkasa (I.W. Group). Features responsive modern layouts, real-time product catalog filtering across FMCG and fashion lines, interactive count-up statistics, partner registration workflows, and WhatsApp inquiry routing.",
      stack: ["React 18", "Vite 6", "anime.js", "React Router", "Vanilla CSS", "Responsive Design", "Vercel"],
      image: "assets/projects/intimart.png",
      preview: "assets/projects/intimart.mp4",
      demo: "https://intimart.vercel.app",
      repo: "https://github.com/syubidin/intimart-react",
      caseStudy: {
        role: "Lead Front-End Developer & UI Designer",
        timeline: "Oct 2026",
        overview: "A modern corporate presence representing PT Intimart Elang Perkasa's multi-sector operations — spanning FMCG retail, Metafashion apparel, and strategic supplier partnerships.",
        challenges: [
          "Presenting distinct corporate divisions (Retail FMCG, Fashion, and Agricultural partnerships) under one unified brand identity.",
          "Delivering a lag-free product catalog experience with live search and multi-category filtering.",
          "Ensuring high-conversion inbound lead generation for both retail consumers and wholesale prospective partners."
        ],
        solutions: [
          "Developed component-driven UI using React 18 and Vite 6 with custom CSS styling and Outfit Variable typography.",
          "Implemented micro-animations, count-up statistics, and smooth entrance reveals using anime.js.",
          "Built instant client-side catalog filtering and search with direct WhatsApp pre-filled order links.",
          "Constructed dedicated partnership onboarding pages with automated inquiry routing and validated contact forms."
        ],
        highlights: [
          "Deployed live on Vercel Edge Network with sub-second page loads and zero layout shifts",
          "Seamless multi-page SPA navigation powered by React Router v7",
          "100% mobile-responsive design optimized for cross-device touch interactions"
        ]
      }
    },
    {
      year: "2026",
      category: "Independent",
      title: "CERMAT: Core-Banking Ledger Engine",
      text: "A production-grade double-entry ledger & financial engine designed to eliminate race conditions, double-spending, and deadlocks. Built with Java 17 and Spring Boot 3, featuring 16-shard cash scaling (+31% throughput) and 104 automated tests (92% JaCoCo coverage).",
      stack: ["Java 17", "Spring Boot 3", "PostgreSQL", "Flyway", "Docker", "JWT", "JaCoCo", "REST APIs"],
      image: "assets/projects/cermat.png",
      preview: "assets/projects/cermat.mp4",
      demo: "https://cermat-production.up.railway.app/swagger-ui.html",
      repo: "https://github.com/syubidin/cermat",
      caseStudy: {
        role: "Lead Backend & Distributed Systems Engineer",
        timeline: "Sep 2026 - Oct 2026",
        overview: "CERMAT (Catatan Elektronik, Rekonsiliasi, Mutasi, Audit, Transaksi) simulates core-banking ledger challenges where money can never duplicate, disappear, or settle inconsistently under concurrent stress.",
        challenges: [
          "Eliminating double-spending and race conditions when multiple concurrent debit requests hit the same account simultaneously.",
          "Preventing transaction deadlocks when cross-account transfers (A→B and B→A) execute at the exact same millisecond.",
          "Mitigating severe hot-row lock contention on the central system cash account during peak deposit volume.",
          "Preventing Formula Injection attacks and redundant reprocessing in automated partner CSV reconciliation."
        ],
        solutions: [
          "Implemented Double-Entry Bookkeeping (Debit = Credit) with kernel-level database triggers enforcing strict append-only ledger immutability (blocking UPDATE/DELETE).",
          "Engineered atomic idempotency resolution using 'INSERT ... ON CONFLICT DO NOTHING' paired with SHA-256 payload verification.",
          "Applied Pessimistic Write Locking ('SELECT ... FOR UPDATE') with deterministic ordering ('ORDER BY id') to guarantee zero transaction deadlocks.",
          "Architected 16 dynamic balance shards for system cash accounts, reducing lock queue time and boosting deposit throughput by +30.9%.",
          "Constructed runtime fraud detection rule engine (HIGH_AMOUNT, VELOCITY, NEW_PAYEE) and instant account freezing capabilities.",
          "Secured multi-role RBAC via Stateless JWT (HS256), strict character whitelisting against CSV injection, and in-memory sliding-window rate limiting before BCrypt hashing."
        ],
        highlights: [
          "104 automated unit, integration, and stress tests passing with 92% JaCoCo code coverage",
          "Zero deadlocks and zero balance underflow proven under 150 concurrent transfers",
          "Global mathematical invariant guarantee: total circulating balance strictly equals 0",
          "Automated reconciliation engine matching partner records with 4 distinct discrepancy states"
        ]
      }
    },
    {
      year: "2026",
      category: "Academic",
      title: "CRM & Alumni Tracer Study System",
      text: "Final year project: an end-to-end CRM that tracks alumni, collects tracer study data and produces reports. Built from database schema to responsive UI, validated with institution staff over 3+ sessions.",
      stack: ["PHP", "Tailwind", "CodeIgniter 3", "MySQL", "Responsive design", "HTML", "CSS", "JavaScript"],
      image: "assets/projects/elp-crm.png",
      preview: "assets/projects/elp-crm.mp4",
      demo: "https://syubidin-crm.infinityfreeapp.com",
      repo: "https://github.com/syubidin/elp-crm",
      caseStudy: {
        role: "Lead Full Stack Developer & Database Designer",
        timeline: "Oct 2025 – Aug 2026",
        overview: "An integrated web platform designed for English Language Programs to bridge alumni tracking, tracer study data collection, and automatic accreditation reporting.",
        challenges: [
          "Manual tracer study surveys previously suffered from low response rates and error-prone spreadsheet consolidation.",
          "Need for role-based permissions separating administrative staff, institutional leadership, and alumni respondents.",
          "Dynamic questionnaire requirements where tracer questions evolve across accreditation cycles."
        ],
        solutions: [
          "Architected a normalized MySQL relational database schema ensuring data consistency across survey waves.",
          "Developed custom report-generation modules with statistical summaries and Excel/PDF export readiness.",
          "Implemented responsive, mobile-first interface using Tailwind CSS and lightweight CodeIgniter 3 architecture for rapid response times on budget hosting.",
          "Iterated with 3+ rounds of usability testing alongside campus career center officers."
        ],
        highlights: [
          "100% automated aggregation of alumni employment metrics",
          "Role-based authentication & session security",
          "Comprehensive tracer study questionnaire management"
        ]
      }
    },
    {
      year: "2026",
      category: "Independent",
      title: "Folia (Coming Soon)",
      text: "Upcoming mobile application built with cross-platform Flutter architecture, dynamic state management, and cloud backend integration.",
      stack: ["Flutter", "Dart", "Supabase", "REST APIs"],
      image: "",
      preview: "",
      demo: "",
      repo: "https://github.com/syubidin/folia"
    }
  ],

  trail: [
    {
      when: "Nov 2026 to Present", kind: "Training", title: "AWS re/Start Trainee", place: "Amazon Web Services (AWS)",
      points: ["Building a hands-on cloud foundation in Linux, networking, security, Python, and core AWS services (EC2, S3, IAM, VPC, RDS) through lab-based training, to prepare for deploying and operating web applications on AWS.upported rollout of a .NET accounting application across 5+ modules, including General Ledger.", "Extending my PostgreSQL/MySQL and Docker background into cloud infrastructure and managed databases, preparing for the AWS Certified Cloud Practitioner exam."]
    },
    {
      when: "Feb 2026 to Mar 2026", kind: "Work", title: "System Implementor (Internship)", place: "PT Erasoft Teknologi Indonesia",
      points: ["Supported rollout of a .NET accounting application across 5+ modules, including General Ledger.", "Configured modules, tested the system and documented setup steps."]
    },
    {
      when: "Oct 2025 to Dec 2025", kind: "Work", title: "Warehouse Admin (Internship)", place: "PT Rizki Asa Buana",
      points: ["Processed 300+ goods request forms with 100% data accuracy.", "Created 100+ delivery notes and supported monthly stock reconciliation."]
    },
    {
      when: "Dec 2024 to Dec 2025", kind: "Led", title: "Chairman, Student Executive Board (BEM)", place: "Politeknik LP3I Jakarta, Bekasi Campus",
      points: ["Led 5+ divisions and coordinated 10+ campus programs.", "Main liaison between students and campus management."]
    },
    {
      when: "Sep 2023 to Aug 2026", kind: "Study", title: "Diploma in Informatics Management", place: "Politeknik LP3I Jakarta",
      points: ["Best Graduate of Informatics Management 2026.", "Semifinalist, National Environmental University Debating Championship Festival LIKE 2."]
    },
    {
      when: "Sep 2022 to Dec 2022", kind: "Work", title: "Front-End Developer (Internship)", place: "PT Kingtan Technology Corp.",
      points: ["Turned approved Figma designs into 5+ responsive pages with a team of four."]
    },
    {
      when: "Jan 2022 to Jan 2023", kind: "Led", title: "Chairman, English Club", place: "SMKN 2 Kota Bekasi",
      points: ["Ran weekly sessions for 20+ members on speaking, debating and public communication."]
    },
    {
      when: "Sep 2020 to May 2023", kind: "Study", title: "High School Diploma in Software Engineering", place: "SMK Negeri 2 Kota Bekasi",
      points: ["•	Top 2 Graduate of Software Engineering Major.", "Finished 3-year vocational curriculum in software development, algorithms, and relational databases."]
    },
  ],

  kit: {
    "Front of house": ["HTML", "CSS", "JavaScript", "TypeScript", "Bootstrap", "Tailwind", "React", "Next.js", "Flutter", "Responsive design", "SDLC"],
    "Back of house": ["Java 17", "Spring Boot 3", "PHP", "CodeIgniter", "Laravel", "Python", "C++", "Node.js basics"],
    "Data and APIs": ["PostgreSQL", "MySQL", "Prisma", "Flyway", "Supabase", "Double-Entry Ledger", "Schema design", "REST APIs", "Google Gemini AI"],
    "Workshop": ["Git", "Docker", "JaCoCo", "Postman", "Swagger / OpenAPI", "Figma", "Linux basics", "GSAP", "AI-assisted development"]
  },

  certs: [
    { name: "Build an AI Agent", issuer: "IBM", year: "2026", doc: "assets/certs/build-an-ai-agent.pdf" },
    { name: "Associate Data Scientist", issuer: "Institut Teknologi Bandung", year: "2023", doc: "assets/certs/associate-data-scientist.pdf" },
    { name: "TOEIC Certification (945)", issuer: "Educational Testing Service", year: "2026", id: "1992618", doc: "assets/certs/toeic.pdf" },
    { name: "Junior Web Developer", issuer: "BNSP", year: "2023", id: "620902513300467052023", doc: "assets/certs/bnsp-junior-web-dev.pdf" },
    { name: "Database Administrator", issuer: "BNSP", year: "2025", id: "620903122300010592025", doc: "assets/certs/bnsp-dba.pdf" },
    { name: "Application Programmer", issuer: "BNSP", year: "2023", id: "620102514200009222023", doc: "assets/certs/bnsp-application-programmer.pdf" },
    { name: "Tenaga Operasi Komputer", issuer: "BNSP", year: "2024", id: "620903122300030792024", doc: "assets/certs/bnsp-tok.pdf" },
    { name: "Project Based Learning Competence", issuer: "PT Bangun Karya Abadi", year: "2023", id: "422.3/308/SMKN.2-Cadisdik Will.III", doc: "assets/certs/pbl-bka.pdf" },
    { name: "Junior Web Developer", issuer: "PT Telkom Cipta Prima", year: "2022", id: "A2202703", doc: "assets/certs/telkom-junior-web-dev.pdf" }
  ],

  email: "syubyattala806@gmail.com",
  links: [
    ["WhatsApp", "https://wa.me/6289519850089?text=Halo%20Syuby,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi."],
    ["LinkedIn", "https://www.linkedin.com/in/syuby-alwi-akbar-attala"],
    ["GitHub", "https://github.com/syubidin"]
  ],

  hello: {
    title: "Let’s build something that lasts.",
    text: "Have a role, a project, or a half-formed idea? Send me a message. I read every email, and a short intro is all it takes to get started."
  },
  footerNote: "Built by hand, one slab at a time."
};

export default SITE;
