export interface User {
  id: string
  name: string
  role: 'freelancer' | 'client' | 'admin'
  skills: string[]
  skillBadge: boolean
  avatar: string
}

export interface Project {
  id: string
  title: string
  description: string
  budget: number
  clientId: string
  freelancerId?: string
  status: 'open' | 'in-progress' | 'completed' | 'disputed'
  matchScore?: number
  matchInsight?: string
  escrowFunded: boolean
  escrowAmount: number
  commits: number
  createdAt: string
}

export type JobCategory = 'NLP' | 'Computer Vision' | 'MLOps' | 'Data Engineering' | 'Generative AI' | 'Robotics' | 'Research'
export type JobDuration = 'Short-term' | 'Mid-term' | 'Long-term' | 'Ongoing'

export interface Job {
  id: string
  title: string
  description: string
  company: string
  companyInitial: string
  budgetMin: number
  budgetMax: number
  category: JobCategory
  skills: string[]
  duration: JobDuration
  location: 'Remote' | 'Hybrid' | 'On-site'
  matchScore: number
  matchInsight: string
  postedAt: string
  applicants: number
  urgent: boolean
  saved: boolean
}

export interface MemberWork {
  id: string
  projectTitle: string
  clientName: string
  role: string
  earnings: number
  status: 'completed' | 'in-progress' | 'cancelled'
  completedAt?: string
  rating?: number
  feedback?: string
}

export interface Member {
  id: string
  name: string
  email: string
  role: 'freelancer' | 'client' | 'admin'
  avatar: string
  skills: string[]
  joinedAt: string
  status: 'active' | 'inactive' | 'suspended'
  tier: 'Starter' | 'Pro' | 'Enterprise'
  totalEarnings: number
  totalProjects: number
  rating: number
  lastActiveAt: string
  bio: string
  workHistory: MemberWork[]
  source: 'sample' | 'onboarded'
}

export interface VaultTransaction {
  id: string
  projectId: string
  amount: number
  type: 'fund' | 'release' | 'dispute-split'
  freelancerAmount: number
  adminFee: number
  timestamp: string
}

export interface PremiumTier {
  id: string
  name: string
  price: number
  billingCycle: 'monthly' | 'yearly'
  features: string[]
  active: boolean
}

export interface WeeklyReport {
  week: string
  usersJoined: number
  projectsCreated: number
  revenue: number
  profit: number
  escrowVolume: number
}

export interface MonthlyReport {
  month: string
  usersJoined: number
  projectsCreated: number
  revenue: number
  profit: number
  escrowVolume: number
  premiumSubscribers: number
  churnRate: number
}

export interface PlatformConfig {
  platformName: string
  platformFeePercent: number
  freePremiumSlots: number
  freePremiumUsed: number
  maintenanceMode: boolean
  maxProjectBudget: number
  minProjectBudget: number
  escrowHoldDays: number
  matchThreshold: number
  signupOpen: boolean
  premiumTiers: PremiumTier[]
  announcements: { id: string; text: string; active: boolean; createdAt: string }[]
  ownerPassword: string
  totalUsersJoined: number
  ownerTotalEarnings: number
  ownerTotalProfit: number
  weeklyReports: WeeklyReport[]
  monthlyReports: MonthlyReport[]
}

export interface AppState {
  user: User | null
  projects: Project[]
  jobs: Job[]
  transactions: VaultTransaction[]
  members: Member[]
  totalEarnings: number
  adminTreasury: number
  vaultFrozen: boolean
  zenMode: boolean
  onboardingComplete: boolean
  platformConfig: PlatformConfig
}

