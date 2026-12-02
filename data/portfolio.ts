export type CareerEra = 'recent' | 'automation' | 'sap';

export interface RoleEntry {
  id: string;
  era: CareerEra;
  title: string;
  company: string;
  period: string;
  location: string;
  note?: string;
  subgroups?: {
    heading: string;
    bullets: string[];
  }[];
  bullets?: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  organization: string;
  period: string;
  summary: string;
  outcome: string;
}

export const PROFILE = {
  name: 'Ganesan Chittharanjan',
  initials: 'GC',
  headline: 'Founder and Forward Deployed Builder | Strategic Partnerships and Product Management',
  heroLead:
    'Founder and AI Builder at Nurture Next Consulting LLC, helping startups and enterprises build AI automation and strategic partnerships.',
  location: 'San Francisco Bay Area',
  linkedinUrl: 'https://www.linkedin.com/in/chittharanjan/',
  githubUrl: 'https://github.com/chittharanjang',
  aboutBio:
    'I am the Founder and AI Builder at Nurture Next Consulting LLC in the San Francisco Bay Area, working with startups and enterprises on AI automation, product development, and strategic partnerships. Previously, I served as Head of Partnerships and Partner Solutions at Kognitos, Director of Solutions Architecture and Services at UiPath, and spent over 17 years in product management and enterprise architecture leadership roles at SAP. I hold a Bachelor of Engineering in Computer Science from PSG College of Technology and focus on AI agents, enterprise automation, SAP ecosystems, and user experience.',
  heroFacts: [
    { label: 'Current Role', value: 'Founder & AI Builder, Nurture Next' },
    { label: 'Advisory', value: 'Lensing.ai & Ackuity.ai' },
    { label: 'Startup Pipeline', value: '$2M Generated via AI' },
    { label: 'Education', value: 'B.E. CS, PSG College of Tech' },
  ],
  topSkills: [
    'Start-up Ventures',
    'Start-up Leadership',
    'Strategic Partnerships',
  ],
  domainFocus: [
    'AI Agents & Enterprise Automation',
    'SAP S/4HANA, BTP & Fiori UX',
    'Product Management',
    'Solutions Architecture',
    'Go-to-Market & Partner Enablement',
  ],
  languages: ['English', 'German', 'Tamil', 'Malayalam', 'Hindi'],
  education: {
    school: 'PSG College of Technology',
    degree: 'Bachelor of Engineering, Computer Science',
    period: 'August 1993 – April 1997',
  },
  certifications: ['Generative AI at SAP'],
  awards: ['SAP Winner Circle', 'Keep IT Simple Contest – UX Award'],
};

