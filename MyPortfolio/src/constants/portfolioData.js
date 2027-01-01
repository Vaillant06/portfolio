export const heroData = {
  greeting: "Hello Visitors!",
  name: "I am Sreenath",
  emoji: "🍊",
  tagline: "I love to build projects that solve real-world problems.",
  location: "Madurai, Tamil Nadu, India",
  image: "/images/User.png",
  resumeUrl: "/files/Resume.pdf"
};

export const aboutData = {
  typedPhrases: [
    "B.Tech IT @ SSN College of Engineering",
    "Full-Stack Developer & Problem Solver",
    "Building Production AI-Integrated Systems"
  ],
  highlights: [
    {
      id: "education",
      icon: "bi-mortarboard",
      title: "Academic Foundation",
      text: "Currently pursuing B.Tech in Information Technology at SSN College of Engineering, Chennai."
    },
    {
      id: "curiosity",
      icon: "bi-compass",
      title: "Real-World Focus",
      text: "Passionate about exploring new concepts and technologies and applying them to solve real-world problems through software development."
    },
    {
      id: "fullstack",
      icon: "bi-diagram-3",
      title: "Full-Stack & SDLC",
      text: "Hands-on experience in developing full-stack applications, with a strong understanding of system design and the Software Development Life Cycle (SDLC)."
    },
    {
      id: "dsa",
      icon: "bi-braces-asterisk",
      title: "Core CS & Problem Solving",
      text: "Strong foundation in Data Structures, Algorithms, and problem-solving."
    },
    {
      id: "ai",
      icon: "bi-cpu",
      title: "Production AI Integration",
      text: "Currently focused on building production-oriented software applications with AI integration."
    }
  ]
};