const DEFAULT_PLATFORM_CONFIG: PlatformConfig = {
  platformName: 'Aevora',
  platformFeePercent: 10,
  freePremiumSlots: 15,
  freePremiumUsed: 3,
  maintenanceMode: false,
  maxProjectBudget: 100000,
  minProjectBudget: 500,
  escrowHoldDays: 7,
  matchThreshold: 60,
  signupOpen: true,
  premiumTiers: [
    {
      id: 'tier-starter',
      name: 'Starter',
      price: 0,
      billingCycle: 'monthly',
      features: ['3 active projects', 'Basic pulse matching', 'Community support'],
      active: true,
    },
    {
      id: 'tier-pro',
      name: 'Pro',
      price: 29,
      billingCycle: 'monthly',
      features: ['Unlimited projects', 'Advanced pulse matching', 'Priority support', 'Zen Mode', 'Smart Vault access'],
      active: true,
    },
    {
      id: 'tier-enterprise',
      name: 'Enterprise',
      price: 99,
      billingCycle: 'monthly',
      features: ['Everything in Pro', 'Custom AI Arbiter rules', 'Dedicated account manager', 'API access', 'White-label options', 'SLA guarantee'],
      active: true,
    },
  ],
  announcements: [
    { id: 'a1', text: 'Welcome to Aevora! AI-powered matching is now live.', active: true, createdAt: '2026-03-01' },
  ],
  ownerPassword: 'aevora2026',
  totalUsersJoined: 247,
  ownerTotalEarnings: 84350,
  ownerTotalProfit: 38720,
  weeklyReports: [
    { week: 'Feb 3-9', usersJoined: 18, projectsCreated: 5, revenue: 4200, profit: 1890, escrowVolume: 32000 },
    { week: 'Feb 10-16', usersJoined: 24, projectsCreated: 7, revenue: 5800, profit: 2610, escrowVolume: 41000 },
    { week: 'Feb 17-23', usersJoined: 31, projectsCreated: 9, revenue: 7100, profit: 3195, escrowVolume: 55000 },
    { week: 'Feb 24-Mar 2', usersJoined: 28, projectsCreated: 11, revenue: 8400, profit: 3780, escrowVolume: 62000 },
  ],
  monthlyReports: [
    { month: 'Nov 2025', usersJoined: 42, projectsCreated: 12, revenue: 8900, profit: 4005, escrowVolume: 78000, premiumSubscribers: 8, churnRate: 5.2 },
    { month: 'Dec 2025', usersJoined: 58, projectsCreated: 18, revenue: 14200, profit: 6390, escrowVolume: 110000, premiumSubscribers: 15, churnRate: 4.1 },
    { month: 'Jan 2026', usersJoined: 73, projectsCreated: 24, revenue: 21500, profit: 9675, escrowVolume: 165000, premiumSubscribers: 26, churnRate: 3.8 },
    { month: 'Feb 2026', usersJoined: 74, projectsCreated: 28, revenue: 25300, profit: 11385, escrowVolume: 190000, premiumSubscribers: 38, churnRate: 3.2 },
  ],
}

const DEFAULT_STATE: AppState = {
  user: null,
  projects: [],
  jobs: [],
  transactions: [],
  members: [],
  totalEarnings: 0,
  adminTreasury: 0,
  vaultFrozen: false,
  zenMode: false,
  onboardingComplete: false,
  platformConfig: DEFAULT_PLATFORM_CONFIG,
}

export function getState(): AppState {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const stored = localStorage.getItem('aevora-state')
    if (stored) return { ...DEFAULT_STATE, ...JSON.parse(stored) }
  } catch {}
  return DEFAULT_STATE
}

export function setState(partial: Partial<AppState>) {
  const current = getState()
  const next = { ...current, ...partial }
  localStorage.setItem('aevora-state', JSON.stringify(next))
  window.dispatchEvent(new Event('aevora-state-change'))
  return next
}

export function resetState() {
  localStorage.removeItem('aevora-state')
  window.dispatchEvent(new Event('aevora-state-change'))
}

