export const COMPANY_INFO = {
  name: 'World-Class Research Limited',
  shortName: 'WCR',
  tagline: 'Insights That Drive Results',
  founded: 2017,
  registrationNumber: 'PVT-AAAFXX2',
  website: 'www.worldclassresearch.co.ke',
  email: 'info@worldclassresearch.co.ke',
  address: 'Castan Centre, Wambiri Road, off Ngong Road, Nairobi, Kenya',
  phones: ['+254 722 810 034', '+254 020 810 0347', '+254 020 810 0348'],
  mission:
    "To be Africa's leading provider of evidence-based research that drives meaningful change.",
  vision:
    'To generate credible data and actionable insights that support policy, programming, and innovation.',
  overview:
    'Founded in 2017, World-Class Research Limited (WCR) is a full-service research and consulting firm specializing in social, market and developmental research across Africa. Our approach blends innovation, field precision and analytical depth to empower evidence-based policy and program decisions across sectors.',
};

export interface VerifiedMetric {
  value: number;
  suffix: string;
  label: string;
  detail: string;
  isYear?: boolean;
}

export const VERIFIED_METRICS: VerifiedMetric[] = [
  {
    value: 2017,
    suffix: '',
    label: 'Founded',
    detail: 'Nairobi, Kenya',
    isYear: true,
  },
  {
    value: 15,
    suffix: '+',
    label: 'African Countries',
    detail: 'Direct & partner reach',
  },
  {
    value: 47,
    suffix: '',
    label: 'Counties in Kenya',
    detail: 'Nationwide coverage',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Field Personnel',
    detail: 'Trained enumerators & supervisors',
  },
  {
    value: 350,
    suffix: '+',
    label: 'Mobile Devices',
    detail: 'Digital data collection fleet',
  },
  {
    value: 50,
    suffix: '',
    label: 'Call Centre Agents',
    detail: 'CATI research operations',
  },
];

export interface CoreCapability {
  number: string;
  title: string;
  shortDescription: string;
  serviceId: string;
  iconKey:
    | 'clipboard'
    | 'chart'
    | 'flask'
    | 'layers'
    | 'bar'
    | 'headset'
    | 'graduation';
}

export const CORE_CAPABILITIES: CoreCapability[] = [
  {
    number: '01',
    title: 'Large-scale Survey Design and Implementation',
    shortDescription:
      'End-to-end sampling, questionnaire design, piloting, field deployment, and quality assurance for multi-region studies.',
    serviceId: 'research-surveys',
    iconKey: 'clipboard',
  },
  {
    number: '02',
    title: 'Monitoring, Evaluation, Research and Learning (MERL)',
    shortDescription:
      'Baseline, midline, and endline evaluations, results frameworks, and impact assessments built for accountability.',
    serviceId: 'merl',
    iconKey: 'chart',
  },
  {
    number: '03',
    title: 'Experimental and Quasi-experimental Studies',
    shortDescription:
      'Treatment and comparison research designs that isolate program effects and produce rigorous causal evidence.',
    serviceId: 'experimental',
    iconKey: 'flask',
  },
  {
    number: '04',
    title: 'Mixed-methods Research',
    shortDescription:
      'Integrating structured quantitative surveys with focus group discussions and key informant interviews for deeper context.',
    serviceId: 'research-surveys',
    iconKey: 'layers',
  },
  {
    number: '05',
    title: 'Data Analytics, Dashboards and Visualization',
    shortDescription:
      'Data cleaning, statistical modeling, interactive dashboards, and decision-ready reporting across research sectors.',
    serviceId: 'analytics',
    iconKey: 'bar',
  },
  {
    number: '06',
    title: 'CATI, CAPI and Online Surveys',
    shortDescription:
      'Multi-modal digital data collection supported by 350+ mobile devices, 50 call centre agents, and remote platforms.',
    serviceId: 'digital-collection',
    iconKey: 'headset',
  },
  {
    number: '07',
    title: 'Research Capacity Building and Training',
    shortDescription:
      'Practical training programs for enumerators, implementing partners, and internal M&E teams.',
    serviceId: 'capacity-building',
    iconKey: 'graduation',
  },
];