export const skillCategories = [
  {
    id: "languages",
    title: "Languages",
    icon: "bi-code-slash",
    spanClass: "col-lg-6",
    items: [
      { name: "Python", icon: "bi-filetype-py" },
      { name: "C", icon: "bi-terminal" },
      { name: "Java", icon: "bi-cup-hot" },
      { name: "JavaScript", icon: "bi-filetype-js" },
      { name: "TypeScript", icon: "bi-filetype-tsx" },
      { name: "SQL", icon: "bi-filetype-sql" }
    ]
  },
  {
    id: "frameworks",
    title: "Frameworks",
    icon: "bi-layers",
    spanClass: "col-lg-3 col-md-6",
    items: [
      { name: "FastAPI", icon: "bi-lightning-charge" },
      { name: "React", icon: "bi-filetype-jsx" }
    ]
  },
  {
    id: "databases",
    title: "Databases",
    icon: "bi-database",
    spanClass: "col-lg-3 col-md-6",
    items: [
      { name: "PostgreSQL", icon: "bi-database-check" },
      { name: "Oracle", icon: "bi-hdd-stack" },
      { name: "SQLite", icon: "bi-server" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    icon: "bi-tools",
    spanClass: "col-lg-8",
    items: [
      { name: "Git", icon: "bi-git" },
      { name: "GitHub", icon: "bi-github" },
      { name: "Jira", icon: "bi-kanban" },
      { name: "SDLC", icon: "bi-diagram-3" },
      { name: "CI/CD", icon: "bi-arrow-repeat" },
      { name: "Docker", icon: "bi-box-seam" }
    ]
  },
  {
    id: "os",
    title: "Operating System",
    icon: "bi-pc-display",
    spanClass: "col-lg-4",
    items: [{ name: "Linux", icon: "bi-ubuntu" }]
  }
];

export const educationData = [
  {
    id: "college",
    level: "B.Tech in Information Technology",
    institution: "SSN College of Engineering, Chennai",
    period: "2024 - 2028",
    scoreLabel: "CGPA",
    scoreValue: "8.83",
    achievement: "Received scholarship for Department Rank II.",
    icon: "bi-mortarboard-fill"
  },
  {
    id: "grade12",
    level: "12th Grade",
    institution: "CEOA Matriculation Higher Secondary School, Madurai",
    period: "2023 - 2024",
    scoreLabel: "Score",
    scoreValue: "587 / 600 (97.8%)",
    achievement: "Served as the Throwball team captain and won 1st in zonals.",
    icon: "bi-trophy-fill"
  },
  {
    id: "grade10",
    level: "10th Grade",
    institution: "CEOA Matriculation Higher Secondary School, Madurai",
    period: "2021 - 2022",
    scoreLabel: "Score",
    scoreValue: "497 / 500 (99.4%)",
    achievement: "State Second Rank in the academic year 2021–22.",
    icon: "bi-award-fill"
  }
];

export const internshipsData = [
  {
    id: "codsoft",
    company: "CodSoft",
    role: "Web Developer Intern",
    duration: "10 Jun 2025 - 10 Jul 2025",
    description:
      "Learnt about HTML, CSS, JS and deployed a static Web application.",
    projectTitle: "Weather App",
    repo: "https://github.com/Vaillant06/WeatherApp",
    liveDemo: "https://weatherapp-0zxf.onrender.com",
    image: "/images/internships/codsoft.png",
    imageAlt: "CodSoft Web Development Internship Certificate"
  },
  {
    id: "tamizhan-skills",
    company: "Tamizhan Skills",
    role: "MERN Stack Developer Intern",
    duration: "01 Jun 2026 - 30 Jun 2026",
    description:
      "Learnt about MERN framework and deployed an E-Commerce Web application.",
    projectTitle: "Alabiba - E-Commerce Web Application",
    repo: "https://github.com/Vaillant06/Alabiba-Shopping-cart-app",
    liveDemo: "https://alabiba-frontend.vercel.app/",
    image: "/images/internships/tamizhanskills.png",
    imageAlt: "Tamizhan Skills MERN Stack Internship Certificate"
  }
];

export const certificationsData = [
  {
    id: "nptel-ai-earth",
    name: "AI for Earth Observation",
    issuer: "NPTEL · IIT Madras",
    image: "/images/certifications/nptelcs98.png",
    imageAlt: "NPTEL Elite Topper Certificate for AI for Earth Observation"
  },
  {
    id: "nptel-privacy-security",
    name: "Privacy and Security in Online Social Media",
    issuer: "NPTEL · IIIT Hyderabad",
    image: "/images/certifications/nptelcs117.png",
    imageAlt:
      "NPTEL Elite Certificate for Privacy and Security in Online Social Media"
  },
  {
    id: "unstop-cloud-ai",
    name: "Cloud Computing with AI",
    issuer: "Unstop",
    image: "/images/certifications/unstop.png",
    imageAlt: "Unstop Certificate of Completion for Cloud Computing with AI"
  },
  {
    id: "ieee-eds",
    name: "2026 Certificate of Membership",
    issuer: "IEEE Electron Devices Society",
    image: "/images/certifications/ieeeeds.png",
    imageAlt: "IEEE Electron Devices Society 2026 Certificate of Membership"
  },
  {
    id: "nation-builders-2026",
    name: "The Nation Builders 2026 — YouThinkistan Featured Voice",
    issuer: "Youthisthan Foundation",
    image: "/images/certifications/nationbuilders2026.png",
    imageAlt: "Certificate of Appreciation for The Nation Builders 2026"
  },
  {
    id: "scaler-wispr-flow",
    name: "India Runs on Voice Grand Finale",
    issuer: "Scaler × Wispr Flow",
    image: "/images/certifications/scalerxwispr.png",
    imageAlt:
      "Scaler and Wispr Flow Certificate of Participation for India Runs on Voice"
  }
];

export const leadershipData = {
  roles: [
    {
      id: "procode",
      title: "Technical Core Committee Member",
      organization: "SSN IT Procode Club",
      icon: "bi-code-square",
      description:
        "Contributing to technical initiatives, coding sessions, and peer-driven engineering activities within the SSN IT department."
    },
    {
      id: "yrc",
      title: "Active Volunteer",
      organization: "SSN Youth Red Cross (YRC)",
      icon: "bi-heart-pulse",
      description:
        "Actively participating in community outreach programs including the Drug Awareness Programme, School Wall Painting Programme, Village Cleaning Programme, and related social initiatives."
    }
  ],
  images: [
    { src: "/images/yrc_01.jpeg", alt: "SSN YRC community outreach activity 1" },
    { src: "/images/yrc_02.jpeg", alt: "SSN YRC community outreach activity 2" },
    { src: "/images/yrc_03.jpeg", alt: "SSN YRC community outreach activity 3" },
    { src: "/images/yrc_04.jpeg", alt: "SSN YRC community outreach activity 4" },
    { src: "/images/yrc_05.jpeg", alt: "SSN YRC community outreach activity 5" }
  ]
};

export const contactData = {
  message:
    "I am open to collaborative activities and internship opportunities. Feel free to contact me anytime.",
  links: [
    {
      id: "email",
      label: "Email",
      value: "vaillantsree06@gmail.com",
      href: "mailto:vaillantsree06@gmail.com",
      icon: "bi-envelope-fill",
      external: false
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/sreeg06",
      href: "https://www.linkedin.com/in/sreeg06",
      icon: "bi-linkedin",
      external: true
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/Vaillant06",
      href: "https://github.com/Vaillant06",
      icon: "bi-github",
      external: true
    }
  ]
};

export const footerData = {
  text: "Built with passion | Sreenath | 2027"
};
