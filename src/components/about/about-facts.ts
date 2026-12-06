// About-page facts that are not (yet) in src/data/site.ts. Each comes from the harvest text,
// quoted or paraphrased without additions. Director: move these into site.ts when convenient.

// source: .bunshin/harvest/text/about-us__history.txt
export const historyPeople = {
  workingGroup: 'Dr. Felimon S. Salas and his staff at the Guidance Research Center',
  recognition: 'Dr. Amor B. Penalosa and Dr. Estela L. Portugal',
  firstVenue: 'Pasay City West High School',
  supporter: 'The Division of City Schools, Pasay City',
  gradFaculty: 21,
} as const;

// source: .bunshin/harvest/text/about-us__cup-hymn.txt
// Quoted exactly as published, in stanzas as the line breaks suggest.
// OWNER: line 9 reads "mithii'ng" on the current site; confirm the spelling (likely "mithi'ng").
export const hymn: string[][] = [
  [
    'City University of Pasay',
    'Pandayan ng karunungan',
    'Tanglaw ka at gabay sa aming buhay',
    'Pag-asa ng kabataan',
  ],
  [
    'Kami ngayon ay narito at nagpupugay',
    'Nang buong kagalakan',
    'Ang iyong dangal ipagtanggol',
    'Kahit saan, kahit kailan',
    "Ang dakilang mithii'ng layunin",
    'Ay ating makakamtan',
  ],
  [
    'City University of Pasay',
    'Pandayan ng karunungan',
    'Buong giting ating ipagbunyi',
    'Isigaw: MABUHAY!',
    'Buong giliw ating ipagbunyi',
    'Isigaw: MABUHAY!',
  ],
];

export type Official = { name: string; role: string };

// source: .bunshin/harvest/text/about-us__management-committee.txt
export const managementCommittee: Official[] = [
  { name: 'Dr. Rosanie F. Estuche', role: 'University President' },
  { name: 'Martin Elwood Rivera, MAEd', role: 'Vice-President for Administration' },
  { name: 'Atty. Severo C. Madrona Jr.', role: 'Vice-President for Legal Affairs' },
  { name: 'Dr. Maribel Gabuat', role: 'Vice-President for Academic Affairs' },
  { name: 'Dr. Dennis Caballes', role: 'Assistant Vice-President for Academic Affairs' },
  { name: 'Engr. Rommel Hernandez', role: 'Vice-President for Planning and Finance' },
];

// source: .bunshin/harvest/text/about-us__academic-officials.txt
// OWNER: the current site names Atty. Severo C. Madrona Jr. dean of both Law and Business and
// Management; confirm.
export const deans: Official[] = [
  { name: 'Iris Castillon, RN, RM', role: 'College of Nursing and Midwifery' },
  { name: 'Dr. Melvin Crisostomo', role: 'College of Education' },
  { name: 'Atty. Severo C. Madrona Jr.', role: 'College of Business and Management' },
  { name: 'Dr. Maribel Gabuat', role: 'College of Office Administration and Computer Studies' },
  { name: 'Dr. Alan Balangon', role: 'College of Arts and Sciences' },
  { name: 'Atty. Severo C. Madrona Jr.', role: 'College of Law' },
  { name: 'Dr. Romulo Navarra', role: 'Graduate School' },
];

// source: .bunshin/harvest/text/about-us__academic-officials.txt (source order)
export const associateDeans: Official[] = [
  { name: 'Dr. Roberto Tampil', role: 'Graduate School' },
  { name: 'Dr. Rowena Remoroza', role: 'College of Education' },
  { name: 'Dr. Ledovino Macayan', role: 'College of Business and Management' },
  { name: 'Ellain Redo, LPT, MAEd', role: 'College of Office Administration and Computer Studies' },
  { name: 'Eroll Beja, LPT, MAEd', role: 'College of Arts and Sciences' },
];

// source: .bunshin/harvest/text/about-us__academic-officials.txt (source order)
export const departmentHeads: Official[] = [
  { name: 'Dr. Bernardo Rivas', role: 'Master of Arts in Educational Management' },
  { name: 'Dr. Ledovino Macayan', role: 'Master in Public Administration' },
  { name: 'Dr. Estrelita Putian', role: 'Secondary Education' },
  { name: 'Dr. Rolando Soriano', role: 'Elementary Education' },
  { name: 'Engr. Rommel Hernandez', role: 'Mathematics' },
  { name: 'Rosvibeth Ablon, MAEd', role: 'Science' },
  { name: 'Eroll Beja, LPT, MAEd', role: 'English' },
  { name: 'Eligia Lopena, LPT', role: 'Filipino' },
  { name: 'Jerry Villanueva', role: 'Physical Education and NSTP' },
  { name: 'Martin Elwood Rivera, MAEd', role: 'Social and Behavioral Sciences' },
  { name: 'Freddie Tomenio, CPA', role: 'Financial Management' },
  { name: 'Alex Balangon', role: 'Operations Management' },
  { name: 'Dr. Dominador Gamboa', role: 'Marketing Management' },
  { name: 'Dr. Roberto Tampil', role: 'Human Resource Management' },
  { name: 'Lourdes Redito', role: 'Office Administration' },
  { name: 'Cesar Carreon, MAEd', role: 'Computer Studies' },
  { name: 'Leonila P. Baquiano, RN', role: 'Academic-Nursing' },
  { name: 'Rebecca S. Torres, RN', role: 'Clinical-Nursing' },
  { name: 'Resem Peligro', role: 'Political Science' },
];

// source: .bunshin/harvest/text/about-us__directors-and-deans.txt (source order)
export const directors: Official[] = [
  { name: 'Kenneth Nyl Oresco, LPT, RPm, RGC', role: 'Director, Guidance and Counseling Services' },
  { name: 'Kenneth Nyl Oresco, LPT, RPm, RGC', role: 'Dean, Office of Student Affairs, Admissions, and Scholarships' },
  { name: 'Dr. Rowena Remoroza', role: 'Religious Guidance' },
  { name: 'Dr. Ma. Epifania Teresa Ty', role: 'Community Extension Services' },
  { name: 'Dr. Lovelyn Fernando', role: 'Alumni Affairs' },
  { name: 'Dr. Lurida Ramos', role: 'Research Director' },
  { name: 'Ellain Redo, LPT, MAEd', role: 'Accreditation' },
  { name: 'Engr. Rommel Hernandez', role: 'Finance Officer' },
  { name: 'Dr. Honeyliza Poblete', role: 'Job Placement Office' },
  { name: 'Dr. Alan Balangon', role: 'Gender and Development' },
];

// source: .bunshin/harvest/text/about-us__tesda-tvi.txt
export const tesdaTvi: Official[] = [
  { name: 'Mylene Hilapo, MAEd, LPT', role: 'TESDA Representative/Coordinator' },
  { name: 'Mr. Rizalde E. Lopez, MPA', role: 'Clerk' },
];