export interface Differentiator {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const KEY_DIFFERENTIATORS: Differentiator[] = [
  {
    number: '01',
    title: 'Strategic Partnerships',
    description:
      'WCR has established strategic partnerships with vetted local firms across African markets. These partnerships strengthen data accuracy, deepen contextual insights, and help clients navigate complex regulatory environments.',
    image: '/images/photos/projects-collab.jpg',
    imageAlt: 'WCR researchers collaborating on a multi-country study',
  },
  {
    number: '02',
    title: 'Localized Expertise',
    description:
      'Our team brings deep knowledge of local markets, cultural nuances, languages, and regulatory frameworks—ensuring every assignment is designed and executed respectfully and accurately in context.',
    image: '/images/photos/about-women.jpg',
    imageAlt: 'Senior WCR research specialists reviewing field protocols on a tablet',
  },
  {
    number: '03',
    title: 'Experienced Team',
    description:
      'Our core leadership comprises seasoned researchers, statisticians, M&E specialists, and field operations managers supported by over 500 trained field personnel and 50 call centre agents.',
    image: '/images/photos/hero-team.jpg',
    imageAlt: 'WCR leadership team discussing research methodology around a conference table',
  },
  {
    number: '04',
    title: 'Proven Track Record',
    description:
      'A history of successfully delivered assignments across healthcare, finance, agriculture, environment, migration, child safety, and consumer sectors for multilateral and private-sector institutions.',
    image: '/images/photos/team-studio.jpg',
    imageAlt: 'Project team reviewing survey outputs and field documentation',
  },
  {
    number: '05',
    title: 'Technological Integration',
    description:
      'We deploy modern digital tools supporting remote data collection, virtual focus groups, online surveys, encrypted cloud storage, real-time quality control dashboards, and audio validation systems.',
    image: '/images/photos/tech-device.jpg',
    imageAlt: 'Close-up of a researcher operating a digital data collection device',
  },
];

export interface CoreValue {
  title: string;
  description: string;
  iconKey: 'shield' | 'award' | 'target' | 'lightbulb' | 'users';
}

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Integrity',
    description:
      'We safeguard respondent confidentiality, apply transparent methodologies, and report evidence objectively without distortion.',
    iconKey: 'shield',
  },
  {
    title: 'Excellence',
    description:
      'From questionnaire localization to final dataset validation, every deliverable meets strict institutional quality benchmarks.',
    iconKey: 'award',
  },
  {
    title: 'Client Focus',
    description:
      'We structure timelines, field plans, and analytical outputs around the concrete policy and operational decisions our clients face.',
    iconKey: 'target',
  },
  {
    title: 'Innovation',
    description:
      'We adopt digital collection systems, real-time monitoring dashboards, and multi-modal methods to improve speed and reliability.',
    iconKey: 'lightbulb',
  },
  {
    title: 'Inclusivity',
    description:
      'We work across diverse counties, languages, and vulnerable populations—ensuring underrepresented voices are accurately captured.',
    iconKey: 'users',
  },
];

export interface TechPlatform {
  name: string;
  category: string;
  note?: string;
}

export const TECH_PLATFORMS: TechPlatform[] = [
  { name: 'ODK', category: 'Mobile Data Collection' },
  { name: 'SurveyCTO', category: 'CAPI & Secure Surveys' },
  { name: 'KoboToolbox', category: 'Humanitarian & Field Data' },
  { name: 'Dooblo', category: 'Computer-Assisted Interviewing' },
  { name: 'SPSS', category: 'Statistical Analysis' },
  {
    name: 'Strata',
    category: 'Analytical Platform',
    note: 'Listed as written in the WCR Corporate Profile 2026',
  },
];

export const TECH_INFRASTRUCTURE = [
  {
    title: '350+ Mobile Data Collection Devices',
    description:
      'Dedicated tablet and mobile fleet pre-configured for offline capture, GPS timestamping, and rapid county-wide deployment.',
  },
  {
    title: 'Secure Cloud Servers',
    description:
      'Hosted infrastructure with automated backup schedules and encryption protocols protecting respondent and client datasets.',
  },
  {
    title: 'Real-time Quality Control Dashboards',
    description:
      'Continuous field tracking to monitor interview duration, completion rates, outlier patterns, and enumerator performance.',
  },
  {
    title: 'Audio Validation Systems',
    description:
      'Integrated back-checking and audio audit workflows confirming interview authenticity and adherence to survey protocols.',
  },
];

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
  methodology: string;
  applications: string[];
  iconKey:
    | 'clipboard'
    | 'chart'
    | 'flask'
    | 'bar'
    | 'smartphone'
    | 'graduation';
}

