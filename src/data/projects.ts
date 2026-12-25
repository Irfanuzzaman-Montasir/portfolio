export interface GalleryImage {
  src: string
  alt: string
  caption: string
  tag: string
}

export interface DashboardEntry {
  id: 'carrybee' | 'call-center' | 'sales'
  tabLabel: string
  tool: 'Power BI' | 'Microsoft Excel'
  title: string
  subtitle: string
  scope: string
  repoUrl: string
  repoLabel: string
  dataNote: string
  metrics: { label: string; value: string; note?: string }[]
  problem: string
  highlights: string[]
  recommendations: { priority?: string; action: string; impact: string }[]
  images: GalleryImage[]
  technicalNotes: string[]
}

export const BI_DASHBOARDS: DashboardEntry[] = [
  {
    id: 'carrybee',
    tabLabel: 'CarryBee Operations (Power BI)',
    tool: 'Power BI',
    title: 'CarryBee Operations & Delivery Analytics',
    subtitle: 'Online assessment for a Data Analyst position: multi-hub capacity, holds, returns & unit cost.',
    scope: 'Oct 13–26, 2026 + 4-week forecast (Oct 27 – Nov 23, 2026) · 6 hubs · 3 clusters',
    repoUrl: 'https://github.com/Irfanuzzaman-Montasir/powerbi-dashboards',
    repoLabel: 'powerbi-dashboards',
    dataNote: 'Built on synthetic assessment data provided for the CarryBee Data Analyst online assessment.',
    metrics: [
      { label: 'Total Orders', value: '22,789', note: '21,078 delivered' },
      { label: 'Event Logs', value: '51,190', note: '25,595 field attempts' },
      { label: 'Return Rate', value: '6.47%', note: '1,475 returned' },
      { label: 'Hold & Return Cost', value: '172,385 BDT', note: '2-week direct cost' },
    ],
    problem:
      'Operations needed to identify which delivery hubs exceeded the 85% utilization threshold, plan four-week staffing within transfer and hiring rules, isolate controllable agent-side holds from customer-side holds, and compare unit delivery costs across hubs.',
    highlights: [
      '3 of 6 hubs exceeded 85% utilization in Week 2: Hillcrest (95.9%), Riverside (90.8%), and Greenfield (88.6%).',
      'Riverside drove 1,501 of 3,042 holds (49.3%), including 969 agent-side holds (Late Dispatch: 532, Not Attempted: 235, Agent Time Shortage: 202).',
      'Brookside recorded the highest return rate at 11.73% (457 returns) despite average hold volume.',
      'Modeled utilization strictly on the 25,595 field attempts (excluding Assigned log rows) against 238 attempts/agent/week capacity.',
    ],
    recommendations: [
      {
        priority: 'P1',
        action: 'Launch hold-reduction program at Riverside (15,000 BDT one-time)',
        impact: '50% cut in agent-side holds (~282 holds/week, ~8,445 BDT/week saved); ~1.8-week payback at full effect.',
      },
      {
        priority: 'P1',
        action: 'Transfer 1 agent from Lakeview to Greenfield (2,000 BDT one-time)',
        impact: 'Same cluster (A); Lakeview at 56.2% utilization (below 75% transfer cap). Saves 3,000 BDT vs hiring and avoids extra salary.',
      },
      {
        priority: 'P2',
        action: 'Hire 1 agent at Hillcrest (5,000 BDT one-time + salary)',
        impact: 'Riverside cannot transfer out because its Week 2 utilization is 90.8%; new agents ramp at 60% speed in week 1.',
      },
      {
        priority: 'P2',
        action: 'Audit Brookside return root causes',
        impact: 'Lowering returns from 11.7% toward 5% would prevent ~260 returns per two weeks (~14,300 BDT saved).',
      },
    ],
    images: [
      {
        src: '/images/dashboards/carrybee-overview.webp',
        alt: 'CarryBee Operations Power BI Dashboard: Executive Overview',
        caption: 'Page 1, Executive Overview: KPIs, daily order trends, Week 1 vs. Week 2 hub utilization against the 85% target, and delivered vs. returned volume.',
        tag: 'Page 1 · Executive Overview',
      },
      {
        src: '/images/dashboards/carrybee-workforce.webp',
        alt: 'CarryBee Operations Power BI Dashboard: Hub and Workforce Performance',
        caption: 'Page 2, Hub & Workforce Performance: four-week staffing forecast (required vs. available agents) and Week 2 attempts per agent vs. 238 capacity target.',
        tag: 'Page 2 · Workforce Planning',
      },
      {
        src: '/images/dashboards/carrybee-quality-cost.webp',
        alt: 'CarryBee Operations Power BI Dashboard: Delivery Quality and Cost Analysis',
        caption: 'Page 3, Delivery Quality & Cost Analysis: holds by hub, agent-side vs. customer-side breakdown, return counts, and Week 1 vs. Week 2 cost per delivered order (BDT).',
        tag: 'Page 3 · Quality & Cost',
      },
    ],
    technicalNotes: [
      '6 relational tables: orders, order_logs, agents, hubs, agent_salary, carrybee_staffing_forecast',
      '14 DAX measures including Week 1/2 Utilisation, Weekly Capacity, Net Additional Agents, Agent vs. Customer Side Holds, Return Rate, and Cost per Delivered Order',
      'Interactive slicers by hub, cluster, date range, and four-week forecast window',
    ],
  },
  {
    id: 'call-center',
    tabLabel: 'Call Center Analytics (Excel)',
    tool: 'Microsoft Excel',
    title: 'Call Center Performance Analytics',
    subtitle: 'Audited Q1 2021 operational review across 5,000 call records, 8 agents, and 5 support topics.',
    scope: 'Q1 2021 · 5,000 unique call records · 4 workbook sheets',
    repoUrl: 'https://github.com/Irfanuzzaman-Montasir/excel-dashboards',
    repoLabel: 'excel-dashboards',
    dataNote: 'Includes explicit data-cleaning documentation catching static and zero-filled columns prior to KPI calculation.',
    metrics: [
      { label: 'Total Calls', value: '5,000', note: '0 duplicate IDs' },
      { label: 'Answer Rate', value: '81.1%', note: '4,054 answered' },
      { label: 'Resolution Rate', value: '89.9%', note: 'of answered (72.9% total)' },
      { label: 'Avg CSAT', value: '3.40 / 5', note: '67.5s avg answer speed' },
    ],
    problem:
      'Leadership needed reliable Q1 visibility into call volume, answer speed, resolution performance, CSAT drift, and agent/topic bottlenecks without misleading averages caused by defects in the raw export.',
    highlights: [
      'Excluded column O (AvgTalkDuration Minute) because every answered row contained a static value of 12; recalculated true mm:ss duration from numeric seconds in column Q.',
      'Avoided column M for CSAT because unresolved rows were zero-filled, artificially depressing satisfaction averages; kept blank cells untouched on 946 unanswered rows so AVERAGEIFS remained exact.',
      'January peaked at 1,772 calls vs. March at 1,612 (-9.0%); Technical Support posted the lowest answer rate (79.0%).',
      'Streaming was the #1 topic (1,022 calls) with the lowest resolution rate (88.4%) vs. Technical Support (91.4%).',
    ],
    recommendations: [
      {
        priority: 'HIGH',
        action: 'Reallocate peak-hour staffing toward Technical Support',
        impact: 'Address the 18.9% unanswered gap and lift overall answer rate above 85%.',
      },
      {
        priority: 'HIGH',
        action: 'Deploy targeted Streaming troubleshooting playbooks',
        impact: 'Close the resolution gap from 88.4% toward Technical Support’s 91.4%.',
      },
      {
        priority: 'MEDIUM',
        action: 'Pair Stewart (88.9% res) and Joe (71.0s answer, 3.33 CSAT) with top performers',
        impact: 'Coach using Greg (90.6% res) and Martha (3.47 CSAT) while monitoring the Jan→Mar CSAT drift (3.45→3.37).',
      },
    ],
    images: [
      {
        src: '/images/dashboards/call-center-dashboard.webp',
        alt: 'Call Center Performance Excel Dashboard',
        caption: 'Executive Call Center Dashboard: headline KPIs, dynamic filters (month, agent, topic, answered, resolved), operational trends, and agent leaderboard.',
        tag: 'Dashboard View',
      },
      {
        src: '/images/dashboards/call-center-insights.webp',
        alt: 'Call Center Insights, Recommendations and Data Quality Notes',
        caption: 'Insights & Recommendations Sheet: dynamically computed findings, prioritized actions, and audited data quality notes.',
        tag: 'Insights & Data Audit',
      },
    ],
    technicalNotes: [
      'Sheets: Sheet1, Dashboard, Cleaned_Data, Insights',
      'Dynamic formulas using AVERAGEIFS and multi-criteria filtering across month, agent, topic, answered, and resolved status',
      'Primary key integrity check confirmed 5,000 unique Call Ids with zero duplicate inflation',
    ],
  },
  {
    id: 'sales',
    tabLabel: 'Sales Performance BI (Excel)',
    tool: 'Microsoft Excel',
    title: 'Sales Performance & Business Intelligence Dashboard',
    subtitle: 'Four-year plan vs. actual tracking across sales, expenses, profit, regions, cities, and customer mix.',
    scope: '2020–2023 · 48 monthly records · 3 regions · 5 cities · 4 categories',
    repoUrl: 'https://github.com/Irfanuzzaman-Montasir/excel-dashboards',
    repoLabel: 'excel-dashboards',
    dataNote: 'Profit uses the source Profit column ($110,314 total), transparently noted against Sales − Expenses ($119,098).',
    metrics: [
      { label: 'Total Sales', value: '$457,023', note: '92.1% of $496,380 plan' },
      { label: 'Expenses', value: '$337,925', note: '+$93,085 under budget' },
      { label: 'Reported Profit', value: '$110,314', note: '24.1% profit margin' },
      { label: 'Returning Mix', value: '68.1%', note: '$311,040 of revenue' },
    ],
    problem:
      'Management lacked a consolidated view comparing actual revenue against sales plan and spending against budget across years, regions, cities, categories, and customer retention segments.',
    highlights: [
      'Sales beat plan in January ($36,431 vs. $33,500) and February ($35,271 vs. $34,930), then trailed March–December, finishing -$39,357 short.',
      'Expenses stayed under budget in every single month, saving $93,085 against the $431,010 budget.',
      'Profit dipped sharply in May ($1,590) from its January high ($15,471) before recovering to $13,317 in December.',
      'West led sales ($201,480 / 44.1%, 26.0% margin) and Los Angeles led cities ($148,136 / 32.4%), while Northeast posted the lowest margin (17.4%).',
    ],
    recommendations: [
      {
        action: 'Investigate post-February revenue shortfall',
        impact: 'Focus target reviews on March–December gaps where plan consistently outpaced actuals.',
      },
      {
        action: 'Examine Northeast cost/pricing mix (17.4% margin)',
        impact: 'Compare against West (26.0%) and South (26.2%) to protect regional profitability.',
      },
      {
        action: 'Prioritize retention alongside new-customer growth',
        impact: 'Returning customers generated $311,040 (68.1%) vs. $145,983 (31.9%) from new buyers.',
      },
    ],
    images: [
      {
        src: '/images/dashboards/sales-dashboard.webp',
        alt: 'Sales Performance and BI Excel Dashboard',
        caption: 'Sales Performance Dashboard: actual vs. plan sales, monthly profit trend, regional sales & profit, category share, actual vs. budget expenses, customer mix, and top cities.',
        tag: 'Dashboard View',
      },
      {
        src: '/images/dashboards/sales-analysis.webp',
        alt: 'Sales Performance Analysis Summary Tables',
        caption: 'Structured Analysis Sheet: dynamic summary tables powering every KPI card and chart across the workbook.',
        tag: 'Analysis Tables',
      },
    ],
    technicalNotes: [
      'Sheets: Dashboard, Sales_Dataset, Data, Analysis (48 monthly records, 2020–2023)',
      'Interactive filters across year, region, category, department, customer type, and order priority',
      'Annual sales breakdown: 2020 ($84,723) · 2021 ($100,038) · 2022 ($147,879) · 2023 ($124,383)',
    ],
  },
]

