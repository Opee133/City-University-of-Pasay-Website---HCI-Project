// One source for every fact the site shows. Facts come only from the current CUP Google Site
// (harvested 2026-12-06, see .bunshin/harvest/). Nothing the current site does not publish is shown:
// a `null` field is simply not rendered.

export const site = {
  name: 'City University of Pasay',
  shortName: 'CUP',
  formerName: 'Pamantasan ng Lungsod ng Pasay',
  formerShort: 'PLP',
  motto: 'Pandayan ng Karunungan',
  founded: '1994-05-26',
  foundedText: 'May 26, 1994',
  purpose: 'Quality education at minimal cost to the less privileged but deserving students of the city.',
} as const;

export const contact = {
  address: {
    street: 'Pasadeña St., F.B. Harrison',
    city: 'Pasay City',
    postal: '1300',
    country: 'Philippines',
  },
  phones: [
    { label: '8551-1342', tel: '+63285511342' },
    { label: '8846-7554', tel: '+63288467554' },
  ],
  emails: {
    inquiry: 'cupinquiry@cup.edu.ph',
    registrar: 'registrar@cup.edu.ph',
    guidance: 'guidance@cup.edu.ph',
    osa: 'osa@cup.edu.ph',
  },
  facebook: 'https://www.facebook.com/City-University-of-Pasay-Pamantasan-Ng-Lungsod-Ng-Pasay-109703424109308',
  cscFacebook: 'https://www.facebook.com/cupcentralstudentcouncil',
  mapsQuery: 'https://www.google.com/maps/search/?api=1&query=City+University+of+Pasay+Pasade%C3%B1a+St+F.B.+Harrison+Pasay+City',
} as const;