export const SERVICES_DETAILED: ServiceDetail[] = [
  {
    id: 'research-surveys',
    number: '01',
    title: 'Research and Surveys',
    summary:
      'Comprehensive quantitative, qualitative, and mixed-methods research executed with precision across urban centers and remote rural communities.',
    capabilities: [
      'Large-scale survey design and implementation',
      'Quantitative research',
      'Qualitative research',
      'Mixed-methods research',
      'CATI, CAPI and online surveys',
      'Focus group discussions (FGDs)',
      'Key informant interviews (KIIs)',
    ],
    methodology:
      'Every study begins with tool review, localization, and translation into local languages, followed by enumerator training, pilot testing, supervised fieldwork, and rigorous post-field validation.',
    applications: [
      'Multi-country scoping assessments',
      'Household and smallholder farmer surveys',
      'Community needs assessments',
      'Sector and market diagnostics',
    ],
    iconKey: 'clipboard',
  },
  {
    id: 'merl',
    number: '02',
    title: 'Monitoring, Evaluation, Research and Learning (MERL)',
    summary:
      'Independent evaluation and results-measurement frameworks that help development agencies, foundations, and governments track progress and improve outcomes.',
    capabilities: [
      'Baseline assessments',
      'Midline and endline evaluations',
      'Impact assessments',
      'Monitoring frameworks',
      'Results measurement',
      'Learning and accountability',
      'Program evaluations',
    ],
    methodology:
      'We co-develop indicators aligned with program strategies, manage ethical reviews and institutional approvals, collect multi-sectoral benchmarks, and deliver structured learning reports.',
    applications: [
      'Social Return on Investment (SROI) studies',
      'Donor-funded program benchmarks',
      'Joint agency M&E frameworks',
      'Cross-sector impact evaluations',
    ],
    iconKey: 'chart',
  },
  {
    id: 'experimental',
    number: '03',
    title: 'Experimental and Quasi-experimental Research',
    summary:
      'Structured evaluation methodologies designed to compare outcomes rigorously between intervention and comparison groups.',
    capabilities: [
      'Research design',
      'Treatment and comparison assessments',
      'Evaluation methodologies',
      'Evidence generation',
    ],
    methodology:
      'Careful sampling frames and balanced treatment-versus-control allocations ensure comparable cohorts and defensible baseline or endline evidence for program planning.',
    applications: [
      'Agricultural training evaluations',
      'Financial literacy interventions',
      'Policy and program pilot testing',
      'Development intervention comparisons',
    ],
    iconKey: 'flask',
  },
  {
    id: 'analytics',
    number: '04',
    title: 'Data Analytics and Intelligence',
    summary:
      'Transforming complex raw datasets into validated, clearly structured findings, interactive dashboards, and actionable institutional intelligence.',
    capabilities: [
      'Data processing',
      'Statistical analysis',
      'Data visualization',
      'Interactive dashboards',
      'Reporting and actionable insights',
    ],
    methodology:
      'Our in-house analysts and statisticians perform systematic cleaning, consistency checks, statistical processing using SPSS and Strata, and executive-ready visualization and narrative reporting.',
    applications: [
      'Clean validated research datasets',
      'Executive summary dashboards',
      'Multi-county thematic reports',
      'Decision-support briefings',
    ],
    iconKey: 'bar',
  },
  {
    id: 'digital-collection',
    number: '05',
    title: 'Digital Data Collection',
    summary:
      'Technology-enabled fieldwork utilizing 350+ mobile devices, industry-standard survey scripting platforms, and continuous quality monitoring.',
    capabilities: [
      'Mobile data collection',
      'Survey programming',
      'Digital questionnaires',
      'Remote data collection',
      'Real-time field monitoring',
      'Data quality assurance',
    ],
    methodology:
      'Instruments are scripted in ODK, SurveyCTO, KoboToolbox, or Dooblo with built-in skip logic and validation rules, synchronized to encrypted cloud servers and audited via real-time dashboards and audio validation.',
    applications: [
      'Offline remote-area enumeration',
      'CATI telephone surveys via 50 agents',
      'Virtual focus groups & online surveys',
      'Multi-country harmonized data capture',
    ],
    iconKey: 'smartphone',
  },
  {
    id: 'capacity-building',
    number: '06',
    title: 'Capacity Building and Training',
    summary:
      'Practical hands-on training programs that strengthen field execution quality and long-term monitoring and evaluation capability.',
    capabilities: [
      'Research training',
      'Enumerator training',
      'Data collection training',
      'Monitoring and evaluation capacity development',
    ],
    methodology:
      'Training combines classroom methodology modules, ethical conduct and safeguarding briefings, digital tool practice, mock interviews, and supervised pilot exercises with user-friendly reference guides.',
    applications: [
      'Field-team and enumerator onboarding',
      'Implementing partner M&E workshops',
      'Local partner protocol alignment',
      'Digital survey administration training',
    ],
    iconKey: 'graduation',
  },
];

