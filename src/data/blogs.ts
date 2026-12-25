import { BLOG_EXPANSIONS_PART_1 } from './blogExpansionsPart1';
import { BLOG_EXPANSIONS_PART_2 } from './blogExpansionsPart2';
import { buildDeepKeywordSections } from './blogKeywordDeepDive';

export type BlogCategory =
  | 'Attendance Rules'
  | 'University Guides'
  | 'Excel & Tech'
  | 'School & Teachers'
  | 'HR & Payroll';

export interface BlogPostSpec {
  id: number;
  slug: string; // e.g. '/blog/how-to-calculate-attendance-percentage/'
  title: string;
  category: BlogCategory;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  readTime: string;
  datePublished: string;
  dateModified: string;
  targetCalculatorSlug: string;
  targetCalculatorAnchor: string;
  siblingBlogs: string[]; // 2 sibling blog slugs
  featuredImage: string;
  featuredImageAlt: string;
  blufSummary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  table: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  faqs: { q: string; a: string }[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Attendance Rules',
  'University Guides',
  'Excel & Tech',
  'School & Teachers',
  'HR & Payroll',
];

const BASE_BLOG_POSTS: BlogPostSpec[] = [
  {
    id: 1,
    slug: '/blog/how-to-calculate-attendance-percentage/',
    title: 'How to Calculate Attendance Percentage: Complete Guide + Formula',
    category: 'Attendance Rules',
    metaTitle: 'How to Calculate Attendance Percentage: Formula, Examples & Calculator',
    metaDescription:
      'Step-by-step guide on how to calculate attendance percentage for school, college, and office registers with worked examples and live online calculator.',
    primaryKeyword: 'how to calculate attendance percentage',
    secondaryKeywords: ['attendance percentage formula', 'how to check attendance percentage'],
    readTime: '6 min read',
    datePublished: '2026-12-01',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/',
    targetCalculatorAnchor: 'try our live interactive attendance calculator',
    siblingBlogs: ['/blog/75-attendance-means-how-many-days/', '/blog/cumulative-attendance-meaning-formula/'],
    featuredImage: '/illustrations/blog-guide-illustration.svg',
    featuredImageAlt: 'Student calculating attendance percentage using (Attended / Total) x 100 formula',
    blufSummary:
      'To calculate attendance percentage, divide the total number of classes or working days you attended by the total number of classes conducted, then multiply by 100. Using Attendance % = (Attended ÷ Total) × 100, attending 42 out of 50 classes equals (42 ÷ 50) × 100 = 84%.',
    sections: [
      {
        heading: 'The Standard Attendance Percentage Formula',
        paragraphs: [
          'Every school board (CBSE, ICSE), college portal (VTOP, Academia, UMS), and HR register relies on the same core ratio: Present Units divided by Total Conducted Units multiplied by 100.',
          'Always verify whether your institution counts full days (common in Class 1–12 schools) or individual lecture/lab hours (standard in BTech and university semesters).',
        ],
        bullets: [
          'Formula: Attendance % = (Attended ÷ Total) × 100',
          'Exclude official public holidays and cancelled classes from Total',
          'Include approved On-Duty (OD) or Medical Leave only once reflected in your register',
        ],
      },
      {
        heading: 'Step-by-Step Worked Examples (School & College)',
        paragraphs: [
          'Suppose a high-school student attended 156 days out of 190 total school working days. Dividing 156 by 190 gives 0.82105, and multiplying by 100 yields 82.11%.',
          'In college, if a 3-credit lecture subject conducted 44 hours and you attended 36 hours, your subject percentage is (36 ÷ 44) × 100 = 81.82%.',
        ],
      },
      {
        heading: 'How to Check Recovery & Safe Bunks Instantly',
        paragraphs: [
          'Manual division only tells you where you stand today. To find out how many consecutive classes you need for 75% or how many lectures you can skip safely, plug your counts into our Attendance Percentage Formula Solver or Homepage Calculator.',
        ],
      },
    ],
    table: {
      title: 'Quick Attendance Percentage Conversion Table',
      headers: ['Attended / Total', 'Fraction', 'Attendance %', '75% Eligibility'],
      rows: [
        ['30 / 40', '0.750', '75.0%', 'Eligible (Exact)'],
        ['42 / 50', '0.840', '84.0%', 'Eligible (+6 Safe Bunks)'],
        ['35 / 50', '0.700', '70.0%', 'Shortage (Need 10 classes)'],
        ['68 / 90', '0.756', '75.6%', 'Eligible'],
      ],
    },
    faqs: [
      { q: 'How do you calculate attendance percentage manually?', a: 'Divide attended classes by total conducted classes on a calculator, then multiply the decimal result by 100.' },
      { q: 'Are Sundays counted in total attendance days?', a: 'No, Sundays and gazetted school/college holidays are excluded from total working days.' },
    ],
  },
  {
    id: 2,
    slug: '/blog/75-attendance-means-how-many-days/',
    title: '75% Attendance Means How Many Days? Full Term Chart',
    category: 'Attendance Rules',
    metaTitle: '75% Attendance Means How Many Days? (30 to 240 Days Chart)',
    metaDescription:
      'Find out how many days 75% attendance means out of 30, 60, 90, 100, 180, 200, and 240 working days for CBSE, ICSE, and college semesters.',
    primaryKeyword: '75 attendance means how many days',
    secondaryKeywords: ['75 percent attendance', '75 attendance rule'],
    readTime: '5 min read',
    datePublished: '2026-12-02',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/75-attendance-calculator/',
    targetCalculatorAnchor: 'try our live 75% attendance calculator',
    siblingBlogs: ['/blog/how-to-calculate-attendance-percentage/', '/blog/below-75-attendance-consequences-condonation/'],
    featuredImage: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    featuredImageAlt: 'Calendar chart showing 75 percent present days vs 25 percent allowed absences',
    blufSummary:
      '75% attendance means being present for at least 3 out of every 4 working days. Out of 60 days you must attend 45 days; out of 90 days you need 68 days; out of 100 days you need 75 days; and out of 200 school days you must attend 150 days.',
    sections: [
      {
        heading: 'How to Convert 75% Into Exact Working Days',
        paragraphs: [
          'Multiply total working days by 0.75 and always round up to the nearest whole day when checking minimum eligibility.',
          'For example, in a 90-day college semester, 90 × 0.75 = 67.5, which rounds up to 68 present days (leaving 22 days as your maximum permitted absence buffer).',
        ],
      },
      {
        heading: 'School Year vs College Semester Totals',
        paragraphs: [
          'CBSE and ICSE academic sessions typically run 180 to 220 working days prior to board exam registration cutoffs, whereas a single BTech semester typically holds 45 to 60 lecture hours per 3-credit subject.',
        ],
      },
    ],
    table: {
      title: '75% Attendance Means How Many Days (30–240 Days)',
      headers: ['Total Working Days', '75% Minimum Present', '25% Max Allowed Leaves'],
      rows: [
        ['30 days', '23 days', '7 days'],
        ['60 days', '45 days', '15 days'],
        ['90 days', '68 days', '22 days'],
        ['120 days', '90 days', '30 days'],
        ['180 days', '135 days', '45 days'],
        ['200 days', '150 days', '50 days'],
        ['240 days', '180 days', '60 days'],
      ],
    },
    faqs: [
      { q: '75% attendance out of 200 days means how many days?', a: 'Out of 200 working days, 75% equals 150 present days and up to 50 absent days.' },
      { q: 'How many days can I miss out of 100 for 75%?', a: 'You can miss up to 25 days out of 100 while maintaining exactly 75%.' },
    ],
  },
  {
    id: 3,
    slug: '/blog/how-many-classes-can-i-bunk/',
    title: 'How Many Classes Can I Bunk Safely? (With 75% & 80% Formulas)',
    category: 'Attendance Rules',
    metaTitle: 'How Many Classes Can I Bunk Safely? (75% & 80% Safe Bunk Guide)',
    metaDescription:
      'Learn the exact safe bunk formula for 75% and 80% attendance rules, weekly skip budgeting, and theory vs lab credit warnings.',
    primaryKeyword: 'class bunk calculator',
    secondaryKeywords: ['bunk calculator', 'how to calculate future attendance'],
    readTime: '6 min read',
    datePublished: '2026-12-03',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/bunk-calculator/',
    targetCalculatorAnchor: 'open the interactive bunk planner',
    siblingBlogs: ['/blog/75-attendance-means-how-many-days/', '/blog/below-75-attendance-consequences-condonation/'],
    featuredImage: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    featuredImageAlt: 'Campus schedule planner showing safe skip badges',
    blufSummary:
      'To find how many classes you can bunk safely, compute floor((Attended ÷ TargetRatio) − Total). With 48 attended out of 54 classes (88.9%) and a 75% (0.75) requirement, floor((48 ÷ 0.75) − 54) = 10 safe classes can be skipped without dropping below 75%.',
    sections: [
      {
        heading: 'The Safe Bunk Equation Explained',
        paragraphs: [
          'Every time you skip a lecture, your attended count stays fixed while total conducted classes grow by 1. Rounding DOWN with floor() guarantees you never accidentally land at 74.8%.',
        ],
      },
      {
        heading: 'Weekly Skip Strategy & Lab Warnings',
        paragraphs: [
          'Spread safe bunks across the second half of the semester rather than spending your entire buffer in Week 2. Missing a 2-hour lab costs twice as much margin as missing a 1-hour lecture.',
        ],
      },
    ],
    table: {
      title: 'Safe Bunks at 75% vs 80% Threshold',
      headers: ['Current Attended / Total', 'Safe Bunks (75% Rule)', 'Safe Bunks (80% Rule)'],
      rows: [
        ['40 / 45 (88.9%)', '8 classes', '5 classes'],
        ['50 / 55 (90.9%)', '11 classes', '7 classes'],
        ['60 / 70 (85.7%)', '10 classes', '5 classes'],
      ],
    },
    faqs: [
      { q: 'How many classes can I bunk if I have 85% attendance?', a: 'Use floor((Attended ÷ 0.75) − Total). For example, 51/60 (85%) gives floor(68 − 60) = 8 safe bunks for a 75% target.' },
      { q: 'Why do labs hurt attendance faster?', a: 'A 2-hour or 3-hour practical lab counts as 2 or 3 absent hours in hour-based portals.' },
    ],
  },
  {
    id: 4,
    slug: '/blog/below-75-attendance-consequences-condonation/',
    title: 'What Happens If Attendance Is Below 75%? Condonation & Medical Rules',
    category: 'Attendance Rules',
    metaTitle: 'Below 75% Attendance? Detention Rules, Medical Condonation & OD Guide',
    metaDescription:
      'Understand what happens if college or school attendance falls below 75%: 65%–74% medical condonation, detention thresholds, and OD recovery.',
    primaryKeyword: '75 attendance rule',
    secondaryKeywords: ['short attendance', 'attendance shortage'],
    readTime: '6 min read',
    datePublished: '2026-12-04',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/75-attendance-calculator/',
    targetCalculatorAnchor: 'check your recovery plan in the 75% calculator',
    siblingBlogs: ['/blog/75-attendance-means-how-many-days/', '/blog/cbse-icse-class-10-12-attendance-rules/'],
    featuredImage: '/illustrations/university-attendance-calculator-illustration.svg',
    featuredImageAlt: 'Academic condonation shield and medical certificate approval illustration',
    blufSummary:
      'If attendance falls between 65% and 74.9%, most UGC, AICTE, and CBSE institutions allow medical or genuine-hardship condonation upon submitting hospital records and prescribed condonation fees. Falling below 65% typically triggers exam debarment or semester detention.',
    sections: [
      {
        heading: 'The Three Attendance Bands (Safe, Condonation, Detained)',
        paragraphs: [
          'Tier 1 (>= 75%): Automatic hall-ticket clearance. Tier 2 (65%–74.9%): Condonation window requiring Dean/Principal sign-off. Tier 3 (< 65%): Mandatory backlog or repeat year in most Indian universities.',
        ],
      },
      {
        heading: 'Action Checklist When Facing Shortage',
        paragraphs: [
          'Audit your ERP portal immediately for unrecorded On-Duty (OD) forms, biometric sync errors, and extra makeup classes before detention lists freeze.',
        ],
      },
    ],
    table: {
      title: 'Standard Condonation & Detention Matrix',
      headers: ['Attendance Range', 'Typical Status', 'Required Documentation'],
      rows: [
        ['75% – 100%', 'Eligible', 'None'],
        ['65% – 74.9%', 'Condonable Band', 'Medical Certificate + Condonation Fee'],
        ['Below 65%', 'Debarred / Detained', 'Rare VC-level exception only'],
      ],
    },
    faqs: [
      { q: 'Can 74% attendance write semester exams?', a: 'Usually only after medical or Principal condonation approval; automated ERPs block 74.0% without manual condonation.' },
      { q: 'Does a medical certificate automatically increase attendance?', a: 'No, it waives the shortage requirement inside the condonation band (65–74%) rather than marking absent days present.' },
    ],
  },
  {
    id: 5,
    slug: '/blog/cumulative-attendance-meaning-formula/',
    title: 'What Is Cumulative Attendance? Meaning, Formula & Examples',
    category: 'Attendance Rules',
    metaTitle: 'What Is Cumulative Attendance? Meaning, Formula & Worked Examples',
    metaDescription:
      'Learn what cumulative attendance means, why averaging subject percentages is wrong, and how to calculate cumulative attendance across a semester.',
    primaryKeyword: 'cumulative attendance meaning',
    secondaryKeywords: ['how to calculate cumulative attendance', 'cumulative attendance formula'],
    readTime: '5 min read',
    datePublished: '2026-12-05',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/attendance-percentage-formula/',
    targetCalculatorAnchor: 'open the interactive cumulative formula solver',
    siblingBlogs: ['/blog/how-to-calculate-attendance-percentage/', '/blog/calculate-attendance-percentage-sql-php-java/'],
    featuredImage: '/illustrations/attendance-percentage-formula-diagram.svg',
    featuredImageAlt: 'Cumulative multi-subject progress bars merging into overall attendance percentage',
    blufSummary:
      'Cumulative attendance is your combined attendance percentage from day one of a semester or academic year across all conducted classes or subjects: (Sum of All Attended Classes ÷ Sum of All Conducted Classes) × 100. It weights subjects by actual hours held rather than simple averaging.',
    sections: [
      {
        heading: 'Cumulative vs Monthly Attendance',
        paragraphs: [
          'Monthly attendance resets at the start of every month, whereas cumulative attendance continuously carries every present and absent hour forward until final exams.',
        ],
      },
      {
        heading: 'Why You Should Never Simply Average Subject Percentages',
        paragraphs: [
          'A 4-hour theory course and a 1-hour seminar do not carry equal weight. Always sum all attended hours across subjects and divide by the sum of all conducted hours.',
        ],
      },
    ],
    table: {
      title: 'Cumulative Weighted Example Across 3 Subjects',
      headers: ['Subject', 'Attended', 'Conducted', 'Subject %'],
      rows: [
        ['Engineering Math', '36', '45', '80.0%'],
        ['Physics Lab', '18', '20', '90.0%'],
        ['Programming', '26', '35', '74.3%'],
        ['Cumulative Total', '80', '100', '80.0%'],
      ],
    },
    faqs: [
      { q: 'Does cumulative attendance include labs?', a: 'Yes, cumulative aggregate sums both lecture and lab hours unless your university specifies separate lab eligibility.' },
    ],
  },
  {
    id: 6,
    slug: '/blog/attendance-percentage-kaise-nikale/',
    title: 'Attendance Percentage Kaise Nikale? (Step-by-Step Guide)',
    category: 'Attendance Rules',
    metaTitle: 'Attendance Percentage Kaise Nikale? — Easy Step-by-Step Guide & Formula',
    metaDescription:
      'Attendance percentage kaise nikale? Jaaniye sabse aasaan formula, 75% rule, mobile trick aur free Hinglish attendance calculator.',
    primaryKeyword: 'attendance percentage kaise nikale',
    secondaryKeywords: ['75 percent attendance kaise nikale', 'attendance kaise nikalte hain'],
    readTime: '5 min read',
    datePublished: '2026-12-06',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/attendance-percentage-kaise-nikale/',
    targetCalculatorAnchor: 'use our Hinglish attendance percentage calculator',
    siblingBlogs: ['/blog/how-to-calculate-attendance-percentage/', '/blog/75-attendance-means-how-many-days/'],
    featuredImage: '/illustrations/blog-guide-illustration.svg',
    featuredImageAlt: 'Bilingual notebook showing Hindi and English attendance formula steps',
    blufSummary:
      'Attendance percentage nikalne ke liye apne Present Din ko Kul Working Days se divide karein aur 100 se multiply karein: (Present ÷ Kul Din) × 100. Misal ke taur par, 50 din mein 40 din present hone par (40 ÷ 50) × 100 = 80% banta hai.',
    sections: [
      {
        heading: 'Asaan Formula Aur Example',
        paragraphs: [
          'Sabse pehle total classes gin lein (holidays chhod kar). Phir aap jitni baar present rahe hain us number ko total se bhaag (divide) dein aur 100 se guna (multiply) karein.',
        ],
      },
      {
        heading: '75% Rule Kaise Poora Karein?',
        paragraphs: [
          '75% ka matlab har 4 class mein kam se kam 3 class attend karna hai. Agar aapki attendance 75% se kam hai, to hamare Hinglish calculator mein turant check karein ki lagatar kitne din aur aana hoga.',
        ],
      },
    ],
    table: {
      title: 'Attendance Kaise Nikale Quick Table',
      headers: ['Present Din', 'Kul Din', 'Formula', 'Result %'],
      rows: [
        ['30', '40', '(30 ÷ 40) × 100', '75%'],
        ['42', '50', '(42 ÷ 50) × 100', '84%'],
        ['135', '180', '(135 ÷ 180) × 100', '75%'],
      ],
    },
    faqs: [
      { q: '75% attendance ke liye 100 mein se kitne din aana padega?', a: '100 working days mein se kam se kam 75 din present rehna zaroori hai.' },
    ],
  },
  {
    id: 7,
    slug: '/blog/saveetha-university-attendance-rules/',
    title: 'Saveetha University Attendance Rules & 80% Calculation Guide',
    category: 'University Guides',
    metaTitle: 'Saveetha University Attendance Rules: 80% Rule, Slot Math & Condonation',
    metaDescription:
      'Complete guide to Saveetha University (SIMATS/SEC) 80% attendance rule, 75%–79% condonation fee/medical process, and slot calculation.',
    primaryKeyword: 'saveetha attendance calculator',
    secondaryKeywords: ['attendance calculator saveetha', 'saveetha 80 percent rule'],
    readTime: '6 min read',
    datePublished: '2026-12-07',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/saveetha-attendance-calculator/',
    targetCalculatorAnchor: 'open the Saveetha 80% attendance calculator',
    siblingBlogs: ['/blog/srm-attendance-policy-calculation-guide/', '/blog/vit-ffcs-attendance-calculation-guide/'],
    featuredImage: '/illustrations/university-attendance-calculator-illustration.svg',
    featuredImageAlt: 'Saveetha University arch and digital timetable card with 80 percent meter',
    blufSummary:
      'Saveetha University (SIMATS & SEC) mandates 80% minimum attendance per course slot for end-semester exam eligibility. Students scoring between 75% and 79.9% may apply for condonation with valid medical proof and prescribed fee, whereas below 75% leads to detention.',
    sections: [
      {
        heading: 'How Saveetha 80% Slot Math Works',
        paragraphs: [
          'Every course slot is evaluated independently. At 80%, missing just 1 hour requires 4 consecutive attended hours to restore your 80% standing.',
        ],
      },
      {
        heading: 'Condonation, OD & Medical Leave Tips',
        paragraphs: [
          'Submit approved On-Duty (OD) slips and medical records inside CAMU/ERP well before slot attendance freezes.',
        ],
      },
    ],
    table: {
      title: 'Saveetha Slot Attendance Cutoff Summary',
      headers: ['Percentage', 'Status', 'Action'],
      rows: [
        ['80% – 100%', 'Clear Eligibility', 'Write exams normally'],
        ['75% – 79.9%', 'Condonation Zone', 'Medical proof + condonation fee'],
        ['Below 75%', 'Detained', 'Repeat slot per regulations'],
      ],
    },
    faqs: [
      { q: 'Is Saveetha attendance 75% or 80%?', a: 'Standard eligibility at Saveetha is 80% per course, with 75%–79.9% handled under condonation rules.' },
    ],
  },
  {
    id: 8,
    slug: '/blog/srm-attendance-policy-calculation-guide/',
    title: 'SRM University Attendance Policy: 75% Margin & Detained Rules',
    category: 'University Guides',
    metaTitle: 'SRM University Attendance Policy — 75% Margin, Lab + Theory & Detained Rules',
    metaDescription:
      'How SRMIST calculates per-subject 75% attendance margin on Academia, combined lab+theory rules, and medical condonation steps.',
    primaryKeyword: 'srm attendance calculator',
    secondaryKeywords: ['how to calculate attendance percentage in srm university', 'srm margin calculator'],
    readTime: '6 min read',
    datePublished: '2026-12-08',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/srm-attendance-calculator/',
    targetCalculatorAnchor: 'open the SRM subject-wise margin calculator',
    siblingBlogs: ['/blog/saveetha-university-attendance-rules/', '/blog/vit-ffcs-attendance-calculation-guide/'],
    featuredImage: '/illustrations/university-attendance-calculator-illustration.svg',
    featuredImageAlt: 'SRM subject checklist cards with green margin indicators',
    blufSummary:
      'SRMIST requires a strict 75% minimum attendance in every individual subject on SRM Academia. Margin equals floor((Attended ÷ 0.75) − Conducted), telling you exactly how many hours you can skip per course without dropping below 75%.',
    sections: [
      {
        heading: 'Per-Subject Margin vs Overall Percentage',
        paragraphs: [
          'Even if your overall average is 85%, having 72% in one subject can trigger detention in that course code. Track every subject row separately.',
        ],
      },
      {
        heading: 'Combined Theory + Lab Courses',
        paragraphs: [
          'Combined courses pool theory and practical hours under a single course code; standalone labs have their own 75% margin.',
        ],
      },
    ],
    table: {
      title: 'SRM Course Margin Examples',
      headers: ['Hours Conducted', 'Hours Attended', 'Current %', 'Margin'],
      rows: [
        ['40', '35', '87.5%', '+6 hours'],
        ['45', '34', '75.6%', '+0 hours'],
        ['45', '31', '68.9%', '-8 required'],
      ],
    },
    faqs: [
      { q: 'Does SRM allow 74% attendance?', a: 'Without approved Medical Leave or condonation, <75.00% on Academia results in detention.' },
    ],
  },
  {
    id: 9,
    slug: '/blog/vit-ffcs-attendance-calculation-guide/',
    title: 'VIT FFCS Attendance Guide: Theory vs Lab & 75% Policy',
    category: 'University Guides',
    metaTitle: 'VIT FFCS Attendance Guide: Theory vs 2-Hr Lab, CAT/FAT & 9-CGPA Note',
    metaDescription:
      'Master VIT Vellore & Chennai FFCS attendance calculation: Theory vs Lab weightage, CAT-1/CAT-2/FAT debar cutoffs, and VTOP forecast tips.',
    primaryKeyword: 'vit attendance calculator',
    secondaryKeywords: ['how to calculate attendance in vit', 'vit ffcs attendance policy'],
    readTime: '6 min read',
    datePublished: '2026-12-09',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/vit-attendance-calculator/',
    targetCalculatorAnchor: 'launch the VIT FFCS theory & lab calculator',
    siblingBlogs: ['/blog/srm-attendance-policy-calculation-guide/', '/blog/kl-university-85-attendance-rule-guide/'],
    featuredImage: '/illustrations/university-attendance-calculator-illustration.svg',
    featuredImageAlt: 'VIT Theory textbook and Lab beaker icons feeding into a 75 percent gauge',
    blufSummary:
      'VIT VTOP evaluates Theory and Lab FFCS slots separately against a 75% threshold prior to CAT-1, CAT-2, and FAT exams. Missing 4 sessions in a 14-session lab drops you to 71.4%, making lab tracking even more critical than theory.',
    sections: [
      {
        heading: 'Why Lab Attendance Drops Faster Than Theory',
        paragraphs: [
          'A 3-credit theory class meets ~45 times per semester, allowing ~11 misses. A 1-credit lab meets ~13–14 times, allowing only 3 misses!',
        ],
      },
      {
        heading: 'CAT-1, CAT-2 & FAT Debar Rules',
        paragraphs: [
          'Always check VTOP 1 week before each CAT and FAT cutoff so Proctor OD approvals clear in time.',
        ],
      },
    ],
    table: {
      title: 'VIT FFCS Slot Allowance Guide',
      headers: ['FFCS Slot', 'Typical Sessions', 'Min Required (75%)', 'Max Skips'],
      rows: [
        ['3-Credit Theory', '45', '34', '11'],
        ['2-Credit Theory', '30', '23', '7'],
        ['1-Credit Lab', '14', '11', '3'],
      ],
    },
    faqs: [
      { q: 'Are 9 CGPA students exempt from 75% in VIT?', a: 'Historically 9-CGPA holders received relaxation in theory classes, though students must check current-semester VTOP circulars for exceptions.' },
    ],
  },
  {
    id: 10,
    slug: '/blog/kl-university-85-attendance-rule-guide/',
    title: 'KL University 85% Attendance Rule, L-T-P-S & Biometric Guide',
    category: 'University Guides',
    metaTitle: 'KL University 85% Attendance Rule, L-T-P-S Weightage & Biometric Guide',
    metaDescription:
      'Everything KLU students need to know about the 85% attendance rule, 75%–84% condonation band, L-T-P-S components, and ERP biometric sync.',
    primaryKeyword: 'kl attendance calculator',
    secondaryKeywords: ['klu biometric', 'kl university 85 attendance rule'],
    readTime: '6 min read',
    datePublished: '2026-12-10',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/kl-university-attendance-calculator/',
    targetCalculatorAnchor: 'use the KL University 85% L-T-P-S calculator',
    siblingBlogs: ['/blog/vit-ffcs-attendance-calculation-guide/', '/blog/vtu-jntuh-anna-aktu-attendance-rules/'],
    featuredImage: '/illustrations/university-attendance-calculator-illustration.svg',
    featuredImageAlt: 'Biometric scanner syncing with 85 percent L-T-P-S dashboard',
    blufSummary:
      'KL University mandates 85% attendance across Lecture (L), Tutorial (T), Practical (P), and Skill (S) components. Students falling between 75% and 84.9% enter the condonation band, while dropping below 75% triggers semester detention.',
    sections: [
      {
        heading: 'Understanding L-T-P-S Component Math',
        paragraphs: [
          'KLU splits course hours into L, T, P, and S buckets. Missing practical or skill labs disproportionately hurts weighted attendance.',
        ],
      },
      {
        heading: 'Biometric Punch Sync Best Practices',
        paragraphs: [
          'Wait for the green confirmation beep at classroom scanners and verify ERP logs weekly so sync lags are corrected before month-end.',
        ],
      },
    ],
    table: {
      title: 'KLU 85% Attendance & Condonation Bands',
      headers: ['KLU Band', 'Percentage', 'Outcome'],
      rows: [
        ['Safe Zone', '85% – 100%', 'Direct exam eligibility'],
        ['Condonation Zone', '75% – 84.9%', 'Medical/condonation process'],
        ['Detention Zone', '< 75%', 'Ineligible for regular exams'],
      ],
    },
    faqs: [
      { q: 'How many classes can I skip at 85%?', a: 'Only 15% of total classes (roughly 1 in 7 sessions). Recovering 1 missed class requires 6 consecutive attended classes.' },
    ],
  },
  {
    id: 11,
    slug: '/blog/lpu-attendance-ums-duty-leave-guide/',
    title: 'LPU Attendance Rules: 75% UMS Calculation & Duty Leave',
    category: 'University Guides',
    metaTitle: 'LPU Attendance Rules: 75% UMS Aggregate, Duty Leave & Bonus Marks',
    metaDescription:
      'Guide to LPU UMS 75% attendance calculation, Duty Leave (DL) approvals, Medical Leave rules, and bonus mark slabs.',
    primaryKeyword: 'lpu attendance calculator',
    secondaryKeywords: ['how to calculate attendance percentage in lpu', 'lpu duty leave'],
    readTime: '5 min read',
    datePublished: '2026-12-11',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/lpu-attendance-calculator/',
    targetCalculatorAnchor: 'open the LPU UMS & Duty Leave calculator',
    siblingBlogs: ['/blog/srm-attendance-policy-calculation-guide/', '/blog/vtu-jntuh-anna-aktu-attendance-rules/'],
    featuredImage: '/illustrations/university-attendance-calculator-illustration.svg',
    featuredImageAlt: 'Laptop showing LPU UMS portal bars and Duty Leave Approved badge',
    blufSummary:
      'Lovely Professional University (LPU) calculates UMS attendance as (Attended + Approved Duty Leaves) ÷ Delivered × 100, requiring 75% minimum for End Term Examinations. Submitting Duty Leaves promptly after campus events or placement drives keeps your percentage safe.',
    sections: [
      {
        heading: 'Aggregate vs Course-Wise UMS Checks',
        paragraphs: [
          'Monitor both your overall UMS aggregate and individual course rows so no single lab or elective lags behind.',
        ],
      },
      {
        heading: 'How Duty Leave (DL) Boosts UMS Attendance',
        paragraphs: [
          'Approved DLs add directly to Attended Lectures while Delivered Lectures remain unchanged.',
        ],
      },
    ],
    table: {
      title: 'LPU Duty Leave Impact Example',
      headers: ['Delivered', 'Attended', 'Approved DL', 'Adjusted UMS %'],
      rows: [
        ['50', '34', '0', '68.0% (Short)'],
        ['50', '34', '4', '76.0% (Eligible)'],
      ],
    },
    faqs: [
      { q: 'When should I apply for Duty Leave in LPU UMS?', a: 'Apply within the stipulated post-event window on UMS so mentor approval clears before End-Term cutoff.' },
    ],
  },
  {
    id: 12,
    slug: '/blog/vtu-jntuh-anna-aktu-attendance-rules/',
    title: 'VTU, JNTUH, Anna University & AKTU Attendance Rules Compared',
    category: 'University Guides',
    metaTitle: 'VTU, JNTUH, Anna University, AKTU & TS SBTET Attendance Rules Compared',
    metaDescription:
      'Side-by-side comparison of attendance requirements, condonation limits, and detention rules across VTU, JNTUH, Anna University, AKTU, DU, and TS SBTET.',
    primaryKeyword: 'how attendance is calculated in jntu',
    secondaryKeywords: ['vtu attendance rule', 'anna university attendance', 'aktu attendance', 'ts sbtet'],
    readTime: '7 min read',
    datePublished: '2026-12-12',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/university-attendance-calculators/',
    targetCalculatorAnchor: 'use the All-University Preset Calculator Hub',
    siblingBlogs: ['/blog/kl-university-85-attendance-rule-guide/', '/blog/below-75-attendance-consequences-condonation/'],
    featuredImage: '/illustrations/university-attendance-calculator-illustration.svg',
    featuredImageAlt: 'Four-university attendance comparison cards with engineering gears',
    blufSummary:
      'VTU mandates 85% attendance (condonable to 75%), while JNTUH, Anna University, AKTU, and TS SBTET require 75% with a 65%–74% medical condonation window. Delhi University follows a 66.67% two-thirds rule across lectures and tutorials.',
    sections: [
      {
        heading: 'State Engineering University Comparison',
        paragraphs: [
          'Understanding whether your campus enforces 85% (VTU) or 75% (JNTUH/Anna/AKTU) prevents end-semester hall ticket surprises.',
        ],
      },
    ],
    table: {
      title: 'VTU vs JNTUH vs Anna Univ vs AKTU Rules',
      headers: ['University', 'Regular Threshold', 'Condonation Minimum', 'Detention'],
      rows: [
        ['VTU', '85%', '75%', '< 75%'],
        ['JNTUH', '75%', '65%', '< 65%'],
        ['Anna University', '75%', '65%', '< 65%'],
        ['AKTU', '75%', '60% (VC/Director)', '< 60%'],
      ],
    },
    faqs: [
      { q: 'Which engineering university has 85% attendance?', a: 'VTU (Visvesvaraya Technological University) and KL University enforce 85% standard attendance.' },
    ],
  },
  {
    id: 13,
    slug: '/blog/how-to-calculate-attendance-in-excel/',
    title: 'How to Calculate Attendance in Excel Automatically (Formulas + Sheet)',
    category: 'Excel & Tech',
    metaTitle: 'How to Calculate Attendance in Excel Automatically (COUNTIF + Template)',
    metaDescription:
      'Learn how to calculate attendance percentage in Excel using COUNTIF, automatic red/green status flags, and download a clean register template.',
    primaryKeyword: 'how to calculate attendance in excel',
    secondaryKeywords: ['attendance calculation in excel', 'excel countif attendance'],
    readTime: '6 min read',
    datePublished: '2026-12-13',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/excel-attendance-calculator/',
    targetCalculatorAnchor: 'use the interactive Excel formula generator',
    siblingBlogs: ['/blog/half-day-leave-attendance-formula-excel/', '/blog/google-sheets-attendance-percentage-formula/'],
    featuredImage: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    featuredImageAlt: 'Isometric green Excel spreadsheet grid with floating COUNTIF formula',
    blufSummary:
      'To calculate attendance automatically in Excel, mark daily cells with "P" and "A" across B2:AF2 and enter =COUNTIF(B2:AF2,"P")/COUNTA(B2:AF2) in the summary column, then format the cell as Percentage (%). Add IF(AG2<0.75,"Shortage","Safe") for instant status alerts.',
    sections: [
      {
        heading: 'Setting Up Your Daily Attendance Grid',
        paragraphs: [
          'Put employee or student names in Column A, dates 1–31 across Columns B through AF, Total Present in AG, and Attendance % in AH.',
        ],
      },
      {
        heading: 'Automatic Red/Green Conditional Formatting',
        paragraphs: [
          'Highlight the percentage column -> Conditional Formatting -> Highlight Cell Rules -> Less Than 0.75 for light red alerts.',
        ],
      },
    ],
    table: {
      title: 'Essential Excel Attendance Formulas',
      headers: ['Column Goal', 'Excel Formula'],
      rows: [
        ['Present Count', '=COUNTIF(B2:AF2,"P")'],
        ['Attendance %', '=COUNTIF(B2:AF2,"P")/COUNTA(B2:AF2)'],
        ['Status Flag', '=IF(AH2>=0.75,"Safe","Shortage")'],
      ],
    },
    faqs: [
      { q: 'Why does my Excel attendance formula show 0.84 instead of 84%?', a: 'Select the cell and click the % (Percent Style) button on the Home ribbon (or press Ctrl+Shift+%).' },
    ],
  },
  {
    id: 14,
    slug: '/blog/half-day-leave-attendance-formula-excel/',
    title: 'How to Calculate Half-Day & Leave Attendance in Excel',
    category: 'Excel & Tech',
    metaTitle: 'Half-Day & Leave Attendance Formula in Excel (0.5 Weight + Holidays)',
    metaDescription:
      'Calculate half-day (0.5) attendance, paid leave vs LOP, and exclude weekly offs in Excel using COUNTIF formulas.',
    primaryKeyword: 'how to calculate half day attendance in excel',
    secondaryKeywords: ['attendance leave in excel', 'half day formula excel'],
    readTime: '5 min read',
    datePublished: '2026-12-14',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/excel-attendance-calculator/',
    targetCalculatorAnchor: 'build your custom half-day Excel formula',
    siblingBlogs: ['/blog/how-to-calculate-attendance-in-excel/', '/blog/time-attendance-overtime-excel-formula/'],
    featuredImage: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    featuredImageAlt: 'Half-filled clock icon next to P, H, and L spreadsheet cells',
    blufSummary:
      'To count half-days in Excel, weight "H" cells at 0.5 alongside full "P" days: =(COUNTIF(B2:AF2,"P")+0.5*COUNTIF(B2:AF2,"H"))/COUNTIF(B2:AF2,"<>WO"). This excludes weekly offs ("WO") while accurately crediting every half-day.',
    sections: [
      {
        heading: 'Handling Paid Leave (PL) vs Loss of Pay (LOP)',
        paragraphs: [
          'For payroll sheets, include paid leaves in the numerator (+COUNTIF(B2:AF2,"PL")) while keeping LOP absences excluded from payable days.',
        ],
      },
    ],
    table: {
      title: 'Attendance Marker Weights in Excel',
      headers: ['Marker Code', 'Meaning', 'Weight in Formula'],
      rows: [
        ['P', 'Full Present', '1.0'],
        ['H', 'Half Day', '0.5'],
        ['A', 'Absent / LOP', '0.0'],
        ['WO', 'Weekly Off / Holiday', 'Excluded from denominator'],
      ],
    },
    faqs: [
      { q: 'How do I count 0.5 for half day in Excel?', a: 'Add +0.5*COUNTIF(range,"H") to your full present COUNTIF count.' },
    ],
  },
  {
    id: 15,
    slug: '/blog/google-sheets-attendance-percentage-formula/',
    title: 'Google Sheets Attendance Percentage Formula & Tracker Guide',
    category: 'Excel & Tech',
    metaTitle: 'Google Sheets Attendance Formula — Checkboxes, COUNTIF & Sparklines',
    metaDescription:
      'Build an interactive Google Sheets attendance tracker using checkboxes, COUNTIF(range, TRUE), and inline SPARKLINE progress bars.',
    primaryKeyword: 'attendance percentage formula in google sheets',
    secondaryKeywords: ['daily attendance percentage google sheets', 'google sheets checkbox attendance'],
    readTime: '5 min read',
    datePublished: '2026-12-15',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/excel-attendance-calculator/',
    targetCalculatorAnchor: 'generate Google Sheets formulas in 1 click',
    siblingBlogs: ['/blog/how-to-calculate-attendance-in-excel/', '/blog/half-day-leave-attendance-formula-excel/'],
    featuredImage: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    featuredImageAlt: 'Cloud spreadsheet with checkboxes and mini bar sparkline chart',
    blufSummary:
      'In Google Sheets, insert checkboxes across your date columns and use =COUNTIF(B2:AF2, TRUE)/COUNTA(B2:AF2) formatted as Percent (%). Add =SPARKLINE(AG2,{"charttype","bar";"max",1}) next to the percentage to display an automatic live progress bar.',
    sections: [
      {
        heading: 'Checkbox Attendance in 60 Seconds',
        paragraphs: [
          'Highlight your date grid -> Insert -> Checkbox. Checked boxes evaluate to TRUE and unchecked boxes evaluate to FALSE.',
        ],
      },
    ],
    table: {
      title: 'Google Sheets Attendance Snippets',
      headers: ['Feature', 'Google Sheets Formula'],
      rows: [
        ['Checkbox %', '=COUNTIF(B2:AF2,TRUE)/COUNTA(B2:AF2)'],
        ['Text P/A %', '=COUNTIF(B2:AF2,"P")/COUNTIF(B2:AF2,"<>WO")'],
        ['Inline Bar Chart', '=SPARKLINE(AG2,{"charttype","bar";"max",1})'],
      ],
    },
    faqs: [
      { q: 'How do checkboxes work in Google Sheets attendance?', a: 'Ticked checkboxes equal boolean TRUE, so COUNTIF(range, TRUE) counts every present mark.' },
    ],
  },
  {
    id: 16,
    slug: '/blog/time-attendance-overtime-excel-formula/',
    title: 'How to Calculate Time Attendance & Overtime in Excel',
    category: 'Excel & Tech',
    metaTitle: 'How to Calculate Time Difference & Overtime in Excel Attendance Sheets',
    metaDescription:
      'Exact Excel formulas for biometric clock-in/clock-out duration, 24-hour night-shift MOD rollover, and daily overtime hours.',
    primaryKeyword: 'how to calculate time difference in excel for attendance',
    secondaryKeywords: ['overtime in excel', 'biometric time difference excel'],
    readTime: '6 min read',
    datePublished: '2026-12-16',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/employee-hr-attendance-calculator/',
    targetCalculatorAnchor: 'open the HR payroll & overtime calculator',
    siblingBlogs: ['/blog/how-to-calculate-attendance-in-excel/', '/blog/why-attendance-calculated-21-to-20-payroll/'],
    featuredImage: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    featuredImageAlt: 'Digital punch clock connected to an Excel time-duration sheet',
    blufSummary:
      'To calculate worked hours from biometric clock-in (B2) and clock-out (C2) times in Excel—including overnight shifts—use =MOD(C2-B2, 1)*24. Subtract standard shift hours with =MAX(0, WorkedHours - 8) to compute exact daily overtime.',
    sections: [
      {
        heading: 'Handling Overnight Night Shifts With MOD()',
        paragraphs: [
          'Standard subtraction (Out - In) produces #### errors when a shift starts at 22:00 and ends at 06:00. Wrapping in MOD(Out-In,1) resolves midnight rollover cleanly.',
        ],
      },
    ],
    table: {
      title: 'Time & Overtime Excel Formulas',
      headers: ['Calculation', 'Excel Formula'],
      rows: [
        ['Worked Hours (Decimal)', '=MOD(C2-B2,1)*24'],
        ['Overtime Above 8 Hrs', '=MAX(0,(MOD(C2-B2,1)*24)-8)'],
        ['Monthly Total Hours', '=SUM(D2:D32)'],
      ],
    },
    faqs: [
      { q: 'Why does Excel show ### for time difference?', a: 'When clock-out is past midnight, simple subtraction yields a negative time. Use =MOD(C2-B2,1)*24.' },
    ],
  },
  {
    id: 17,
    slug: '/blog/calculate-attendance-percentage-sql-php-java/',
    title: 'How to Calculate Attendance Percentage in SQL, PHP & Java (Code Guide)',
    category: 'Excel & Tech',
    metaTitle: 'Calculate Attendance Percentage in SQL, PHP & Java (Production Snippets)',
    metaDescription:
      'Copy-ready SQL GROUP BY queries, PHP PDO helpers, and Java methods to compute student and employee attendance percentages without integer-division bugs.',
    primaryKeyword: 'attendance percentage in sql',
    secondaryKeywords: ['attendance percentage in php', 'attendance percentage in java'],
    readTime: '7 min read',
    datePublished: '2026-12-17',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/attendance-percentage-formula/',
    targetCalculatorAnchor: 'open the interactive attendance formula solver',
    siblingBlogs: ['/blog/cumulative-attendance-meaning-formula/', '/blog/how-to-calculate-attendance-in-excel/'],
    featuredImage: '/illustrations/blog-guide-illustration.svg',
    featuredImageAlt: 'Developer code editor with database query and attendance percentage card',
    blufSummary:
      'In SQL, compute attendance percentage safely with ROUND(100.0 * SUM(CASE WHEN status = \'P\' THEN 1 WHEN status = \'H\' THEN 0.5 ELSE 0 END) / NULLIF(COUNT(*), 0), 2). Multiplying by 100.0 and guarding with NULLIF prevents integer truncation and divide-by-zero crashes.',
    sections: [
      {
        heading: 'Production SQL GROUP BY Query',
        paragraphs: [
          'SELECT student_id, ROUND(100.0 * SUM(CASE WHEN status = \'P\' THEN 1 WHEN status = \'H\' THEN 0.5 ELSE 0 END) / NULLIF(COUNT(*), 0), 2) AS attendance_pct FROM attendance_logs WHERE status <> \'HOLIDAY\' GROUP BY student_id;',
        ],
      },
      {
        heading: 'PHP & Java Helper Snippets',
        paragraphs: [
          'In PHP: $pct = $total > 0 ? round(($attended / $total) * 100, 2) : 0.0; In Java: double pct = total > 0 ? (attended * 100.0) / total : 0.0;',
        ],
      },
    ],
    table: {
      title: 'Common Developer Pitfalls & Fixes',
      headers: ['Bug', 'Cause', 'Fix'],
      rows: [
        ['Returns 0%', 'Integer division (35 / 50)', 'Multiply by 100.0 first'],
        ['ZeroDivisionError', 'Total classes = 0', 'Use NULLIF(total, 0) / ternary guard'],
      ],
    },
    faqs: [
      { q: 'Why does my SQL attendance query return 0?', a: 'PostgreSQL and SQL Server perform integer division when dividing two INT columns. Multiply by 100.0 before dividing.' },
    ],
  },
  {
    id: 18,
    slug: '/blog/cbse-icse-class-10-12-attendance-rules/',
    title: 'CBSE & ICSE Class 10 & 12 Attendance Rules (Registration Cutoff Guide)',
    category: 'School & Teachers',
    metaTitle: 'CBSE & ICSE Class 10 & 12 Attendance Rules — 75% Board Cutoff & Exemptions',
    metaDescription:
      'Complete guide to CBSE and ICSE 75% attendance rules for Class 10 and Class 12 board exams, cutoff dates, and medical exemption requests.',
    primaryKeyword: 'attendance required in class 12',
    secondaryKeywords: ['cbse registration attendance', 'icse class 10 attendance'],
    readTime: '6 min read',
    datePublished: '2026-12-18',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/75-attendance-calculator/',
    targetCalculatorAnchor: 'check board exam eligibility in the 75% calculator',
    siblingBlogs: ['/blog/teacher-guide-average-monthly-attendance-register/', '/blog/75-attendance-means-how-many-days/'],
    featuredImage: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    featuredImageAlt: 'High school student backpack and CBSE board exam admit card checklist',
    blufSummary:
      'Both CBSE and CISCE (ICSE/ISC) mandate at least 75% attendance in Class 10 and Class 12 up to the pre-board cutoff date to issue board exam admit cards. Condonation down to 60% requires verified medical emergencies or national-level sports certificates.',
    sections: [
      {
        heading: 'How Cutoff Dates Work for Class 10 & 12',
        paragraphs: [
          'Schools typically tabulate board attendance up to January 1 or January 15 before submitting final shortage lists to regional CBSE/CISCE offices.',
        ],
      },
    ],
    table: {
      title: 'CBSE & ICSE Board Attendance Guidelines',
      headers: ['Board', 'Minimum %', 'Condonation Floor', 'Authority'],
      rows: [
        ['CBSE Class 10 & 12', '75%', '60% (Medical/Sports)', 'Regional Officer / Chairman'],
        ['ICSE / ISC', '75%', '60% (Genuine Medical)', 'CISCE Chief Executive'],
      ],
    },
    faqs: [
      { q: 'Is 75% attendance compulsory in CBSE Class 12?', a: 'Yes, CBSE Examination Bye-Laws require 75% attendance for both Class 10 and Class 12 regular candidates.' },
    ],
  },
  {
    id: 19,
    slug: '/blog/teacher-guide-average-monthly-attendance-register/',
    title: 'How Teachers Calculate Average Monthly Attendance in School Registers',
    category: 'School & Teachers',
    metaTitle: 'How Teachers Calculate Average Monthly Attendance & Average No. on Roll',
    metaDescription:
      'Step-by-step teacher handbook for calculating Average Daily Attendance, Average Number on Roll, and Shaala Siddhi annual class percentages.',
    primaryKeyword: 'average attendance of students',
    secondaryKeywords: ['average no on roll during the month', 'shaala siddhi attendance'],
    readTime: '6 min read',
    datePublished: '2026-12-19',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/student-class-attendance-calculator/',
    targetCalculatorAnchor: 'open the whole-class register calculator',
    siblingBlogs: ['/blog/net-attendance-ratio-class-10-formula/', '/blog/cbse-icse-class-10-12-attendance-rules/'],
    featuredImage: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    featuredImageAlt: 'Teacher holding an attendance register with a monthly class bar chart',
    blufSummary:
      'Teachers calculate average monthly class attendance in three steps: sum daily student presences across the month, divide by working days to get Average Daily Attendance, then divide by Average Number on Roll and multiply by 100.',
    sections: [
      {
        heading: 'Calculating Average No. on Roll',
        paragraphs: [
          'If 44 students were enrolled at the start of the month and 2 new admissions joined midway, sum daily roll totals and divide by working days.',
        ],
      },
    ],
    table: {
      title: 'Monthly School Register Worked Summary',
      headers: ['Register Line Item', 'Sample Value', 'Calculation'],
      rows: [
        ['Total Student-Days Present', '880', 'Sum of daily present totals'],
        ['Working Days', '22', 'School open days'],
        ['Average Daily Attendance', '40.0', '880 ÷ 22'],
        ['Average No. on Roll', '45.0', 'Class strength'],
        ['Monthly Class Attendance %', '88.9%', '(40 ÷ 45) × 100'],
      ],
    },
    faqs: [
      { q: 'What is Average Daily Attendance in a register?', a: 'Total student-days attended during the month divided by the number of school working days.' },
    ],
  },
  {
    id: 20,
    slug: '/blog/net-attendance-ratio-class-10-formula/',
    title: 'What Is Net Attendance Ratio (Class 10) & How Is It Calculated?',
    category: 'School & Teachers',
    metaTitle: 'Net Attendance Ratio Class 10: Definition, Age Group & NCERT Formula',
    metaDescription:
      'NCERT Class 10 Economics answer guide: What is Net Attendance Ratio (NAR), which 14–15 age group is included, and how to calculate NAR.',
    primaryKeyword: 'net attendance ratio class 10',
    secondaryKeywords: ['which age group is included for net attendance ratio', 'net attendance ratio formula'],
    readTime: '4 min read',
    datePublished: '2026-12-19',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/student-class-attendance-calculator/',
    targetCalculatorAnchor: 'compute Net Attendance Ratio in our Student & Class calculator',
    siblingBlogs: ['/blog/teacher-guide-average-monthly-attendance-register/', '/blog/cbse-icse-class-10-12-attendance-rules/'],
    featuredImage: '/illustrations/blog-guide-illustration.svg',
    featuredImageAlt: 'Educational infographic showing 14-15 years school age cohort',
    blufSummary:
      'Net Attendance Ratio (Class 10 NCERT Economics) is the total number of children in the 14–15 years age group attending school as a percentage of total number of children in that same 14–15 age group. Formula: NAR = (Attending Children Age 14–15 ÷ Total Children Age 14–15) × 100.',
    sections: [
      {
        heading: 'Exam-Ready 3-Mark Answer Format',
        paragraphs: [
          'State the exact 14–15 years age group (updated from 6–10 in older textbooks to 14–15 in current NCERT Class 10 Development chapter), write the ratio formula, and include a clear percentage example.',
        ],
      },
    ],
    table: {
      title: 'NAR Quick Reference (Class 10 Economics)',
      headers: ['Metric', 'Age Cohort', 'Meaning'],
      rows: [
        ['Net Attendance Ratio', '14–15 years', '% of 14–15 yr kids attending secondary school'],
        ['Literacy Rate', '7+ years', '% of people aged 7+ who can read & write'],
      ],
    },
    faqs: [
      { q: 'Which age group is included for Net Attendance Ratio in Class 10?', a: 'The 14 and 15 years age group (secondary school age cohort) per NCERT Class 10 Economics.' },
    ],
  },
  {
    id: 21,
    slug: '/blog/why-attendance-calculated-21-to-20-payroll/',
    title: 'Why Attendance Is Calculated 21st to 20th in Companies (+ Salary Math)',
    category: 'HR & Payroll',
    metaTitle: 'Why Attendance Is Calculated 21st to 20th in Companies (+ Salary Proration)',
    metaDescription:
      'Learn why HR teams use the 21st-to-20th payroll attendance cutoff cycle, how salary proration works, and how to handle 28-day overtime.',
    primaryKeyword: 'why attendance is calculated 21-20 in companies',
    secondaryKeywords: ['salary from attendance', '21-20 attendance cycle'],
    readTime: '6 min read',
    datePublished: '2026-12-20',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/employee-hr-attendance-calculator/',
    targetCalculatorAnchor: 'open the 21-to-20 HR payroll calculator',
    siblingBlogs: ['/blog/bpo-attendance-shrinkage-biometric-guide/', '/blog/time-attendance-overtime-excel-formula/'],
    featuredImage: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    featuredImageAlt: 'Calendar highlighting 21st to 20th payroll span flowing into salary slip',
    blufSummary:
      'Companies calculate attendance from the 21st of the previous month to the 20th of the current month so payroll teams have 8–10 buffer days before the 1st to reconcile biometric logs, approve leaves and overtime, and process bank salary transfers on time.',
    sections: [
      {
        heading: 'Operational Benefits of the 21st–20th Cutoff',
        paragraphs: [
          'Without a mid-month freeze, missing punches on the 30th or 31st would delay salary disbursement into the next month. Overtime or LOP between the 21st and month-end simply rolls cleanly into the next cycle.',
        ],
      },
    ],
    table: {
      title: 'Sample 21st–20th Payroll Proration',
      headers: ['Cycle Dates', 'Total Days', 'Paid Days', 'Gross ₹40,000 -> Net'],
      rows: [
        ['21 Nov – 20 Dec', '30 days', '30 days', '₹40,000'],
        ['21 Nov – 20 Dec', '30 days', '27.5 days', '₹36,667'],
      ],
    },
    faqs: [
      { q: 'What happens to absences between the 21st and 31st?', a: 'They are captured in the next payroll window (21st to 20th of the following month) and adjusted in the next salary.' },
    ],
  },
  {
    id: 22,
    slug: '/blog/bpo-attendance-shrinkage-biometric-guide/',
    title: 'How to Calculate BPO Attendance Shrinkage % & Biometric Late Marks',
    category: 'HR & Payroll',
    metaTitle: 'How to Calculate BPO Attendance Shrinkage % & Biometric Late Marks',
    metaDescription:
      'Complete BPO workforce management guide: internal vs external shrinkage formulas, unplanned absenteeism %, biometric late-mark slabs, and attendance bonus.',
    primaryKeyword: 'how to calculate attendance shrinkage percentage',
    secondaryKeywords: ['biometric attendance', 'late attendance percentage', 'bpo attendance rate'],
    readTime: '6 min read',
    datePublished: '2026-12-20',
    dateModified: '2026-12-21',
    targetCalculatorSlug: '/employee-hr-attendance-calculator/',
    targetCalculatorAnchor: 'open the BPO Shrinkage & HR calculator',
    siblingBlogs: ['/blog/why-attendance-calculated-21-to-20-payroll/', '/blog/time-attendance-overtime-excel-formula/'],
    featuredImage: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    featuredImageAlt: 'BPO operations headset and shift timeline comparing planned vs actual hours',
    blufSummary:
      'BPO attendance shrinkage measures rostered hours lost to absenteeism and tardiness: Shrinkage % = (Total Lost Hours ÷ Total Scheduled Hours) × 100. Separating external shrinkage (absenteeism, leave) from internal shrinkage (breaks, coaching) helps operations managers staff queues accurately.',
    sections: [
      {
        heading: 'External vs Internal Shrinkage Formulas',
        paragraphs: [
          'External shrinkage covers unplanned absences, planned PTO, and sick leaves. Internal shrinkage covers team huddles, training, system downtime, and extra breaks.',
        ],
      },
      {
        heading: 'Biometric Late-Mark & Bonus Slabs',
        paragraphs: [
          'Many operations policies enforce a 10–15 minute grace window where 3 late marks deduct 0.5 day or disqualify monthly attendance bonuses.',
        ],
      },
    ],
    table: {
      title: 'BPO Shrinkage Calculation Breakdown',
      headers: ['Component', 'Hours', 'Formula Share'],
      rows: [
        ['Total Rostered Hours', '2,000 hrs', 'Denominator'],
        ['Unplanned Absent + Late', '120 hrs', '6.0% Attendance Shrinkage'],
        ['Training + Meetings', '160 hrs', '8.0% Internal Shrinkage'],
        ['Total Shrinkage', '280 hrs', '14.0% Overall Shrinkage'],
      ],
    },
    faqs: [
      { q: 'What is a good BPO attendance shrinkage percentage?', a: 'Unplanned attendance-only shrinkage is typically targeted below 6%–8%, while total shrinkage (including paid leave & training) ranges from 15%–25%.' },
    ],
  },
];

const ALL_EXPANSIONS = { ...BLOG_EXPANSIONS_PART_1, ...BLOG_EXPANSIONS_PART_2 };

export const BLOG_POSTS: BlogPostSpec[] = BASE_BLOG_POSTS.map((post) => {
  const customExp = ALL_EXPANSIONS[post.id];
  const deep = buildDeepKeywordSections({
    title: post.title,
    category: post.category,
    primaryKeyword: post.primaryKeyword,
    secondaryKeywords: post.secondaryKeywords,
    targetCalculatorAnchor: post.targetCalculatorAnchor,
  });

  const mergedSections = [
    ...post.sections,
    ...(customExp?.extraSections ?? []),
    ...deep.sections,
  ];
  const mergedFaqs = [
    ...post.faqs,
    ...(customExp?.extraFaqs ?? []),
    ...deep.extraFaqs,
  ];
  const mergedRows = [
    ...post.table.rows,
    ...(customExp?.extraRows ?? []),
  ];

  // Calculate dynamic read time (~200 wpm)
  const textBlob = [
    post.title,
    post.blufSummary,
    ...mergedSections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ...mergedFaqs.flatMap((f) => [f.q, f.a]),
  ].join(' ');
  const wordCount = textBlob.trim().split(/\s+/).length;
  const readMins = Math.max(8, Math.round(wordCount / 200));

  return {
    ...post,
    readTime: `${readMins} min read`,
    sections: mergedSections,
    faqs: mergedFaqs,
    table: {
      ...post.table,
      rows: mergedRows,
    },
  };
});

export const BLOG_MAP: Record<string, BlogPostSpec> = Object.fromEntries(
  BLOG_POSTS.map((b) => [b.slug, b])
);
