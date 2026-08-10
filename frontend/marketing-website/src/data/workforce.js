/**
 * Global Workforce Solutions — Neptune Quest Limited
 * Ethical recruitment connecting Kenya’s talent with European & international employers.
 * Sources: company profile + active corridors (Cyprus placements, RCL onboarding).
 */

const img = (id, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const workforcePositioning = {
  company: 'Neptune Quest Limited',
  division: 'Global Workforce Solutions',
  headline: 'Unlocking Kenya’s World-Class Talent for Global Employers',
  subhead: 'Strategic Recruitment Partner for Europe and International Markets',
  tagline: 'Building Partnerships. Delivering Talent. Creating Opportunity.',
  closing: 'Connecting Global Opportunities with Kenyan Talent',
  statement:
    'A Kenyan recruitment and workforce solutions company dedicated to connecting qualified African professionals with reputable employers across Europe and other international markets.',
  approach: [
    'Ethical recruitment',
    'Rigorous candidate screening',
    'Skills verification',
    'Compliance with international recruitment standards',
    'Long-term workforce partnerships',
  ],
  belief: 'Successful recruitment is built on quality, transparency and trust.',
};

export const workforcePartnerships = [
  {
    id: 'royal-caribbean',
    name: 'Royal Caribbean Group',
    status: 'Supplier onboarding in progress',
    summary:
      'Neptune Quest is completing supplier onboarding with Royal Caribbean Group to support ethical cruise workforce recruitment from Kenya.',
    image: img('1548574505-5e239809ee19'),
  },
  {
    id: 'cyprus-employers',
    name: 'Cyprus employers',
    status: 'Active placement corridor',
    summary:
      'We have successfully recruited skilled Kenyan professionals for companies in Cyprus across hospitality, service and technical roles.',
    image: img('1555881403-16967dbac5f1'),
  },
];

/** Extensible profession catalogue — add roles without rewriting UI */
export const jobCategories = [
  { id: 'nurses', name: 'Nurses', industry: 'healthcare' },
  { id: 'caregivers', name: 'Caregivers', industry: 'healthcare' },
  { id: 'healthcare-assistants', name: 'Healthcare Assistants', industry: 'healthcare' },
  { id: 'chefs', name: 'Chefs', industry: 'hospitality' },
  { id: 'hotel-staff', name: 'Hotel Staff', industry: 'hospitality' },
  { id: 'housekeeping', name: 'Housekeeping', industry: 'hospitality' },
  { id: 'food-beverage', name: 'Food & Beverage Staff', industry: 'hospitality' },
  { id: 'electricians', name: 'Electricians', industry: 'construction' },
  { id: 'plumbers', name: 'Plumbers', industry: 'construction' },
  { id: 'welders', name: 'Welders', industry: 'construction' },
  { id: 'masons', name: 'Masons', industry: 'construction' },
  { id: 'carpenters', name: 'Carpenters', industry: 'construction' },
  { id: 'steel-fixers', name: 'Steel Fixers', industry: 'construction' },
  { id: 'engineers', name: 'Engineers', industry: 'engineering' },
  { id: 'engineering-technicians', name: 'Engineering Technicians', industry: 'engineering' },
  { id: 'machine-operators', name: 'Machine Operators', industry: 'manufacturing' },
  { id: 'technicians', name: 'Technicians', industry: 'manufacturing' },
  { id: 'production-workers', name: 'Production Workers', industry: 'manufacturing' },
  { id: 'agriculture-workers', name: 'Agriculture Workers', industry: 'agriculture' },
  { id: 'farm-technicians', name: 'Farm Technicians', industry: 'agriculture' },
  { id: 'drivers', name: 'Drivers', industry: 'logistics' },
  { id: 'warehouse', name: 'Warehouse Personnel', industry: 'logistics' },
  { id: 'supply-chain', name: 'Supply Chain Staff', industry: 'logistics' },
  { id: 'ict-professionals', name: 'ICT Professionals', industry: 'ict' },
  { id: 'software-support', name: 'Software & IT Support', industry: 'ict' },
  { id: 'finance-staff', name: 'Finance Professionals', industry: 'finance' },
  { id: 'accounting', name: 'Accounting Staff', industry: 'finance' },
  { id: 'customer-service', name: 'Customer Service Representatives', industry: 'customer-service' },
  { id: 'skilled-trades', name: 'Skilled Tradespeople', industry: 'skilled-trades' },
  { id: 'admin-staff', name: 'Administrative Staff', industry: 'professional-services' },
  { id: 'professional-support', name: 'Professional Support Staff', industry: 'professional-services' },
];

export const workforceIndustries = [
  {
    id: 'healthcare',
    slug: 'healthcare',
    name: 'Healthcare',
    videoKey: 'corporate',
    image: img('1576091160399-112ba8d25d1d'),
    overview:
      'Kenya produces nurses, caregivers and healthcare assistants ready for international standards of care, communication and patient dignity.',
    talent:
      'University and accredited college graduates with clinical exposure, English fluency and a strong service ethic suited to European care environments.',
    roles: ['Nurses', 'Caregivers', 'Healthcare Assistants'],
    processNote: 'Credential review, skills orientation and interview coordination precede any mobility planning.',
  },
  {
    id: 'hospitality',
    slug: 'hospitality',
    name: 'Hospitality',
    videoKey: 'luxury',
    image: img('1566073771259-6a8506099945'),
    overview:
      'From chefs to front-of-house teams, Kenyan hospitality talent brings warmth, professionalism and customer-focused culture to hotels, resorts and cruise programmes.',
    talent:
      'TVET and hospitality-school graduates plus experienced hotel staff accustomed to multicultural guests and high service standards.',
    roles: ['Chefs', 'Hotel Staff', 'Housekeeping', 'Food & Beverage Staff'],
    processNote: 'Practical skills checks and employer interviews ensure kitchen and service teams meet brand standards.',
  },
  {
    id: 'construction',
    slug: 'construction',
    name: 'Construction',
    videoKey: 'city',
    image: img('1504307651254-35680f356dfd'),
    overview:
      'Skilled tradespeople for site and infrastructure projects — electricians, plumbers, welders, masons, carpenters and steel fixers.',
    talent:
      'TVET-trained technicians with hands-on experience and a strong safety and reliability mindset.',
    roles: ['Electricians', 'Plumbers', 'Welders', 'Masons', 'Carpenters', 'Steel Fixers'],
    processNote: 'Trade verification and skills assessment before employer panels.',
  },
  {
    id: 'engineering',
    slug: 'engineering',
    name: 'Engineering',
    videoKey: 'corporate',
    image: img('1581092918056-0c4c3ae6e08c'),
    overview:
      'Engineering graduates and technicians supporting industrial, infrastructure and technical operations abroad.',
    talent:
      'University and polytechnic pipelines with English technical communication and adaptable problem-solving.',
    roles: ['Engineers', 'Engineering Technicians'],
    processNote: 'Qualification mapping and technical interview coordination with hiring managers.',
  },
  {
    id: 'manufacturing',
    slug: 'manufacturing',
    name: 'Manufacturing',
    videoKey: 'corporate',
    image: img('1581092160562-40aa08e78837'),
    overview:
      'Production-ready operators, technicians and factory teams for European manufacturing floors.',
    talent:
      'Workers accustomed to shifts, quality targets and continuous improvement cultures.',
    roles: ['Machine Operators', 'Technicians', 'Production Workers'],
    processNote: 'Role briefings and readiness screening aligned to plant requirements.',
  },
  {
    id: 'agriculture',
    slug: 'agriculture',
    name: 'Agriculture',
    videoKey: 'savannah',
    image: img('1500382017468-9049fed747ef'),
    overview:
      'Agricultural and agribusiness talent for farms, processing and rural enterprise operations.',
    talent:
      'Practical farm and agri-tech experience supported by Kenya’s strong agricultural education base.',
    roles: ['Agriculture Workers', 'Farm Technicians'],
    processNote: 'Seasonal and permanent workforce planning with clear role profiles.',
  },
  {
    id: 'logistics',
    slug: 'logistics',
    name: 'Logistics',
    videoKey: 'transfer',
    image: img('1586528116311-ad8dd3c8310d'),
    overview:
      'Drivers, warehouse teams and supply-chain staff who keep goods and operations moving.',
    talent:
      'Reliable, process-oriented professionals with growing exposure to modern warehouse and fleet standards.',
    roles: ['Drivers', 'Warehouse Personnel', 'Supply Chain Staff'],
    processNote: 'Licence and experience verification before employer interviews.',
  },
  {
    id: 'ict',
    slug: 'ict',
    name: 'ICT',
    videoKey: 'city',
    image: img('1516321318423-f06f85e504b3'),
    overview:
      'ICT professionals and support talent for digital workplaces across Europe and international markets.',
    talent:
      'Kenya’s tech ecosystem produces graduates and practitioners with English fluency and rapid learning capacity.',
    roles: ['ICT Professionals', 'Software & IT Support'],
    processNote: 'Skills screening and technical interviews coordinated with your IT leads.',
  },
  {
    id: 'finance',
    slug: 'finance',
    name: 'Finance',
    videoKey: 'corporate',
    image: img('1554224155-6726b3ff858f'),
    overview:
      'Finance and accounting professionals for back-office and commercial support roles.',
    talent:
      'Graduates from recognised institutions with strong literacy, numeracy and professional communication.',
    roles: ['Finance Professionals', 'Accounting Staff'],
    processNote: 'Credential review and competency-focused interview support.',
  },
  {
    id: 'customer-service',
    slug: 'customer-service',
    name: 'Customer Service',
    videoKey: 'corporate',
    image: img('1556745753-b2907951f5f7'),
    overview:
      'Frontline representatives known for warmth, clarity and customer-focused culture.',
    talent:
      'English-speaking professionals ready for contact centres, guest relations and client support.',
    roles: ['Customer Service Representatives'],
    processNote: 'Communication assessments and soft-skills screening before shortlisting.',
  },
  {
    id: 'skilled-trades',
    slug: 'skilled-trades',
    name: 'Skilled Trades',
    videoKey: 'city',
    image: img('1565043666747-69f6646db940'),
    overview:
      'Cross-cutting tradespeople for maintenance, facilities and technical workshop environments.',
    talent:
      'TVET-backed artisans with practical craftsmanship and a disciplined work ethic.',
    roles: ['Skilled Tradespeople', 'Electricians', 'Plumbers', 'Welders', 'Carpenters'],
    processNote: 'Trade tests and portfolio review where employers require them.',
  },
  {
    id: 'professional-services',
    slug: 'professional-services',
    name: 'Professional Services',
    videoKey: 'corporate',
    image: img('1497366216548-37526070297c'),
    overview:
      'Administrative and professional support staff who keep offices and operations organised.',
    talent:
      'Reliable administrators and support professionals with high literacy and multicultural adaptability.',
    roles: ['Administrative Staff', 'Professional Support Staff', 'Customer Service Representatives'],
    processNote: 'Profile matching and interview coordination for office-ready talent.',
  },
];

export const whyKenya = [
  {
    title: 'Highly educated workforce',
    text: 'University graduates and professionally certified talent ready for international standards.',
  },
  {
    title: 'English-speaking professionals',
    text: 'English is an official language — a decisive advantage for European workplaces.',
  },
  {
    title: 'Strong TVET institutions',
    text: 'Technical and Vocational Education and Training pipelines produce skilled technicians at scale.',
  },
  {
    title: 'Young, productive labour force',
    text: 'A large youth population entering the market creates sustainable long-term talent supply.',
  },
  {
    title: 'Adaptability & work ethic',
    text: 'Kenyan professionals are known for multicultural adaptability, reliability and customer service culture.',
  },
  {
    title: 'Stable education systems',
    text: 'Recognised universities and accredited technical institutions underpin professional qualifications.',
  },
];

export const youngWorkforce = [
  'Large youth population entering the labour market each year',
  'Strong pipeline of university graduates',
  'TVET institutions producing skilled technicians',
  'Growing professional workforce across multiple sectors',
];

export const languageAdvantage = {
  primary: [
    { name: 'English', note: 'Official language' },
    { name: 'Kiswahili', note: 'National language' },
  ],
  additional: ['French', 'German', 'Arabic', 'Italian', 'Spanish'],
  summary:
    'Growing numbers of professionals build European language skills through universities, institutes and cultural centres — helping candidates integrate into diverse workplaces.',
};

export const whyEuropeChoosesKenya = [
  { title: 'Professionalism', text: 'Candidates present with discipline, courtesy and workplace readiness.' },
  { title: 'Adaptability', text: 'Quick adjustment to new cultures, systems and team environments.' },
  { title: 'Strong communication', text: 'Clear English communication with rising multilingual capability.' },
  { title: 'High literacy', text: 'Strong reading, writing and documentation habits from Kenya’s education base.' },
  { title: 'Customer-focused mindset', text: 'Service culture that transfers to hospitality, care and frontline roles.' },
  { title: 'Quick learning', text: 'Fast uptake of tools, procedures and employer standards.' },
  { title: 'Reliability', text: 'Dependable attendance and commitment once placed.' },
  { title: 'Long-term stability', text: 'Motivation for durable employment that supports lower turnover.' },
];

export const partnerBenefits = [
  'Ethical recruitment',
  'Comprehensive candidate screening',
  'Skills verification',
  'Interview coordination',
  'Documentation support',
  'Candidate preparation',
  'Ongoing employer support',
];

export const longTermPartnership = [
  'Ethical recruitment practices',
  'Consistent talent pipelines',
  'Responsive communication',
  'Compliance with applicable labour laws',
  'Long-term client support',
];

export const strategicPartnerTypes = [
  'International Employers',
  'Recruitment Agencies',
  'Cruise Companies',
  'Healthcare Institutions',
  'Hospitality Groups',
  'Construction Firms',
  'Manufacturers',
  'Logistics Companies',
  'Corporate Clients',
];

export const workforceServices = [
  {
    id: 'ethical-recruitment',
    slug: 'ethical-recruitment',
    name: 'Ethical Recruitment',
    category: 'Recruitment',
    videoKey: 'corporate',
    image: img('1521737711867-e3b97375f902'),
    summary: 'Compliant sourcing of verified Kenyan talent for reputable international employers.',
    description:
      'We run structured, transparent recruitment programmes — role briefing, candidate sourcing, screening and shortlisting — so employers receive presentation-ready talent without exploitative practices.',
    includes: ['Role briefing', 'Targeted sourcing', 'Background screening', 'Shortlist presentation'],
  },
  {
    id: 'candidate-sourcing',
    slug: 'candidate-sourcing-screening',
    name: 'Candidate Sourcing & Screening',
    category: 'Recruitment',
    videoKey: 'corporate',
    image: img('1551836022-d5d88e9218df'),
    summary: 'Quality pipelines built around skills, experience and cultural readiness.',
    description:
      'From nurses and hospitality teams to trades and ICT professionals, we source candidates who match employer criteria and verify credentials before interviews begin.',
    includes: ['Skills matching', 'Document checks', 'Reference orientation', 'Employer-ready profiles'],
  },
  {
    id: 'skills-verification',
    slug: 'skills-verification',
    name: 'Skills Verification',
    category: 'Recruitment',
    videoKey: 'terminal',
    image: img('1454165804606-c3d57bc86b40'),
    summary: 'Practical assessment and credential review before candidates reach your panel.',
    description:
      'We coordinate skills checks, qualification reviews and role-readiness assessments so employers interview candidates who meet the brief.',
    includes: ['Credential review', 'Role-readiness checks', 'Assessment coordination', 'Transparent reporting'],
  },
  {
    id: 'interview-coordination',
    slug: 'interview-coordination',
    name: 'Interview Coordination',
    category: 'Recruitment',
    videoKey: 'corporate',
    image: img('1600880292203-757bb62b4baf'),
    summary: 'Organised remote and in-person interview logistics for employers and candidates.',
    description:
      'Scheduling, briefing packs and follow-up notes keep selection moving — whether your hiring team is in Cyprus, Europe or onboard a cruise programme.',
    includes: ['Interview scheduling', 'Candidate briefing', 'Panel support', 'Outcome tracking'],
  },
  {
    id: 'candidate-preparation',
    slug: 'candidate-preparation',
    name: 'Candidate Preparation',
    category: 'Candidates',
    videoKey: 'terminal',
    image: img('1523050854058-8df90110c9f1'),
    summary: 'CV guidance, interview coaching and pre-departure orientation for selected talent.',
    description:
      'Selected candidates receive professional preparation — documentation checklists, interview readiness and cultural orientation. Opportunities always depend on employer requirements; we do not promise employment.',
    includes: ['CV guidance', 'Interview prep', 'Document checklists', 'Pre-departure orientation'],
  },
  {
    id: 'workforce-mobility',
    slug: 'workforce-mobility',
    name: 'Workforce Mobility',
    category: 'Mobility',
    videoKey: 'aviation',
    image: img('1436491865332-7a61a109cc05'),
    summary: 'Flights, transfers and relocation support once placement is confirmed.',
    description:
      'After a successful hire, Neptune Quest coordinates travel and arrival logistics — the same premium corridors that power our flights and Scam-Shield arrival services.',
    includes: ['Flight coordination', 'Airport transfers', 'Temporary stays', 'Arrival support'],
  },
  {
    id: 'documentation-support',
    slug: 'documentation-support',
    name: 'Documentation Support',
    category: 'Compliance',
    videoKey: 'terminal',
    image: img('1450101499163-c8848c66ca85'),
    summary: 'Guided paperwork pathways for employers and candidates — not legal advice.',
    description:
      'We help organise employment packs, travel documents and checklists. Immigration filings remain with licensed advisors where required; we do not guarantee visa outcomes.',
    includes: ['Document checklists', 'Employer pack support', 'Travel timing notes', 'Advisor referrals'],
  },
  {
    id: 'post-placement-support',
    slug: 'post-placement-support',
    name: 'Post-placement Support',
    category: 'Partnership',
    videoKey: 'city',
    image: img('1497366216548-37526070297c'),
    summary: 'Follow-up with employers and candidates after deployment.',
    description:
      'Long-term partnerships matter. We stay available for feedback, replacement planning where contracted, and mobility adjustments after arrival.',
    includes: ['Check-in cadence', 'Employer feedback loop', 'Candidate support channel', 'Continuous improvement'],
  },
  {
    id: 'international-flights',
    slug: 'international-flight-arrangements',
    name: 'International Flight Arrangements',
    category: 'Mobility',
    videoKey: 'aviation',
    image: img('1529070538774-1843cb3265df'),
    summary: 'Coordinated long-haul and regional flights from Nairobi and partner hubs.',
    description:
      'We source and quote flights aligned to contract start dates, visa appointment windows and preferred cabin class — with clear fare notes and change-policy guidance.',
    includes: ['Multi-carrier options', 'Cabin-class guidance', 'Flexible date windows', 'Group & solo bookings'],
  },
  {
    id: 'airport-transfers',
    slug: 'airport-transfers',
    name: 'Airport Transfers',
    category: 'Mobility',
    videoKey: 'transfer',
    image: img('1549317661-b5a3d1ef7ab1'),
    summary: 'Verified meet-and-greet and fixed-price transfers on arrival.',
    description:
      'First landings matter. We arrange meet-and-greet and verified drivers to housing, hotels or employer addresses — with transparent pricing and Scam-Shield arrival principles.',
    includes: ['Meet & greet', 'Fixed pricing', 'Verified drivers', 'Housing / office drop-off'],
  },
  {
    id: 'temporary-accommodation',
    slug: 'temporary-accommodation',
    name: 'Temporary Accommodation',
    category: 'Mobility',
    videoKey: 'coastline',
    image: img('1566073771259-6a8506099945'),
    summary: 'Short-stay hotels and serviced options while candidates settle.',
    description:
      'Bridge the gap between arrival and permanent housing with curated temporary stays — airport-proximate hotels, serviced apartments and employer-preferred properties where available.',
    includes: ['Short-stay options', 'Airport-proximate hotels', 'Multi-night packages', 'Quote-led booking support'],
  },
  {
    id: 'corporate-mobility',
    slug: 'corporate-mobility-services',
    name: 'Corporate Mobility Services',
    category: 'Employers',
    videoKey: 'city',
    image: img('1480714378408-67cf0d13bc1b'),
    summary: 'End-to-end programmes for organisations hiring and relocating teams.',
    description:
      'From workforce planning and recruitment through to group flights and staggered arrivals — a single Neptune Quest contact for hiring organisations.',
    includes: ['Workforce planning', 'Group recruitment', 'Staggered arrivals', 'Dedicated account contact'],
  },
];

export const workforceCountries = [
  {
    id: 'cyprus',
    slug: 'cyprus',
    name: 'Cyprus',
    role: 'Active recruitment corridor',
    summary:
      'Proven placement market — Neptune Quest has recruited Kenyan professionals for Cyprus-based companies.',
    published: true,
    image: img('1555881403-16967dbac5f1'),
  },
  {
    id: 'kenya-outbound',
    slug: 'kenya',
    name: 'Kenya',
    role: 'Talent & departure hub',
    summary: 'Primary sourcing market and Nairobi JKIA gateway for outbound professional travel.',
    published: true,
    image: img('1489392191049-fc10c97e64b6'),
  },
  {
    id: 'germany',
    slug: 'germany',
    name: 'Germany',
    role: 'European destination corridor',
    summary: 'Frankfurt, Munich and Berlin gateways for professional assignments.',
    published: true,
    image: img('1467261609480-2d70c3b1d2a0'),
  },
  {
    id: 'greece',
    slug: 'greece',
    name: 'Greece',
    role: 'European destination corridor',
    summary: 'Hospitality and service pathways across mainland and island employers.',
    published: true,
    image: img('1533105079780-fdcd3d7e76e7'),
  },
  {
    id: 'poland',
    slug: 'poland',
    name: 'Poland',
    role: 'European destination corridor',
    summary: 'Manufacturing, logistics and skilled-trade opportunities across industrial hubs.',
    published: true,
    image: img('1523906834658-6e24ef2386f9'),
  },
  {
    id: 'croatia',
    slug: 'croatia',
    name: 'Croatia',
    role: 'European destination corridor',
    summary: 'Seasonal hospitality and Adriatic service roles with cruise-adjacent demand.',
    published: true,
    image: img('1555990793-da11153b2473'),
  },
  {
    id: 'romania',
    slug: 'romania',
    name: 'Romania',
    role: 'European destination corridor',
    summary: 'Industrial, logistics and customer-service placements with expanding demand.',
    published: true,
    image: img('1560969184-0ae3f77ea0c1'),
  },
  {
    id: 'hungary',
    slug: 'hungary',
    name: 'Hungary',
    role: 'European destination corridor',
    summary: 'Manufacturing and professional pathways centred on Budapest and regional cities.',
    published: true,
    image: img('1541343672885-9be78735c95a'),
  },
  {
    id: 'uk',
    slug: 'united-kingdom',
    name: 'United Kingdom',
    role: 'European destination corridor',
    summary: 'London and regional arrivals with family-friendly transfer options.',
    published: true,
    image: img('1513635269975-59663e0ac1ad'),
  },
  {
    id: 'cms-more',
    slug: 'more-corridors',
    name: 'Further European & international markets',
    role: 'Expansion-ready',
    summary:
      'Additional destinations and cruise programmes can be published as partnerships mature — including Royal Caribbean Group once onboarding completes.',
    published: true,
    image: img('1488086685191-dfb512047530'),
  },
];

export const workforceWhyChoose = [
  {
    title: 'Ethical recruitment partner',
    text: 'Transparent processes, skills verification and candidate dignity — built for long-term employer relationships.',
  },
  {
    title: 'Proven Cyprus placements',
    text: 'We have already recruited for Cyprus companies, giving employers a track record in a key European corridor.',
  },
  {
    title: 'Cruise workforce readiness',
    text: 'Actively onboarding with Royal Caribbean Group to expand ethical cruise recruitment from Kenya.',
  },
  {
    title: 'Recruitment + mobility in one house',
    text: 'From shortlisting to flights and Scam-Shield arrival — placement and travel stay coordinated under Neptune Quest.',
  },
];

export const workforceProcess = [
  {
    step: '01',
    title: 'Workforce planning',
    text: 'Clarify roles, volumes, timelines and compliance requirements with your hiring team.',
  },
  {
    step: '02',
    title: 'Candidate sourcing',
    text: 'Activate Kenya talent pipelines matched to industry, skills and language needs.',
  },
  {
    step: '03',
    title: 'Screening & verification',
    text: 'Document checks, skills review and readiness screening before anyone reaches interview.',
  },
  {
    step: '04',
    title: 'Skills assessment',
    text: 'Role-specific assessments so shortlists reflect real capability, not just CVs.',
  },
  {
    step: '05',
    title: 'Employer interviews',
    text: 'Coordinated panels — remote or in-person — with briefing packs for both sides.',
  },
  {
    step: '06',
    title: 'Documentation support',
    text: 'Employment and travel paperwork guidance; licensed advisors handle legal filings where required.',
  },
  {
    step: '07',
    title: 'Pre-departure preparation',
    text: 'Orientation, flight coordination and arrival planning for selected candidates.',
  },
  {
    step: '08',
    title: 'Post-placement follow-up',
    text: 'Check-ins with employers and candidates to protect quality and partnership longevity.',
  },
];

export const workforceFaqs = [
  {
    question: 'Is Neptune Quest a recruitment agency?',
    answer:
      'Yes. Neptune Quest Limited operates Global Workforce Solutions as an ethical recruitment and workforce mobility division connecting Kenyan professionals with reputable international employers.',
  },
  {
    question: 'Have you placed candidates before?',
    answer:
      'Yes. We have recruited Kenyan professionals for companies in Cyprus. We are also completing supplier onboarding with Royal Caribbean Group for cruise workforce programmes.',
  },
  {
    question: 'Do you guarantee a job to candidates?',
    answer:
      'No. Opportunities depend on employer requirements, selection outcomes and compliance. We prepare and present candidates; final hiring decisions always rest with the employer.',
  },
  {
    question: 'Which sectors do you recruit for?',
    answer:
      'Healthcare, hospitality, construction, engineering, manufacturing, agriculture, logistics, ICT, finance, customer service, skilled trades and professional services — with an extensible catalogue of roles.',
  },
  {
    question: 'Do you process visas?',
    answer:
      'We provide documentation guidance and timing support. We do not act as immigration counsel or guarantee visa outcomes. Licensed immigration advisors remain the correct channel for legal filings.',
  },
  {
    question: 'How do employers start?',
    answer:
      'Request an employer consultation with role profiles, destination country and headcount. Our team responds within 24–48 hours with a recruitment and mobility plan.',
  },
];

export const workforceTestimonials = [
  {
    id: 'wf-1',
    name: 'Hospitality hire',
    location: 'Nairobi → Cyprus',
    quote:
      'Neptune Quest walked me through screening, interviews and the flight to Cyprus. The employer already knew my profile — it felt professional from day one.',
    rating: 5,
  },
  {
    id: 'wf-2',
    name: 'Cyprus employer partner',
    location: 'Hospitality group, Cyprus',
    quote:
      'We needed reliable Kenyan hospitality talent. Shortlists were clear, interviews were organised, and arrival logistics did not become our problem.',
    rating: 5,
  },
  {
    id: 'wf-3',
    name: 'Operations lead',
    location: 'International employer enquiry',
    quote:
      'Knowing they are onboarding with Royal Caribbean Group while already placing into Cyprus gave us confidence in both recruitment discipline and mobility care.',
    rating: 5,
  },
];

export const employerServices = [
  { title: 'Workforce planning', text: 'Role definition, volumes and hiring calendars aligned to your operational peaks.' },
  { title: 'Candidate sourcing', text: 'Targeted Kenya pipelines across hospitality, healthcare, trades, ICT and more.' },
  { title: 'Screening & skills verification', text: 'Credential checks and readiness assessments before interview invitations.' },
  { title: 'Interview coordination', text: 'Scheduling, briefing packs and follow-up so selection stays organised.' },
  { title: 'Documentation & mobility', text: 'Paperwork guidance plus flights, transfers and temporary stays after hire.' },
  { title: 'Post-placement support', text: 'Feedback loops and ongoing partnership after candidates arrive on site.' },
];

export const candidateServices = [
  { title: 'International career opportunities', text: 'Access to employer-led openings — always subject to selection and requirements.' },
  { title: 'CV & interview preparation', text: 'Guidance so your profile and presence meet international hiring standards.' },
  { title: 'Documentation guidance', text: 'Checklists for certificates, references and travel paperwork.' },
  { title: 'Pre-departure orientation', text: 'Cultural and practical briefing before you fly.' },
  { title: 'Travel & arrival support', text: 'Flights, airport transfers and relocation guidance through Neptune Quest mobility.' },
];

export const workforceStats = [
  { label: 'Active corridor', value: 'Cyprus', note: 'Proven employer placements' },
  { label: 'Cruise partnership', value: 'RCL', note: 'Royal Caribbean Group — onboarding' },
  { label: 'Talent hub', value: 'Kenya', note: 'World-class professional sourcing' },
  { label: 'Response window', value: '24–48h', note: 'Employer & candidate enquiries' },
];

export function getWorkforceService(slug) {
  return workforceServices.find((s) => s.slug === slug || s.id === slug);
}

export function getWorkforceIndustry(slug) {
  return workforceIndustries.find((i) => i.slug === slug || i.id === slug);
}

export function getJobsByIndustry(industryId) {
  return jobCategories.filter((j) => j.industry === industryId);
}

export function getPublishedWorkforceCountries() {
  return workforceCountries.filter((c) => c.published !== false);
}
