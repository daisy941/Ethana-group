export type HelpOption =
  | 'B2B Growth'
  | 'B2C Acquisition'
  | 'Custom Dedicated Pods';

export interface SolutionItem {
  id: string;
  index: string;
  title: string;
  helpOption: HelpOption;
  summary: string;
  outcomes: string[];
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface RegionalOperation {
  id: string;
  region: string;
  coverage: string;
  alignment: string;
  summary: string;
  highlights: string[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'b2b-growth',
    index: '01.',
    title: 'B2B Growth & SDR Pods',
    helpOption: 'B2B Growth',
    summary:
      'Targeted business development, qualified appointment setting, and pipeline expansion delivered by brand-aligned outreach specialists.',
    outcomes: [
      'Executive calendar booking with qualified decision-makers',
      'Structured account research and multi-touch prospect follow-up',
      'Seamless handoff directly into your commercial sales workflow',
    ],
  },
  {
    id: 'b2c-acquisition',
    index: '02.',
    title: 'B2C Customer Acquisition',
    helpOption: 'B2C Acquisition',
    summary:
      'High-engagement customer outreach, brand representative pods, and lead verification designed to protect brand trust at scale.',
    outcomes: [
      'Warm customer onboarding, qualification, and satisfaction outreach',
      'Consistent brand voice coached to your exact service standards',
      'Transparent daily conversion summaries and quality calibration',
    ],
  },
  {
    id: 'dedicated-remote-teams',
    index: '03.',
    title: 'Dedicated Remote Teams',
    helpOption: 'Custom Dedicated Pods',
    summary:
      'Custom operational pods tailored to scale alongside your business demands, from nimble starter teams to full dedicated operations.',
    outcomes: [
      'Flexible pod sizing aligned with seasonal and campaign demand',
      'Dedicated team leadership and structured onboarding playbooks',
      'Continuous performance reviews anchored to your growth milestones',
    ],
  },
];

export const WHY_ETHANA_PILLARS: PillarItem[] = [
  {
    index: '01.',
    title: 'Dedicated Talent',
    description:
      'Experienced, highly trained professionals representing your brand with precision, empathy, and commercial fluency.',
  },
  {
    index: '02.',
    title: 'Scalable Operations',
    description:
      'Agile pod deployment from initial pilot teams to full floor capacity, adapting seamlessly as your pipeline expands.',
  },
  {
    index: '03.',
    title: 'Uncompromised Quality',
    description:
      'Rigorous internal quality assurance and continuous operational oversight ensuring every customer interaction reflects your standards.',
  },
];

export const GLOBAL_OPERATIONS: RegionalOperation[] = [
  {
    id: 'uk-europe',
    region: 'United Kingdom & Europe',
    coverage: 'GMT / CET Commercial Hours',
    alignment: 'Brand-Aligned Client Delivery',
    summary:
      'Dedicated customer experience and growth teams aligned to London and Continental European business hours for responsive B2B and B2C outreach.',
    highlights: [
      'Full workday overlap with UK and European leadership teams',
      'Culturally fluent communication tailored to regional expectations',
      'Structured weekly executive reviews and transparent reporting',
    ],
  },
  {
    id: 'north-america',
    region: 'North America',
    coverage: 'EST / CST / PST Coverage',
    alignment: 'Coast-to-Coast Market Reach',
    summary:
      'Agile outbound and customer success pods structured across US and Canadian time zones to keep pipelines moving from morning to evening.',
    highlights: [
      'Synchronized coverage across Eastern, Central, and Pacific markets',
      'Rapid pod onboarding for high-growth agencies and enterprise teams',
      'Consistent customer follow-through across every touchpoint',
    ],
  },
  {
    id: 'global-hybrid',
    region: 'Cross-Border Scale',
    coverage: 'Multi-Region Pod Architecture',
    alignment: 'Unified Operational Governance',
    summary:
      'Coordinated multi-territory teams operating under one management standard through Ethana Group (d/b/a Nextdial Careers).',
    highlights: [
      'Single point of leadership accountability across all active pods',
      'Standardized training academies and ongoing coaching calibration',
      'Effortless expansion from pilot groups to multi-market operations',
    ],
  },
];
