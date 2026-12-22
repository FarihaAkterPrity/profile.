import projectAcademicMl from '../assets/images/project_academic_ml_1797621140431.jpg';
import projectStudentRetention from '../assets/images/project_student_retention_1797621140332.jpg';
import projectSalesDashboard from '../assets/images/project_sales_dashboard_1797621141200.jpg';
import projectInventoryDb from '../assets/images/project_inventory_db_1797621141063.jpg';
import projectCustomerChurn from '../assets/images/project_customer_churn_1797621696300.jpg';
import projectExpenseTracker from '../assets/images/project_expense_tracker_1797621695683.jpg';
import projectHospitalSql from '../assets/images/project_hospital_sql_1797621695407.jpg';
import projectSentimentNlp from '../assets/images/project_sentiment_nlp_1797621696796.jpg';

export type ProjectCategory = 'All' | 'Machine Learning' | 'Analytics & BI' | 'Database';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  keyFeatures: string[];
  image: string;
  imageAlt: string;
  /** Replace with your real repository URL when ready (leave empty to show editable state). */
  githubUrl: string;
  /** Replace with your live demo URL when available. */
  liveDemoUrl: string;
  /** Optional notes about dataset, scope, or status — update anytime. */
  statusNote: string;
  /** Enables the built-in interactive live preview workspace for this project. */
  hasInteractiveDemo?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  /** Replace with your real credential verification link when available. */
  credentialUrl: string;
  note: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

/**
 * CENTRAL EDITABLE PORTFOLIO DATA
 * Update any field here to customize your portfolio before deploying to GitHub Pages.
 */
export const PROFILE = {
  fullName: 'Fariha Akter Prity',
  shortName: 'Fariha Prity',
  title: 'CSE Undergraduate | Aspiring Data Analyst',
  typingTitles: [
    'Aspiring Data Analyst',
    'CSE Undergraduate',
    'Data Visualization Enthusiast',
    'Machine Learning Enthusiast',
  ],
  location: 'Dhaka, Bangladesh',
  university: 'American International University-Bangladesh (AIUB)',
  degree: 'B.Sc. in Computer Science and Engineering',
  expectedGraduation: '2027',
  email: 'farihaazadprity02@gmail.com',
  phoneDisplay: '+880 1738-936686',
  phoneHref: 'tel:+8801738936686',
  /**
   * Uploaded profile photo path.
   * For GitHub Pages, you can replace this with './assets/profile.jpg' after uploading.
   */
  photoPath: './assets/aistudio/WhatsApp_Image_2026-12-19_at_12.44.31_AM_3ce62453.jpeg',
  introParagraphs: [
    "Hello! I'm Fariha Akter Prity, a Computer Science and Engineering undergraduate at American International University-Bangladesh (AIUB), passionate about Data Analytics, Data Visualization, and Machine Learning.",
    'I enjoy transforming raw data into meaningful insights through analytical thinking, programming, and visualization. My goal is to solve real-world problems using data-driven approaches and continuously develop my technical skills.',
    'I am currently exploring opportunities in Data Analytics, Business Intelligence, and Machine Learning.',
  ],
  heroSummary:
    'Turning raw data into clear, structured insights through analytical thinking, SQL, Python, visualization, and machine learning.',
  aboutStatement:
    'As a CSE undergraduate at AIUB (expected graduation 2027), I focus on building strong foundations across data cleaning, statistical exploration, relational database design, and clear visual storytelling. Alongside coursework and research projects, I coordinate university technology workshops and hackathons with the AIUB Computer Club, sharpening both analytical discipline and collaborative execution.',
  interests: [
    'Data Analytics',
    'Data Visualization',
    'SQL and Database Management',
    'Python Programming',
    'Machine Learning',
    'Business Intelligence',
    'Problem Solving',
  ],
  socials: {
    github: 'https://github.com/FarihaAkterPrity',
    facebook: 'https://www.facebook.com/share/1A3VBexoue/',
    instagram: 'https://www.instagram.com/fari__prity__?bqrl=MWY1eWgzbnRzOTIzag==',
    email: 'mailto:farihaazadprity02@gmail.com',
  },
  resume: {
    /**
     * Points directly to your uploaded resume PDF.
     * To replace it later, upload a new PDF and update this path.
     */
    filePath: './assets/aistudio/Fariha_Prity_Resume_f3eb22fa.pdf',
    downloadFilename: 'Fariha_Akter_Prity_Resume.pdf',
    message:
      'Review my academic background, technical skills, research projects, and leadership experience. Use the buttons below to download my resume PDF or open it in a new tab.',
  },
};