const SAMPLE_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'GPT-4 Fine-Tuning Pipeline',
    description: 'Build a production-grade fine-tuning pipeline for GPT-4 with custom evaluation metrics and data preprocessing.',
    budget: 12000,
    clientId: 'client-1',
    status: 'open',
    matchScore: 94,
    matchInsight: 'Strong alignment: Your NLP expertise and PyTorch proficiency match 94% of requirements. Previous fine-tuning projects increase confidence.',
    escrowFunded: false,
    escrowAmount: 12000,
    commits: 0,
    createdAt: '2026-03-01',
  },
  {
    id: 'p2',
    title: 'Computer Vision Quality Inspection',
    description: 'Develop a real-time defect detection system using YOLOv9 for manufacturing quality control.',
    budget: 8500,
    clientId: 'client-2',
    status: 'open',
    matchScore: 78,
    matchInsight: 'Good fit: Your computer vision skills align well. Consider brushing up on YOLO architectures to boost your match score.',
    escrowFunded: false,
    escrowAmount: 8500,
    commits: 0,
    createdAt: '2026-02-28',
  },
  {
    id: 'p3',
    title: 'RAG System for Legal Documents',
    description: 'Build a Retrieval-Augmented Generation system for processing and querying large legal document corpora.',
    budget: 15000,
    clientId: 'client-3',
    status: 'open',
    matchScore: 87,
    matchInsight: 'Excellent match: RAG architecture experience detected. Your embedding model expertise and vector DB knowledge are key qualifiers.',
    escrowFunded: false,
    escrowAmount: 15000,
    commits: 0,
    createdAt: '2026-02-25',
  },
]