export const FEATURED_WORK: FeaturedProject[] = [
  {
    id: 'kognitos-agents',
    title: 'Industry AI Agents across Healthcare, Finance, IT & HR',
    organization: 'Kognitos',
    period: '2025 – 2026',
    summary:
      'Built AI agents for healthcare referral and dental workflows with multilingual support, natural language to SQL financial insights inside Microsoft Teams, and Jira/ServiceNow ITSM and recruitment automation.',
    outcome: 'Co-built with solutions and technology partners including Anthropic and Google.',
  },
  {
    id: 'kognitos-sap',
    title: 'Native SAP S/4HANA AI Automation Integration',
    organization: 'Kognitos',
    period: 'Apr – Dec 2025',
    summary:
      'Partnered with Engineering to enable native integration between Kognitos and SAP S/4HANA across P2P, O2C, and R2R workflows, alongside Finance and Operations field demos on Kognitos and Claude.',
    outcome: 'Delivered three-way match, contract analysis, and conversational CRM POCs.',
  },
  {
    id: 'tasqmaster',
    title: 'TasqMaster Universal Teams AI Agent',
    organization: 'qBotica',
    period: '2024 – 2025',
    summary:
      'Advised on TasqMaster, an AI agent embedded in Microsoft Teams chats and meetings that interprets speech or text communication and creates action items to trigger UiPath Autopilot and RPA tools.',
    outcome: 'Connected Teams collaboration directly to enterprise RPA execution.',
  },
  {
    id: 'sap-fiori',
    title: 'SAP Fiori Partner Adoption & Design Thinking Program',
    organization: 'SAP',
    period: '2014 – 2017',
    summary:
      'Directed partner strategy and design thinking workshops for SAP Fiori UX, influencing product roadmap definition and building integration prototypes with AT&T, Microsoft, Google, and Vidyo.',
    outcome: 'Grew customer adoption from 1 to 1,000 customers in 18 months.',
  },
  {
    id: 'sap-crm-mobile',
    title: 'SAP CRM Sales Mobile Application',
    organization: 'SAP Customer Experience',
    period: '2011 – 2014',
    summary:
      'Led product management and release delivery across engineering teams in Palo Alto, Bangalore, Ireland, and the UK for native mobile sales across iOS, Android, BlackBerry, and Windows 7.',
    outcome: 'Enabled field teams to capture leads, opportunities, quotes, and orders.',
  },
  {
    id: 'sap-enterprise-arch',
    title: 'Apple Store, Microsoft & Applied Materials Integrations',
    organization: 'SAP Principal Consulting',
    period: '2005 – 2011',
    summary:
      'Served as Chief Architect for SAP–Apple Store B2B/B2C e-commerce integration (3.5 years), built Microsoft volume sales pricing tools (1 year), and delivered an Applied Materials greenfield B2B POC.',
    outcome: 'Managed architecture from blueprint to go-live across 12+ North American accounts.',
  },
];

