export type IconName =
  | 'domain'
  | 'support_agent'
  | 'gavel'
  | 'groups'
  | 'auto_awesome'
  | 'tune'
  | 'verified_user'
  | 'menu_book'
  | 'public'
  | 'view_kanban'
  | 'apartment'
  | 'psychology'
  | 'forum'
  | 'description'
  | 'palette'
  | 'lock';

export const IMAGES = {
  profile:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtNwXtbtHatDVLuqJ9j4OG_45Tr3lhIhoYwIqXxOnnYsDa6GW5HUJtkXlKreH6kLGvIxQLeL4v4L3hSJzcn2wiKxWy1R9C5mZsCV27B2Croedr1CSQae5QX1UFfUuh5tUvWt-lwzDdI8YJaSsXnSAH7dG5UwMr1PUQwpOVa38Ke7ozowtPSDDlJChTysmeGYtQg8JoTNYkDTrqdK2dBaCmUIJk6CHgsc1K88yWGgLxHA4fMDUNXdsjxA',
  hospitality:
    'https://lh3.googleusercontent.com/aida/ALJJyrAk3IY-OhF0iyXUU8BALrWbpaXEvZGqfHZl-l0miE6hDsOJET1Dh1FLc2R2dcjO3pigKylEwXOXarjGyTU9ltZf2yxzPG_VNOBtwlxWglOT0jG6IzO-YoYfCXCo8ANaUiIqS8EidTciE1enRoGBaNM_5z0aiHGt3kktk826U6bMKxGJ0eHgUEZS0tMLKBGCyCWW3or8iUJsPW4cLODHV5exK8IREMg_2DT2PxSBtY0vMY4jnN-PkSyE0oAu60nD9HsJ',
  financialInvestigation:
    'https://lh3.googleusercontent.com/aida/ALJJyrCpInF-bIfZrHU9jLQDGlNRceZxNAKJWElYCXUOSOjmr3r9EwZb0pThljdWOmtrzEeqAcBQXPIID2pn2YRhYdja3H2uBS9O0AEC-svKyHiim31MBdzIFUbf3JJnvExfgdMkwLxSGwEN8VYGrpcEIJWuG4dpVp0D_b3Y8_7F7ewnFGKeFcIClAaT1nNCGYO9lhRk8rkeB7pblXuOOptZR6tZWF1JpR-rdEm5FIcyB_Nakg-9wqqKF3-2rgQEjTakeGiK',
  listingReinstatement:
    'https://lh3.googleusercontent.com/aida/ALJJyrA6xk8reIgSuVZ00fciER7XrDdpH_bVsOWgxZBVnrw5jOvEbeo9FxjJph09wajk92gNa5MLtbOrn2aM29yGm_bY4E14YqLhLPGFl730DYnYuhzyD31YrekAnCFb0rmWfZE4HKNXyRD-0BRxA8LDyBSDq9a581Kf5lrCcw7aclhPhH9eJJ9AoWyEntfId3Vmkw5NXIoAl0MO42U5kqbFnLBLwfhOiLXdw15E0h-8SXypSs0fDay0p0N8Cfet7JGThlqgzP46fKm0sInW',
} as const;

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'tools', label: 'Skills & Tools' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'experience', label: 'Experience' },
] as const;

export const CREDENTIALS = [
  {
    icon: 'domain' as IconName,
    metric: '600+ Listings Supported',
    description: 'End-to-end daily operational oversight',
    tabular: true,
  },
  {
    icon: 'groups' as IconName,
    metric: '11 Team Members Supervised',
    description: 'Remote leadership, SOPs, and workflow alignment',
    tabular: true,
  },
  {
    icon: 'public' as IconName,
    metric: 'US & Canada Operations',
    description: 'Remote experience supporting North American portfolios',
    tabular: false,
  },
];

