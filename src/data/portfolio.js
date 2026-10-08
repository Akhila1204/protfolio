// Single source of truth. Edit this file to update the site.
export const profile = {
  name: "Akhila Andhavarapu",
  firstLine: "AKHILA",
  secondLine: "ANDHAVARAPU",
  initials: ["A", "A"],
  badge: "Open to SDE & AI/ML roles",
  role: "Software Developer",
  subtitle: "& AI/ML Enthusiast building practical software, intelligent models and generative AI applications.",
  email: "akhilaandhavarapu1405@gmail.com",
  phone: "+91 6305781697",
  location: "Srikakulam, Andhra Pradesh, India",
  linkedin: "https://www.linkedin.com/in/akhila-andhavarapu-a31372293/",
  github: "https://github.com/Akhila1204",
  resume: "/Akhila_Andhavarapu_Resume.pdf",
  photo: "/profile.jpg",
  // Create a free form at https://formspree.io and paste its ID here (e.g. "xyzabcde").
  // Until then the contact form opens the visitor's email app instead.
  formspreeId: "",
};

export const hiring = {
  headline: "Why Hire Akhila?",
  subheadline:
    "Information Technology engineer with a 9.15 CGPA, proven Python & Django web internship experience at Nlite Pvt. Ltd, and strong practical skills across Machine Learning, Generative AI & full-stack development.",
  status: "Actively Available for SDE / AI / ML Roles & Internships",
  targetRoles: [
    {
      title: "Software Development Engineer (SDE)",
      badge: "Core Engineering",
      desc: "Strong problem solving in Java, Python, and SQL with clean OOP principles, database schema design, and modular backend APIs.",
    },
    {
      title: "AI / ML & Generative AI Engineer",
      badge: "Specialization",
      desc: "Hands-on experience developing Multi-Agent RAG systems with Gemini & ChromaDB, along with OpenCV and YOLOv8 computer vision.",
    },
    {
      title: "Python & Django Full-Stack Developer",
      badge: "Industry Proven",
      desc: "End-to-end web apps with authentication, SQLite database operations, and intuitive user experiences built during industry internship.",
    },
  ],
  quickFacts: [
    { label: "Academic Standing", value: "9.15 CGPA (GMRIT, IT with ML)" },
    { label: "Graduation Cohort", value: "Class of 2027 (Open to Internships & Early Join)" },
    { label: "Industry Practice", value: "Internship at Nlite Pvt. Ltd" },
    { label: "Work Preference", value: "Remote / Hybrid / On-site (Relocation Ready)" },
  ],
};

export const about = {
  summary:
    "I am Akhila Andhavarapu, a B.Tech Information Technology student with Machine Learning specialization at GMR Institute of Technology, Rajam. I have a CGPA of 9.15 and strong foundations in Java, Python, SQL, Machine Learning, and Deep Learning. I am passionate about building scalable software solutions and contributing technical skills in a software engineering role.",
  highlights: [
    { icon: "grad", title: "Academic Distinction", text: "9.15 CGPA at GMR Institute of Technology" },
    { icon: "briefcase", title: "Industry Experience", text: "Python & Django Intern at Nlite Pvt. Ltd" },
    { icon: "code", title: "Hands-on AI Projects", text: "Multi-agent RAG and YOLOv8 computer vision systems" },
  ],
};

export const services = [
  {
    icon: "activity",
    title: "Machine Learning",
    text: "Building intelligent models using supervised & unsupervised learning, CNN and RNN for real-world applications.",
    tags: ["Supervised Learning", "Unsupervised Learning", "CNN", "RNN", "Matplotlib", "YOLOv8"],
  },
  {
    icon: "code",
    title: "Web Development",
    text: "Developing database-backed web applications with Python frameworks and clean, responsive front ends.",
    tags: ["Django", "Flask", "HTML", "CSS", "SQLite", "User Authentication"],
  },
  {
    icon: "cpu",
    title: "Generative AI & Agents",
    text: "Creating multi-agent research assistants with Retrieval-Augmented Generation and Gemini integration.",
    tags: ["RAG", "Multi-Agent Systems", "Gemini", "Tavily", "ChromaDB", "Embeddings"],
  },
  {
    icon: "terminal",
    title: "Programming & Tools",
    text: "Strong problem-solving foundations in core languages, databases and everyday developer tooling.",
    tags: ["Java", "Python", "SQL", "Git", "VS Code"],
  },
];

