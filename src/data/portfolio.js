// ============================================================================
// Centralized portfolio content. Edit this file to update the site — no need
// to touch any component. Sourced from the owner's resume; nothing here is
// invented. See README.md "Content items to verify" for known gaps.
// ============================================================================

export const PROFILE = {
  firstName: "Ramya",
  lastName: "S.",
  initials: "RS",
  navBrand: "R.RAMYA",
  title: "Full-Stack Developer",
  tagline: "Backend · Frontend · Cloud · Machine Learning",
  summary:
    "Aspiring software engineer with a strong academic foundation and hands-on experience across full-stack development, cloud platforms, and applied machine learning. Final-year CSE student at Dr. Mahalingam College of Engineering & Technology, building scalable web apps and data-driven systems.",
  location: "Pollachi, Tamil Nadu · India",
  status: "OPEN TO OPPORTUNITIES",
  heroStats: [
    { num: "7+", label: "PROJECTS" },
    { num: "1", label: "INTERNSHIP" },
    { num: "4", label: "CERTS" },
  ],
  heroSkillChips: ["Java", "Python", "React", "Node.js", "AWS", "MongoDB"],
};

export const SOCIAL = {
  email: "ramyasubramani0503@gmail.com",
  phone: "+91 90438 71503",
  linkedin: "https://www.linkedin.com/in/ramyasubramani-5423a8293",
  linkedinLabel: "linkedin.com/in/ramyasubramanie",
  github: "https://github.com/ramya050323",
  githubLabel: "github.com/ramya050323",
};

export const NAV_LINKS = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

// Group is used as the on-screen category heading.
export const SKILLS = [
  { name: "Java", group: "Languages" },
  { name: "Python", group: "Languages" },
  { name: "JavaScript", group: "Languages" },
  { name: "React", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "Flask", group: "Backend" },
  { name: "Spring Boot", group: "Backend" },
  { name: "MongoDB", group: "Databases" },
  { name: "MySQL", group: "Databases" },
  { name: "Snowflake", group: "Databases" },
  { name: "AWS", group: "Cloud" },
  { name: "Azure", group: "Cloud" },
  { name: "Google Cloud", group: "Cloud" },
  { name: "Scikit-learn", group: "AI/ML" },
];

// githubUrl points at the GitHub profile (no individual repos were provided).
// liveUrl is left null and the button is hidden — see README for how to add one.
export const PROJECTS = [
  {
    tag: "PROJ-01",
    title: "LSTM-Based Crime Prediction System",
    period: "MAY 2026",
    role: "AI Model Developer",
    stack: ["Python", "LSTM", "Deep Learning"],
    desc: "Forecasts future crime patterns from historical location, type, and time data by learning temporal trends with an LSTM neural network.",
    githubUrl: SOCIAL.github,
    liveUrl: null,
    featured: true,
  },
  {
    tag: "PROJ-02",
    title: "HR Management System",
    period: "JAN 2026",
    role: "Backend Developer",
    stack: ["Java", "JDBC", "MySQL"],
    desc: "Java-based application that automates core HR operations with a secure interface for full CRUD control over employee records.",
    githubUrl: SOCIAL.github,
    liveUrl: null,
    featured: false,
  },
  {
    tag: "PROJ-03",
    title: "Student Performance Prediction",
    period: "DEC 2025",
    role: "AI Model Developer",
    stack: ["Python", "Flask", "Scikit-Learn"],
    desc: "End-to-end ML web app predicting exam scores from study hours, attendance, and sleep — compared Linear Regression vs Decision Tree on R², MAE, and MSE.",
    githubUrl: SOCIAL.github,
    liveUrl: null,
    featured: false,
  },
  {
    tag: "PROJ-04",
    title: "CSV Analysis on Snowflake",
    period: "JUN 2025",
    role: "Data Engineer",
    stack: ["Python", "SQL", "Snowflake"],
    desc: "Data pipeline that ingests raw CSV files, loads them into Snowflake, and produces visual analytics dashboards on top.",
    githubUrl: SOCIAL.github,
    liveUrl: null,
    featured: false,
  },
  {
    tag: "PROJ-05",
    title: "Blood Donation App",
    period: "APR 2025",
    role: "Full-Stack Developer",
    stack: ["React", "Node.js", "MongoDB"],
    desc: "Connects donors with recipients by blood group and location, with real-time availability tracking that cut donor search time significantly.",
    githubUrl: SOCIAL.github,
    liveUrl: null,
    featured: true,
  },
  {
    tag: "PROJ-06",
    title: "Heart Disease Prediction System",
    period: "MAY 2025",
    role: "Backend & Frontend Developer",
    stack: ["Python", "Flask", "HTML/CSS"],
    desc: "Prediction system built on a Random Forest classifier, served through a lightweight Flask app.",
    githubUrl: SOCIAL.github,
    liveUrl: null,
    featured: false,
  },
  {
    tag: "PROJ-07",
    title: "Password Generator",
    period: "JUN 2025",
    role: "Frontend Developer",
    stack: ["Java", "Spring Boot"],
    desc: "Secure password generator keyed off Device ID and Instance ID, cutting manual generation errors by 90%.",
    githubUrl: SOCIAL.github,
    liveUrl: null,
    featured: false,
  },
];

