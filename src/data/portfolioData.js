export const personalInfo = {
  name: "Sachin Sankalana",
  title: "Information Technology Undergraduate",
  roles: [
    "IT Undergraduate",
    "Full-Stack Software Developer",
    "UI/UX Designer & Web Specialist",
    "Cybersecurity & Tech Enthusiast"
  ],
  location: "Sri Lanka",
  email: "sachinsankalana06@gmail.com",
  phone: "+94 77 6906884",
  whatsapp: "+94776906884",
  github: "https://github.com/sachinsankalana",
  githubDisplay: "github.com/sachinsankalana",
  linkedin: "https://www.linkedin.com/in/sachin-sankalana",
  linkedinDisplay: "linkedin.com/in/sachin-sankalana",
  about: {
    heading: "Designing Future-Ready Software & Digital Experiences",
    paragraph1: "I am a highly motivated Information Technology undergraduate at the University with a passion for building robust software applications, sleek web platforms, and intuitive user interfaces. My journey combines strong computer science fundamentals with hands-on development in modern web frameworks.",
    paragraph2: "Driven by curiosity, my core interests span across full-stack web development, network architecture, and cybersecurity fundamentals. I thrive on solving complex technical challenges, writing clean maintainable code, and continuously adapting to emerging technologies.",
    goal: "My ultimate goal is to become an influential Software Engineer who builds scalable, secure, and user-centric digital products that make a positive impact globally."
  },
  stats: [
    { label: "Academic Projects Completed", value: "15", suffix: "+" },
    { label: "Core Technical Domains", value: "5", suffix: "" },
    { label: "Code Quality & Precision", value: "100", suffix: "%" },
    { label: "Continuous Learning", value: "24/7", suffix: "" }
  ]
};

export const skillsData = {
  categories: [
    { id: "all", label: "All Skills" },
    { id: "languages", label: "Languages" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "database", label: "Databases" },
    { id: "tools", label: "Tools & Security" }
  ],
  skills: [
    // Languages
    { name: "Java", level: 85, category: "languages", icon: "Coffee", color: "from-amber-500 to-red-500" },
    { name: "JavaScript", level: 92, category: "languages", icon: "Code", color: "from-yellow-400 to-amber-500" },
    { name: "Python", level: 80, category: "languages", icon: "Terminal", color: "from-blue-400 to-indigo-500" },
    { name: "C#", level: 75, category: "languages", icon: "Cpu", color: "from-purple-500 to-indigo-600" },

    // Frontend
    { name: "React.js", level: 90, category: "frontend", icon: "Atom", color: "from-cyan-400 to-blue-500" },
    { name: "HTML5", level: 95, category: "frontend", icon: "Layout", color: "from-orange-500 to-red-500" },
    { name: "CSS3", level: 92, category: "frontend", icon: "Palette", color: "from-blue-500 to-cyan-400" },
    { name: "Tailwind CSS", level: 94, category: "frontend", icon: "Wind", color: "from-teal-400 to-cyan-500" },
    { name: "TypeScript", level: 82, category: "frontend", icon: "FileCode", color: "from-blue-600 to-sky-400" },

    // Backend
    { name: "Node.js", level: 86, category: "backend", icon: "Server", color: "from-green-500 to-emerald-600" },
    { name: "Express.js", level: 88, category: "backend", icon: "Layers", color: "from-gray-400 to-slate-600" },

    // Database
    { name: "MySQL", level: 84, category: "database", icon: "Database", color: "from-blue-500 to-amber-600" },
    { name: "SQLite", level: 82, category: "database", icon: "HardDrive", color: "from-sky-400 to-indigo-500" },

    // Tools & Tech
    { name: "GitHub / Git", level: 90, category: "tools", icon: "GitBranch", color: "from-purple-500 to-slate-800" },
    { name: "Postman API", level: 88, category: "tools", icon: "Send", color: "from-orange-500 to-amber-500" },
    { name: "Figma UI/UX", level: 85, category: "tools", icon: "PenTool", color: "from-purple-400 to-pink-500" },
    { name: "Canva Design", level: 88, category: "tools", icon: "Image", color: "from-blue-400 to-cyan-400" },
    { name: "Cisco Networking", level: 78, category: "tools", icon: "Globe", color: "from-cyan-500 to-blue-600" },
    { name: "Cybersecurity Fundamentals", level: 76, category: "tools", icon: "ShieldCheck", color: "from-emerald-400 to-teal-600" }
  ]
};

