/**
 * Centralized portfolio content sourced from Praneet_K_Full_stack.pdf.
 * Edit this file to update projects, image paths, links, skills, or credentials
 * without touching HTML or layout code.
 */
window.PORTFOLIO_DATA = {
  profile: {
    initials: "PK",
    name: "Praneet K",
    shortName: "Praneet",
    role: "Full Stack Developer",
    subRole: "B.Sc. IT Student · AI & Web",
    status: "Open to Work & Internships",
    location: "Coimbatore 641006, Tamil Nadu, India",
    countryCode: "+91",
    year: "2026",
    email: "praneetpf@gmail.com",
    phone: "+91 9843264334",
    github: "https://github.com/Praneet-44",
    githubLabel: "github.com/Praneet-44",
    linkedin: "https://www.linkedin.com/in/praneet-k-390a64383",
    linkedinLabel: "linkedin.com/in/praneet-k-390a64383",
    resumeUrl: "resume.pdf",
    portraitImage: "assets/images/praneet-portrait.jpg",
    studioImage: "assets/images/praneet-studio.jpg",
    objective:
      "Motivated Information Technology student passionate about software development, web technologies, Vibe Coding, and AI Prompt Engineering. Seeking opportunities to apply technical skills, contribute to innovative projects, and gain hands-on experience in emerging technologies."
  },

  stats: [
    { value: "5", label: "Projects Built" },
    { value: "8", label: "Certifications & Training" },
    { value: "1", label: "Research Paper" }
  ],

  experience: [
    {
      role: "Front-End Development Intern",
      company: "Live Stream Technologies",
      period: "05/2026 – 05/2026",
      location: "Coimbatore",
      type: "Internship",
      highlights: [
        "Built responsive front-end interfaces with clean component structure and cross-browser consistency.",
        "Collaborated on production UI workflows, layout refinement, and interactive web features."
      ]
    }
  ],

  /**
   * Projects (FR-20 & FR-21).
   * Drop screenshots into assets/images/projects/ and set `image` to its path.
   * Optional fields: `description`, `liveUrl`, `githubUrl` (empty until supplied).
   */
  projects: [
    {
      id: "student-attendance",
      index: "01",
      name: "Student Attendance Management System",
      techStack: ["React", "Node.js", "Express", "Supabase"],
      image: "assets/images/projects/attendance.png",
      imagePlaceholderNote: "assets/images/projects/attendance.png",
      description: "",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "ecommerce-payment",
      index: "02",
      name: "E-commerce Website with Payment System",
      techStack: ["React", "Node.js", "MongoDB", "JWT", "REST API"],
      image: "assets/images/ecom.png",
      imagePlaceholderNote: "assets/images/ecom.png",
      description: "",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "dynamic-bus-deployment",
      index: "03",
      name: "Crowd-Triggered Dynamic Bus Deployment System",
      techStack: [
        "React.js",
        "Node.js",
        "PostgreSQL",
        "Leaflet.js",
        "OpenStreetMap",
        "Tailwind CSS",
        "JWT"
      ],
      image: "assets/images/bus.png",
      imagePlaceholderNote: "assets/images/bus.png",
      description: "",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "wedding-invitation",
      index: "04",
      name: "Interactive Wedding Online Invitation Website",
      techStack: ["Next.js", "React.js", "Tailwind CSS", "JavaScript"],
      image: "assets/images/projects/wedding.png",
      imagePlaceholderNote: "assets/images/projects/wedding.png",
      description: "",
      liveUrl: "",
      githubUrl: ""
    },
    {
      id: "portfolio-website",
      index: "05",
      name: "Portfolio Website",
      techStack: ["HTML", "CSS", "JavaScript"],
      image: "assets/images/projects/personal%20portfolio%20.png",
      imagePlaceholderNote: "assets/images/projects/personal portfolio .png",
      description: "",
      liveUrl: "",
      githubUrl: ""
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      items: ["Java", "C", "C++", "JavaScript"]
    },
    {
      category: "Web Technologies",
      items: ["HTML & CSS", "React.js", "Node.js"]
    },
    {
      category: "Databases",
      items: ["MySQL", "MongoDB", "NoSQL"]
    },
    {
      category: "Testing",
      items: ["Apache JMeter"]
    },
    {
      category: "Tools & Platforms",
      items: [
        "Git & GitHub",
        "VS Code",
        "Netlify & Vercel",
        "Supabase",
        "AI Agents",
        "MongoDB Compass"
      ]
    },
    {
      category: "Soft Skills",
      items: [
        "Strong Work Ethic",
        "Organizational Skills",
        "Continuous Learning",
        "Customer Focus",
        "Team Collaboration",
        "Emotional Intelligence"
      ]
    },
    {
      category: "Languages",
      items: ["English", "Tamil (Native)"]
    }
  ],

  education: [
    {
      degree: "Bachelor of Science – Information Technology",
      institution: "Dr. N.G.P. Arts and Science College",
      period: "2024 – Present",
      location: "Coimbatore"
    },
    {
      degree: "Higher Secondary Education (12th and 11th Grade)",
      institution: "Suburban Higher Secondary School",
      period: "2022 – 2024",
      location: "Coimbatore"
    }
  ],

  certifications: [
    {
      title: "Front-End Development Intern",
      issuer: "Live Stream Technologies",
      date: "05/2026 – 05/2026",
      score: "",
      detail: "Coimbatore"
    },
    {
      title: "Diploma in Web Designing",
      issuer: "Web Design Diploma Course",
      date: "Completed",
      score: "",
      detail: "HTML, CSS, responsive design, and foundational web development concepts."
    },
    {
      title: "Linux Training",
      issuer: "EduPyramids SINE IIT Bombay (SWAYAM Plus)",
      date: "04/2026 – 04/2026",
      score: "90%",
      detail: ""
    },
    {
      title: "Full Stack Java Certification",
      issuer: "skillDzire SWAYAM Plus",
      date: "03/2026 – 03/2026",
      score: "94%",
      detail: ""
    },
    {
      title: "PHP and MySQL Training",
      issuer: "EduPyramids SINE IIT Bombay",
      date: "03/2026 – 03/2026",
      score: "",
      detail: ""
    },
    {
      title: "Python for Machine Learning Training",
      issuer: "EduPyramids SINE IIT Bombay",
      date: "03/2026 – 03/2026",
      score: "92%",
      detail: ""
    },
    {
      title: "Cognitive Skills Enhancement - II",
      issuer: "Dr. N.G.P. Arts and Science College",
      date: "2025 – 2026",
      score: "",
      detail: "Quantitative Aptitude & Logical Reasoning"
    },
    {
      title: "Aptis General English Assessment",
      issuer: "British Council",
      date: "03/2025 – 03/2025",
      score: "",
      detail: ""
    }
  ],

  publications: [
    {
      title: "Cybersecurity Risks in Digital Transformation of Business",
      venue: "International Conference · Sri Ramakrishna College of Arts & Science (Autonomous), Coimbatore",
      points: [
        "Presented a research paper at an International Conference.",
        "Discussed cybersecurity challenges, data privacy, and secure digital transformation strategies."
      ]
    }
  ],

  events: [
    {
      title: "App Development Event Participation (Adividya 2026)",
      organizer: "Sri Krishna Adithya College of Arts and Science",
      detail:
        "Participated in the App Development Event (Adividya 2026) and gained exposure to mobile application development concepts and innovation in technology."
    },
    {
      title: "Coding Challenge Event Participation",
      organizer: "Sri Krishna Adithya College of Arts and Science",
      detail:
        "Participated in a coding competition and strengthened problem-solving and programming skills."
    }
  ]
};