export type ProjectCategory =
  | 'All Projects'
  | 'Development Research'
  | 'Monitoring and Evaluation'
  | 'Agriculture'
  | 'Social Research'
  | 'Technology and Digital Safety';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Development Research',
  'Monitoring and Evaluation',
  'Agriculture',
  'Social Research',
  'Technology and Digital Safety',
];

export interface CaseStudy {
  id: string;
  number: string;
  client: string;
  clientShort: string;
  clientLogo?: string;
  assignment: string;
  year: string;
  geography: string;
  categories: Exclude<ProjectCategory, 'All Projects'>[];
  summary: string;
  details: string[];
  deliverables: string[];
  keySpecs: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const PROJECTS: CaseStudy[] = [
  {
    id: 'iom-scoping-assessment',
    number: '01',
    client: 'International Organization for Migration',
    clientShort: 'IOM',
    clientLogo: '/images/clients/iom.png',
    assignment: 'IOM Scoping Assessment',
    year: '2025',
    geography: 'Multi-Country (11 countries)',
    categories: ['Development Research', 'Social Research'],
    summary:
      'World-Class Research was engaged by IOM to conduct a scoping assessment of selected Migration Response Centres (MRCs) in East and Horn of Africa and Transit Centres in West and Central Africa.',
    details: [
      'The assignment was part of the initiative "Preventing Irregular Migration to Sweden and the EU" and aimed to enhance data-driven protection services for migrants across key migration corridors.',
      'Executed across 11 countries with harmonized instrument design, contextual localization, and multi-language translation prior to coordinated field deployment.',
    ],
    deliverables: [
      'Design and localization of research instruments',
      'Translation of instruments',
      'Enumerator training',
      'Field-team training',
      'Data collection',
      'Data processing',
      'Report writing',
    ],
    keySpecs: [
      { label: 'Scope', value: '11 countries' },
      { label: 'Year', value: '2025' },
      { label: 'Regions', value: 'EHA & WCA' },
    ],
    image: '/images/photos/projects-collab.jpg',
    imageAlt: 'Research specialists reviewing multi-country coordination findings',
    featured: true,
  },
  {
    id: 'unodc-plead-ii',
    number: '02',
    client: 'United Nations Office on Drugs and Crime',
    clientShort: 'UNODC',
    // Note: Intentionally NO logo here — the supplied PDF page 11 mistakenly displayed the IOM logo under UNODC.
    assignment: 'PLEAD II Baseline and Needs Assessment',
    year: '2023–2024',
    geography: 'Kenya (19 counties)',
    categories: ['Development Research', 'Monitoring and Evaluation'],
    summary:
      'A multi-county baseline and needs assessment conducted across 19 Kenyan counties to establish evidence-based benchmarks and strengthen joint program design.',
    details: [
      'Carried out in collaboration with UNDP alignment frameworks, supporting the PLEAD II initiative through tailored tools, strategic advisory inputs, and partner M&E capacity building.',
      'Delivered comprehensive final reporting detailing methodologies, field activities, deliverables, and program recommendations.',
    ],
    deliverables: [
      'Data collection tools development',
      'Baseline and needs assessment in 19 counties',
      'M&E framework development (in collaboration with UNDP alignment)',
      'Strategic advisory support',
      'Capacity building',
      'Final reporting',
    ],
    keySpecs: [
      { label: 'Coverage', value: '19 counties' },
      { label: 'Year', value: '2023–2024' },
      { label: 'Country', value: 'Kenya' },
    ],
    image: '/images/photos/compliance-justice.jpg',
    imageAlt: 'Justice and institutional governance reference representing PLEAD II assessment',
    featured: true,
  },
  {
    id: 'ifc-kenya-tea-farmers',
    number: '03',
    client: 'International Finance Corporation',
    clientShort: 'IFC',
    clientLogo: '/images/clients/ifc.png',
    assignment: 'Kenya Tea Farmers End Line Survey',
    year: '2022',
    geography: 'Kenya (13 counties)',
    categories: ['Monitoring and Evaluation', 'Agriculture'],
    summary:
      'An endline evaluation commissioned by IFC and KTDA to assess the impact of financial literacy and agricultural training on smallholder tea farmers’ productivity, income, and business capacity.',
    details: [
      'Covered 2,010 quantitative interviews with tea farmers and 6 focus group discussions (including one women-only FGD) across 13 major tea-producing counties: Nyeri, Vihiga, Murang’a, Kirinyaga, Meru, Embu, Kericho, Bomet, Kisii, Nyamira, Nandi, Kakamega, and Bungoma.',
      'WCR oversaw tool review and adaptation, enumerator training, field supervision, incoming data quality checks, regular client progress reviews, and delivery of a clean validated dataset.',
    ],
    deliverables: [
      'Review and adaptation of data collection tools',
      'Data collection team training',
      'Supervision of field data collection',
      'Incoming data quality monitoring',
      'Regular client review meetings',
      'Data validation and clean data delivery',
    ],
    keySpecs: [
      { label: 'Interviews', value: '2,010 farmers' },
      { label: 'Qualitative', value: '6 FGDs' },
      { label: 'Coverage', value: '13 counties' },
    ],
    image: '/images/photos/office-research.jpg',
    imageAlt: 'Researchers validating quantitative survey records on computers',
    featured: true,
  },
  {
    id: 'ifc-angelis-uganda',
    number: '04',
    client: 'International Finance Corporation',
    clientShort: 'IFC',
    clientLogo: '/images/clients/ifc.png',
    assignment: 'Angelis-Farmers Baseline Survey',
    year: '2022',
    geography: 'Uganda',
    categories: ['Development Research', 'Monitoring and Evaluation', 'Agriculture'],
    summary:
      'A baseline assessment of the living conditions, challenges, and agricultural practices of farmers across Amuru, Kiryandongo, Masindi, and Mubende districts in Uganda.',
    details: [
      'Engaged 800 farmers (500 treatment, 300 control), 20 key informant interviews, and 4 focus group discussions in the absence of the Uganda Grain Development Project (UGDP).',
      'Quality assurance for data collection and analysis was overseen by Hamida Omar. Fieldwork proceeded following formal authorization from the Uganda Bureau of Statistics (UBOS) and the Office of the President.',
    ],
    deliverables: [
      'Research authorization (UBOS & Office of the President)',
      'Team recruitment and training',
      'Data collection',
      'Field supervision',
      'Quality control',
    ],
    keySpecs: [
      { label: 'Sample', value: '800 farmers' },
      { label: 'Design', value: '500 / 300 split' },
      { label: 'Qualitative', value: '20 KIIs · 4 FGDs' },
    ],
    image: '/images/photos/team-studio.jpg',
    imageAlt: 'WCR project planning team coordinating cross-border baseline fieldwork',
  },
  {
    id: 'safaricom-foundation-sroi',
    number: '05',
    client: 'Safaricom Foundation',
    clientShort: 'Safaricom Foundation',
    clientLogo: '/images/clients/safaricom.png',
    assignment: 'Social Return on Investment (SROI)',
    year: '2023–2024',
    geography: 'Kenya',
    categories: ['Monitoring and Evaluation', 'Social Research'],
    summary:
      'A multi-sectoral evaluation commissioned by the Safaricom Foundation assessing the social return on investment of six flagship interventions across health, education, livelihoods, and environmental conservation.',
    details: [
      'Designed to measure how flagship community investments generate social value across multiple Kenyan counties and institutional facilities.',
      'Managed end-to-end research governance including submission of protocols for AMREF ethical review and securing county- and facility-level permits prior to deployment.',
    ],
    deliverables: [
      'Research protocols & AMREF ethical review submission',
      'County and facility permits and approvals',
      'Field-team recruitment and training',
      'Field plans and route maps',
      'Data collection and quality control',
      'Data management and field reporting',
    ],
    keySpecs: [
      { label: 'Interventions', value: '6 flagship programs' },
      { label: 'Year', value: '2023–2024' },
      { label: 'Sectors', value: '4 core sectors' },
    ],
    image: '/images/photos/about-women.jpg',
    imageAlt: 'Research evaluators reviewing multi-sectoral evaluation frameworks',
    featured: true,
  },
  {
    id: 'mtn-online-child-safety',
    number: '06',
    client: 'MTN',
    clientShort: 'MTN',
    clientLogo: '/images/clients/mtn.png',
    assignment: 'Online Child Safety',
    year: '2023',
    geography: 'South Sudan',
    categories: ['Social Research', 'Technology and Digital Safety'],
    summary:
      'Research commissioned by MTN examining how access to the internet via digital devices contributes to the exploitation and abuse of children online in South Sudan.',
    details: [
      'Investigated at-risk categories of children, how online risks manifest across digital platforms, and the impact of technologies on child safety to inform evidence-based risk mitigation strategies.',
      'Executed with dedicated ministry and school-level approvals, localized instrument translations, and safeguarding-focused enumerator training.',
    ],
    deliverables: [
      'Research permits and approvals (ministry & school levels)',
      'Instrument translation',
      'Recruitment and training of field teams',
      'Data collection',
      'Quality control',
      'Field reporting',
    ],
    keySpecs: [
      { label: 'Country', value: 'South Sudan' },
      { label: 'Year', value: '2023' },
      { label: 'Focus', value: 'Digital safety' },
    ],
    image: '/images/photos/tech-device.jpg',
    imageAlt: 'Digital device interface representing online child safety research',
    featured: true,
  },
];

export interface TeamMember {
  name: string;
  role: string;
  qualification: string;
  photo: string;
  focus: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Prudencial Mochama',
    role: 'Quality Control',
    qualification: 'Bachelor of Business Information Technology',
    photo: '/images/team/prudencial-mochama.jpg',
    focus:
      'Oversees real-time data verification, audio validation reviews, and field compliance protocols across quantitative and qualitative studies.',
  },
  {
    name: 'Solomon Onyatta',
    role: 'Project Manager',
    qualification: 'BSc in Leadership and Management',
    photo: '/images/team/solomon-onyatta.jpg',
    focus:
      'Directs multi-phase assignment planning, client coordination, milestone tracking, and cross-functional team execution.',
  },
  {
    name: 'Erick Momanyi',
    role: 'Data Analyst & Scripter',
    qualification: "Bachelor's in Applied Statistics",
    photo: '/images/team/erick-momanyi.jpg',
    focus:
      'Leads digital questionnaire programming across CAPI platforms, dataset cleaning, logic validation, and statistical processing.',
  },
  {
    name: 'Philip Yauma',
    role: 'Monitoring and Evaluation Expert',
    qualification: "Master's in Monitoring and Evaluation",
    photo: '/images/team/philip-yauma.jpg',
    focus:
      'Designs results frameworks, baseline and endline evaluation methodologies, indicators, and partner M&E capacity-building programs.',
  },
  {
    name: 'Hamida Omar',
    role: 'Field Manager',
    qualification: 'BSc in Mathematics and Computer Science – Statistics',
    photo: '/images/team/hamida-omar.jpg',
    focus:
      'Coordinates enumerator recruitment, training, field routing, and cross-border quality assurance across Kenya and regional assignments.',
  },
  {
    name: 'Brian Kiprop',
    role: 'Data Scientist',
    qualification: 'Master of Arts in Project Planning and Management',
    photo: '/images/team/brian-kiprop.jpg',
    focus:
      'Synthesizes multi-source datasets into analytical models, visual dashboards, and decision-oriented research reports.',
  },
];