export const projects = [
  {
    category: "Agentic AI & RAG",
    cover: "agents",
    title: "Mini Researcher",
    subtitle: "Multi-Agent AI Research Assistant",
    description:
      "Built a multi-agent research assistant using Gemini and Tavily for automated web research and report generation, with RAG over ChromaDB for semantic retrieval.",
    features: [
      "Automated web research and report generation using Gemini and Tavily",
      "RAG with ChromaDB: document ingestion, embeddings and semantic retrieval",
      "Multi-agent orchestration for research, source processing and context-grounded responses",
    ],
    tech: ["Agentic AI", "Multi-Agent System", "RAG", "Tavily", "Google Gemini", "ChromaDB"],
    demo: "https://main-project-khaki-rho.vercel.app/",
    repo: "",
    image: "/mini-researcher-preview.jpg",
    imagePosition: "top",
  },
  {
    category: "Healthcare System",
    cover: "health",
    title: "Blood Bank Management System",
    subtitle: "Python + Django + Authentication",
    description:
      "Developed a comprehensive blood bank management application to streamline donor registration, blood inventory management, and request handling with secure login and records.",
    features: [
      "Donor registration and profile management for blood donors",
      "Blood stock tracking, request handling and inventory monitoring",
      "Secure authentication and database-driven record management",
      "Role-based operations for efficient hospital and blood bank workflows",
    ],
    tech: ["Python", "Django", "Authentication", "SQLite", "Web App"],
    demo: "",
    repo: "https://github.com/Akhila1204",
    image: "/blood-bank-preview.jpg",
    imagePosition: "top",
  },
  {
    category: "Computer Vision",
    cover: "vision",
    title: "Face Recognition",
    subtitle: "OpenCV + Flask + Smart Detection",
    description:
      "Built a face recognition and context-aware monitoring system to identify people, detect suspicious behavior, and manage candidate data with integrated resume processing.",
    features: [
      "Real-time face recognition using OpenCV and Flask",
      "Cheating detection and monitoring with YOLOv8 object detection",
      "Candidate records stored and managed in SQLite",
      "Resume parsing to extract skills, education and project details",
    ],
    tech: ["Python", "Flask", "OpenCV", "YOLOv8", "SQLite", "Computer Vision"],
    demo: "",
    repo: "https://github.com/Akhila1204",
    image: "/face-recognition-preview.jpg",
    imagePosition: "top",
  },
];

export const internships = [
  {
    badge: "Internship",
    role: "Python & Django Intern",
    org: "Nlite Pvt. Ltd",
    mode: "Visakhapatnam",
    period: "June 2025 – August 2025",
    points: [
      "Developed a Blood Bank Management System using Python & Django to streamline blood inventory operations.",
      "Implemented secure user authentication and database functionality for efficient record management.",
      "Digitized donor registration, blood stock tracking, and blood request management processes.",
    ],
    tech: ["Python", "Django", "Authentication", "Database"],
  },
];

export const certifications = [
  { title: "Python with Django Web Application Development", issuer: "Nlite Pvt. Ltd", year: "2025", tag: "Web Development" },
  { title: "Deep Learning Essentials", issuer: "L&T EduTech", year: "2024", tag: "Deep Learning" },
  { title: "SQL Basic", issuer: "HackerRank", year: "", tag: "Database & Querying" },
];

export const education = [
  {
    period: "2023 – 2027",
    score: "CGPA: 9.15",
    title: "B.Tech in Information Technology (ML Specialization)",
    school: "GMR Institute of Technology, Rajam, Andhra Pradesh",
    points: ["Machine Learning specialization with CGPA 9.15", "Foundations in Java, Python, SQL, ML and Deep Learning"],
  },
  {
    period: "2021 – 2023",
    score: "90.3%",
    title: "Intermediate (MPC)",
    school: "Sri Aditya Junior College, Srikakulam",
    points: ["Mathematics, Physics, Chemistry stream"],
  },
  {
    period: "2020 – 2021",
    score: "99.66%",
    title: "Secondary Education (10th)",
    school: "Sandeepani Vidyalayam, Srikakulam",
    points: ["Scored 99.66% in the secondary school examination"],
  },
];