const SAMPLE_JOBS: Job[] = [
  {
    id: 'j1',
    title: 'Senior LLM Fine-Tuning Engineer',
    description: 'We need an expert to fine-tune GPT-4 and Claude models for our enterprise customer support platform. Must have experience with RLHF, DPO, and production-grade evaluation pipelines.',
    company: 'NeuralSync Labs',
    companyInitial: 'N',
    budgetMin: 15000,
    budgetMax: 25000,
    category: 'NLP',
    skills: ['PyTorch', 'Transformers', 'RLHF', 'LLM Fine-Tuning', 'Python'],
    duration: 'Mid-term',
    location: 'Remote',
    matchScore: 96,
    matchInsight: 'Near-perfect alignment: Your NLP expertise, PyTorch proficiency, and demonstrated fine-tuning experience match 96% of this role. Top 2% of candidates.',
    postedAt: '2h ago',
    applicants: 4,
    urgent: true,
    saved: false,
  },
  {
    id: 'j2',
    title: 'Computer Vision Lead - Autonomous Inspection',
    description: 'Build and deploy a real-time defect detection pipeline using YOLOv9 and custom vision transformers for manufacturing QC. On-edge inference optimization required.',
    company: 'Veritas Robotics',
    companyInitial: 'V',
    budgetMin: 10000,
    budgetMax: 18000,
    category: 'Computer Vision',
    skills: ['YOLO', 'OpenCV', 'TensorRT', 'Edge AI', 'Python'],
    duration: 'Long-term',
    location: 'Hybrid',
    matchScore: 82,
    matchInsight: 'Strong match: Computer vision fundamentals are solid. Edge deployment experience with TensorRT would elevate your candidacy further.',
    postedAt: '5h ago',
    applicants: 7,
    urgent: false,
    saved: false,
  },
  {
    id: 'j3',
    title: 'RAG Architect for Legal AI',
    description: 'Design and implement a multi-modal RAG system for processing 500K+ legal documents. Must handle complex document hierarchies, citations, and real-time retrieval with sub-200ms latency.',
    company: 'Lexis.ai',
    companyInitial: 'L',
    budgetMin: 20000,
    budgetMax: 35000,
    category: 'Generative AI',
    skills: ['RAG', 'Vector Databases', 'LangChain', 'Embeddings', 'PostgreSQL'],
    duration: 'Long-term',
    location: 'Remote',
    matchScore: 91,
    matchInsight: 'Excellent fit: RAG architecture experience detected alongside vector DB mastery. Your embedding model work is a key differentiator here.',
    postedAt: '1d ago',
    applicants: 12,
    urgent: false,
    saved: false,
  },
  {
    id: 'j4',
    title: 'MLOps Platform Engineer',
    description: 'Build a scalable ML platform on Kubernetes with automated model training, versioning, A/B testing, and monitoring. Experience with Kubeflow, MLflow, and Seldon Core required.',
    company: 'ScaleForge',
    companyInitial: 'S',
    budgetMin: 12000,
    budgetMax: 20000,
    category: 'MLOps',
    skills: ['Kubernetes', 'MLflow', 'Docker', 'CI/CD', 'Python'],
    duration: 'Mid-term',
    location: 'Remote',
    matchScore: 67,
    matchInsight: 'Moderate fit: Strong Python foundation detected. Consider deepening Kubernetes and MLflow experience to improve your match for this role.',
    postedAt: '3d ago',
    applicants: 15,
    urgent: false,
    saved: false,
  },
  {
    id: 'j5',
    title: 'Generative AI Startup CTO (Fractional)',
    description: 'Early-stage generative AI startup needs a fractional CTO to architect the core product, hire the first 3 engineers, and set up the tech stack. Equity + cash compensation.',
    company: 'Stealth Startup',
    companyInitial: 'S',
    budgetMin: 8000,
    budgetMax: 15000,
    category: 'Generative AI',
    skills: ['System Design', 'AI Architecture', 'Team Leadership', 'LLMs', 'Python'],
    duration: 'Ongoing',
    location: 'Remote',
    matchScore: 88,
    matchInsight: 'High match: Broad AI expertise and system design skills align well. Leadership and architecture experience makes you a strong candidate.',
    postedAt: '6h ago',
    applicants: 3,
    urgent: true,
    saved: false,
  },
  {
    id: 'j6',
    title: 'Data Pipeline Architect',
    description: 'Design and implement a real-time streaming data pipeline processing 10M+ events/day using Apache Kafka, Spark, and dbt. Must integrate with existing Snowflake warehouse.',
    company: 'DataNova',
    companyInitial: 'D',
    budgetMin: 9000,
    budgetMax: 16000,
    category: 'Data Engineering',
    skills: ['Apache Kafka', 'Spark', 'dbt', 'Snowflake', 'SQL'],
    duration: 'Mid-term',
    location: 'Remote',
    matchScore: 54,
    matchInsight: 'Partial match: Data processing fundamentals present but specialized streaming pipeline skills (Kafka, Spark) would need upskilling.',
    postedAt: '2d ago',
    applicants: 9,
    urgent: false,
    saved: false,
  },
  {
    id: 'j7',
    title: 'Multimodal AI Researcher',
    description: 'Join our research team to develop novel multimodal architectures combining vision, language, and audio. Publish findings and transition successful models to production.',
    company: 'Frontier Research',
    companyInitial: 'F',
    budgetMin: 18000,
    budgetMax: 30000,
    category: 'Research',
    skills: ['Research', 'PyTorch', 'Multimodal AI', 'Paper Writing', 'Transformers'],
    duration: 'Long-term',
    location: 'Hybrid',
    matchScore: 73,
    matchInsight: 'Good foundation: PyTorch and transformer expertise noted. Published research experience and multimodal specialization would strengthen fit.',
    postedAt: '4d ago',
    applicants: 20,
    urgent: false,
    saved: false,
  },
  {
    id: 'j8',
    title: 'AI Agent Developer - Autonomous Workflows',
    description: 'Build sophisticated AI agents that can autonomously handle complex business workflows. Must integrate with APIs, handle multi-step reasoning, and implement guardrails.',
    company: 'AgentForge',
    companyInitial: 'A',
    budgetMin: 14000,
    budgetMax: 22000,
    category: 'Generative AI',
    skills: ['AI Agents', 'LangChain', 'Tool Calling', 'Python', 'API Design'],
    duration: 'Short-term',
    location: 'Remote',
    matchScore: 85,
    matchInsight: 'Strong alignment: Agent development experience and tool-calling expertise detected. Your API design skills add significant value.',
    postedAt: '12h ago',
    applicants: 6,
    urgent: true,
    saved: false,
  },
]

