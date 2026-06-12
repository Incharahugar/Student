/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Certification, Scholarship, PlacementOpportunity } from './types';

export const COURSES: Course[] = [
  {
    id: 'c-ai',
    name: 'Artificial Intelligence',
    category: 'AI_DATA',
    requirements: {
      programming: 80,
      mathematics: 75,
      attendance: 75,
      maxArrears: 0,
    },
    description: 'Advanced study of neural networks, deep learning, heuristic search, and NLP algorithms.',
  },
  {
    id: 'c-ml',
    name: 'Machine Learning',
    category: 'AI_DATA',
    requirements: {
      programming: 75,
      mathematics: 80,
      attendance: 75,
      maxArrears: 0,
    },
    description: 'Statistical modeling, pattern recognition, regression, classification, and reinforcement learning.',
  },
  {
    id: 'c-ds',
    name: 'Data Science',
    category: 'AI_DATA',
    requirements: {
      programming: 70,
      mathematics: 75,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Data munging, predictive analytics, statistical inferences, and big data pipeline engineering.',
  },
  {
    id: 'c-cyber',
    name: 'Cyber Security',
    category: 'NETWORKING_CYBER',
    requirements: {
      programming: 70,
      networks: 75,
      attendance: 75,
      maxArrears: 0,
    },
    description: 'Cryptographic systems, network vulnerability testing, offensive hacking mitigation, and digital forensics.',
  },
  {
    id: 'c-cloud',
    name: 'Cloud Computing',
    category: 'NETWORKING_CYBER',
    requirements: {
      networks: 75,
      programming: 60,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Distributed systems architectures, microservices container orchestration, and serverless applications.',
  },
  {
    id: 'c-fsd',
    name: 'Full Stack Development',
    category: 'SOFTWARE_DEV',
    requirements: {
      programming: 70,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Modern front-end frameworks, robust back-end APIs, SQL/NoSQL databases, and DevOps practices.',
  },
  {
    id: 'c-mad',
    name: 'Mobile App Development',
    category: 'SOFTWARE_DEV',
    requirements: {
      programming: 65,
      attendance: 75,
      maxArrears: 2,
    },
    description: 'Cross-platform and native mobile applications focusing on performance, system utilities, and UI layout.',
  },
  {
    id: 'c-iot',
    name: 'Internet of Things',
    category: 'NETWORKING_CYBER',
    requirements: {
      networks: 70,
      programming: 65,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Sensor networks, edge computing nodes, communication protocols, and physical telemetry integrations.',
  },
  {
    id: 'c-robotics',
    name: 'Robotics',
    category: 'CORE_ENGINEERING',
    requirements: {
      mathematics: 80,
      programming: 70,
      attendance: 75,
      maxArrears: 0,
    },
    description: 'Control systems engineering, kinematics, computer vision guidance, and sensor feedback loops.',
  },
  {
    id: 'c-embedded',
    name: 'Embedded Systems',
    category: 'CORE_ENGINEERING',
    requirements: {
      programming: 65,
      networks: 60,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Microcontroller programming, firmware development, real-time operating systems, and circuit integration.',
  },
  {
    id: 'c-renewable',
    name: 'Renewable Energy Systems',
    category: 'CORE_ENGINEERING',
    requirements: {
      mathematics: 70,
      attendance: 80,
      maxArrears: 1,
    },
    description: 'Grid-integration dynamics, solar photovoltaic/wind models, power system stability and energy storage.',
  },
  {
    id: 'c-analytics',
    name: 'Business Analytics',
    category: 'AI_DATA',
    requirements: {
      mathematics: 65,
      percentage: 65,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Data-driven business decisions, spreadsheet modeling, financial projections, and process optimization.',
  },
  {
    id: 'c-marketing',
    name: 'Digital Marketing',
    category: 'BUSINESS_MARKETING',
    requirements: {
      percentage: 55,
      attendance: 70,
      maxArrears: 3,
    },
    description: 'SEO strategy, consumer analytics, pay-per-click management, copywriting, and social platform campaigns.',
  },
  {
    id: 'c-fintech',
    name: 'Financial Technology',
    category: 'BUSINESS_MARKETING',
    requirements: {
      mathematics: 75,
      programming: 60,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Quantitative trading models, blockchain ledgers, risk management calculations, and banking APIs.',
  },
  {
    id: 'c-entrepreneurship',
    name: 'Entrepreneurship',
    category: 'BUSINESS_MARKETING',
    requirements: {
      percentage: 60,
      attendance: 75,
      maxArrears: 2,
    },
    description: 'Venture design, legal registrations, pricing structures, growth hacking, and investment pitches.',
  },
  {
    id: 'c-ai-research',
    name: 'AI Research',
    category: 'AI_DATA',
    requirements: {
      programming: 85,
      mathematics: 85,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'Novel model validation, academic publishing pathways, hyperparameter optimization, and compute testing.',
  },
  {
    id: 'c-scientific',
    name: 'Scientific Research',
    category: 'CORE_ENGINEERING',
    requirements: {
      percentage: 80,
      mathematics: 80,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'Rigorous hypothesis testing, data visualization, peer review writing, and quantitative lab work.',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-python',
    name: 'Python Certification',
    compatibleCategories: ['AI_DATA', 'SOFTWARE_DEV', 'NETWORKING_CYBER'],
    requirements: {
      programming: 75,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Validates multi-paradigm script patterns, automation, pandas/numpy libraries, and API clients.',
  },
  {
    id: 'cert-java',
    name: 'Java Certification',
    compatibleCategories: ['SOFTWARE_DEV'],
    requirements: {
      programming: 70,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Covers OOP principles, enterprise design architectures, concurrency models, and build managers.',
  },
  {
    id: 'cert-aws',
    name: 'AWS Cloud Certification',
    compatibleCategories: ['NETWORKING_CYBER', 'SOFTWARE_DEV'],
    requirements: {
      networks: 75,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Cloud Practitioner and Solutions Architect competencies: VPC tunnels, IAM security, and S3 structures.',
  },
  {
    id: 'cert-azure',
    name: 'Azure Certification',
    compatibleCategories: ['NETWORKING_CYBER'],
    requirements: {
      networks: 70,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Active Directory identities, cognitive services, virtual machine templates, and hybrid setups.',
  },
  {
    id: 'cert-analytics',
    name: 'Google Data Analytics',
    compatibleCategories: ['AI_DATA', 'BUSINESS_MARKETING'],
    requirements: {
      mathematics: 70,
      percentage: 70,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Proficiency in spreadsheet macros, SQL data warehousing, Tableau visualization, and R scripting.',
  },
  {
    id: 'cert-ethical-hacking',
    name: 'Ethical Hacking Certification',
    compatibleCategories: ['NETWORKING_CYBER'],
    requirements: {
      networks: 75,
      programming: 70,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'Exploitation framework modeling, network sniffing tools, scanning configurations, and safety policies.',
  },
  {
    id: 'cert-ml',
    name: 'Machine Learning Certification',
    compatibleCategories: ['AI_DATA'],
    requirements: {
      programming: 80,
      mathematics: 80,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'Advanced supervised algorithms, deployment architectures, deep neural net backprop, and feature steps.',
  },
  {
    id: 'cert-ds-pro',
    name: 'Data Science Professional Certification',
    compatibleCategories: ['AI_DATA'],
    requirements: {
      percentage: 75,
      programming: 75,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Complex regression analysis, statistical modeling suites, large dataset processing, and visualizations.',
  },
  {
    id: 'cert-cyber-pro',
    name: 'Cyber Security Professional Certification',
    compatibleCategories: ['NETWORKING_CYBER'],
    requirements: {
      networks: 80,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'Covers secure software design patterns, cryptography key systems, intrusion tracking, and disaster recovery.',
  },
  {
    id: 'cert-fs-dev',
    name: 'Full Stack Developer Certification',
    compatibleCategories: ['SOFTWARE_DEV'],
    requirements: {
      programming: 75,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Web development workflows, database optimization, client state persistence, and hosting configurations.',
  },
];

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'sch-merit',
    name: 'Merit Scholarship',
    requirements: {
      percentage: 85,
      attendance: 90,
      maxArrears: 0,
    },
    description: 'Recognizes exceptional grade averages across standard course semesters. Grants full waiver perks.',
  },
  {
    id: 'sch-excellence',
    name: 'Academic Excellence Scholarship',
    requirements: {
      percentage: 90,
      programming: 90,
      mathematics: 90,
      attendance: 90,
      maxArrears: 0,
    },
    description: 'Highest academic tier scholarship for elite STEM profiles scoring near-perfect marks.',
  },
  {
    id: 'sch-need',
    name: 'Need-Based Scholarship',
    requirements: {
      percentage: 60,
      attendance: 80,
      maxIncome: 50000, // Evaluated against family income
    },
    description: 'Ensures equitable access for high-opportunity profiles facing severe financial constraints.',
  },
  {
    id: 'sch-research',
    name: 'Research Scholarship',
    requirements: {
      percentage: 80,
      mathematics: 80,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'Finances deep exploratory studies, journal publication processes, and academic lab access.',
  },
  {
    id: 'sch-innovation',
    name: 'Innovation Scholarship',
    requirements: {
      programming: 85,
      attendance: 75,
      requiredSkills: ['Innovation', 'Development'], // Can check if they have specific skill keywords
    },
    description: 'Supports prototype designs, patent registrations, and game-changing technical setups.',
  },
  {
    id: 'sch-tech-excellence',
    name: 'Technical Excellence Scholarship',
    requirements: {
      programming: 85,
      networks: 85,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'For coding, scripting, and infrastructural experts who push functional benchmarks.',
  },
];

export const PLACEMENTS: PlacementOpportunity[] = [
  {
    id: 'pl-it',
    name: 'IT Placement',
    compatibleCategories: ['SOFTWARE_DEV', 'AI_DATA', 'NETWORKING_CYBER'],
    requirements: {
      programming: 70,
      percentage: 70,
      attendance: 75,
      maxArrears: 0,
    },
    description: 'Graduate roles in systems design, infrastructure operations, product engineering, or database layouts.',
  },
  {
    id: 'pl-core',
    name: 'Core Placement',
    compatibleCategories: ['CORE_ENGINEERING', 'NETWORKING_CYBER'],
    requirements: {
      networks: 75,
      mathematics: 70,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Engineering careers at physical system hubs: control cabinets, network backbones, grid nodes.',
  },
  {
    id: 'pl-dream',
    name: 'Dream Company Placement',
    compatibleCategories: ['AI_DATA', 'SOFTWARE_DEV', 'NETWORKING_CYBER'],
    requirements: {
      percentage: 85,
      programming: 90,
      attendance: 85,
      maxArrears: 0,
    },
    description: 'High-compensation positions with global market leaders focusing on complex engineering operations.',
  },
  {
    id: 'pl-startup',
    name: 'Startup Placement',
    compatibleCategories: ['SOFTWARE_DEV', 'BUSINESS_MARKETING'],
    requirements: {
      programming: 75,
      attendance: 75,
      maxArrears: 1,
    },
    description: 'Fast-paced venture teams. High autonomy, continuous features deployment, and system ownership.',
  },
  {
    id: 'pl-research-intern',
    name: 'Research Internship',
    compatibleCategories: ['AI_DATA', 'CORE_ENGINEERING'],
    requirements: {
      percentage: 80,
      mathematics: 80,
      attendance: 80,
      maxArrears: 0,
    },
    description: 'Pre-doctoral positions drafting white papers, running deep simulations, or testing algorithms.',
  },
  {
    id: 'pl-international-intern',
    name: 'International Internship',
    compatibleCategories: ['AI_DATA', 'SOFTWARE_DEV', 'NETWORKING_CYBER', 'CORE_ENGINEERING', 'BUSINESS_MARKETING'],
    requirements: {
      percentage: 90,
      attendance: 95,
      maxArrears: 0,
    },
    description: 'Prestige positions abroad. Involves global coordination, luxury stipends, and cultural learning.',
  },
];

// Helper to map grade score to letter grade
export function getGrade(score: number): { letter: string; color: string; scale: number } {
  if (score >= 90) return { letter: 'O', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', scale: 10 };
  if (score >= 80) return { letter: 'A+', color: 'text-teal-600 bg-teal-50 border-teal-200', scale: 9 };
  if (score >= 70) return { letter: 'A', color: 'text-sky-600 bg-sky-50 border-sky-200', scale: 8 };
  if (score >= 60) return { letter: 'B', color: 'text-indigo-600 bg-indigo-50 border-indigo-200', scale: 7 };
  if (score >= 50) return { letter: 'C', color: 'text-amber-600 bg-amber-50 border-amber-200', scale: 6 };
  return { letter: 'RA', color: 'text-rose-600 bg-rose-50 border-rose-200', scale: 0 }; // Re-appear
}
