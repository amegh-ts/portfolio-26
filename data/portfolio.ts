export const personalInfo = {
  name: "Amegh T S",
  firstName: "Amegh",
  lastName: "T.S.",
  roles: [
    "Full Stack Developer",
    "Next.js Developer",
    "MERN Stack Engineer",
    "Frontend Engineer",
  ],
  bio: "Full stack developer building scalable, production-ready web applications across travel, SaaS, and e-commerce — React, Next.js, Node.js.",
  longBio:
    "I'm a full stack developer with 3+ years of experience shipping products people actually use. My work spans the entire stack — crafting pixel-perfect UIs in React and Next.js, architecting Node.js backends, and designing MongoDB data models that scale. I care deeply about both the technical and the human side of software.",
  email: "amegh2002@gmail.com",
  // TODO: Add your GitHub and LinkedIn URLs
  github: "https://github.com/ameghts",
  linkedin: "https://linkedin.com/in/ameghts",
  resume: "/resume.pdf",
  location: "Kozhikode, Kerala",
  stats: [
    { label: "Years Experience",     value: "3+",  numericValue: 3  },
    { label: "Projects Shipped",     value: "10+", numericValue: 10 },
    { label: "Technologies",         value: "30+", numericValue: 30 },
    { label: "Production Apps Live", value: "5+",  numericValue: 5  },
  ],
};

export type Skill = {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "DevOps" | "Tools";
};

export const skills: Skill[] = [
  // Frontend
  { name: "React.js",       category: "Frontend" },
  { name: "Next.js",        category: "Frontend" },
  { name: "TypeScript",     category: "Frontend" },
  { name: "JavaScript",     category: "Frontend" },
  { name: "Tailwind CSS",   category: "Frontend" },
  { name: "Redux Toolkit",  category: "Frontend" },
  { name: "Framer Motion",  category: "Frontend" },
  { name: "HTML / CSS",     category: "Frontend" },
  { name: "SCSS",           category: "Frontend" },
  { name: "React Bootstrap",category: "Frontend" },
  // Backend
  { name: "Node.js",        category: "Backend"  },
  { name: "Express.js",     category: "Backend"  },
  { name: "REST APIs",      category: "Backend"  },
  // Database
  { name: "MongoDB",        category: "Database" },
  { name: "MySQL",          category: "Database" },
  { name: "Mongoose",       category: "Database" },
  // DevOps
  { name: "Vercel",         category: "DevOps"   },
  { name: "Git",            category: "DevOps"   },
  { name: "GitHub",         category: "DevOps"   },
  // Tools
  { name: "Figma",          category: "Tools"    },
  { name: "Postman",        category: "Tools"    },
  { name: "VS Code",        category: "Tools"    },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  live: string;
  featured: boolean;
  image?: string;
  impact?: { value: string; label: string };
};

export const projects: Project[] = [
  {
    slug: "oppam",
    title: "Oppam",
    description:
      "Kerala's first 24/7 online counselling platform — connecting users with verified therapists in Malayalam, Tamil, and English.",
    longDescription:
      "Production mental health platform with 40,000+ therapy hours logged. Built with Next.js and features therapist matching, real-time session booking, multilingual support, and a full dashboard for session management.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    github: "",
    live: "https://oppam.me/",
    featured: true,
    impact: { value: "40K+", label: "therapy hours served" },
  },
  {
    slug: "club-travalet",
    title: "Club Travalet",
    description:
      "Travel platform with dynamic destination UIs, booking flows, and responsive layouts built with Next.js.",
    longDescription:
      "Frontend development for a travel-focused web platform — building destination pages, booking interfaces, and responsive design systems with performance as a priority.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "",
    live: "https://www.clubtravalet.com/",
    featured: true,
    impact: { value: "Live", label: "production platform" },
  },
  {
    slug: "jobio",
    title: "JOBIO",
    description:
      "Full-featured job portal for hirers and seekers — job search, application submission, and employer interaction in one place.",
    longDescription:
      "End-to-end job portal with role-based auth (employer/candidate), job listing management, application tracking, and a dashboard for both sides of the marketplace.",
    tech: ["React", "Redux", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "",
    live: "",
    featured: false,
  },
  {
    slug: "gusto",
    title: "GUSTO",
    description:
      "Restaurant web app with user authentication, menu browsing, and profile management built with the MERN stack.",
    longDescription:
      "React-based restaurant platform implementing user signup/login flows, menu management, and profile customisation.",
    tech: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB"],
    github: "",
    live: "",
    featured: false,
  },
  {
    slug: "e-crop",
    title: "E-CROP",
    description:
      "Agricultural AI app with real-time wild animal attack alerts and plant disease detection from images for farmers.",
    longDescription:
      "University capstone project combining mobile (Flutter) and web (HTML/CSS) frontends with a Python/Flask backend. Uses AI to detect plant diseases from photos and sends real-time alerts for potential wild animal threats.",
    tech: ["Flutter", "HTML", "CSS", "Python", "Flask", "MySQL"],
    github: "",
    live: "",
    featured: false,
  },
];

export type Experience = {
  company: string;
  role: string;
  duration: string;
  location: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Full-Time Role",
    role: "Next.js Developer",
    duration: "2024 – Present",
    location: "Kochi",
    points: [
      "Building and shipping a live 24/7 online counselling platform — 40K+ therapy hours served across thousands of users",
      "Developing dynamic, responsive UIs with Next.js and TypeScript across multiple production products",
      "Implementing performance optimisations and scalable design systems used by thousands of users",
    ],
  },
  {
    company: "Software Firm",
    role: "Software Developer",
    duration: "2023 – 2024",
    location: "On-site",
    points: [
      "Contributed to production software projects as part of an agile development team",
      "Applied industry best practices in code quality, version control, and deployment workflows",
      "Collaborated with senior developers to deliver client-facing web applications on schedule",
    ],
  },
  {
    company: "Tech Internship",
    role: "MERN Stack Developer",
    duration: "2023 – 2024",
    location: "Kochi",
    points: [
      "Shipped 3 production projects — a job portal, restaurant app, and developer portfolio",
      "Built React UIs with Redux, integrated REST APIs, and designed MongoDB schemas",
      "Implemented authentication flows, role-based access control, and reusable component libraries",
    ],
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    duration: "2022 – 2024",
    location: "Remote",
    points: [
      "Delivered responsive websites translating Figma designs to production-ready code",
      "Maintained clean code standards, cross-browser compatibility, and accessibility",
      "Worked directly with clients to iterate quickly and ship on deadline",
    ],
  },
];
