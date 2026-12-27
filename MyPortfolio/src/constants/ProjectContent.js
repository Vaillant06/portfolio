const projectContent = [
  {
    id: "wallspect",
    title: "WallSpect - Wall Crack Detection System",
    period: "Nov 2026 - Dec 2026",
    summary:
      "WallSpect is an AI-Powered Wall Crack Detection system for infrastructure inspection supporting image and video analysis.",
    details: [
      "Fine-tuned a pre-trained YOLOv8 model for infrastructure inspection.",
      "Achieved 87.5% bounding-box precision and 81.6% mask precision on instance segmentation.",
      "Incorporated the model in a web interface to detect uploaded crack images and videos.",
      "Currently working on a live crack detection system."
    ],
    tech: ["React", "FastAPI", "OpenCV", "Docker"],
    repo: "https://github.com/Vaillant06/Crack_Detection",
    liveDemo: "https://wallspect.onrender.com/",
    images: [
      "/images/wallspect_01.png",
      "/images/wallspect_02.png",
      "/images/wallspect_03.png"
    ]
  },
  {
    id: "roger",
    title: "Roger - Personalized Local AI Agent",
    period: "Dec 2026",
    summary:
      "Roger is an offline-first, personalized AI assistant with a ChatGPT-inspired interface for programming assistance, conceptual understanding, and multimodal document analysis.",
    details: [
      "Built a conversational AI interface for interacting with locally hosted language models.",
      "Integrated two Ollama models: Qwen2.5-Coder:3B for programming tasks and Qwen2.5-VL:3B for image and document understanding.",
      "Used FastAPI for backend services and SQLite for persistent data storage.",
      "Used Beautiful Soup for online web access to retrieve recent information beyond the knowledge available in local models."
    ],
    tech: ["React", "FastAPI", "SQLite", "Ollama", "BeautifulSoup"],
    repo: "https://github.com/Vaillant06/roger-personalized-agent",
    images: [
      "/images/roger_01.png",
      "/images/roger_02.png",
      "/images/roger_03.png"
    ]
  },
  {
    id: "snuc-orientation",
    title: "SNUC Orientation - Staff Orientation Web Application",
    period: "Jul 2026 - Aug 2026",
    summary:
      "SNUC Orientation is a web application designed to streamline the onboarding and orientation process for newly recruited staff at SNUC, providing a centralized digital platform for orientation materials and institutional resources.",
    details: [
      "Collaborated on developing the frontend using React, building an interactive and user-friendly interface for the orientation platform.",
      "Implemented cloud-based asset storage using Cloudinary for managing and retrieving application media and resources.",
      "Integrated frontend components with backend services to enable dynamic content presentation.",
      "Planned to be used for the upcoming academic year."
    ],
    tech: ["React", "Node.js", "Express.js", "Supabase", "Cloudinary"],
    repo: "https://github.com/ShukuNinja/SNUC_Orientation_Final",
    liveDemo: "https://snuc-orientation-final.onrender.com/",
    images: [
      "/images/snuc_01.png",
      "/images/snuc_02.png",
      "/images/snuc_03.png"
    ]
  },
  {
    id: "markme",
    title: "MarkMe - College Attendance Marking System",
    period: "Aug 2026 - Oct 2026",
    summary:
      "MarkMe is an attendance marking system specialized for SSN that streamlines attendance marking by allowing faculty members to paste student attendance numbers instead of manually selecting individual students.",
    details: [
      "Developed a college-specific attendance management system that simplifies attendance marking through bulk entry of student attendance numbers.",
      "Implemented Google OAuth 2.0 authentication with institutional email restrictions to ensure authorized faculty access.",
      "Integrated Google Drive to enable faculty to select and manage attendance Excel sheets.",
      "Incorporated attendance analytics to help faculty monitor subject-wise attendance and identify students falling below attendance thresholds."
    ],
    tech: ["React", "FastAPI", "PostgreSQL", "OAuth 2.0"],
    repo: "https://github.com/Vaillant06/MarkMe",
    images: [
      "/images/markme_01.png",
      "/images/markme_02.png",
      "/images/markme_03.png"
    ]
  },
  {
    id: "campusone",
    title: "CampusOne - Centralized Platform for College Students",
    period: "Sep 2026 - Oct 2026",
    summary:
      "CampusOne is a centralized platform that connects Attendance Marking, Event Management, and Complaint Management into a single unified system.",
    details: [
      "Developed a centralized platform integrating attendance management, event management, and complaint management into a unified system.",
      "Collaborated in a three-member team, taking primary responsibility for the Complaint Management module.",
      "Contributed to requirements engineering, system architecture, and software design decisions.",
      "Designed the complaint workflow to support role-based access control (RBAC), structured submission, image uploads, status updates, and resolution tracking."
    ],
    tech: ["React", "FastAPI", "PostgreSQL", "Neon"],
    repo: "https://github.com/R-Sundararajan/CampusOne",
    liveDemo: "https://campusone-padk.onrender.com/login",
    images: [
      "/images/campusone_01.png",
      "/images/campusone_02.png",
      "/images/campusone_03.png"
    ]
  }
];

export default projectContent;