const SAMPLE_MEMBERS: Member[] = [
  {
    id: 'member-1',
    name: 'Riya Sharma',
    email: 'riya.sharma@mail.com',
    role: 'freelancer',
    avatar: 'R',
    skills: ['NLP / LLMs', 'PyTorch', 'Transformers', 'RLHF'],
    joinedAt: '2025-11-12',
    status: 'active',
    tier: 'Pro',
    totalEarnings: 28500,
    totalProjects: 6,
    rating: 4.9,
    lastActiveAt: '2026-03-03',
    bio: 'Senior NLP engineer specializing in LLM fine-tuning and RLHF pipelines.',
    workHistory: [
      { id: 'w1', projectTitle: 'GPT-4 Fine-Tuning Pipeline', clientName: 'TechCorp', role: 'Lead Engineer', earnings: 12000, status: 'completed', completedAt: '2026-01-15', rating: 5, feedback: 'Exceptional work. Delivered ahead of schedule.' },
      { id: 'w2', projectTitle: 'Chatbot Sentiment Analyzer', clientName: 'DataWave', role: 'NLP Specialist', earnings: 8500, status: 'completed', completedAt: '2025-12-20', rating: 4.8, feedback: 'Great attention to detail.' },
      { id: 'w3', projectTitle: 'Multi-Language Translation API', clientName: 'LinguaTech', role: 'ML Engineer', earnings: 8000, status: 'in-progress' },
    ],
    source: 'sample',
  },
  {
    id: 'member-2',
    name: 'Marcus Chen',
    email: 'marcus.chen@mail.com',
    role: 'freelancer',
    avatar: 'M',
    skills: ['Computer Vision', 'YOLO', 'TensorRT', 'Edge AI'],
    joinedAt: '2025-12-03',
    status: 'active',
    tier: 'Enterprise',
    totalEarnings: 42200,
    totalProjects: 9,
    rating: 4.7,
    lastActiveAt: '2026-03-02',
    bio: 'Computer vision lead with 8+ years in autonomous systems and real-time inference.',
    workHistory: [
      { id: 'w4', projectTitle: 'Autonomous Drone Inspection', clientName: 'SkyNet Ops', role: 'CV Lead', earnings: 18000, status: 'completed', completedAt: '2026-02-28', rating: 4.9, feedback: 'Incredible edge deployment performance.' },
      { id: 'w5', projectTitle: 'Defect Detection System', clientName: 'Veritas Robotics', role: 'Lead Architect', earnings: 15200, status: 'completed', completedAt: '2026-01-10', rating: 4.6, feedback: 'Solid work on real-time processing.' },
      { id: 'w6', projectTitle: 'Medical Image Classifier', clientName: 'HealthAI', role: 'ML Engineer', earnings: 9000, status: 'in-progress' },
    ],
    source: 'sample',
  },
  {
    id: 'member-3',
    name: 'Anika Patel',
    email: 'anika.patel@mail.com',
    role: 'freelancer',
    avatar: 'A',
    skills: ['MLOps', 'Kubernetes', 'MLflow', 'CI/CD'],
    joinedAt: '2026-01-08',
    status: 'active',
    tier: 'Pro',
    totalEarnings: 19800,
    totalProjects: 4,
    rating: 4.8,
    lastActiveAt: '2026-03-01',
    bio: 'MLOps engineer focused on scalable ML platforms and automated model deployment.',
    workHistory: [
      { id: 'w7', projectTitle: 'ML Platform Migration', clientName: 'ScaleForge', role: 'Platform Engineer', earnings: 12000, status: 'completed', completedAt: '2026-02-15', rating: 5, feedback: 'Seamless migration with zero downtime.' },
      { id: 'w8', projectTitle: 'CI/CD for Model Training', clientName: 'DataNova', role: 'DevOps Lead', earnings: 7800, status: 'completed', completedAt: '2026-01-28', rating: 4.7, feedback: 'Automated the entire pipeline beautifully.' },
    ],
    source: 'sample',
  },
  {
    id: 'member-4',
    name: 'James O\'Brien',
    email: 'james.obrien@mail.com',
    role: 'client',
    avatar: 'J',
    skills: [],
    joinedAt: '2025-11-28',
    status: 'active',
    tier: 'Enterprise',
    totalEarnings: 0,
    totalProjects: 5,
    rating: 4.6,
    lastActiveAt: '2026-02-27',
    bio: 'CTO at NeuralSync Labs. Posts high-value AI/ML projects for enterprise clients.',
    workHistory: [
      { id: 'w9', projectTitle: 'GPT-4 Fine-Tuning Pipeline', clientName: 'NeuralSync Labs', role: 'Project Owner', earnings: 0, status: 'completed', completedAt: '2026-01-15', rating: 5, feedback: 'Posted and managed the project.' },
      { id: 'w10', projectTitle: 'Enterprise RAG System', clientName: 'NeuralSync Labs', role: 'Project Owner', earnings: 0, status: 'in-progress' },
    ],
    source: 'sample',
  },
  {
    id: 'member-5',
    name: 'Sofia Alvarez',
    email: 'sofia.alvarez@mail.com',
    role: 'freelancer',
    avatar: 'S',
    skills: ['Generative AI', 'RAG', 'LangChain', 'Vector Databases'],
    joinedAt: '2026-01-20',
    status: 'active',
    tier: 'Starter',
    totalEarnings: 7200,
    totalProjects: 2,
    rating: 4.5,
    lastActiveAt: '2026-03-04',
    bio: 'Generative AI specialist with focus on RAG architectures and retrieval systems.',
    workHistory: [
      { id: 'w11', projectTitle: 'RAG System for Legal Documents', clientName: 'Lexis.ai', role: 'RAG Architect', earnings: 7200, status: 'in-progress' },
    ],
    source: 'sample',
  },
  {
    id: 'member-6',
    name: 'David Kim',
    email: 'david.kim@mail.com',
    role: 'freelancer',
    avatar: 'D',
    skills: ['Data Engineering', 'Apache Kafka', 'Spark', 'Snowflake'],
    joinedAt: '2025-12-15',
    status: 'inactive',
    tier: 'Pro',
    totalEarnings: 14600,
    totalProjects: 3,
    rating: 4.3,
    lastActiveAt: '2026-02-10',
    bio: 'Data engineer building real-time streaming pipelines and data lake architectures.',
    workHistory: [
      { id: 'w12', projectTitle: 'Streaming Data Pipeline', clientName: 'DataNova', role: 'Data Architect', earnings: 9600, status: 'completed', completedAt: '2026-02-05', rating: 4.4, feedback: 'Good work, minor delays on delivery.' },
      { id: 'w13', projectTitle: 'ETL Modernization', clientName: 'FinEdge', role: 'Data Engineer', earnings: 5000, status: 'completed', completedAt: '2026-01-02', rating: 4.2, feedback: 'Adequate implementation.' },
    ],
    source: 'sample',
  },
  {
    id: 'member-7',
    name: 'Elena Vasquez',
    email: 'elena.vasquez@mail.com',
    role: 'client',
    avatar: 'E',
    skills: [],
    joinedAt: '2026-02-01',
    status: 'active',
    tier: 'Starter',
    totalEarnings: 0,
    totalProjects: 2,
    rating: 4.8,
    lastActiveAt: '2026-03-03',
    bio: 'Founder of Lexis.ai. Building the future of legal AI.',
    workHistory: [
      { id: 'w14', projectTitle: 'RAG System for Legal Documents', clientName: 'Lexis.ai', role: 'Project Owner', earnings: 0, status: 'in-progress' },
    ],
    source: 'sample',
  },
]

export function initializeSampleData() {
  const state = getState()
  if (state.projects.length === 0) {
    setState({ projects: SAMPLE_PROJECTS, jobs: SAMPLE_JOBS })
  }
  if (state.jobs.length === 0 && state.projects.length > 0) {
    setState({ jobs: SAMPLE_JOBS })
  }
  if (!state.members || state.members.length === 0) {
    setState({ members: SAMPLE_MEMBERS })
  }
}

export function addOnboardedMember(user: User): Member {
  const state = getState()
  const existing = state.members?.find(m => m.id === user.id)
  if (existing) return existing

  const newMember: Member = {
    id: user.id,
    name: user.name,
    email: '',
    role: user.role,
    avatar: user.avatar,
    skills: user.skills,
    joinedAt: new Date().toISOString().slice(0, 10),
    status: 'active',
    tier: 'Starter',
    totalEarnings: 0,
    totalProjects: 0,
    rating: 0,
    lastActiveAt: new Date().toISOString().slice(0, 10),
    bio: '',
    workHistory: [],
    source: 'onboarded',
  }

  setState({ members: [...(state.members || []), newMember] })
  return newMember
}