export const HERO_HIGHLIGHTS = [
  { label: 'Education', value: 'B.Sc. in CSE · AIUB (2023–2027)' },
  { label: 'Current Role', value: 'Data Analytics Intern (Virtual)' },
  { label: 'Primary Focus', value: 'Analytics, BI & Machine Learning' },
  { label: 'Location', value: 'Dhaka, Bangladesh' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'aiub',
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'American International University-Bangladesh (AIUB)',
    period: '2023 – 2027 (Expected)',
    details:
      'Focusing on Data Analytics, Database Management Systems, Software Engineering, Statistical Analysis, and Machine Learning fundamentals.',
  },
  {
    id: 'milestone',
    degree: 'Higher Secondary Certificate (HSC) – Science',
    institution: 'Milestone College',
    period: '2022',
    details:
      'Completed higher secondary studies in the Science stream, building core analytical and mathematical problem-solving foundations.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    summary: 'Structuring, examining, and communicating quantitative information clearly.',
    skills: [
      'Data Cleaning',
      'Data Analysis',
      'Data Visualization',
      'Statistical Analysis',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    summary: 'Languages used for analysis scripts, querying, and academic software development.',
    skills: ['Python', 'SQL', 'Java', 'C#'],
  },
  {
    id: 'tools-tech',
    title: 'Tools & Technologies',
    summary: 'Spreadsheet, business intelligence, and web fundamentals for reporting and presentation.',
    skills: ['Microsoft Excel', 'Google Sheets', 'Power BI', 'HTML', 'CSS'],
  },
  {
    id: 'other-skills',
    title: 'Other Skills',
    summary: 'Analytical mindset, teamwork, and data organization practices.',
    skills: [
      'Problem Solving',
      'Critical Thinking',
      'Communication',
      'Database Management',
    ],
  },
];

/**
 * PROJECTS LIST
 * To add a new project: copy one object below, update its details, and save.
 * Missing repository URLs, datasets, and metrics are intentionally left editable
 * rather than invented.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'academic-performance-prediction',
    title: "Machine Learning Based Student's Academic Performance Prediction",
    category: 'Machine Learning',
    shortDescription:
      'A machine learning research project designed to identify university students who are at risk of poor academic performance before final examinations.',
    fullDescription:
      'A machine learning research project aimed at early identification of university students who may be at risk of poor academic performance prior to final examinations, comparing multiple classification algorithms alongside model explainability techniques.',
    technologies: [
      'Python',
      'Machine Learning',
      'Logistic Regression',
      'Random Forest',
      'XGBoost',
      'CatBoost',
      'SHAP',
    ],
    keyFeatures: [
      'Designed to identify at-risk university students prior to final examinations',
      'Comparative modeling setup across Logistic Regression, Random Forest, XGBoost, and CatBoost',
      'Interactive risk simulator illustrating SHAP-style feature contributions',
    ],
    image: projectAcademicMl,
    imageAlt: 'Editorial visualization of layered decision tree nodes representing machine learning classification models',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Interactive preview uses an illustrative scoring simulation. Add your GitHub repository link and finalized research metrics anytime in src/data/portfolioData.ts.',
  },
  {
    id: 'student-retention-model',
    title: 'Student Retention Model',
    category: 'Analytics & BI',
    shortDescription:
      'An academic data analytics project focused on analyzing student-related data and exploring factors associated with student retention.',
    fullDescription:
      'An academic analytics study built to explore student-related records, examine patterns linked with continued enrollment, and present actionable observations supporting retention awareness.',
    technologies: ['Data Analysis', 'Python', 'Statistical Analysis', 'Excel'],
    keyFeatures: [
      'Structured cohort exploration across multiple academic departments',
      'Semester-by-semester retention heatmap and factor breakdown',
      'Clear analytical presentation designed for academic review',
    ],
    image: projectStudentRetention,
    imageAlt: 'Editorial flat-lay showing cohort flow lines on warm cream paper cards beside a brass compass',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Interactive cohort demo runs on an illustrative academic dataset. Add your GitHub repository link in src/data/portfolioData.ts when published.',
  },
  {
    id: 'sales-dashboard',
    title: 'Sales Dashboard',
    category: 'Analytics & BI',
    shortDescription:
      'A data visualization project designed to present sales performance, trends, and business insights through an interactive dashboard.',
    fullDescription:
      'A business intelligence and visualization project focused on translating regional sales data into clear views of revenue, profit margin, orders, and stakeholder-ready business insights.',
    technologies: ['Power BI', 'Microsoft Excel', 'Data Visualization', 'SQL'],
    keyFeatures: [
      'Interactive region and quarter slicers recalculating KPIs in real time',
      'Revenue and profit comparison chart across product categories',
      'Clean layout structured for quick executive review',
    ],
    image: projectSalesDashboard,
    imageAlt: 'Minimalist overhead editorial composition of layered paper bar columns and trend ribbons in charcoal, beige, and teal',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Interactive dashboard uses an illustrative multi-region dataset. Replace or link your Power BI file and GitHub repository anytime.',
  },
  {
    id: 'inventory-database',
    title: 'Inventory Database',
    category: 'Database',
    shortDescription:
      'A database management project designed to organize inventory information and support efficient data management.',
    fullDescription:
      'A relational database management project focused on structured organization of inventory records, enabling clean storage, querying, and dependable day-to-day stock handling.',
    technologies: ['SQL', 'Database Management', 'Relational Schema'],
    keyFeatures: [
      'Normalized tables linking products, suppliers, and stock movements',
      'Interactive SQL query runner with instant low-stock and valuation views',
      'Copyable SQL scripts ready for MySQL, PostgreSQL, or SQL Server',
    ],
    image: projectInventoryDb,
    imageAlt: 'Isometric still life of interlocking matte ivory blocks and charcoal trays connected by slender teal rods',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Interactive SQL explorer runs over an illustrative schema snapshot. Add your ER diagram and SQL repository URL in src/data/portfolioData.ts.',
  },
  {
    id: 'customer-churn-rfm',
    title: 'E-Commerce Customer Churn & RFM Segmentation',
    category: 'Machine Learning',
    shortDescription:
      'Customer segmentation and churn-risk exploration using Recency, Frequency, and Monetary (RFM) scoring to prioritize retention campaigns.',
    fullDescription:
      'An applied analytics project grouping e-commerce buyers into Champions, Loyal, At Risk, and Hibernating segments using RFM behavior, paired with estimated churn risk and targeted retention recommendations.',
    technologies: ['Python', 'Pandas', 'RFM Analysis', 'Scikit-Learn', 'Data Visualization'],
    keyFeatures: [
      'Interactive RFM segment filtering with dynamic customer KPIs',
      'Recency vs. Monetary scatter plot highlighting churn exposure',
      'Actionable retention playbooks mapped to each behavioral segment',
    ],
    image: projectCustomerChurn,
    imageAlt: 'Minimalist ceramic disc and wooden sphere clusters on a stone tray representing customer segmentation',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Interactive segmentation demo uses an illustrative retail customer sample. Update repository URL once pushed to GitHub.',
  },
  {
    id: 'expense-forecasting-tracker',
    title: 'Personal Finance & Expense Forecasting Tracker',
    category: 'Analytics & BI',
    shortDescription:
      'An interactive monthly cash-flow analyzer tracking income, spending categories, and projected annual savings against adjustable targets.',
    fullDescription:
      'A student-friendly financial analytics tool designed to turn monthly expense logs into clear category shares, variance monitoring, and savings-goal projections over 6- and 12-month horizons.',
    technologies: ['Microsoft Excel', 'Google Sheets', 'Data Visualization', 'Forecasting'],
    keyFeatures: [
      '6-month and 12-month cash-flow window toggles with live variance stats',
      'Interactive savings target slider projecting year-end surplus or gap',
      'Category spend breakdown and monthly income-vs-expense trend chart',
    ],
    image: projectExpenseTracker,
    imageAlt: 'Overhead flat-lay of cream ledger paper, brass ruler, charcoal pen, and stepped teal balance blocks',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Built on an illustrative personal budget dataset in BDT. Add your spreadsheet template link or GitHub repo in src/data/portfolioData.ts.',
  },
  {
    id: 'hospital-sql-analytics',
    title: 'Hospital Operations & Readmission SQL Analytics',
    category: 'Database',
    shortDescription:
      'Operational SQL analytics examining outpatient appointment volume, wait times, no-show rates, and 30-day readmissions across departments.',
    fullDescription:
      'A healthcare analytics schema and query suite translating department-level scheduling and discharge records into clear operational bottlenecks and patient-flow indicators.',
    technologies: ['SQL', 'PostgreSQL', 'Data Cleaning', 'KPI Reporting'],
    keyFeatures: [
      'Switchable SQL KPI queries for wait time, readmissions, volume, and no-shows',
      'Interactive department comparison chart with clinical threshold cues',
      'Copyable analytical SQL statements using GROUP BY and aggregations',
    ],
    image: projectHospitalSql,
    imageAlt: 'Porcelain tray with orderly frosted glass tiles, charcoal dividers, and teal strips representing clinical data tables',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Uses an illustrative outpatient dataset across five hospital departments. Add your SQL notebook repository link when ready.',
  },
  {
    id: 'course-review-sentiment',
    title: 'University Course Review Sentiment Explorer',
    category: 'Machine Learning',
    shortDescription:
      'An NLP text analytics dashboard exploring student course feedback polarity by topic with a live browser-based sentiment scorer.',
    fullDescription:
      'A lightweight natural language processing showcase that categorizes student feedback into Positive, Neutral, and Negative sentiment across Instructor, Course Content, Grading, and Lab Sessions—complete with an interactive sentence tester.',
    technologies: ['Python', 'NLP', 'Sentiment Analysis', 'Text Analytics', 'JavaScript'],
    keyFeatures: [
      'Live client-side sentiment analyzer scoring custom feedback text instantly',
      'Topic and polarity filtering updating review distribution bars',
      'Transparent keyword attribution highlighting positive and negative signals',
    ],
    image: projectSentimentNlp,
    imageAlt: 'Sculptural wave of ivory, beige, charcoal, and teal paper fins representing sentiment polarity',
    githubUrl: '',
    liveDemoUrl: '',
    hasInteractiveDemo: true,
    statusNote:
      'Demonstrates an illustrative student feedback sample with a transparent lexicon scorer. Link your Python NLP notebook repository anytime.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'tech-analytics-lab',
    role: 'Data Analytics Intern (Virtual)',
    organization: 'Tech & Analytics Lab',
    location: 'Remote',
    period: 'June 2026 – Present',
    type: 'Internship',
    highlights: [
      'Data cleaning and preparation using Python and Excel.',
      'KPI and trend dashboards using Power BI.',
      'SQL querying and weekly reporting.',
    ],
  },
  {
    id: 'aiub-academic-projects',
    role: 'Academic Data & Research Projects',
    organization: 'American International University-Bangladesh (AIUB)',
    location: 'Dhaka, Bangladesh',
    period: 'January 2025 – May 2026',
    type: 'Academic Research',
    highlights: [
      'Student Retention Model — exploring factors associated with student retention.',
      'Sales Dashboard — presenting sales performance, trends, and business insights.',
      'Inventory Database — structured relational database for efficient inventory management.',
    ],
  },
  {
    id: 'aiub-computer-club',
    role: 'Executive Member / Event Coordinator',
    organization: 'AIUB Computer Club (ACC)',
    location: 'Dhaka, Bangladesh',
    period: 'January 2025 – December 2026',
    type: 'Leadership',
    highlights: [
      'Coordinated technology workshops and hackathons involving 200+ students.',
      'Supported event data, logistics, and feedback analysis.',
      'Assisted with sponsorships, promotions, and speaker coordination.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics Certificate',
    issuer: 'Coursera',
    credentialUrl: '',
    note: 'Add your verified Coursera certificate link inside src/data/portfolioData.ts.',
  },
  {
    id: 'sql-for-data-science',
    title: 'SQL for Data Science',
    issuer: 'Online Specialization',
    credentialUrl: '',
    note: 'Add your verified credential URL inside src/data/portfolioData.ts.',
  },
  {
    id: 'cisco-cybersecurity',
    title: 'Cisco Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    credentialUrl: '',
    note: 'Add your verified Credly or Cisco Networking Academy badge link inside src/data/portfolioData.ts.',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