export const FIELD_ROLES = [
  'Enumerators',
  'Note takers',
  'Moderators',
  'Quality control officers',
  'Recruiters',
  'Transcribers',
  'Supervisors',
];

export interface CountryReach {
  name: string;
  isoNumeric: string;
  region: 'East Africa' | 'Horn of Africa' | 'West Africa' | 'Southern Africa';
  status: 'hq' | 'documented';
  note: string;
}

/**
 * ISO 3166-1 numeric codes matching Natural Earth world-atlas/countries-110m.json
 * Only countries explicitly named in the WCR Corporate Profile 2026 are tagged as HQ or documented.
 */
export const REACH_COUNTRIES: CountryReach[] = [
  {
    name: 'Kenya',
    isoNumeric: '404',
    region: 'East Africa',
    status: 'hq',
    note: 'Headquarters in Nairobi. Nationwide field capacity across all 47 counties, 500+ trained field personnel, 350+ mobile devices, and 50 call centre agents.',
  },
  {
    name: 'Uganda',
    isoNumeric: '800',
    region: 'East Africa',
    status: 'documented',
    note: 'Documented research experience including the IFC Angelis-Farmers Baseline Survey (2022) with UBOS authorization.',
  },
  {
    name: 'Tanzania',
    isoNumeric: '834',
    region: 'East Africa',
    status: 'documented',
    note: 'Named country in WCR regional research footprint with vetted local execution capability.',
  },
  {
    name: 'Rwanda',
    isoNumeric: '646',
    region: 'East Africa',
    status: 'documented',
    note: 'Named country in WCR regional research footprint supporting multi-market East African studies.',
  },
  {
    name: 'Burundi',
    isoNumeric: '108',
    region: 'East Africa',
    status: 'documented',
    note: 'Named country in WCR regional research footprint across Great Lakes research corridors.',
  },
  {
    name: 'Ethiopia',
    isoNumeric: '231',
    region: 'Horn of Africa',
    status: 'documented',
    note: 'Named country in WCR East & Horn of Africa research footprint with partner-supported field operations.',
  },
  {
    name: 'South Sudan',
    isoNumeric: '728',
    region: 'East Africa',
    status: 'documented',
    note: 'Documented research experience including the MTN Online Child Safety study (2023) with ministry and school approvals.',
  },
  {
    name: 'Somalia',
    isoNumeric: '706',
    region: 'Horn of Africa',
    status: 'documented',
    note: 'Named country in WCR regional research footprint across the Horn of Africa.',
  },
  {
    name: 'Nigeria',
    isoNumeric: '566',
    region: 'West Africa',
    status: 'documented',
    note: 'Named country in WCR West Africa research footprint supported through vetted partner networks.',
  },
  {
    name: 'Ghana',
    isoNumeric: '288',
    region: 'West Africa',
    status: 'documented',
    note: 'Named country in WCR West Africa research footprint supported through local research partnerships.',
  },
  {
    name: 'Malawi',
    isoNumeric: '454',
    region: 'Southern Africa',
    status: 'documented',
    note: 'Named country in WCR Southern Africa research footprint supporting development and social studies.',
  },
  {
    name: 'Zambia',
    isoNumeric: '894',
    region: 'Southern Africa',
    status: 'documented',
    note: 'Named country in WCR Southern Africa research footprint supporting regional surveys.',
  },
];

