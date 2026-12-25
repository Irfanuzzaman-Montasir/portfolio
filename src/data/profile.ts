export interface SkillGroup {
  category: string
  description: string
  items: string[]
}

export interface Achievement {
  title: string
  context: string
  detail: string
  year: string
  highlight?: boolean
}

export interface Certification {
  title: string
  issuer: string
  date: string
  credentialId?: string
  duration?: string
  signatory?: string
  previewUrl: string
  previewType: 'image' | 'pdf'
  tier: 'primary' | 'secondary'
}

export const PROFILE = {
  name: 'Irfanuzzaman Montasir',
  shortName: 'Montasir',
  location: 'Dhaka, Bangladesh',
  tagline: 'Data Analytics · AI/ML · Business Intelligence · Data Warehousing',
  heroHeadline: 'Turning data and machine learning into clear, reliable systems.',
  heroIntro:
    'Computer Science and Engineering graduate (Major in Data Science) with a strong foundation in Data Analytics and AI/ML. I build Power BI and Excel dashboards, benchmark machine learning models, and engineer full-stack software grounded in clean data.',
  availability: 'Open to AI/ML Engineer, Data Analyst, Business Intelligence, and Data-Driven Operations roles',
  email: 'irfan.montasir001@gmail.com',
  phone: '01601-459999',
  githubUrl: 'https://github.com/Irfanuzzaman-Montasir',
  linkedinUrl: 'https://www.linkedin.com/in/irfanuzzaman-montasir-4b4455233',
  cvPath: '/cv/Irfanuzzaman_Montasir_CV.pdf',
  cvFileName: 'Irfanuzzaman_Montasir_CV.pdf',
  portraitPath: '/images/portrait.webp',
  aboutParagraphs: [
    'I completed my B.Sc. in Computer Science and Engineering with a major in Data Science at United International University (UIU), Dhaka. My work sits at the intersection of structured data analysis, reporting architecture, and practical software delivery.',
    'Rather than stopping at descriptive charts, I focus on data quality auditing, operational constraints, and stakeholder usability, whether diagnosing delivery holds across logistics hubs in Power BI, cleaning raw call-center records in Excel, benchmarking transformer models, or leading a 4-member team to deliver a full-stack group savings platform.',
    'My strengths center on data analytics paired with AI/ML, and I am seeking opportunities across AI/ML engineering, business intelligence, data warehousing, and data-driven business operations where analytical rigor and clear communication matter.',
  ],
  interests: ['AI/ML Engineer', 'Business Intelligence', 'Data-Driven Operations', 'Data Warehousing'],
  education: {
    institution: 'United International University (UIU)',
    location: 'Dhaka, Bangladesh',
    degree: 'B.Sc. in Computer Science and Engineering (CSE)',
    major: 'Data Science',
    period: 'Feb 2022 – July 2026',
    cgpa: '3.68 / 4.00',
  },
} as const

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Data & Business Intelligence',
    description: 'Querying, cleaning, modeling, and executive reporting.',
    items: ['SQL', 'Power BI', 'DAX', 'MS Excel', 'DataGrip', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    category: 'Programming',
    description: 'Scripting, web applications, and prototype smart contracts.',
    items: ['Python', 'PHP (Laravel)', 'C++', 'JavaScript', 'Solidity'],
  },
  {
    category: 'Databases & Backend',
    description: 'Relational schemas, APIs, and lightweight microservices.',
    items: ['MySQL', 'Laravel', 'REST APIs', 'Flask', 'XAMPP', 'Web3.py'],
  },
  {
    category: 'Tools & Delivery',
    description: 'Version control, styling, reporting, and workplace suites.',
    items: ['Git', 'GitHub', 'Streamlit', 'Tailwind CSS', 'Microsoft Office', 'Google Workspace'],
  },
]

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Champion: UIU CSE Project Show 2025',
    context: 'System Analysis & Design Laboratory (CSE 3412)',
    detail: 'Led a 4-member team delivering CholoSave, a collaborative savings and investment platform.',
    year: '2025',
    highlight: true,
  },
  {
    title: '2nd Runner-Up: UIU CSE Project Show 2025',
    context: 'Advanced Object-Oriented Programming Laboratory (CSE 2118)',
    detail: 'Recognized for software engineering execution and system presentation.',
    year: '2025',
  },
  {
    title: 'Team Lead: CholoSave Project',
    context: 'Cross-functional 4-member engineering team',
    detail: 'Coordinated database schema, backend services, OTP payment flow, PDF reporting, and feature integration.',
    year: '2025',
  },
]

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Data Analyst with SQL & Python',
    issuer: "Farhan's Academy",
    date: 'October 2024',
    credentialId: 'D10500030',
    duration: '3 Months',
    signatory: 'Md. Farhan Hossan, Founder & CEO',
    previewUrl: '/certificates/farhans-academy-data-analyst.webp',
    previewType: 'image',
    tier: 'primary',
  },
  {
    title: 'Art of Communication',
    issuer: 'Grameenphone Academy',
    date: 'April 2026',
    signatory: 'Yasir Azman, CEO, Grameenphone Ltd.',
    previewUrl: '/certificates/art-of-communication.pdf',
    previewType: 'pdf',
    tier: 'secondary',
  },
  {
    title: 'Corporate Presentation Skills',
    issuer: 'Grameenphone Academy',
    date: 'April 2026',
    signatory: 'Yasir Azman, CEO, Grameenphone Ltd.',
    previewUrl: '/certificates/corporate-presentation-skills.pdf',
    previewType: 'pdf',
    tier: 'secondary',
  },
  {
    title: 'LinkedIn 101',
    issuer: 'Grameenphone Academy',
    date: 'April 2026',
    signatory: 'Yasir Azman, CEO, Grameenphone Ltd.',
    previewUrl: '/certificates/linkedin-101.pdf',
    previewType: 'pdf',
    tier: 'secondary',
  },
  {
    title: 'Sharpen Your Interview Skills',
    issuer: 'Grameenphone Academy',
    date: 'April 2026',
    signatory: 'Yasir Azman, CEO, Grameenphone Ltd.',
    previewUrl: '/certificates/sharpen-your-interview-skills.pdf',
    previewType: 'pdf',
    tier: 'secondary',
  },
  {
    title: 'Smart CV',
    issuer: 'Grameenphone Academy',
    date: 'March 2026',
    signatory: 'Yasir Azman, CEO, Grameenphone Ltd.',
    previewUrl: '/certificates/smart-cv.pdf',
    previewType: 'pdf',
    tier: 'secondary',
  },
]