export const EXPERIENCE = [
  {
    period: "JUN 2025",
    company: "Mentor Circuits",
    location: "Coimbatore",
    role: "App Development",
    status: "COMPLETED",
    desc: "Contributed to the development of a Password Generator App, collaborating with a cross-functional team to enhance UI/UX and backend features.",
    stack: ["Java", "Spring Boot"],
  },
];

export const EDUCATION = [
  {
    period: "MAY 2027 (EXPECTED)",
    school: "Dr. Mahalingam College of Engineering & Technology, Pollachi",
    detail: "Bachelor of Engineering — Computer Science & Engineering",
  },
  {
    period: "APR 2023",
    school: "R.V.G. Higher Secondary School, Tiruppur",
    detail: "HSC — 8.5",
  },
  {
    period: "SSLC",
    school: "Secondary School Leaving Certificate",
    detail: "89%",
  },
];

// credentialUrl is left null where no verification link was provided.
export const CERTIFICATIONS = [
  {
    no: "01",
    title: "Environmental Impact Assessment",
    org: "NPTEL",
    note: "Elite + Gold · 91%",
    credentialUrl: null,
  },
  {
    no: "02",
    title: "Product and Brand Management",
    org: "NPTEL",
    note: "64%",
    credentialUrl: null,
  },
  {
    no: "03",
    title: "MongoDB Atlas Certification",
    org: "MongoDB",
    note: "Jun 2025",
    credentialUrl: null,
  },
  {
    no: "04",
    title: "Python Bootcamp",
    org: "Infosys Springboard",
    note: "May 2025",
    credentialUrl: null,
  },
];

// icon is a key resolved to a lucide-react component in Credentials.jsx,
// keeping this data file framework-agnostic (no JSX/components imported here).
export const ACHIEVEMENTS = [
  {
    icon: "trophy",
    title: "First Prize — Technical Connect",
    org: "KGISL Institute",
    note: "Apr 2025",
  },
  {
    icon: "medal",
    title: "Second Prize — Syntax Smack Down",
    org: "Dr. MCET",
    note: "Oct 2024",
  },
  {
    icon: "sparkles",
    title: "Arutchelvar Vidya Sakshi Scholarship",
    org: "Awarded on academic performance",
    note: "",
  },
];

export const CONTACT_LINKS = [
  { icon: "mail", label: "EMAIL", value: SOCIAL.email, href: `mailto:${SOCIAL.email}` },
  { icon: "phone", label: "PHONE", value: SOCIAL.phone, href: `tel:${SOCIAL.phone.replace(/\s+/g, "")}` },
  { icon: "linkedin", label: "LINKEDIN", value: SOCIAL.linkedinLabel, href: SOCIAL.linkedin },
  { icon: "github", label: "GITHUB", value: SOCIAL.githubLabel, href: SOCIAL.github },
];