export const CARRYBEE_HUB_TABLE = [
  { hub: 'Hillcrest', cluster: 'B', agents: 9, orders: '4,045', returnRate: '5.39%', w1Util: '77.1%', w2Util: '95.9%', attempts: 268, holds: 343, agentHolds: 73, cost: '31 → 28' },
  { hub: 'Riverside', cluster: 'B', agents: 12, orders: '3,947', returnRate: '8.92%', w1Util: '67.9%', w2Util: '90.8%', attempts: 254, holds: 1501, agentHolds: 969, cost: '53 → 46' },
  { hub: 'Greenfield', cluster: 'A', agents: 10, orders: '4,106', returnRate: '4.19%', w1Util: '68.8%', w2Util: '88.6%', attempts: 248, holds: 327, agentHolds: 67, cost: '34 → 27' },
  { hub: 'Westwood', cluster: 'C', agents: 9, orders: '3,649', returnRate: '3.95%', w1Util: '74.2%', w2Util: '80.4%', attempts: 225, holds: 270, agentHolds: 54, cost: '31 → 29' },
  { hub: 'Brookside', cluster: 'C', agents: 11, orders: '3,895', returnRate: '11.73%', w1Util: '65.7%', w2Util: '71.5%', attempts: 200, holds: 357, agentHolds: 99, cost: '40 → 38' },
  { hub: 'Lakeview', cluster: 'A', agents: 11, orders: '3,147', returnRate: '4.19%', w1Util: '53.5%', w2Util: '56.2%', attempts: 157, holds: 244, agentHolds: 50, cost: '38 → 37' },
]