export const ROLES: RoleEntry[] = [
  {
    id: 'nurture-next',
    era: 'recent',
    title: 'Founder and AI Builder',
    company: 'Nurture Next Consulting LLC',
    period: 'July 2025 – Present',
    location: 'Los Gatos, California, United States',
    bullets: [
      'Founded Nurture Next Consulting LLC in 2025, focusing on enterprise product development and AI/automation consulting.',
      'Acted as a Growth Advisor and Forward Deployed Builder, enhancing customer and partner engagement for startup platforms.',
      'Developed strategic partnerships that help founders accelerate their growth trajectory.',
      'Generated $2M in pipeline for startups through AI solutions.',
    ],
  },
  {
    id: 'lensing',
    era: 'recent',
    title: 'Fractional Growth Advisor GTM',
    company: 'Lensing.ai (formerly Everest Systems)',
    period: 'August 2026 – Present',
    location: 'North America',
    note: 'Service provided through Nurture Next Consulting.',
  },
  {
    id: 'ackuity',
    era: 'recent',
    title: 'GTM Advisor – Tech Partners',
    company: 'Ackuity.ai',
    period: 'August 2026 – Present',
    location: 'San Francisco Bay Area',
    note: 'Helping with partnerships conversations.',
  },
  {
    id: 'kognitos',
    era: 'recent',
    title: 'Head of Partnerships and Partner Solutions',
    company: 'Kognitos',
    period: 'April 2025 – July 2026',
    location: 'San Jose, California, United States',
    note: 'Provided through Nurture Next Consulting LLC.',
    subgroups: [
      {
        heading: 'Head of Partnerships (Dec 2025 – Jul 2026)',
        bullets: [
          'Co-built AI-powered solutions and industry-specific agents with solutions partners while establishing technology partnerships with SAP, Anthropic, Google (Gemini/GCP), Databricks, and Snowflake.',
          'Built AI agents for Healthcare payer and provider use cases — including patient referral management, enrollment form processing, and dental workflows with multilingual support.',
          'Built AI agents for Financial Services — enabling natural language to SQL queries across customer profile and wealth databases, integrated with Microsoft Teams for real-time client insights.',
          'Built AI agents for Enterprise IT and HR — covering Jira/ServiceNow ITSM automation and end-to-end recruitment workflows.',
        ],
      },
      {
        heading: 'SI Partnerships (Apr – Dec 2025)',
        bullets: [
          "Enabled Kognitos' native integration with SAP S/4HANA by partnering with Engineering — delivering AI-native automation across P2P, O2C, and R2R workflows.",
          'Built Finance and Ops field demos on Kognitos and Claude — P2P three-way match, contract analysis, patient referral management, and dashboards.',
          'Built HR and IT proof-of-concept apps on Kognitos and Claude — recruitment automation, Jira/ServiceNow ITSM, enrollment form processing, and conversational CRM queries.',
        ],
      },
    ],
  },
  {
    id: 'qbotica',
    era: 'recent',
    title: 'Practice Advisory — SAP, UiPath, Architecture & AI Agents',
    company: 'qBotica',
    period: 'August 2024 – March 2025',
    location: 'United States',
    bullets: [
      'Advised transformative projects in UiPath and SAP, driving strategy and execution for customers migrating to SAP Cloud offerings (S/4, BTP, UX).',
      'Led Technology Services Partnership initiatives across process discovery, testing, automation, and strategic transformation.',
      'Worked on TasqMaster — a universal AI agent embedded in Microsoft Teams chat or meetings that turns speech or text into action items powered by UiPath Autopilot/RPA.',
    ],
  },
  {
    id: 'uipath',
    era: 'automation',
    title: 'Director Solutions Architecture and Services',
    company: 'UiPath',
    period: 'March 2019 – May 2024',
    location: 'San Jose, California',
    bullets: [
      'Led go-to-market delivery for UiPath Process Mining, Task Mining, Communication Mining, and Test Automation — partnering with Engineering, Product, and Commercial Growth teams across SAP, Salesforce, and Workday.',
      'Managed globally distributed SE teams, navigating enterprise sales complexity across North America, EMEA, and APAC.',
      'Architected hyperautomation solutions for SAP S/4HANA (Fiori, SAP GUI) and SAP Concur using the UiPath platform.',
      'Built conversational AI applications integrating UiPath RPA and Amelia to enhance employee and customer experience across EX and CX use cases.',
    ],
  },
  {
    id: 'product-mgmt-pro',
    era: 'automation',
    title: 'Product Management',
    company: 'Product & Solution Management Professional',
    period: 'June 2018 – March 2019',
    location: 'San Francisco Bay Area',
    bullets: [
      'Collaborated with ISVs on product ideation and new business models.',
      'Explored RPA technologies (UiPath, Automation Anywhere), Twilio for SMS chatbots, and Augmented Reality using PTC Vuforia for enterprise business users.',
    ],
  },
  {
    id: 'asug',
    era: 'sap',
    title: 'Point of Contact – UX SIG',
    company: "ASUG – Americas' SAP Users' Group",
    period: 'February 2013 – May 2018',
    location: 'United States',
    bullets: [
      'Acted as main point of contact for the UX Special Interest Group at ASUG, facilitating knowledge sharing on Fiori apps, SAP Cloud Platform, and mobile apps.',
      'Organized and led discussions and workshops on UX design best practices across the SAP ecosystem.',
      'Collaborated with industry experts and thought leaders to bring insights and resources to the SIG community.',
    ],
  },
  {
    id: 'sap-enablement',
    era: 'sap',
    title: 'Sr. Director – Product Management – Partner Enablement',
    company: 'SAP',
    period: '2017 – May 2018',
    location: 'Palo Alto, California',
    bullets: [
      "Educated SAP's Innovation Partners on the SAP Design process for Customer Engagement and adoption of the Leonardo Portfolio (SAP Cloud Platform innovation system).",
      'Developed specialized content for non-designers to navigate design thinking, wireframe ideas, and iterate on end-user feedback.',
      'Led strategic customer and partner enablement and facilitated feedback with SAP product teams for Fiori UX.',
    ],
  },
  {
    id: 'sap-successfactors',
    era: 'sap',
    title: 'Platform Product Manager – UX and Integration',
    company: 'SAP SuccessFactors',
    period: 'January 2017 – October 2017',
    location: 'South San Francisco Bay Area',
    bullets: [
      'Defined UX strategy for a single point of entry on Fiori Launchpad to consume SAP SuccessFactors Employee Central and SAP S/4HANA Finance apps.',
      'Managed simplification of Integration Center for HR Administrators transferring employee, compensation, and address data to external systems.',
    ],
  },
  {
    id: 'sap-ux-growth',
    era: 'sap',
    title: 'Sr. Director of Product Management – UX & Platform (Growth)',
    company: 'SAP',
    period: '2014 – 2017',
    location: 'Palo Alto, California',
    bullets: [
      'Directed partner strategy to drive customer adoption of SAP Fiori user experience, growing adoption from 1 to 1,000 customers in 18 months.',
      'Influenced the SAP Fiori roadmap definition with cross-functional product owners based on customer pain points and partner feedback.',
      'Created partner design thinking programs, led CIO/CDO digital transformation conversations, and built integration prototypes with AT&T, Microsoft, Google, and Vidyo.',
    ],
  },
  {
    id: 'sap-cx',
    era: 'sap',
    title: 'Director, Product Management, Mobile and C4C',
    company: 'SAP Customer Experience',
    period: '2011 – 2014',
    location: 'Palo Alto, California',
    bullets: [
      'Product Manager and Director for SAP CRM Sales mobile application across engineering teams in Palo Alto, Bangalore, Ireland, and the United Kingdom.',
      'Prepared and rolled out implementation training content for internal and external consulting teams.',
      'Owned backlog management, customer engagements, design, and release management across iOS, Android, BlackBerry, and Windows 7.',
    ],
  },
  {
    id: 'sap-principal',
    era: 'sap',
    title: 'Principal Consultant | Solutions Architect and Enterprise Software Architecture',
    company: 'SAP',
    period: '2005 – 2011',
    location: 'North America',
    bullets: [
      'Managed solution architecture from blueprint to go-live for over 12 key SAP accounts in North America.',
      'Apple (3.5 years): Chief Architect — designed and developed scalable e-commerce integration between SAP and Apple Store for B2B and B2C deployments.',
      'Microsoft (1 year): Products and Pricing SME Expert — built a mastering tool for pricing, products, and promotions used within Microsoft volume sales channels.',
      'Applied Materials: Implemented a greenfield ERP/CRM/e-commerce B2B landscape supporting multi-level configurable products; completed POCs in 12 weeks.',
    ],
  },
  {
    id: 'sap-dev-lead',
    era: 'sap',
    title: 'Software Development Lead',
    company: 'SAP Walldorf & SAP Labs Bangalore',
    period: '1998 – 2005',
    location: 'Walldorf & Bangalore',
    bullets: [
      "Served as Development Lead for SAP CRM Mobile Sales (SFA), SAP's first mobile solution.",
      'Delivered specialized consumer goods and AFS (Fashion Management) functionality and co-innovated an offline CPQ solution for construction customers.',
      'Built components for Sales Documents, pricing, campaign determination, listings integration, order history, external tax calculation, and configurable products using SQL, VB, and Mobile Application Studio.',
    ],
  },
  {
    id: 'keifer',
    era: 'sap',
    title: 'Software Developer',
    company: 'Keifer and Veittinger GmbH, Mannheim',
    period: '1998',
    location: 'Mannheim, Germany',
    bullets: [
      'Developed Sales Force Automation for Consumer and Pharma scenarios (later acquired by SAP AG; K&V India became SAP Labs).',
    ],
  },
];

export const ECOSYSTEM_DIAGRAM = {
  layout: 'hub',
  ground: 'none',
  motion: { pulse: 'none' },
  alt: 'AI and enterprise ecosystem connecting Claude, Gemini, Snowflake, Databricks, Microsoft Teams, Jira, and Salesforce.',
  center: {
    label: 'AI & SAP',
    icon: 'ui:bot',
  },
  spokes: [
    { label: 'Claude', icon: 'claude' },
    { label: 'Gemini', icon: 'gemini' },
    { label: 'Snowflake', icon: 'snowflake' },
    { label: 'Databricks', icon: 'databricks' },
    { label: 'Teams', icon: 'teams' },
    { label: 'Jira', icon: 'jira' },
    { label: 'Salesforce', icon: 'salesforce' },
  ],
};