export const projectsData = [
  {
    id: 1,
    title: "Sri Lankan Local Marketplace Application",
    subtitle: "Multi-Role E-Commerce & Flash Sales Platform",
    category: "web",
    badge: "Featured Full-Stack App",
    description: "Built a full-stack Sri Lankan local marketplace application using React 19, Vite, Tailwind CSS, Node.js, and Express with multi-role dashboards, real-time search, dynamic flash sales, and trilingual support.",
    fullDescription: "Designed and built a full-stack Sri Lankan local marketplace application utilizing React 19, Vite, Tailwind CSS, Node.js, and Express. Features multi-role dashboards tailored for Buyers, Sellers, and Admins, real-time product search & filtering, interactive cart management, dynamic flash sales, and comprehensive i18n multi-language support (English, Sinhala, Tamil). Secured using JWT authentication and granular role-based access control (RBAC).",
    technologies: ["React 19", "Vite", "Tailwind CSS", "Node.js", "Express.js", "JWT Auth", "i18n (EN/SI/TA)"],
    features: [
      "Multi-role dashboards for Buyers, Sellers, and Admins",
      "Real-time product search, category navigation & filtering",
      "Interactive cart management & dynamic flash sales engine",
      "Trilingual i18n multi-language support (English, Sinhala, Tamil)",
      "Secured with JWT authentication and Role-Based Access Control (RBAC)"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/sachinsankalana",
    imageGradient: "from-amber-500 via-orange-600 to-red-600"
  },
  {
    id: 2,
    title: "Come to Sri Lanka Tourism Platform",
    subtitle: "Centralized All-in-One Tourism & Travel Portal",
    category: "web",
    badge: "Featured Web App",
    description: "A comprehensive centralized tourism platform that helps travelers seamlessly discover top-rated hotels, authentic local restaurants, verified transport services, and iconic tourist attractions across Sri Lanka.",
    fullDescription: "Built with a modern full-stack architecture, Come to Sri Lanka provides tourists with interactive location guides, service reservations, custom itinerary planning, user reviews, and secure JWT-authenticated account management. Designed to promote island-wide tourism with high visual appeal.",
    technologies: ["React.js", "Node.js", "Express.js", "SQLite", "JWT Authentication", "Tailwind CSS"],
    features: [
      "Interactive map and region-based destination discovery",
      "Integrated booking request system for hotels & transport",
      "Secure JWT user authentication and profile management",
      "Search & filtering by category, rating, and location",
      "Responsive glassmorphic UI optimized for mobile travelers"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/sachinsankalana",
    imageGradient: "from-blue-600 via-indigo-600 to-cyan-500"
  },
  {
    id: 3,
    title: "Food Saver Mobile Application",
    subtitle: "Smart Expiry Tracker & Sustainability App",
    category: "mobile",
    badge: "Mobile UI/UX",
    description: "A smart mobile application designed to track food item expiration dates, send push notification reminders, and drastically minimize household food waste.",
    fullDescription: "Food Saver empowers users to log groceries via barcode scanning or quick inputs, track pantry items in real-time, receive timely push alerts before food spoils, and explore AI-suggested recipes based on expiring ingredients.",
    technologies: ["React Native", "Firebase Realtime DB", "Cloud Messaging", "UI/UX Design", "Figma Prototyping"],
    features: [
      "Automated push notification alerts before food expiration",
      "Categorized pantry management & inventory tracker",
      "Recipe recommendation engine for expiring items",
      "Waste reduction analytics & monthly saving reports",
      "Sleek mobile interface with light/dark theme support"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/sachinsankalana",
    imageGradient: "from-emerald-500 via-teal-600 to-cyan-600"
  },
  {
    id: 4,
    title: "Blockchain Academic Certificate Verification System",
    subtitle: "Tamper-Proof Document Security Solution",
    category: "blockchain",
    badge: "Blockchain & Security",
    description: "A decentralized blockchain-based solution enabling educational institutions to issue cryptographically signed academic certificates and instantly prevent document fraud.",
    fullDescription: "This system leverages immutable smart contracts to record certificate hashes on a distributed ledger. Employers and verification agencies can upload or scan any certificate QR code to receive instant, 100% reliable verification without third-party intermediaries.",
    technologies: ["Blockchain", "Ethereum / Smart Contracts", "Solidity", "Web3.js", "React.js", "Cryptography"],
    features: [
      "Immutable certificate registration on smart contracts",
      "Instant 1-click verification via QR code scan or file upload",
      "Tamper-evident verification badge generation",
      "Role-based access control for university administrators",
      "Zero-knowledge privacy preservation for student records"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/sachinsankalana",
    imageGradient: "from-purple-600 via-indigo-600 to-blue-600"
  },
  {
    id: 5,
    title: "Property Management & Real Estate Platform",
    subtitle: "Full-Stack Land & Housing Marketplace",
    category: "web",
    badge: "Full Stack Platform",
    description: "A robust real estate web application for buying, selling, and leasing lands, residential houses, and commercial apartments with advanced search and property management capabilities.",
    fullDescription: "Designed for property developers, agents, and buyers, this platform features detailed property listings, interactive image galleries, map coordinates, inquiry dispatching, and an administrative dashboard to manage property statuses and client inquiries.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs", "Tailwind CSS"],
    features: [
      "Advanced multi-criteria search (location, price, type, bedrooms)",
      "Interactive property image carousel & virtual tour previews",
      "Direct buyer-to-agent message inquiry system",
      "Admin dashboard for property CRUD operations & analytics",
      "Optimized MySQL relational database for fast query execution"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/sachinsankalana",
    imageGradient: "from-blue-600 via-violet-600 to-pink-500"
  }
];

export const educationData = {
  qualifications: [
    {
      id: 1,
      degree: "BICT (Hons) in Information and Communication Technology",
      institution: "University of Vavuniya",
      period: "June 2023 – Present",
      status: "Undergraduate Student | Current Enrolment",
      location: "Sri Lanka",
      description: "Pursuing an Honors Degree in Information and Communication Technology focusing on software development principles, computing infrastructure, database systems, networking architecture, and web systems.",
      badge: "Degree Program",
      gradient: "from-blue-600 via-indigo-600 to-cyan-500"
    },
    {
      id: 2,
      degree: "Bachelor of Science in Information Technology and Cyber Security",
      institution: "University of PSB - Cambodia",
      period: "Oct 2023 – Feb 2026",
      status: "BSc Degree Program",
      location: "Cambodia",
      description: "Specialized undergraduate degree program in Information Technology and Cyber Security covering advanced threat analysis, network security, software vulnerability assessment, and digital forensics.",
      badge: "BSc Degree",
      gradient: "from-purple-600 via-indigo-600 to-blue-600"
    },
    {
      id: 3,
      degree: "Diploma in Cyber Security and Ethical Hacking",
      institution: "SITC Campus",
      period: "Jan 2023 – June 2023",
      status: "Completed Diploma",
      location: "Sri Lanka",
      description: "Comprehensive professional diploma covering ethical hacking methodologies, penetration testing, network defence strategies, vulnerability assessment, and security operations.",
      badge: "Professional Diploma",
      gradient: "from-emerald-500 via-teal-600 to-cyan-600"
    }
  ],
  coursework: [
    "Information & Communication Technology",
    "Cyber Security & Threat Analysis",
    "Ethical Hacking & Penetration Testing",
    "Object-Oriented Programming (Java & C#)",
    "Data Structures & Algorithms",
    "Database Management Systems (MySQL / Relational DB)",
    "Full-Stack Web Engineering",
    "Computer Networks & Infrastructure",
    "Software Engineering Methodologies (Agile / Scrum)",
    "UI/UX Design & Human-Computer Interaction"
  ],
  achievements: [
    "Dual degree/diploma background spanning ICT & specialized Cyber Security",
    "Certified in Cyber Security & Ethical Hacking fundamentals from SITC Campus",
    "Consistently top-tier evaluation scores in practical labs, networking, and web engineering"
  ]
};

export const experienceData = [
  {
    period: "2024 - Present",
    role: "Full-Stack Lead Developer",
    type: "Academic Capstone & Team Projects",
    company: "University Software Engineering Teams",
    description: "Architected and engineered major web and mobile applications including the 'Come to Sri Lanka' tourism portal and Property Management platform.",
    highlights: [
      "Led team sprint planning, Git workflow management, and code reviews",
      "Integrated RESTful APIs, JWT security, and relational database schemas",
      "Engineered high-performance React frontends with modern responsive layouts"
    ]
  },
  {
    period: "2023 - 2024",
    role: "UI/UX & Mobile App Developer",
    type: "Project Collaboration",
    company: "Academic & Community Projects",
    description: "Designed and built user-centered mobile app prototypes and frontend solutions focusing on high usability and sleek visual design.",
    highlights: [
      "Created high-fidelity Figma prototypes for 'Food Saver' mobile app",
      "Implemented smooth React Native component architectures",
      "Conducted user testing to refine UI layouts and interaction micro-animations"
    ]
  },
  {
    period: "2023 - Present",
    role: "Freelance Software & Web Developer",
    type: "Independent Client Work",
    company: "Remote / Independent",
    description: "Delivering modern custom website development, UI redesigns, and IT consulting services for small businesses and portfolio clients.",
    highlights: [
      "Built tailored single-page and multi-page web applications",
      "Optimized website load times, SEO structures, and mobile responsiveness",
      "Provided ongoing IT support, domain configuration, and web hosting setup"
    ]
  },
  {
    period: "2022 - 2023",
    role: "Software Engineering Assignments & Labs",
    type: "Practical Training",
    company: "Information Technology Faculty Labs",
    description: "Completed intensive practical coursework in Java OOP, database design, network setup, and cybersecurity protocols.",
    highlights: [
      "Designed and queried complex MySQL & SQLite databases",
      "Implemented network subnetting and packet filtering in Cisco labs",
      "Constructed console and GUI software applications in Java and Python"
    ]
  }
];

export const achievementsData = [
  {
    title: "Academic Project Development",
    category: "Software Development",
    icon: "Code2",
    description: "Engineered 4+ major production-grade software solutions with 100% success rate in academic defenses."
  },
  {
    title: "Software Engineering Excellence",
    category: "Coursework & Honors",
    icon: "Award",
    description: "Mastered core SE paradigms, object-oriented design patterns, and full-stack software lifecycles."
  },
  {
    title: "Networking & Cybersecurity Training",
    category: "Infrastructure & Security",
    icon: "ShieldAlert",
    description: "Hands-on experience in Cisco packet tracer, network configurations, encryption, and threat analysis."
  },
  {
    title: "UI/UX Design Portfolio",
    category: "Design & Prototyping",
    icon: "LayoutGrid",
    description: "Created modern design systems, glassmorphism UI specs, and user journey wireframes in Figma."
  }
];

export const servicesData = [
  {
    title: "Website Development",
    icon: "Globe",
    color: "from-blue-500 to-cyan-500",
    description: "Custom high-performance websites built with modern frameworks. Responsive, fast-loading, and SEO-optimized for maximum digital visibility."
  },
  {
    title: "Frontend Engineering",
    icon: "Code",
    color: "from-purple-500 to-indigo-500",
    description: "Building rich, interactive single-page web applications with React.js, Tailwind CSS, clean state management, and silky 60fps animations."
  },
  {
    title: "UI/UX Design",
    icon: "PenTool",
    color: "from-pink-500 to-purple-500",
    description: "User-first interface design, wireframing, and interactive prototyping in Figma. Crafting intuitive flows, glassmorphism aesthetics, and micro-interactions."
  },
  {
    title: "Full-Stack Software Solutions",
    icon: "Cpu",
    color: "from-emerald-500 to-teal-500",
    description: "End-to-end software development combining Node.js/Express backends, RESTful APIs, JWT security, and relational databases (MySQL/SQLite)."
  },
  {
    title: "IT Support & Technical Consulting",
    icon: "Wrench",
    color: "from-amber-500 to-orange-500",
    description: "Professional advice on software architecture, network setup, system optimization, code troubleshooting, and cloud deployment options."
  }
];