export const STRENGTHS = [
  {
    icon: 'domain' as IconName,
    title: 'Property Management Operations',
    description: 'Multi-market coordination across US and Canadian portfolios.',
  },
  {
    icon: 'support_agent' as IconName,
    title: 'Guest Escalation Management',
    description: 'Calm, policy-aligned resolution for complex stay issues.',
  },
  {
    icon: 'gavel' as IconName,
    title: 'OTA Dispute Investigation',
    description: 'Evidence-driven Airbnb and Vrbo claim and review appeals.',
  },
  {
    icon: 'groups' as IconName,
    title: 'Team Leadership',
    description: 'Supervising 11 remote team members with clear accountability.',
  },
  {
    icon: 'auto_awesome' as IconName,
    title: 'AI-Assisted Productivity',
    description: 'Practical AI workflows for drafting, triage, and documentation.',
  },
  {
    icon: 'tune' as IconName,
    title: 'Process Improvement',
    description: 'Analytical SOP design rooted in management accounting discipline.',
  },
];

export const SERVICES = [
  {
    id: 'service-a',
    code: 'Service A',
    icon: 'domain' as IconName,
    title: 'Property Management Operations Support',
    description:
      'End-to-end daily operational oversight, PMS coordination, smart-access management, and cross-functional task tracking across active listings.',
    assistanceValue: 'Property Management Operations Support',
  },
  {
    id: 'service-b',
    code: 'Service B',
    icon: 'support_agent' as IconName,
    title: 'Guest Experience and Escalation Management',
    description:
      'Structured handling of high-priority guest concerns, check-in disruptions, and service recovery to protect guest satisfaction and host reputation.',
    assistanceValue: 'Guest Experience and Escalation Management',
  },
  {
    id: 'service-c',
    code: 'Service C',
    icon: 'gavel' as IconName,
    title: 'Airbnb and Vrbo Dispute Support',
    description:
      'Thorough case investigation, reservation log audits, and evidence-backed appeal preparation for damage claims, chargebacks, and policy disputes.',
    assistanceValue: 'Airbnb and Vrbo Dispute Support',
  },
  {
    id: 'service-d',
    code: 'Service D',
    icon: 'verified_user' as IconName,
    title: 'Listing Health Monitoring',
    description:
      'Ongoing audits of listing accuracy, guest feedback trends, and OTA compliance indicators to catch operational risks before they affect visibility.',
    assistanceValue: 'Listing Health Monitoring',
  },
  {
    id: 'service-e',
    code: 'Service E',
    icon: 'menu_book' as IconName,
    title: 'Team Coordination and SOP Development',
    description:
      'Clear standard operating procedures, onboarding playbooks, and shift-level team coordination so remote staff execute consistently.',
    assistanceValue: 'Team Coordination and SOP Development',
  },
  {
    id: 'service-f',
    code: 'Service F',
    icon: 'auto_awesome' as IconName,
    title: 'AI-Assisted Operations and Workflow Improvement',
    description:
      'Integrating ChatGPT, Claude, Gemini, and Microsoft Copilot into daily communication, SOP drafting, and reporting without losing human judgment.',
    assistanceValue: 'AI-Assisted Operations and Workflow Improvement',
  },
];

export const TOOL_CATEGORIES = [
  {
    icon: 'view_kanban' as IconName,
    title: 'Project Management',
    tools: ['Asana', 'Airtable'],
    colSpan: false,
  },
  {
    icon: 'apartment' as IconName,
    title: 'Property Management',
    tools: ['iGMS'],
    colSpan: false,
  },
  {
    icon: 'psychology' as IconName,
    title: 'AI',
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Microsoft Copilot'],
    colSpan: false,
  },
  {
    icon: 'forum' as IconName,
    title: 'Communication',
    tools: ['Help Scout', 'Slack', 'RingCentral'],
    colSpan: false,
  },
  {
    icon: 'description' as IconName,
    title: 'Productivity',
    tools: ['Google Docs', 'Google Sheets', 'Gmail'],
    colSpan: false,
  },
  {
    icon: 'palette' as IconName,
    title: 'Design',
    tools: ['Canva'],
    colSpan: false,
  },
  {
    icon: 'lock' as IconName,
    title: 'Smart Access',
    tools: ['Yale', 'TTLock', 'KeyCafe'],
    colSpan: true,
  },
];