export type NavItem = { href: string; label: string };
export const nav: NavItem[] = [
  { href: '/academics/', label: 'Academics' },
  { href: '/admissions/', label: 'Admissions' },
  { href: '/student-services/', label: 'Student services' },
  { href: '/student-life/', label: 'Student life' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const admissionForms = [
  {
    id: 'college',
    title: 'College Admission Test',
    year: '2025–2026',
    url: null as string | null,
    qr: '/img/qr-college.webp',
  },
  {
    id: 'graduate',
    title: 'Graduate Studies Admission Test',
    year: '2025–2026',
    url: null as string | null,
    qr: '/img/qr-graduate.webp',
  },
];

export type Program = { name: string; abbr?: string; majors?: string[]; note?: string };
export type College = {
  slug: string;
  name: string;
  board: string; // the destination word on the board
  abbr: string;
  crest: string;
  summary: string;
  programs: Program[];
  nameNote?: string;
};

export const colleges: College[] = [
  {
    slug: 'nursing-midwifery',
    name: 'College of Nursing and Midwifery',
    board: 'Nursing & Midwifery',
    abbr: 'CONM',
    crest: '/img/crest-nursing.webp',
    summary: 'BS Nursing',
    programs: [{ name: 'Bachelor of Science in Nursing', abbr: 'BSN' }],
  },
  {
    slug: 'education',
    name: 'College of Education',
    board: 'Education',
    abbr: 'COEd',
    crest: '/img/crest-education.webp',
    summary: 'BEEd · BSEd, 5 majors',
    programs: [
      { name: 'Bachelor in Elementary Education', abbr: 'BEEd' },
      {
        name: 'Bachelor of Secondary Education',
        abbr: 'BSEd',
        majors: ['Mathematics', 'English', 'General Science', 'Social Studies', 'Filipino'],
      },
    ],
  },
  {
    slug: 'business-management',
    name: 'College of Business and Management',
    board: 'Business & Management',
    abbr: 'CoBM',
    crest: '/img/crest-business.webp',
    summary: 'BSBA, 4 majors',
    programs: [
      {
        name: 'Bachelor of Science in Business Administration',
        abbr: 'BSBA',
        majors: ['Financial Management', 'Human Resource Management', 'Operations Management', 'Marketing Management'],
      },
    ],
    nameNote: 'Also called College of Business Administration on the seal and older pages.',
  },
  {
    slug: 'office-admin-computer-studies',
    name: 'College of Office Administration and Computer Studies',
    board: 'Office Admin & Computer Studies',
    abbr: 'COACS',
    crest: '/img/crest-coacs.webp',
    summary: 'BSOA · Computer Technology',
    programs: [
      { name: 'Bachelor of Science in Office Administration', abbr: 'BSOA' },
      { name: 'Associate in Computer Technology', note: '2 years' },
    ],
    nameNote: 'Also called College of Office Administration and Computer Technology.',
  },
  {
    slug: 'arts-sciences',
    name: 'College of Arts and Sciences',
    board: 'Arts & Sciences',
    abbr: 'CAS',
    crest: '/img/crest-cas.webp',
    summary: 'AB Political Science',
    programs: [{ name: 'Bachelor of Arts in Political Science', abbr: 'AB PolSci' }],
  },
  {
    slug: 'law',
    name: 'School of Law',
    board: 'School of Law',
    abbr: 'Law',
    crest: '/img/crest-law.webp',
    summary: "JD · Master's in Legal Studies",
    programs: [
      { name: 'Juris Doctor', abbr: 'JD' },
      { name: "Master's in Legal Studies", abbr: 'MLS', note: 'also known as Master of Studies in Law (MSL) or Juris Master' },
    ],
  },
  {
    slug: 'graduate-school',
    name: 'Graduate School',
    board: 'Graduate School',
    abbr: 'GS',
    crest: '/img/crest-graduate.webp',
    summary: 'MAEd · MPA · Teaching Certificate',
    programs: [
      { name: 'Teaching Certificate Program', note: '18 units of Professional Education' },
      { name: "Master's in Public Administration", abbr: 'MPA', note: 'with thesis' },
      { name: 'Master of Arts in Education, major in Educational Management', abbr: 'MAEd', note: 'with thesis' },
    ],
  },
];

export const tesda: Program[] = [
  { name: 'Bookkeeping', note: 'NC III' },
  { name: 'Events Management', note: 'NC III' },
];

export type Person = { name: string; role?: string };
export type Office = {
  slug: string;
  /** Short name, as the current site's navigation names the office. */
  short: string;
  name: string;
  head: string | null;
  role: string | null;
  email: string | null;
  /** Heading for the staff list when the source gives one (e.g. "Evaluators"). */
  staffLabel?: string;
  staff: Person[];
};

export const offices: Office[] = [
  {
    slug: 'osa',
    short: 'Office of Student Affairs',
    name: 'Office of Student Affairs, Admissions and Scholarships',
    head: 'Mr. Kenneth Nyl Oresco, LPT, RPm, RGC, CMHFR',
    role: 'Dean',
    email: contact.emails.osa,
    staff: [
      { name: 'Ms. Shaina Bernal, LPT', role: 'OSA Associate/Secretary' },
      { name: 'Mr. Kem Oray, MPA, LPT' },
      { name: 'Ms. Maribel Fegarido' },
      { name: 'Ms. Alexis Bumanglag' },
    ],
  },
  {
    slug: 'registrar',
    short: "Registrar's Office",
    name: "Registrar's Office",
    head: 'Mr. Mario Castelo, LPT',
    role: 'University Registrar',
    email: contact.emails.registrar,
    staffLabel: 'Evaluators',
    staff: [
      'Ms. Maylaine C. Montilla, MPA', 'Ms. Catherine Sumalde', 'Ms. Evangeline Sunga', 'Ms. Eloisa Comia',
      'Ms. Armie Obillo', 'Ms. Charise Hamon', 'Mr. Richard Cabrera', 'Mr. Dominique Jay Moises',
      'Mr. Rizalde Lopez, MPA', 'Ms. Maria Pamela Angeles', 'Mr. Jesus Bayobo',
    ].map((name) => ({ name })),
  },
  {
    slug: 'guidance',
    short: 'Guidance and Counseling',
    name: 'Guidance and Counseling Services',
    head: 'Prof. Kenneth Nyl Oresco, LPT, RPm, RGC, CMHFR',
    role: 'Director',
    email: contact.emails.guidance,
    staff: [
      { name: 'Ms. Shaina Bernal, LPT', role: 'Guidance Associate/Secretary' },
      { name: 'Mr. Kem Oray, MPA, LPT' },
      { name: 'Ms. Maribel Fegarido' },
      { name: 'Ms. Alexis Bumanglag' },
    ],
  },
  {
    slug: 'library',
    short: 'University Library',
    name: 'University Library',
    head: 'Ms. Ana Mariano, RL',
    role: 'University Librarian',
    email: null,
    staff: [],
  },
  {
    slug: 'clinic',
    short: 'University Health Clinic',
    name: 'University Health Clinic',
    head: 'Ms. Brenda Lyn Naris, RN',
    role: 'Clinic Nurse',
    email: null,
    staffLabel: 'Staff',
    staff: [{ name: 'Ms. Charito Codillo' }],
  },
];

export const identity = {
  president: 'Dr. Rosanie F. Estuche',
  founder: 'Mayor Pablo P. Cuneta',
  firstYear: { students: 384, faculty: 11 },
  vision:
    'CUP envisions itself as a competency based, technologically equipped, value-driven, and eco-friendly higher education institution.',
  mission: [
    'Align the curriculum responding to the needs of the industry, community, and research.',
    'Keep up with current innovations and trends in technology.',
    'Engage the CUPians in humanitarian services and volunteerism.',
    'Foster a healthy learning environment.',
  ],
  values: ['Commitment to Excellence', 'Unity in Diversity', 'Professionalism and Integrity'],
  partners: ['UniFAST', 'CHED', 'TESDA', 'ALCUCOA'],
  alumni: { name: 'CUP-PLP Alumni Association', head: 'Dr. Lovelyn C. Fernando' },
} as const;
