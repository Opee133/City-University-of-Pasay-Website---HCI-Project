// Page-only facts for /academics/ that are not (yet) in src/data/site.ts.
// Each line is a plain-English rewrite of the program description published on the college's
// own page of the current CUP Google Site. Nothing here is invented: a program whose page gives
// no description has no entry, and the page shows only its name and notes.
// Director: these can move into site.ts as `Program.description` (see shared_change_requests).

/** Key: `${college slug}|${program name as in site.ts}` */
export const programDescriptions: Record<string, string> = {
  // source: .bunshin/harvest/text/offered-courses__colleges__conm.txt
  'nursing-midwifery|Bachelor of Science in Nursing':
    'An undergraduate degree for registered nurses (RNs) that introduces patient care technology, research, health promotion, and safety and quality within the healthcare system.',
  // source: .bunshin/harvest/text/offered-courses__colleges__coed.txt
  'education|Bachelor in Elementary Education':
    'A teacher education degree that prepares you to teach in elementary school, with a focus on content and teaching methods for the elementary level.',
  'education|Bachelor of Secondary Education':
    'Develops high school teachers who can teach in different learning areas.',
  // source: .bunshin/harvest/text/offered-courses__colleges__cobm.txt
  'business-management|Bachelor of Science in Business Administration':
    'A four-year program in business and management, for future entrepreneurs and for careers in economics, finance, human capital management and marketing.',
  // source: .bunshin/harvest/text/offered-courses__colleges__coacs.txt
  'office-admin-computer-studies|Bachelor of Science in Office Administration':
    'A four-year program in business and office management, for work in general business, legal or medical offices.',
  'office-admin-computer-studies|Associate in Computer Technology':
    'Computer programming and basic computation, with data structures, network concepts, computer organization, database management systems, and systems analysis and design.',
  // source: .bunshin/harvest/text/offered-courses__colleges__cas.txt
  'arts-sciences|Bachelor of Arts in Political Science':
    'A four-year program on governments, the history and forms of political institutions, political behavior and political policies.',
  // source: .bunshin/harvest/text/offered-courses__school-of-law.txt
  'law|Juris Doctor':
    'The general principles and theories of law, and a close study of the codes and laws in force in the Philippines, with the court decisions that interpret them.',
  "law|Master's in Legal Studies":
    'Master of Legal Studies (MLS), also known as Master of Studies in Law (MSL) or Juris Master: a graduate degree for non-lawyers who want a deep, practical understanding of the law, regulations and legal systems.',
  // source: .bunshin/harvest/text/offered-courses__tesda-short-courses.txt
  'tesda|Bookkeeping':
    'Record and post transactions, prepare a trial balance and financial reports, and review internal control systems.',
  'tesda|Events Management':
    'Plan and manage events to industry standards: event planning, choosing a venue, and running the event on site.',
};

/** Extra one-line facts shown on a board. */
export const boardFacts: Record<string, string> = {
  // source: .bunshin/harvest/text/about-us__history.txt (also facts.md, Identity)
  'graduate-school': 'Taught by 21 faculty, all holding doctoral degrees in educational management and public governance.',
};