export interface FeaturedCaseStudy {
  id: string;
  label: string;
  heroMetric: string;
  heroSubtext: string;
  image: string;
  imageAlt: string;
  imageFallbackTitle: string;
  disciplines: string[];
  title: string;
  summary: string;
  tags: string[];
  note: string;
  assistanceValue: string;
  overview: {
    context: string;
    challenge: string;
    role: string;
    platform: string;
  };
  metrics: Array<{ label: string; value: string; detail: string }>;
  timeline: Array<{ step: string; title: string; detail: string }>;
  evidenceUsed: string[];
  outcome: string;
  preventativeActions: string[];
}

export const FEATURED_CASE_STUDIES: FeaturedCaseStudy[] = [
  {
    id: 'airbnb-recovery',
    label: 'Featured Case Study',
    heroMetric: '$3,000 Recovered',
    heroSubtext: 'Financial impact reversed from an incorrect host cancellation classification',
    image: IMAGES.financialInvestigation,
    imageAlt: 'Financial operations desk and audit documentation representing Airbnb dispute investigation',
    imageFallbackTitle: 'Airbnb Dispute Financial Investigation',
    disciplines: [
      'Airbnb dispute management',
      'Financial recovery',
      'Platform policy advocacy',
    ],
    title: 'Recovering $3,000 from an Incorrect Airbnb Host Cancellation',
    summary:
      'An Airbnb reservation was incorrectly classified as "Cancelled by Host" even though it had been cancelled by the guest, triggering a host cancellation policy penalty of approximately $3,000. Through reservation record investigation, policy interpretation, and persistent escalation with Airbnb Support, the classification was overturned and approximately $3,000 was recovered.',
    tags: [
      'Airbnb dispute management',
      'Financial discrepancy investigation',
      'OTA policy interpretation',
    ],
    note: 'Anonymized real-world operations case',
    assistanceValue: 'Airbnb and Vrbo Dispute Support',
    overview: {
      context:
        'A multi-unit short-term rental operator received an unexpected host cancellation fee assessment after a confirmed reservation was closed prior to check-in.',
      challenge:
        'The platform marked the reservation as "Cancelled by Host" despite platform messaging and PMS activity confirming the guest initiated the cancellation, resulting in a ~$3,000 financial penalty and potential listing-health impact.',
      role: 'Lead Operations Investigation & Escalation Specialist',
      platform: 'Airbnb Resolution Center, iGMS, Help Scout',
    },
    metrics: [
      {
        label: 'Penalty Reversed',
        value: '~$3,000',
        detail: 'Recovered directly to the operator payout balance',
      },
      {
        label: 'Classification Status',
        value: 'Overturned',
        detail: 'Reclassified from Host Cancellation to Guest Cancellation',
      },
      {
        label: 'Listing Standing',
        value: 'Protected',
        detail: 'Prevented downstream Superhost & search ranking penalties',
      },
    ],
    timeline: [
      {
        step: '01',
        title: 'Discrepancy Detection & Audit',
        detail:
          'Flagged the abnormal payout deduction during routine reservation reconciliation and pulled full timestamped logs from iGMS, Help Scout, and the Airbnb message thread.',
      },
      {
        step: '02',
        title: 'Timeline Reconstruction',
        detail:
          'Mapped every guest request, automated confirmation, and system cancellation event chronologically to prove the host did not initiate or request the cancellation.',
      },
      {
        step: '03',
        title: 'Policy-Grounded Appeal',
        detail:
          'Prepared a concise written brief citing the exact Airbnb Host Cancellation Policy criteria and attached chronological screenshots showing the guest-side trigger.',
      },
      {
        step: '04',
        title: 'Persistent Multi-Tier Escalation',
        detail:
          'Following an initial automated denial, calmly escalated the case to a specialist review team with structured evidence rather than repeating emotional summaries.',
      },
      {
        step: '05',
        title: 'Reclassification & Payout Recovery',
        detail:
          'Airbnb reviewed the full record, overturned the host-cancellation classification, waived the penalty, and restored approximately $3,000 while clearing the cancellation strike.',
      },
    ],
    evidenceUsed: [
      'Chronological Airbnb and iGMS message thread transcripts',
      'PMS reservation audit log showing zero host-initiated cancellation actions',
      'Payout ledger reconciliation highlighting the exact ~$3,000 penalty variance',
      'Verbatim references to applicable Airbnb Host Cancellation Policy clauses',
    ],
    outcome:
      'Approximately $3,000 was recovered, the incorrect cancellation record was removed from the account history, and the operator avoided cascading penalties affecting search ranking and host status.',
    preventativeActions: [
      'Standardized payout variance check for all cancelled reservations within 48 hours of cancellation event.',
      'Documented escalation template for misclassified OTA cancellations to cut future case-prep time.',
      'Added explicit tagging rules in Help Scout to flag any guest requesting help cancelling a stay.',
    ],
  },
  {
    id: 'listing-reinstatement',
    label: 'Featured Case Study 02',
    heroMetric: 'Listing Successfully Reinstated',
    heroSubtext:
      'Restored an Airbnb listing pending removal through policy appeals and operational coordination',
    image: IMAGES.listingReinstatement,
    imageAlt:
      'Well-maintained short-term rental living room representing a reinstated Airbnb listing',
    imageFallbackTitle: 'Reinstated Short-Term Rental Listing',
    disciplines: [
      'Listing health management',
      'Policy dispute',
      'Review management',
      'Operational improvement',
    ],
    title: 'Restoring an Airbnb Listing at Risk of Removal',
    summary:
      'An Airbnb listing was pending removal after receiving multiple listing flags and negative guest reviews. By investigating reported violations, submitting supporting documentation and policy-based review removal appeals, coordinating with the maintenance team on property concerns, and reviewing recurring feedback, the listing was successfully reinstated.',
    tags: [
      'Airbnb listing health management',
      'Listing reinstatement appeals',
      'Root cause analysis',
    ],
    note: 'Anonymized real-world operations case',
    assistanceValue: 'Listing Health Monitoring',
    overview: {
      context:
        'An active, revenue-generating short-term rental listing received a pending-removal warning after accumulating repeated listing flags and low guest review scores.',
      challenge:
        'Losing the listing permanently would eliminate booking history, reviews, and ongoing revenue while requiring a complex relaunch. The team needed both rapid policy advocacy and tangible on-site fixes.',
      role: 'Operations Manager & Listing Health Lead',
      platform: 'Airbnb Trust & Safety, Asana, Google Sheets, Help Scout',
    },
    metrics: [
      {
        label: 'Listing Status',
        value: 'Reinstated',
        detail: 'Restored to active, bookable status after formal appeal',
      },
      {
        label: 'Root-Cause Plan',
        value: 'Implemented',
        detail: 'Closed recurring maintenance and cleanliness gaps on site',
      },
      {
        label: 'Ongoing Monitoring',
        value: 'Weekly',
        detail: 'Tracked feedback signals to prevent repeat policy flags',
      },
    ],
    timeline: [
      {
        step: '01',
        title: 'Violation & Feedback Audit',
        detail:
          'Reviewed every historical flag, guest message, and negative review on the listing to separate genuine operational defects from unfair or policy-violating guest claims.',
      },
      {
        step: '02',
        title: 'Field & Maintenance Coordination',
        detail:
          'Issued prioritized Asana work orders to local maintenance and housekeeping leads to resolve verified property defects and collected completion photo proof.',
      },
      {
        step: '03',
        title: 'Policy-Based Review Appeals',
        detail:
          'Submitted targeted removal requests for reviews that violated platform content or retaliation policies, supported by timestamped message logs and documentation.',
      },
      {
        step: '04',
        title: 'Reinstatement Package Submission',
        detail:
          'Compiled a clear remediation dossier demonstrating completed property fixes, inspection checklists, updated listing copy accuracy, and preventative quality controls.',
      },
      {
        step: '05',
        title: 'Reinstatement & Ongoing Safeguards',
        detail:
          'The listing was reinstated and moved into a weekly listing-health monitoring cadence covering pre-arrival inspections, amenity checks, and early sentiment tracking.',
      },
    ],
    evidenceUsed: [
      'Before-and-after maintenance and housekeeping verification photos',
      'Reservation-by-reservation review categorization matrix',
      'Pre-arrival inspection checklist updated with issue-specific items',
      'Written appeal briefs referencing Airbnb Review Policy and Hosting Standards',
    ],
    outcome:
      'The listing was successfully reinstated and returned to active revenue generation, supported by repeatable quality controls that eliminated the recurring issues behind the initial flags.',
    preventativeActions: [
      'Established a weekly feedback sentiment audit in Google Sheets for flagged or recovering units.',
      'Synced listing descriptions and photo captions against actual on-site inventory after maintenance changes.',
      'Required photo verification in Asana before marking high-priority turnover tickets complete.',
    ],
  },
];