export const CHOLOSAVE_EVOLUTION = [
  {
    repo: 'CholoSave_Backend',
    url: 'https://github.com/Irfanuzzaman-Montasir/CholoSave_Backend',
    period: 'Dec 2024 – Jan 2025',
    summary: 'Early PHP REST API backend with group management, loan request routes, and SSLCommerz payment gateway configuration.',
  },
  {
    repo: 'CholoSave',
    url: 'https://github.com/Irfanuzzaman-Montasir/CholoSave',
    period: 'Jan – Feb 2025',
    summary: 'Full vanilla PHP + MySQL application featuring admin/member dashboards, FPDF reporting, and group workflows.',
  },
  {
    repo: 'cholosave-swe',
    url: 'https://github.com/Irfanuzzaman-Montasir/cholosave-swe',
    period: 'Apr – Aug 2025',
    summary: 'Primary Laravel 12 rebuild with Blade, Tailwind CSS v4, DomPDF, Pusher/Echo chat, email OTP payment verification, and Flask + Groq AI microservice.',
    primary: true,
  },
  {
    repo: 'CholoSave-CS',
    url: 'https://github.com/Irfanuzzaman-Montasir/CholoSave-CS',
    period: 'Jun – Jul 2025',
    summary: 'Security-focused branch documenting controls mapped to the Breach Quadrilateral (Infiltration, Propagation, Aggregation, Exfiltration).',
  },
]

