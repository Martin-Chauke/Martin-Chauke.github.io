export const site = {
  name: "Martin Chauke",
  logo: "MC. Martin",
  url: "https://martin-chauke.github.io",
  email: "chaukemartin1301@gmail.com",
  location: "Algiers, Algeria",
  resume: "/cv/Martin_Chauke_CV.pdf",
  title: "Martin Chauke ● AI & Software Engineer",
  description:
    "Maths & CS Eng (AI specialisation) at USTHB and co-founder of Zirah. I build with AI and maths, machine learning, data engineering and full-stack products.",
  keywords: [
    "Martin Chauke",
    "AI engineer",
    "machine learning",
    "data science",
    "USTHB",
    "Zirah",
    "full-stack developer",
    "Algiers",
  ],
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export type Social = {
  label: string;
  sublabel: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
};

export const socials: Social[] = [
  {
    label: "GitHub",
    sublabel: "See my code",
    href: "https://github.com/Martin-Chauke",
    icon: "github",
  },
  {
    label: "LinkedIn",
    sublabel: "Connect with me",
    href: "https://www.linkedin.com/in/martin-chauke",
    icon: "linkedin",
  },
  {
    label: "Email",
    sublabel: "Say hello",
    href: "mailto:chaukemartin1301@gmail.com",
    icon: "mail",
  },
];

export const hero = {
  name: "Martin Chauke",
  headline: "I build with AI & maths",
  intro:
    "Maths & CS Eng (AI specialisation) at USTHB and co-founder of Zirah, a food-and-culture platform.",
  primaryCta: { label: "Download CV", href: site.resume },
  secondaryCta: { label: "About me", href: "#about" },
  portrait: {
    src: "/images/martin-chauke-portrait.webp",
    alt: "Portrait of Martin Chauke",
    width: 773,
    height: 994,
  },
} as const;

export const about = {
  heading: "About me",
  paragraphs: [
    "I'm a Computer Science and Mathematics Engineering student specialising in Artificial Intelligence at USTHB in Algiers. I build intelligent systems that turn data into practical solutions, combining machine learning, data science, software engineering and data engineering to support better decisions and solve real-world problems.",
    "Through internships and collaborative research, I've worked on predictive analytics in telecommunications, AI-powered medical image segmentation, digital twins and data-quality engineering, taking AI solutions from data preparation and modelling through to deployment. I also co-founded Zirah, a live food-and-culture platform, and develop Ashpix, a fleet-management platform.",
    "Growing up in Zimbabwe and studying in Algeria has taught me to lead across cultures, embrace diverse perspectives and build environments where people and ideas thrive. I believe the strongest technologists pair technical excellence with integrity, collaboration and service to others. So alongside engineering, I mentor students and speak at student events.",
  ],
  photo: {
    src: "/images/martin-speaking.webp",
    alt: "Martin Chauke speaking at a student event",
    width: 960,
    height: 1280,
  },
  facts: [
    { label: "Location", value: "Algiers, Algeria" },
    { label: "University", value: "USTHB · 2024–2029" },
    { label: "Co-founder", value: "Zirah · food & culture" },
    { label: "Focus", value: "AI · Data · Full-stack" },
    {
      label: "Research interests",
      value: "Predictive analytics · Medical imaging · Digital twins · Data quality",
    },
    { label: "Average", value: "13.45/20 · 2025/26" },
    {
      label: "Languages",
      value:
        "English, French (fluent), Shona, Tshivenda, Xitsonga, South Ndebele, Zulu (elementary)",
    },
  ],
} as const;

export type Education = {
  school: string;
  credential: string;
  period: string;
  location: string;
  details: string[];
  coursework?: string[];
};

export const education: Education[] = [
  {
    school: "University of Science and Technology Houari Boumediene (USTHB)",
    credential:
      "B.Sc. (State Engineer Degree), Mathematics and Computer Science Engineering | Artificial Intelligence",
    period: "2024 – 2029 (expected)",
    location: "Algiers, Algeria",
    details: [
       
    ],
    coursework: [
      "Algorithms",
      "Information Systems",
      "Databases and Administration",
      "Software Engineering",
      "Compiler Design",
      "Machine Learning / AI",
      "Linear and Dynamic Programming",
    ],
  },
  {
    school: "University of Algiers 1",
    credential: "French Language Studies| CEFR Initiation",
    period: "2023 – 2024",
    location: "Algiers, Algeria",
    details: [
      "Intensive Teaching Languages Center; passed the Initiation level (February–June) per the Common European Framework of Reference.",
    ],
  },
  {
    school: "Tongwe Government High School",
    credential: "A-Level, Pure Sciences",
    period: "2021 – 2022",
    location: "Beitbridge, Zimbabwe",
    details: [
      "Four A grades in Mechanical Mathematics(self-taught), Chemistry, Physics and Pure Mathematics (ZIMSEC, Nov 2022).",
      "Best Student and Record Breaker Award in Pure Sciences, 2022.",
      "O-Level (2020): 10 subjects i.e 8 A, 1 B, 1 C; Best Student Award.",
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  location: string;
  period: string;
  href?: string;
  bullets: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Co-Founder & Software Developer",
    org: "Zirah",
    location: "Algiers, Algeria",
    period: "Aug 2026 – Present",
    href: "https://zirah.app",
    bullets: [
      "Co-founded and developed a live food-and-culture platform with web (Next.js) and mobile (Flutter) applications, serving 180+ users.",
      "Built content discovery, messaging, meal planning, shopping lists and social sharing.",
    ],
    tags: ["Next.js","Java","Flutter","Docker", "PostgreSQL", "Supabase", "Redis", "Vercel"],
  },
  {
    role: "Data Scientist Intern",
    org: "DSIP4 · Djezzy / MajestEYE",
    location: "Algiers, Algeria",
    period: "Jun 2026 – Jul 2026",
    bullets: [
      "Developed SQL and Apache Spark data-quality checks (CACTUV) for large transactional datasets.",
      "Prepared, cleansed and validated data through ETL pipelines for a team out-of-stock prediction use case.",
      "Built wholesaler- and shop-level risk signals and compared XGBoost, random forest and logistic regression models; delivered a prediction service and a Power BI dashboard.",
    ],
    tags: ["SQL", "Apache Spark", "XGBoost", "Power BI"],
  },
  {
    role: "Data Analyst Intern",
    org: "DecodeLabs",
    location: "India",
    period: "May 2026 – Jun 2026",
    bullets: [
      "Cleaned and explored datasets and used descriptive statistics to examine patterns and distributions.",
      "Built Excel dashboards to support business decisions.",
    ],
    tags: ["Excel", "Data Analysis"],
  },
  {
    role: "Python Developer, AI & Data Science Subsection",
    org: "Data Science Club, USTHB",
    location: "Algiers, Algeria",
    period: "Feb 2026 – Present",
    bullets: [
      "Translated machine-learning concepts into Python/Jupyter coding exercises and used pandas for trend analysis on housing-price data.",
      "Developed reusable object-oriented Python components for data-pipeline and club-project workflows.",
    ],
    tags: ["Python", "pandas", "Jupyter"],
  },
  {
    role: "Community Moderator, Cohort 5 (Volunteer)",
    org: "Aspire Institute",
    location: "Remote, US",
    period: "Oct 2025 – Feb 2026",
    bullets: [
      "Supported onboarding and technical troubleshooting in an international learning community.",
      "Synthesised participant feedback for programme leadership.",
    ],
    tags: ["Community", "Leadership"],
  },
  {
    role: "Python Developer Consultant",
    org: "Rubixe AI Solutions",
    location: "Bengaluru, India",
    period: "Jun 2025 – Sep 2025",
    bullets: [
      "Built a REST API with FastAPI and SQLite for library-management data.",
      "Contributed to Flask application development, debugging and code reviews.",
    ],
    tags: ["FastAPI", "SQLite", "Flask"],
  },
  {
    role: "Physics & Chemistry Teaching Assistant",
    org: "Tongwe Government High School",
    location: "Beitbridge, Zimbabwe",
    period: "Sep 2023 – Nov 2023",
    bullets: [
      "Assisted practical science activities, experiment preparation and student assessments.",
      "Recorded accurate measurements and observations.",
    ],
    tags: ["Teaching", "Laboratory"],
  },
];

export type Project = {
  title: string;
  period: string;
  description: string;
  bullets: string[];
  tags: string[];
  href?: string;
  badge?: string;
  image?: { src: string; alt: string; width: number; height: number };
  placeholder?: { label: string; hint: string };
};

export const projects: Project[] = [
  {
    title: "Clean My Neighbourhood",
    period: "Nov 2026 – Present",
    description:
      "Unity game for the USTHB Game Design module — an Algerian neighbourhood cleanup game.",
    bullets: [
      "Project manager, game designer and documentation lead; co-authored the Game Design Document.",
      "Level design, character lineup and Unity build pipeline; 3D assets in Blender.",
    ],
    tags: ["Unity", "Blender", "Game Design", "3D"],
    placeholder: {
      label: "Screenshot placeholder",
      hint: "Add a Clean My Neighbourhood gameplay / Unity screenshot (≈1600×1000).",
    },
  },
  {
    title: "Ashpix Fleet Management",
    period: "Jul 2026 – Present",
    description:
      "Fleet-management platform for 70+ vehicles, replacing manual tracking of weekly cashing, expenses and owner payouts.",
    bullets: [
      "Authentication, role-based access control, payout calculations, reconciliation and audit logging.",
      "Web and mobile clients that communicate through a shared backend API.",
    ],
    tags: ["Django REST", "PostgreSQL", "Next.js", "Flutter", "Docker"],
    href: "https://ashpix.app",
    placeholder: {
      label: "Screenshot placeholder",
      hint: "Add an Ashpix fleet dashboard screenshot (≈1600×1000).",
    },
  },
  {
    title: "Djezzy Stock-Out Prediction",
    period: "Jun – Jul 2026",
    description:
      "End-to-end stock-out risk prediction for Djezzy points of sale, built during the Data Science Immersion Program with MajestEYE.",
    bullets: [
      "Defined a 14-day restock-gap proxy and built wholesaler-first risk signals from ~315k shop-activity records across 58 wilayas.",
      "Compared XGBoost, random forest and logistic regression with shop-level train/test splits, prioritising recall.",
      "Delivered a prediction service and a Power BI dashboard with ranked risk, a wilaya map, segment and dispatch views.",
    ],
    tags: ["Python", "SQL", "Apache Spark", "XGBoost", "Power BI"],
    badge: "DSIP4 · Djezzy × MajestEYE",
    image: {
      src: "/images/projects/djezzy-stockout.webp",
      alt: "Power BI dashboard showing out-of-stock risk by wilaya for Djezzy points of sale",
      width: 1600,
      height: 820,
    },
  },
  {
    title: "UniTrans Transportation Management",
    period: "Apr – May 2026",
    description:
      "Transportation management system covering routes, schedules, trips and incidents.",
    bullets: [
      "Backend functionality and role-based access control for routes, schedules, trips and incidents.",
      "Accounts, buses, notifications, reports and subscriptions.",
    ],
    tags: ["Django REST", "Next.js", "PostgreSQL"],
    image: {
      src: "/images/projects/unitrans.webp",
      alt: "UniTrans transportation management dashboard",
      width: 1600,
      height: 842,
    },
  },
  {
    title: "GrayMatter",
    period: "Apr 2026",
    description:
      "Team pipeline for hippocampal segmentation from 3D MRI, with attention mechanisms and a WebXR viewer.",
    bullets: [
      "Processed NIfTI volumes with 3D U-Net, PyTorch and MONAI; measured hippocampal volume for quantitative analysis.",
      "Compared coordinate-attention (CISA) variants against a 3D U-Net baseline.",
      "Integrated a 3D WebXR component for interactive exploration of segmented anatomy.",
    ],
    tags: ["Python", "PyTorch", "MONAI", "3D U-Net", "WebXR"],
    badge: "1st Place · I-ACE Competition (2nd Edition)",
    image: {
      src: "/images/projects/graymatter.webp",
      alt: "GrayMatter hippocampal segmentation results",
      width: 1600,
      height: 813,
    },
  },
  {
    title: "MatXSense",
    period: "Jan 2026",
    description:
      "AI digital-twin concept using virtual IoT sensor data to monitor material degradation and estimate remaining useful life.",
    bullets: [
      "FastAPI backend with a Next.js dashboard for structural health monitoring.",
      "XGBoost, LightGBM and scikit-learn models for degradation and RUL estimation.",
    ],
    tags: ["Python", "FastAPI", "Next.js", "XGBoost", "LightGBM", "scikit-learn"],
    badge: "BHL Hackathon 2026 · INNORICA",
    image: {
      src: "/images/projects/matxsense.webp",
      alt: "MatXSense structural health monitoring dashboard",
      width: 1600,
      height: 780,
    },
  },
  {
    title: "Automated Email Tool",
    period: "Jun – Sep 2025",
    description: "Sends personalised HTML emails to more than 2,000 recipients.",
    bullets: [
      "Jinja2 templates with CSV-managed recipient data.",
      "SMTP delivery with per-recipient personalisation.",
    ],
    tags: ["Python", "Jinja2", "SMTP"],
    image: {
      src: "/images/projects/automated-email-tool.webp",
      alt: "Automated Email Tool title slide",
      width: 1400,
      height: 788,
    },
  },
];

export type SkillCategory = { name: string; items: string[] };

export const skills: SkillCategory[] = [
  {
    name: "Languages",
    items: ["Python", "Java", "C++", "C", "TypeScript", "JavaScript", "SQL", "Scala"],
  },
  {
    name: "Frameworks",
    items: ["Django REST Framework", "FastAPI", "Flask", "Next.js", "React", "Flutter"],
  },
  {
    name: "AI & Data Science",
    items: [
      "PyTorch",
      "MONAI",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "NumPy",
      "pandas",
      "Matplotlib",
      "Jupyter Notebook",
      "Medical Imaging (NIfTI)",
    ],
  },
  {
    name: "Databases & Data",
    items: [
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "SQLite",
      "Supabase",
      "Redis (caching)",
      "Apache Spark",
      "ETL pipelines",
    ],
  },
  {
    name: "Tools & Cloud",
    items: [
      "Git",
      "GitHub",
      "Linux",
      "Docker",
      "AWS Cloud Essentials",
      "Cloudflare (hosting)",
      "Vercel",
      "VS Code",
      "Google Colab",
      "Kaggle",
    ],
  },
  {
    name: "AI-Assisted Development",
    items: ["Cursor", "OpenCode", "Cline"],
  },
  {
    name: "Game & 3D",
    items: ["Unity 6", "Blender", "Game Design Documentation"],
  },
  {
    name: "Practices",
    items: ["SDLC", "Object-Oriented Programming"],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date?: string;
  note?: string;
};

export const certificates: Certificate[] = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    date: "Sep 2026",
  },
  {
    title: "Data Science Immersion Program 4",
    issuer: "Djezzy × MajestEYE",
    date: "Jul 2026",
  },
  {
    title: "Data for Analysis with Microsoft Excel",
    issuer: "Microsoft · Coursera",
    date: "Jul 2026",
  },
  {
    title: "What is Data Science?",
    issuer: "IBM · Coursera",
    date: "Jul 2026",
  },
  {
    title: "National Foundation Certificate in Computer Operations Packages",
    issuer:
      "Zimbabwe Ministry of Higher and Tertiary Education, Innovation, Science and Technology Development",
    date: "Apr 2021",
  },
];

export const otherCertificates: Certificate[] = [
  {
    title: "Marketing Training, BHL Hackathon 2026 (First Edition)",
    issuer: "Well Career Coach Moussouni Soumia",
    date: "Jan 2026",
    note: "Certificate of Achievement for a comprehensive professional development training in marketing.",
  },
  {
    title: "2025 ALP Community Moderator",
    issuer: "Aspire Institute",
    date: "Dec 2025",
    note: "22 volunteer hours facilitating a global community of 30,000+ participants.",
  },
  {
    title: "2025 Aspire Leaders Program",
    issuer: "Aspire Institute",
    date: "Oct 2025",
    note: "Completed all modules, 40 hours of coursework.",
  },
  {
    title: "Certificate of Recognition | USTHB 50th Anniversary",
    issuer: "USTHB · Office of the University Rector",
    note: "For remarkable contribution to commemorating the 50th anniversary of the founding of USTHB.",
  },
];

export type Award = { title: string; issuer: string; date: string };

export const awards: Award[] = [
  {
    title: "1st Place, I-ACE Competition (2nd Edition)",
    issuer: "Intellect Scientific Club",
    date: "2026",
  },
  {
    title: "Zimbabwean Presidential Scholarship",
    issuer: "Government of Zimbabwe",
    date: "2024 – Present",
  },
  {
    title: "Certificate of Excellence | Innovation & Community Development",
    issuer: "Association of Zimbabwean Students in Algeria",
    date: "Aug 2026",
  },
  {
    title: "Certificate of Participation & Excellence, BHL Hackathon 2026",
    issuer: "INNORICA · HIS University",
    date: "Jan 2026",
  },
  {
    title:
      "Certificate of Appreciation | Speaker, International Student Orientation Week 2026",
    issuer: "G7SS Algeria Chapter",
    date: "Sep 2026",
  },
  {
    title:
      "Certificate of Appreciation | Career & Personal Development Mentor 2025/2026",
    issuer: "Mora Mentorship Platform",
    date: "Oct 2026",
  },
];

export const contact = {
  heading: "Let's build something useful.",
  text: "I'm open to internships, research collaborations and impactful AI, data science or software initiatives. If you'd like to talk about technology, leadership or research, the fastest way to reach me is email.",
  formNote: "This form opens your email app with a draft, no data is stored.",
} as const;

export const footer = {
  tagline: "AI Engineer in Progress   · Co-founder of Zirah · Algiers, Algeria",
  copyright: "© 2026 Martin Chauke. In a world of opinions, I prefer numbers.",
} as const;