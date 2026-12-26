import type { IconName } from "../components/Icon";

export const links = {
  github: "https://github.com/aboodyousef",
  linkedin: "https://www.linkedin.com/in/abdallah-alnawaiseh-/",
  phone: "+962796960912",
  email: "nawaiseh95@gmail.com",
  location: "Amman, Jordan",
};

export const navigation = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  type: string;
  completedCourses?: number;
  issueDate: string;
  issueDateISO: string;
  credentialId: string;
  verificationUrl: string;
  skills: string[];
};

export const certifications: Certification[] = [
  {
    id: "google-ai-essentials",
    title: "Google AI Essentials",
    issuer: "Google",
    platform: "Coursera",
    type: "Specialization Certificate",
    completedCourses: 5,
    issueDate: "December 26, 2026",
    issueDateISO: "2026-12-26",
    credentialId: "FD2QJF54NAXA",
    verificationUrl: "https://coursera.org/verify/specialization/FD2QJF54NAXA",
    skills: [
      "Artificial Intelligence",
      "Generative AI",
      "Prompt Engineering",
      "Large Language Models",
      "Responsible AI",
      "AI Productivity",
    ],
  },
];

export const experience = [
  {
    role: "Freelance Software Developer",
    organization: "Freelance",
    location: null,
    period: "6 months",
    employmentType: "Freelance",
    responsibilities: [],
  },
  {
    role: "Full Stack Mobile Developer Intern",
    organization: "Tuned Applications",
    location: "Amman, Jordan",
    period: "January 2025 – July 2025",
    employmentType: "Internship",
    responsibilities: [],
  },
  {
    role: "Mobile Applications Developer Intern",
    organization: "Al-Rajaa International Training Company",
    location: "Amman, Jordan",
    period: "March 2023 – June 2023",
    employmentType: "Internship",
    responsibilities: [],
  },
];

export type SkillLevel = "experience" | "foundation" | "learning";

export const skillLevelLabels: Record<SkillLevel, string> = {
  experience: "Project / internship experience",
  foundation: "Foundational knowledge",
  learning: "Currently learning",
};

export const skillCategories: {
  title: string;
  icon: IconName;
  skills: { name: string; level: SkillLevel }[];
}[] = [
  {
    title: "Mobile Development",
    icon: "phone",
    skills: [
      { name: "Flutter", level: "experience" },
      { name: "Dart", level: "experience" },
      { name: "GetX", level: "experience" },
      { name: "React Native", level: "learning" },
    ],
  },
  {
    title: "Cloud Computing",
    icon: "cloud",
    skills: [
      { name: "Firebase", level: "experience" },
      { name: "Cloud Firestore", level: "experience" },
      { name: "Cloud Storage", level: "experience" },
      { name: "AWS", level: "foundation" },
      { name: "Cloud Architecture Fundamentals", level: "foundation" },
      { name: "Cloud Security Fundamentals", level: "foundation" },
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    skills: [
      { name: "REST APIs", level: "experience" },
      { name: "Node.js", level: "foundation" },
    ],
  },
  {
    title: "Software Engineering",
    icon: "code",
    skills: [
      { name: "Clean Architecture", level: "experience" },
      { name: "Agile Development", level: "experience" },
      { name: "Object-Oriented Programming", level: "foundation" },
      { name: "Design Patterns", level: "foundation" },
    ],
  },
  {
    title: "Databases",
    icon: "database",
    skills: [
      { name: "Cloud Firestore", level: "experience" },
      { name: "SQL", level: "foundation" },
      { name: "SQL Server", level: "foundation" },
    ],
  },
  {
    title: "DevOps & Development Tools",
    icon: "tool",
    skills: [
      { name: "Git", level: "experience" },
      { name: "GitHub", level: "experience" },
      { name: "GitHub Actions", level: "experience" },
      { name: "Postman", level: "foundation" },
      { name: "Android Studio", level: "foundation" },
      { name: "Visual Studio Code", level: "foundation" },
    ],
  },
  {
    title: "Artificial Intelligence",
    icon: "sparkles",
    skills: [
      { name: "Google Gemini source exploration", level: "learning" },
      { name: "AI APIs", level: "learning" },
      { name: "AI Application Integration", level: "learning" },
    ],
  },
];

export const projects = [
  {
    name: "NutriAI",
    sector: "Health & Nutrition Technology",
    logo: "/brand/nutriai-wordmark.svg",
    logoAlt: "NutriAI",
    logoClass: "project-logo project-logo--nutriai",
    summary:
      "A Flutter nutrition journal centered on meal capture, review, and user-confirmed nutrition estimates.",
    stack: ["Flutter", "Dart", "GetX", "Firebase", "Hive CE", "Dio"],
    features: [
      "Camera and gallery meal capture with local image validation.",
      "Editable food and portion review with confirmation before saving estimates.",
      "Meal history, nutrition summaries, and owner-scoped persistence in source.",
      "USDA reference-data and Gemini provider source integrations.",
    ],
    architecture:
      "Feature-first architecture with presentation, domain, and data boundaries where useful; repository contracts keep UI flows separate from persistence and provider details.",
    verification:
      "GitHub Actions passed analysis, Flutter tests, and an Android-targeted Flutter bundle compile.",
    limitation:
      "Live scanner AI analysis and the AI assistant are not connected or verified. The CI bundle check is not an APK or Firebase runtime test.",
    repository: "https://github.com/aboodyousef/NutriAI",
    architectureUrl:
      "https://github.com/aboodyousef/NutriAI/blob/main/docs/ARCHITECTURE.md",
    ciUrl: "https://github.com/aboodyousef/NutriAI/actions/runs/51101155018",
    accent: "nutriai",
  },
  {
    name: "SkillUp",
    sector: "Education Technology",
    logo: "/brand/skillup-wordmark.png",
    logoAlt: "SkillUp",
    logoClass: "project-logo project-logo--skillup",
    summary:
      "A Flutter learning-platform project for course discovery, lessons, and progress.",
    stack: ["Flutter", "Dart", "GetX", "Firebase", "Video Player"],
    features: [
      "Course discovery and search, lesson playback, and saved courses.",
      "Learning-progress flows and teacher-facing lesson creation source.",
      "English and Arabic translations.",
    ],
    architecture:
      "Screen-oriented GetX structure with controllers, services, repositories, and mock data; it is not presented as a uniform Clean Architecture implementation.",
    verification:
      "GitHub Actions passed analysis, one placeholder widget smoke test, and a Flutter web compile.",
    limitation:
      "Mock data is enabled by default and Firebase runtime behavior is not verified. The current test is a placeholder, not integration coverage.",
    repository: "https://github.com/aboodyousef/SkillUp",
    architectureUrl:
      "https://github.com/aboodyousef/SkillUp/blob/main/docs/ARCHITECTURE.md",
    ciUrl: "https://github.com/aboodyousef/SkillUp/actions/runs/51101155962",
    accent: "skillup",
  },
];

export const languages = [
  { name: "Arabic", proficiency: "Native" },
  { name: "English", proficiency: "Intermediate / Advanced" },
  { name: "Russian", proficiency: "Strong proficiency" },
];