export const CHOLOSAVE_TEAM = [
  { name: 'Irfanuzzaman Montasir', role: 'Team Lead, Backend & Payment Gateway', isMe: true },
  { name: 'Nahin', role: 'Frontend Developer' },
  { name: 'Mahi', role: 'Group Features & UI' },
  { name: 'Imran', role: 'AI Investment API Integration' },
]

export const BANGLA_DIALECT_PROJECT = {
  title: 'Bangla Dialect Normalization',
  subtitle: 'Comparative benchmarking of multilingual transformer models across 5 regional Bangla dialects.',
  repoUrl: 'https://github.com/Irfanuzzaman-Montasir/bangla-dialect-normalization',
  datasetSize: '18,920 aligned sentences',
  split: '80% train / 10% val / 10% test',
  setup: '5 epochs · batch size 8 · lr 2e-5 · SacreBLEU',
  technologies: ['Python', 'PyTorch', 'Hugging Face Transformers', 'SacreBLEU'],
  team: ['Irfanuzzaman Montasir', 'Md. Khademul Islam Nahin', 'Md. Abdullah Al Imran', 'Arshad Md Adel'],
  results: [
    { dialect: 'Barisal', small100: '45.14', nllb: '49.01', banglat5: '58.47', mbart: '47.85' },
    { dialect: 'Chittagong', small100: '30.66', nllb: '30.57', banglat5: '42.78', mbart: '30.98' },
    { dialect: 'Sylhet', small100: '37.01', nllb: '39.75', banglat5: '49.80', mbart: '38.55' },
    { dialect: 'Noakhali', small100: '38.81', nllb: '31.53', banglat5: '51.63', mbart: '39.56' },
    { dialect: 'Mymensingh', small100: '56.77', nllb: '57.03', banglat5: '77.53', mbart: '65.39' },
  ],
  averages: { small100: '41.67', nllb: '41.58', banglat5: '56.04', mbart: '44.46' },
  models: [
    { name: 'Small100', params: '100M' },
    { name: 'NLLB-200', params: '600M' },
    { name: 'BanglaT5', params: '220M' },
    { name: 'mBART-50', params: '610M' },
  ],
}

export const MRV_REPO_URL = 'https://github.com/Irfanuzzaman-Montasir/blockchain-assisted-green-mrv-wrapper'

export interface FunProject {
  title: string
  subtitle: string
  liveUrl: string
  repoUrl: string
  stack: string[]
}

export const FUN_PROJECTS: FunProject[] = [
  {
    title: 'Sohoj Khamar',
    subtitle:
      'Bangla-first poultry farming guidance platform for farmers in Bangladesh, covering day-by-day care, feeding, housing, and vaccination schedules.',
    liveUrl: 'https://shohoj-khamar-website.vercel.app/',
    repoUrl: 'https://github.com/Irfanuzzaman-Montasir/shohoj-khamar-website',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
  },
  {
    title: 'GermanVPD',
    subtitle:
      'Lightweight web utility for converting academic grades into the German VPD scale.',
    liveUrl: 'https://german-vpd-calculator.vercel.app/',
    repoUrl: 'https://github.com/Irfanuzzaman-Montasir/german-vpd-calculator',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'JobTrack',
    subtitle:
      'Personal job application tracker with username/password authentication, Supabase Row Level Security (RLS), and application pipeline metrics.',
    liveUrl: 'https://jobapplicationtracking-blond.vercel.app/',
    repoUrl: 'https://github.com/Irfanuzzaman-Montasir/jobapplicationtracking',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
  },
]