export const COMPLIANCE_ITEMS = [
  {
    group: 'Legal Registration & Authorization',
    items: [
      {
        title: 'Registrar of Companies, Kenya',
        detail: 'Registered entity (No. PVT-AAAFXX2)',
      },
      {
        title: 'NACOSTI Authorization',
        detail:
          'Authorized by the National Commission for Science, Technology and Innovation to conduct research',
      },
      {
        title: 'Office of the Data Protection Commissioner (ODPC)',
        detail: 'Registered under Kenya’s data protection regulatory framework',
      },
    ],
  },
  {
    group: 'Professional Affiliations',
    items: [
      {
        title: 'Marketing & Social Research Association (MSRA)',
        detail: 'Institutional member adhering to professional market and social research standards in Kenya',
      },
    ],
  },
  {
    group: 'Standards Referenced in Practice',
    items: [
      {
        title: 'GDPR',
        detail: 'Adherence statement referenced for personal data privacy and safeguarding protocols',
      },
      {
        title: 'ESOMAR',
        detail: 'Alignment with international ethical guidelines for market, opinion, and social research',
      },
      {
        title: 'ISO Standards',
        detail: 'Referenced in WCR’s corporate quality management statement',
      },
    ],
  },
];

export const INTEREST_AREAS = [
  'Large-scale Survey Design & Implementation',
  'Monitoring, Evaluation, Research & Learning (MERL)',
  'Experimental & Quasi-experimental Studies',
  'Mixed-methods Research (Qualitative & Quantitative)',
  'Data Analytics, Dashboards & Visualization',
  'CATI, CAPI & Online Surveys',
  'Research Capacity Building & Training',
  'Multi-country Africa Research Partnership',
];
