export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface JourneyMilestone {
  year: string;
  phase: string;
  title: string;
  description: string;
  tags: string[];
}

export type SkillCategory =
  | "FRONTEND"
  | "BACKEND"
  | "DATABASE"
  | "PROGRAMMING"
  | "TOOLS";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  note: string;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  /** Replace "#" or empty string with your live repository URL */
  githubUrl: string;
  /** Replace "#" or empty string with your deployed live demo URL */
  liveUrl: string;
  /** Optional local image path under /public/projects/ */
  coverImage?: string;
  visualType: "eventhub" | "tractor" | "civic";
  accentNote: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category:
  | "Hackathon"
  | "Smart India Hackathon"
  | "Workshop"
  | "Certification"
  | "Competition"
  | "Milestone";
  date: string;
  organization: string;
  description: string;
  link?: string;
}

export interface LearningTopic {
  title: string;
  focus: string;
  context: string;
}

/**
 * CENTRALIZED PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Update your personal links, GitHub username, LinkedIn URL, email, resume path,
 * project URLs, and future achievements in this single file.
 * Any placeholder links are clearly marked so the UI renders graceful fallbacks.
 */
export const portfolioData = {
  brand: {
    name: "Dikesh Choure",
    wordmark: "DIKESH CHOURE®",
    initials: "DC",
    role: "Full Stack Developer",
    identities: [
      "Full Stack Developer",
      "Software Developer",
      "Creative Developer",
    ],
    stackLabel: "REACT / MERN / FULL STACK",
    availability: "Available for opportunities",
    location: "Bhopal, Madhya Pradesh, India",
    coordinates: "23.2599° N, 77.4126° E",
    college: "Sagar Institute of Research & Technology – Excellence",
    degree: "Bachelor of Technology",
    branch: "Computer Science & Engineering",
    graduationYear: "2027",
    primaryGoal:
      "Become a professional Full Stack Developer and build meaningful real-world digital products.",
  },

  hero: {
    headlineTop: "HEY, I'M",
    headlineFirst: "DIKESH",
    headlineLast: "CHOURE.",
    supportingLine1: "FULL STACK DEVELOPER",
    supportingLine2: "BUILDING DIGITAL EXPERIENCES.",
    description:
      "I build modern web applications, explore new technologies, and turn ideas into meaningful digital experiences.",
  },

  about: {
    heading: "A LITTLE ABOUT ME.",
    paragraphs: [
      "My name is Dikesh Choure, a Computer Science Engineering student and aspiring Full Stack Developer passionate about technology and building modern web applications.",
      "I enjoy transforming ideas into real projects, exploring new technologies, solving programming problems, and continuously improving my development skills.",
      "My primary focus is Full Stack Web Development, especially the MERN ecosystem, and I am also learning Java and Data Structures & Algorithms to strengthen my programming foundation.",
    ],
    interests: [
      "Full Stack Web Development",
      "React Development",
      "Modern UI/UX",
      "Building Real-World Projects",
      "Programming",
      "Java",
      "Problem Solving",
      "Learning New Technologies",
      "Creative Web Experiences",
    ],
  },

  /**
   * CONFIGURABLE LINKS & HANDLES
   * Replace placeholders below with your actual details.
   */
  social: {
    email: "dikeshchoure@gmail.com",
    githubUsername: "Dikesh2006",
    githubUrl: "https://github.com/Dikesh2006",
    linkedinUrl: "https://www.linkedin.com/in/dikesh-choure-242b21301/",
  },

  resume: {
    heading: "A CLOSER LOOK AT MY JOURNEY.",
    // Place your PDF file at: public/resume/Dikesh-Choure-Resume.pdf
    filePath: "/resume/Dikesh-Choure-Resume.pdf",
    fileName: "Dikesh-Choure-Resume.pdf",
  },

  navLinks: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Journey", href: "#journey", id: "journey" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] as NavLink[],

  journey: [
    {
      year: "2023",
      phase: "PHASE 01",
      title: "THE BEGINNING",
      description:
        "Started my Computer Science Engineering journey and began exploring programming, computers, and technology.",
      tags: ["CSE Foundations", "First Code", "Curiosity"],
    },
    {
      year: "2024",
      phase: "PHASE 02",
      title: "BUILDING FOUNDATIONS",
      description:
        "Focused on programming basics, logical thinking, problem solving, and computer science concepts.",
      tags: ["Problem Solving", "Logic Building", "Core CS"],
    },
    {
      year: "2025",
      phase: "PHASE 03",
      title: "EXPLORING WEB DEVELOPMENT",
      description:
        "Started learning web development technologies, building interfaces, and exploring the React ecosystem.",
      tags: ["HTML / CSS / JS", "React Ecosystem", "Modern UI"],
    },
    {
      year: "2026",
      phase: "PHASE 04",
      title: "BUILDING REAL PROJECTS",
      description:
        "Started developing full-stack applications, connecting frontend and backend, working with databases, APIs, authentication, and real project workflows.",
      tags: ["MERN Stack", "REST APIs", "Auth & Databases"],
    },
    {
      year: "2027",
      phase: "NEXT CHAPTER",
      title: "THE NEXT CHAPTER",
      description:
        "My goal is to start my professional career as a Full Stack Developer and contribute to real-world products and software teams.",
      tags: ["Graduation Target", "Software Teams", "Real-World Products"],
    },
  ] as JourneyMilestone[],

  skills: [
    // FRONTEND
    {
      name: "HTML5",
      category: "FRONTEND",
      note: "Writing page structure, forms, and basic web markup.",
    },
    {
      name: "CSS3",
      category: "FRONTEND",
      note: "Styling pages with Flexbox, Grid, and responsive layouts.",
    },
    {
      name: "JavaScript",
      category: "FRONTEND",
      note: "Handling page interactions, events, and basic app logic.",
    },
    {
      name: "React.js",
      category: "FRONTEND",
      note: "Building UI components, props, and basic state hooks.",
    },
    ,
    {
      name: "Tailwind CSS",
      category: "FRONTEND",
      note: "Styling responsive layouts using utility classes.",
    },
    // BACKEND
    {
      name: "Node.js",
      category: "BACKEND",
      note: "Running JavaScript on the server for project backends.",
    },
    {
      name: "Express.js",
      category: "BACKEND",
      note: "Creating server routes and handling basic API requests.",
    },
    // DATABASE
    {
      name: "MongoDB",
      category: "DATABASE",
      note: "Storing and reading application data in projects.",
    },
    {
      name: "MySQL",
      category: "DATABASE",
      note: "Working with basic relational tables and SQL queries.",
    },
    // PROGRAMMING
    {
      name: "Java",
      category: "PROGRAMMING",
      note: "Learning core Java syntax and object-oriented basics.",
    },
    // TOOLS
    {
      name: "Git",
      category: "TOOLS",
      note: "Tracking code changes and managing project commits.",
    },
    {
      name: "GitHub",
      category: "TOOLS",
      note: "Hosting code repositories and sharing project work.",
    },
    {
      name: "VS Code",
      category: "TOOLS",
      note: "Primary code editor for writing and running projects.",
    },
  ] as SkillItem[],

  projects: [
    {
      id: "hyper-local-event-hub",
      number: "01",
      slug: "hyper-local-event-hub",
      title: "Hyper Local Event Hub — Local Events & Booking Platform",
      shortTitle: "Hyper Local Event Hub",
      subtitle: "Local Events & Booking Platform",
      category: "FULL STACK / BOOKING PLATFORM",
      description:
        "A web-based event and booking platform concept that allows users to explore movies, local events, venues, and booking experiences.",
      features: [
        "Movie listings",
        "Event management",
        "Hall management",
        "User authentication",
        "Booking workflow",
        "Admin dashboard",
        "MongoDB integration",
      ],
      technologies: ["React", "Node.js", "Express.js", "MongoDB"],
      // CONFIGURE: Add your Hyper Local Event Hub GitHub repo & live demo URLs
      githubUrl: "https://github.com/Dikesh2006/hyper-local-event--hub",
      liveUrl: "#",
      visualType: "eventhub",
      accentNote: "Venue Scheduling & Interactive Booking Architecture",
    },
    {
      id: "tractorconnect",
      number: "02",
      slug: "tractorconnect",
      title: "TractorConnect — Agricultural Service Booking Platform",
      shortTitle: "TractorConnect",
      subtitle: "Agricultural Service Booking Platform",
      category: "FULL STACK / AGRITECH",
      description:
        "An agriculture-focused digital platform designed to connect farmers with tractor and field services, simplifying service booking and field-work management.",
      features: [
        "Farmer booking",
        "Tractor services",
        "Location-based field booking",
        "Driver workflow",
        "Admin dashboard",
        "Work tracking",
        "Service management",
      ],
      technologies: ["React", "Node.js", "Express.js", "MongoDB"],
      // CONFIGURE: Add your TractorConnect GitHub repo & live demo URLs
      githubUrl: "https://github.com/Dikesh2006/TractorConnect-",
      liveUrl: "#",
      visualType: "tractor",
      accentNote: "Field Dispatch & Agricultural Service Workflow",
    },
    {
      id: "civicconnect",
      number: "03",
      slug: "civicconnect",
      title: "CivicConnect — Smart City Digital Platform",
      shortTitle: "CivicConnect",
      subtitle: "Smart City Digital Platform",
      category: "WEB DEVELOPMENT / SMART CITY",
      description:
        "A civic-focused platform concept that aims to improve digital access to city services and create a modern citizen-oriented digital experience.",
      features: [
        "Unified city services directory",
        "Citizen-oriented digital access",
        "Service discovery & status views",
        "Responsive modern web interface",
      ],
      technologies: ["React", "JavaScript", "Modern Web UI"],
      // CONFIGURE: Add your CivicConnect GitHub repo & live demo URLs
      githubUrl: "https://github.com/vishaldhakad99/HackInMotion-RICR-HIM-1063",
      liveUrl: "#",
      visualType: "civic",
      accentNote: "Accessible Urban Digital Infrastructure Concept",
    },
  ] as ProjectItem[],

  /**
   * VERIFIED ACHIEVEMENTS & ACTIVITIES
   * Add verified hackathons (e.g., Smart India Hackathon), workshops, or certificates here.
   * Left empty intentionally to avoid fabricating unverified awards.
   */
  achievements: [] as AchievementItem[],

  achievementFallback: {
    statement: "Still learning. Still building. Still moving forward.",
    subtext:
      "Focused on shipping meaningful full-stack projects, participating in technical challenges, and sharpening engineering fundamentals every day.",
    upcomingSlots: [
      "Hackathons & Smart India Hackathon",
      "Technical Events & Workshops",
      "Project Milestones & Certifications",
      "Coding Competitions",
    ],
  },

  learningTopics: [
    {
      title: "Next.js",
      focus: "App Router & Full-Stack Rendering",
      context: "Building fast, SEO-ready web apps with modern React patterns.",
    },
    {
      title: "Advanced React",
      focus: "State Patterns, Performance & Hooks",
      context: "Designing maintainable, fluid UI architectures at scale.",
    },
    {
      title: "Java",
      focus: "Object-Oriented Engineering",
      context: "Writing structured, strongly-typed core programs and logic.",
    },
    {
      title: "Data Structures & Algorithms",
      focus: "Problem Solving & Complexity",
      context: "Practicing systematic algorithmic thinking and core CS patterns.",
    },
    {
      title: "Full Stack Development",
      focus: "End-to-End Product Delivery",
      context: "Connecting UI, APIs, databases, and authentication seamlessly.",
    },
    {
      title: "Backend Development",
      focus: "Node.js, Express & Data Modeling",
      context: "Designing reliable server workflows and persistent data layers.",
    },
    {
      title: "API Integration",
      focus: "REST Contracts & External Services",
      context: "Consuming and structuring resilient asynchronous data flows.",
    },
    {
      title: "Software Engineering",
      focus: "Clean Code, Git & Architecture",
      context: "Improving maintainability, modularity, and real-world workflows.",
    },
  ] as LearningTopic[],
};
