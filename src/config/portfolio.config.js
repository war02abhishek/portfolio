// ══════════════════════════════════════════════════════════
//  PORTFOLIO CONFIG — edit this file to update everything
// ══════════════════════════════════════════════════════════

export const config = {

  // ── Personal ────────────────────────────────────────────
  personal: {
    name: 'Abhishek Wanve',
    initials: 'AW',
    title: 'Full Stack Developer & AI Engineer',
    greeting: "Hi, I'm",
    description:
      'Full-Stack Developer & AI Engineer crafting production-grade intelligent systems — from multilingual voice AI receptionists to multi-agent RAG pipelines.',
    email: 'wanveabhishek2002@gmail.com',
    github: 'https://github.com/war02abhishek',
    githubHandle: 'war02abhishek',
    linkedin: 'https://www.linkedin.com/in/abhishek-wanve/',
    linkedinHandle: 'abhishek-wanve',
    location: 'India',
    photoUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuc939vUnLAHxq0uVTv6eWx15GGSVy9VUBow&s',
    resumeUrl: '/Wanve_resume_latest.pdf',
    totalRepos: 50,
    yearsCoding: 5,
    projectsBuilt: 15,
    technologiesCount: 20,
    copyrightYear: 2025,
  },

  // ── Intro screen career timeline ─────────────────────────
  intro: {
    subtitle: "// A Developer's Journey",
    milestones: [
      {
        year: 'Jan 2020',
        title: 'JEE — AIR 8566',
        body: 'Out of 1.2 million students. Cracked JEE and secured admission at <strong>Delhi Technological University</strong> — one of India\'s premier tech institutes.',
        color: '#6366f1',
        side: 'left',
      },
      {
        year: 'Dec 2020 – May 2024',
        title: 'B.Tech · DTU',
        body: 'Computer Engineering. Built full-stack projects alongside academics. Graduated with <strong>CGPA 8.85</strong> — also cleared <strong>GATE CSE AIR 2855</strong>.',
        color: '#06b6d4',
        side: 'right',
      },
      {
        year: 'Jan – Jun 2024',
        title: 'SDE Intern · Bosscoder Academy',
        body: 'Refined the payment system with multi-mode support (EMI, discounts) for <strong>300+ users/month</strong>. Stack: React, TypeScript, Flask, Firebase.',
        color: '#10b981',
        side: 'left',
      },
      {
        year: 'Jul 2024 – Present',
        title: 'SDE-1 · IFFCO Tokio Insurance',
        body: 'Policy portal processing <strong>₹3 Cr/month</strong> · Claim portal for all policy types · <strong>33,000+ docs digitally signed</strong>. Stack: Java, Spring Boot, AngularJS.',
        color: '#f59e0b',
        side: 'right',
      },
      {
        year: '2025 – Present ⭐',
        title: 'Coldplay + AI Engineering',
        body: 'Microservices platform on <strong>AWS EC2</strong> (Kafka, Eureka). Agentic RAG (LangGraph, ChromaDB). KDC Voice Agent (Twilio, Deepgram, ElevenLabs).',
        color: '#8b5cf6',
        side: 'left',
        isPulse: true,
        isStar: true,
      },
    ],
  },

  // ── Hero typed strings ───────────────────────────────────
  typedStrings: [
    'Full-Stack Web Apps',
    'AI Voice Agents',
    'RAG Systems',
    'Multi-Agent Pipelines',
    'Real-Time Applications',
    'Production AI Systems',
  ],

  // ── Hero orbit badges ────────────────────────────────────
  orbitBadges: [
    { icon: 'fab fa-react', label: null },
    { icon: 'fab fa-node-js', label: null },
    { icon: null, label: 'AI' },
    { icon: 'fab fa-docker', label: null },
    { icon: null, label: 'TS' },
    { icon: 'fas fa-robot', label: null },
  ],

  // ── About bio paragraphs ─────────────────────────────────
  bio: [
    '<strong>SDE-1 at IFFCO Tokio General Insurance</strong>, DTU graduate (CGPA 8.85), and JEE AIR 8566 holder. I build production-grade systems — from policy portals processing <strong>₹3 Cr/month</strong> to multi-agent RAG pipelines and AI voice receptionists. I thrive at the intersection of enterprise software and modern AI engineering.',
    'With 50+ GitHub repos, experience in Java/Spring Boot enterprise systems, and hands-on AI engineering with LangGraph, ChromaDB & voice AI — I bring both <strong>depth and versatility</strong> to every problem I solve.',
  ],

  // ── Skills categories ────────────────────────────────────
  skills: [
    {
      icon: 'fas fa-brain',
      title: 'AI & Machine Learning',
      type: 'ai',
      tags: ['OpenAI API', 'RAG Systems', 'LangGraph', 'Multi-Agent', 'ChromaDB', 'LLM Integration', 'Embeddings', 'Vector Search'],
    },
    {
      icon: 'fas fa-code',
      title: 'Frontend',
      type: 'fe',
      tags: ['React', 'AngularJS', 'TypeScript', 'JavaScript', 'TailwindCSS', 'HTML5 / CSS3', 'Vite'],
    },
    {
      icon: 'fas fa-server',
      title: 'Backend & APIs',
      type: 'be',
      tags: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'Flask', 'REST APIs', 'SOAP', 'Struts'],
    },
    {
      icon: 'fas fa-microphone',
      title: 'Voice & Real-Time',
      type: 'vo',
      tags: ['Twilio', 'Deepgram', 'ElevenLabs', 'Kafka', 'WebSocket', 'STT / TTS'],
    },
    {
      icon: 'fas fa-database',
      title: 'Database & DevOps',
      type: 'dv',
      tags: ['MongoDB', 'Firebase', 'Docker', 'AWS EC2', 'Tomcat', 'WebSphere', 'Nginx', 'Eureka', 'Git'],
    },
  ],

  // ── Star / featured project ──────────────────────────────
  starProject: {
    label: 'Microservices · Java · Cloud',
    labelType: 'violet',
    title: 'Coldplay — Microservices Ticket Platform',
    description:
      'A production-grade microservices architecture with independent auth, gateway, ticket, ticket-processing & notification services. The API Gateway handles all routing using <strong>Eureka</strong> for dynamic service discovery and load balancing. <strong>Kafka</strong> decouples async notification workflows. Fully Dockerized with images on Docker Hub and deployed live on <strong>AWS EC2</strong>.',
    stack: ['Java', 'Spring Boot', 'Kafka', 'Eureka', 'JWT', 'Docker', 'AWS EC2', 'Docker Hub'],
    github: 'https://github.com/war02abhishek/Coldplay',
    architecture: {
      gateway: { label: 'API Gateway', sub: 'Single Entry Point' },
      services: [
        { icon: '🔐', label: 'Auth', sub: 'JWT', color: '#6366f1' },
        { icon: '🎫', label: 'Ticket', sub: 'CRUD', color: '#06b6d4' },
        { icon: '⚙️', label: 'Processing', sub: 'Logic', color: '#10b981' },
        { icon: '🔔', label: 'Notification', sub: 'Kafka', color: '#f59e0b' },
      ],
      infra: ['🐳 Docker Hub', '☁️ AWS EC2', '🔍 Eureka'],
    },
  },

  // ── Project grid ─────────────────────────────────────────
  projects: [
    {
      icon: 'fas fa-phone-alt',
      iconColor: '#6366f1',
      badge: 'AI + Voice',
      badgeType: 'indigo',
      title: 'KDC Voice Agent',
      description:
        'AI phone receptionist for Krushna Diagnostic Center — multilingual (EN/HI/MR), appointment booking & smart call routing. Locally tested end-to-end with Twilio, Deepgram, and ElevenLabs.',
      stack: ['TypeScript', 'Twilio', 'Deepgram', 'OpenAI', 'ElevenLabs', 'Railway'],
      github: 'https://github.com/war02abhishek/kdc-voice-agent',
      live: null,
      glow: '#6366f1',
    },
    {
      icon: 'fas fa-brain',
      iconColor: '#06b6d4',
      badge: 'RAG + Multi-Agent',
      badgeType: 'cyan',
      title: 'AIsde',
      description:
        'Production-grade RAG system with multi-agent orchestration (Orchestrator → Retrieval → Critic), session memory, evaluation framework & MCP tool integration.',
      stack: ['TypeScript', 'Node.js', 'ChromaDB', 'OpenAI', 'Docker', 'React'],
      github: 'https://github.com/war02abhishek/AIsde',
      live: null,
      glow: '#06b6d4',
    },
    {
      icon: 'fas fa-map-marked-alt',
      iconColor: '#10b981',
      badge: 'GeoSpatial',
      badgeType: 'green',
      title: 'Dukaan3',
      description:
        'Location-aware e-commerce platform connecting buyers to nearby stores using geospatial queries — real-time store discovery based on user coordinates.',
      stack: ['JavaScript', 'Node.js', 'MongoDB', 'GeoSpatial API'],
      github: 'https://github.com/war02abhishek/Dukaan3--GeoSpatial-Based-E-Commerce-App',
      live: null,
      glow: '#10b981',
    },
    {
      icon: 'fab fa-stack-overflow',
      iconColor: '#f59e0b',
      badge: 'Full Stack',
      badgeType: 'amber',
      title: 'StackOverflow Clone',
      description:
        'Full-stack Q&A platform with question posting, answers, voting system, tags, and user authentication — front and backend.',
      stack: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/war02abhishek/StackOverflow-frontend',
      live: null,
      glow: '#f59e0b',
    },
    {
      icon: 'fas fa-users',
      iconColor: '#ec4899',
      badge: 'Social Media',
      badgeType: 'pink',
      title: 'Memory',
      description:
        'MERN social media app — share photo memories, like, comment, and discover posts from others with full authentication.',
      stack: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: 'https://github.com/war02abhishek/Memory-SocialMediaApp',
      live: null,
      glow: '#ec4899',
    },
    {
      icon: 'fas fa-network-wired',
      iconColor: '#8b5cf6',
      badge: 'Microservices',
      badgeType: 'violet',
      title: 'Coldplay — Ticket Platform',
      description:
        'Microservices-based ticket platform with auth, gateway, ticket, ticket-processing & notification services. JWT auth, Eureka service discovery, Kafka async messaging, Dockerized & deployed on AWS EC2.',
      stack: ['Java', 'Spring Boot', 'Kafka', 'Eureka', 'Docker', 'AWS EC2'],
      github: 'https://github.com/war02abhishek/Coldplay',
      live: null,
      glow: '#8b5cf6',
    },
  ],

  // ── AI Spotlight ─────────────────────────────────────────
  aiSpotlight: [
    {
      emoji: '🎙️',
      title: 'Voice AI Systems',
      body: 'Built a voice AI system for a medical diagnostic center — multilingual (EN/HI/MR), handling appointment booking and smart call routing. Processes natural speech using Deepgram STT, GPT-4o-mini intent detection, and ElevenLabs voice synthesis — all in real time over WebSocket. Locally tested end-to-end.',
      flow: ['Incoming Call', 'Twilio', 'Deepgram STT', 'GPT-4o-mini', 'ElevenLabs TTS'],
      pills: ['3 languages', 'Appointment booking', 'Call routing', 'SMS confirmations'],
    },
    {
      emoji: '🤖',
      title: 'RAG & Multi-Agent Systems',
      body: 'Designed AIsde — a production RAG system with three specialized agents working together. Features sentence-aware chunking, OpenAI embeddings in ChromaDB, session memory with auto-summarization, faithfulness evaluation with retry logic, and MCP tool integration.',
      flow: ['User Query', 'Orchestrator', 'ChromaDB', 'Critic Agent', 'Cited Answer'],
      pills: ['3 agents', 'Session memory', 'Eval metrics', 'MCP tools'],
    },
  ],

  // ── Career Journey timeline ──────────────────────────────
  journey: [
    {
      year: 'Jan 2020',
      badgeLabel: '🎯 Milestone',
      badgeType: 'edu',
      title: 'JEE Cracked — AIR 8566',
      org: 'Delhi Technological University (Formerly DCE)',
      body: 'Secured AIR 8566 in JEE out of 1.2 million students — earned a seat at DTU, one of India\'s premier engineering institutions. Also later cleared GATE CSE with AIR 2855 out of 2.1 lakh aspirants.',
      chips: ['JEE AIR 8566', '1.2M competitors', 'DTU Admit'],
      color: '#6366f1',
      side: 'left',
    },
    {
      year: 'Dec 2020',
      badgeLabel: '🎓 B.Tech Begins',
      badgeType: 'code',
      title: 'B.Tech — Computer Engineering',
      org: 'Delhi Technological University · New Delhi',
      body: 'Began B.Tech in Computer Engineering at DTU. Deep-dived into algorithms, data structures, OS, DBMS, COA — while simultaneously exploring full-stack web development through personal projects.',
      chips: ['Dec 2020 – May 2024', 'CGPA 8.85'],
      color: '#06b6d4',
      side: 'right',
    },
    {
      year: 'Jan – Jun 2024',
      badgeLabel: '💼 Internship',
      badgeType: 'fullstack',
      title: 'SDE Intern — Bosscoder Academy',
      org: 'Bosscoder Academy · Noida, On-site',
      body: 'Refined the payment system with multi-mode support (EMI, discounts), reducing operational effort significantly and improving UX for 300+ users/month. Designed system architecture end-to-end.',
      chips: ['ReactJS', 'TypeScript', 'Flask', 'Firebase'],
      color: '#10b981',
      side: 'left',
    },
    {
      year: 'May 2024',
      badgeLabel: '🎓 Graduated',
      badgeType: 'projects',
      title: 'B.Tech Complete — CGPA 8.85',
      org: 'Delhi Technological University · New Delhi',
      body: 'Graduated with a CGPA of 8.85 from one of India\'s top engineering colleges. Strong conceptual clarity in OS, DBMS, COA, C, and Algorithms — validated by GATE CSE AIR 2855.',
      chips: ['CGPA 8.85', 'GATE AIR 2855', 'Top engineer'],
      color: '#f59e0b',
      side: 'right',
    },
    {
      year: 'Jul 2024 – Present',
      badgeLabel: '🏢 Full-Time',
      badgeType: 'grad',
      title: 'SDE-1 — IFFCO Tokio General Insurance',
      org: 'IFFCO Tokio · Gurugram, Haryana · On-site',
      body: 'Built a policy portal processing <strong>₹3 Cr/month</strong> in transactions, used by branch users & underwriters PAN India. Created claim portal extended to Fire, Marine, Liability & Misc policies. Engineered digital signing portal — <strong>53,000+ documents signed</strong>.',
      chips: ['Java', 'Spring Boot', 'AngularJS', 'SOAP', 'WebSphere'],
      color: '#ec4899',
      side: 'left',
    },
    {
      year: '2025 – Present',
      badgeLabel: '🤖 Side Projects',
      badgeType: 'ai',
      title: 'AI Engineering & Open Source',
      org: 'Microservices · RAG · Voice AI · LangGraph',
      body: 'Built <strong>Coldplay</strong> — microservices ticket platform (Kafka, Eureka, JWT, AWS EC2). Built <strong>AIsde</strong> — production RAG with LangGraph orchestration, ChromaDB, critic agent & observability dashboard. Built <strong>KDC Voice Agent</strong> — multilingual AI phone receptionist (EN/HI/MR), locally tested end-to-end.',
      chips: ['Kafka', 'AWS EC2', 'LangGraph', 'ChromaDB', 'Twilio'],
      color: '#8b5cf6',
      side: 'right',
      isNow: true,
    },
  ],

  // ── Nav links ────────────────────────────────────────────
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Journey', href: '#journey' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
}