export type WorkflowCategory = 'all' | 'guest-ops' | 'disputes' | 'quality' | 'ai-enablement';

export interface DemoWorkflow {
  id: string;
  code: string;
  categoryLabel: string;
  category: Exclude<WorkflowCategory, 'all'>;
  title: string;
  summary: string;
  scenario: string;
  steps: string[];
  tools: string[];
  deliverable: string;
  assistanceValue: string;
}

export const WORKFLOW_FILTERS: Array<{ id: WorkflowCategory; label: string }> = [
  { id: 'all', label: 'All Workflows' },
  { id: 'guest-ops', label: 'Guest Ops' },
  { id: 'disputes', label: 'OTA Disputes' },
  { id: 'quality', label: 'Quality & Risk' },
  { id: 'ai-enablement', label: 'AI & Enablement' },
];

export const DEMO_WORKFLOWS: DemoWorkflow[] = [
  {
    id: 'escalation',
    code: 'Demo 01',
    categoryLabel: 'Guest Ops',
    category: 'guest-ops',
    title: 'Guest Escalation Management Workflow',
    summary:
      'A tiered triage framework for routing urgent check-in access failures, cleanliness complaints, and mid-stay maintenance disruptions in Help Scout and iGMS.',
    scenario:
      'A guest arrives late to a property and cannot unlock the smart lock, triggering an urgent inbound ticket across phone and messaging channels.',
    steps: [
      'Immediate acknowledgment in Help Scout and RingCentral within defined SLA.',
      'Smart-lock diagnostic check in Yale, TTLock, or KeyCafe and backup code issuance.',
      'Root-cause logging in Asana for field-team follow-up and post-stay review protection.',
    ],
    tools: ['Help Scout', 'iGMS', 'RingCentral', 'Yale / TTLock / KeyCafe', 'Asana'],
    deliverable: 'Tiered SLA response matrix & escalation handoff checklist',
    assistanceValue: 'Guest Experience and Escalation Management',
  },
  {
    id: 'dispute',
    code: 'Demo 02',
    categoryLabel: 'OTA Disputes',
    category: 'disputes',
    title: 'OTA Dispute Investigation and Appeal',
    summary:
      'An evidence-collection checklist and timeline template for contesting Airbnb and Vrbo guest claims, unauthorized cancellations, and policy-violating reviews.',
    scenario:
      'A reservation results in property damage or a policy-violating retaliatory review on Airbnb or Vrbo requiring formal resolution center action.',
    steps: [
      'Reconstruct full reservation timeline from iGMS and Help Scout logs.',
      'Compile time-stamped inspection photos, cleaning invoices, and house-rule citations in Google Docs.',
      'Draft structured, policy-aligned appeal submission and track status in Airtable.',
    ],
    tools: ['iGMS', 'Help Scout', 'Google Docs', 'Airtable'],
    deliverable: 'Structured appeal brief & evidence dossier template',
    assistanceValue: 'Airbnb and Vrbo Dispute Support',
  },
  {
    id: 'listing-health',
    code: 'Demo 03',
    categoryLabel: 'Quality',
    category: 'quality',
    title: 'Listing Health Monitoring Process',
    summary:
      'A recurring audit cadence tracking guest feedback signals, amenity accuracy, and smart-lock reliability to prevent listing warnings across multi-unit portfolios.',
    scenario:
      'Multi-unit portfolios risk silent ranking drops or OTA warnings when recurring guest feedback around cleanliness or amenities goes untracked.',
    steps: [
      'Weekly review and feedback categorization in Google Sheets.',
      'Cross-check listing descriptions against current property inventory.',
      'Trigger corrective tasks in Asana for local operations and housekeeping leads.',
    ],
    tools: ['iGMS', 'Google Sheets', 'Asana', 'Slack'],
    deliverable: 'Weekly listing-health scorecard & corrective action log',
    assistanceValue: 'Listing Health Monitoring',
  },
  {
    id: 'risk-tracker',
    code: 'Demo 04',
    categoryLabel: 'Risk & Tracking',
    category: 'quality',
    title: 'Property Operations Risk Tracker',
    summary:
      'An Airtable and Google Sheets risk register logging recurring property issues, vendor follow-ups, and access-device incidents for leadership visibility.',
    scenario:
      'Operations leaders need a single view of recurring maintenance bottlenecks, access failures, and high-risk reservations across dozens of properties.',
    steps: [
      'Centralize incident tags by property, severity, and root cause in Airtable.',
      'Assign owners and due dates for preventative fixes.',
      'Review weekly risk patterns with leadership to prevent repeat guest escalations.',
    ],
    tools: ['Airtable', 'Google Sheets', 'Slack'],
    deliverable: 'Centralized operations risk register & weekly leadership summary',
    assistanceValue: 'Property Management Operations Support',
  },
  {
    id: 'ai-comms',
    code: 'Demo 05',
    categoryLabel: 'AI Workflow',
    category: 'ai-enablement',
    title: 'AI-Assisted Guest Communication',
    summary:
      'A structured prompt library and tone-calibration guide for drafting empathetic, policy-accurate guest replies in ChatGPT and Claude with human review.',
    scenario:
      'Support teams handle high message volume while needing consistent, empathetic, and policy-compliant responses across complex guest inquiries.',
    steps: [
      'Build structured prompt templates in ChatGPT, Claude, and Gemini tailored to reservation policies and brand tone.',
      'Generate first-draft responses for complex situations.',
      'Enforce human review before sending in iGMS or Help Scout.',
    ],
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Microsoft Copilot', 'Help Scout'],
    deliverable: 'Role-specific prompt playbook & human-review quality checklist',
    assistanceValue: 'AI-Assisted Operations and Workflow Improvement',
  },
  {
    id: 'sop-training',
    code: 'Demo 06',
    categoryLabel: 'Team Enablement',
    category: 'ai-enablement',
    title: 'Employee Training and SOP Development',
    summary:
      'A modular onboarding curriculum and Asana-linked SOP repository built to standardize shift handoffs and quality assurance for remote operations teams.',
    scenario:
      'Remote operations teams experience inconsistent execution across shifts when procedures live in scattered chat threads.',
    steps: [
      'Audit recurring operational tasks and document step-by-step SOPs in Google Docs with visual guides in Canva.',
      'Link checklists directly to Asana task templates.',
      'Run structured onboarding walkthroughs for new team members.',
    ],
    tools: ['Google Docs', 'Canva', 'Asana', 'Slack'],
    deliverable: 'Modular SOP library & new-hire onboarding track',
    assistanceValue: 'Team Coordination and SOP Development',
  },
];

export const EXPERIENCE_RESPONSIBILITIES = [
  'Overseeing operations associated with 600+ listings across the United States and Canada.',
  'Supervising 11 team members.',
  'Managing guest escalations.',
  'Monitoring listing health.',
  'Investigating Airbnb and Vrbo disputes.',
  'Coordinating operational workflows.',
  'Developing SOPs and training materials.',
  'Applying AI tools to improve operational efficiency.',
];

export const ASSISTANCE_OPTIONS = SERVICES.map((s) => s.assistanceValue);
