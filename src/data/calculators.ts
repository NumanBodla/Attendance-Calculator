export type CalculatorEngineType =
  | 'home-multi'
  | 'target-75'
  | 'bunk-planner'
  | 'monthly-calendar'
  | 'student-class'
  | 'saveetha'
  | 'srm'
  | 'vit-ffcs'
  | 'kl-ltps'
  | 'lpu-ums'
  | 'university-hub'
  | 'excel-builder'
  | 'hr-payroll'
  | 'formula-solver'
  | 'hinglish';

export interface CalcFAQ {
  q: string;
  a: string;
}

export interface CalcTableData {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CalcExample {
  title: string;
  inputSummary: string;
  mathSteps: string;
  outcome: string;
}

export interface CalculatorPageSpec {
  slug: string; // e.g. '/' or '/75-attendance-calculator/'
  shortName: string;
  siloName: string;
  siloSlug: string;
  engine: CalculatorEngineType;
  defaultTarget: number;
  defaultAttended: number;
  defaultTotal: number;
  metaTitle: string;
  metaDescription: string;
  dateModified?: string;
  h1: string;
  heroSubtitle: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  // 15-Section Blueprint Content
  overviewBluf: string;
  benefits: { title: string; desc: string }[];
  guideSteps: { name: string; text: string }[];
  formula: {
    equation: string;
    variables: string[];
    explanation: string;
  };
  simpleFormula: {
    ruleOfThumb: string;
    quickExamples: string[];
  };
  examples: CalcExample[];
  referenceTable: CalcTableData;
  accuracyNotes: string[];
  detailsList: { heading: string; body: string }[];
  relationships: { label: string; targetSlug: string; anchorText: string; summary: string }[];
  applications: { role: string; desc: string; linkSlug: string }[];
  relatedCalculators: string[]; // slugs
  relatedBlogs: string[]; // slugs
  faqs: CalcFAQ[];
  securityNote: string;
  illustrationHero: string;
  illustrationHeroAlt: string;
  illustrationFormula: string;
  illustrationFormulaAlt: string;
  illustrationDetails: string;
  illustrationDetailsAlt: string;
}

export const CALCULATOR_PAGES: CalculatorPageSpec[] = [
  {
    slug: '/',
    shortName: 'Attendance Calculator',
    siloName: 'Calculators',
    siloSlug: '/sitemap/',
    engine: 'home-multi',
    defaultTarget: 75,
    defaultAttended: 38,
    defaultTotal: 48,
    metaTitle: 'Attendance Calculator Online — 75% Target & Bunk Planner',
    metaDescription:
      'Free online attendance calculator for schools, colleges, Excel, and HR payroll. Check attendance %, 75% recovery classes, and safe bunks fast.',
    dateModified: '2026-12-25',
    h1: 'Attendance Calculator — Instant Percentage, 75% Target & Safe Bunks',
    heroSubtitle:
      'Switch between Simple Percentage, 75% Rule, Safe Bunk Planner, and Monthly Calendar modes with zero-reload live results.',
    primaryKeyword: 'attendance calculator',
    secondaryKeywords: ['attendance percentage calculator', 'attendance calculator online', 'attendance calculator app'],
    overviewBluf:
      'An attendance calculator divides your attended classes or working days by total sessions held and multiplies by 100 to show your exact attendance percentage. It also computes consecutive classes needed to reach 75%–85% university thresholds or safe classes you can skip without falling below eligibility.',
    benefits: [
      { title: 'Zero-Reload <5ms Math', desc: 'Instant percentage, recovery streaks, and bunk margins update live on every keystroke without submitting forms.' },
      { title: 'Custom 65% to 90% Targets', desc: 'Switch effortlessly between CBSE/AICTE 75%, Saveetha 80%, KL University 85%, or Delhi University 66.67% rules.' },
      { title: 'Offline PWA + Local Save', desc: 'Install directly as a lightweight app and keep your recent class counts stored privately in browser localStorage.' },
    ],
    guideSteps: [
      { name: 'Select Calculator Mode', text: 'Pick Simple %, 75% Target, Safe Bunk Planner, or Monthly Calendar inside the hero widget.' },
      { name: 'Enter Attended & Total Classes', text: 'Type total classes you attended and total classes conducted so far (excluding declared holidays).' },
      { name: 'Choose Your Target Percentage', text: 'Tap 75%, 80%, 85%, or enter a custom threshold to view exact recovery classes or safe bunks.' },
    ],
    formula: {
      equation: 'Attendance % = (Classes Attended ÷ Total Classes Conducted) × 100',
      variables: ['A = Classes or days attended', 'T = Total working classes conducted', 'P = Target percentage as decimal (e.g. 0.75)'],
      explanation: 'To compute recovery classes when below target: ceil((P × T − A) ÷ (1 − P)). To compute safe bunks when at or above target: floor((A ÷ P) − T).',
    },
    simpleFormula: {
      ruleOfThumb: 'For a 75% target, attend at least 3 out of every 4 classes. Every 1 missed class requires 3 attended classes to stay at 75%.',
      quickExamples: ['30 of 40 classes = 75.0%', '36 of 45 classes = 80.0% (3 safe bunks)', '32 of 50 classes = 64.0% (attend 22 more)'],
    },
    examples: [
      {
        title: 'College Student Aiming for 75%',
        inputSummary: 'Attended = 30, Total = 50, Target = 75%',
        mathSteps: 'Current = (30 ÷ 50) × 100 = 60.0%. Needed = ceil((0.75 × 50 − 30) ÷ 0.25) = ceil(7.5 ÷ 0.25) = 30.',
        outcome: 'Attend 30 consecutive classes to reach 60 / 80 = 75.0%.',
      },
      {
        title: 'Safe Bunk Margin Above 75%',
        inputSummary: 'Attended = 45, Total = 50, Target = 75%',
        mathSteps: 'Current = 90.0%. Safe Bunks = floor((45 ÷ 0.75) − 50) = floor(60 − 50) = 10.',
        outcome: 'You can safely skip 10 upcoming classes and remain at 45 / 60 = 75.0%.',
      },
    ],
    referenceTable: {
      title: 'Quick 75% Attendance Lookup Chart',
      headers: ['Total Classes Held', 'Min Classes for 75%', 'Max Allowed Absences (25%)', 'Status at 80%'],
      rows: [
        ['40 classes', '30 classes', '10 classes', '32 classes'],
        ['60 classes', '45 classes', '15 classes', '48 classes'],
        ['90 classes', '68 classes', '22 classes', '72 classes'],
        ['120 classes', '90 classes', '30 classes', '96 classes'],
        ['180 classes', '135 classes', '45 classes', '144 classes'],
      ],
    },
    accuracyNotes: [
      'Required recovery classes always round UP using Math.ceil() so you never fall short at 74.9%.',
      'Safe bunks always round DOWN using Math.floor() so skipping the suggested classes keeps you strictly ≥ target.',
      'Edge cases like 0 total classes, attended > total, and unreachable 100% targets are validated inline without NaN errors.',
    ],
    detailsList: [
      { heading: 'Holidays & Cancelled Lectures', body: 'Official public holidays and cancelled classes are excluded from both numerator (A) and denominator (T) in school and college registers.' },
      { heading: 'Medical Condonation & Duty Leave', body: 'Most UGC/AICTE institutions allow condonation between 65% and 74% with medical certificates or approved On-Duty (OD) forms.' },
    ],
    relationships: [
      { label: '75% Eligibility Target', targetSlug: '/75-attendance-calculator/', anchorText: '75% attendance calculator', summary: 'Connects raw percentages to CBSE, AICTE, and UGC exam admit-card eligibility.' },
      { label: 'Safe Bunk Planning', targetSlug: '/bunk-calculator/', anchorText: 'class bunk calculator', summary: 'Converts surplus percentage points into exact skippable lectures per week.' },
      { label: 'University Slot Weightage', targetSlug: '/university-attendance-calculators/', anchorText: 'all university attendance rules', summary: 'Maps general percentage math to Saveetha 80%, KLU 85%, and VIT FFCS lab slots.' },
      { label: 'Spreadsheet & Payroll Math', targetSlug: '/excel-attendance-calculator/', anchorText: 'Excel attendance formula builder', summary: 'Extends daily present/absent counts into automated COUNTIF sheets and 21–20 HR cycles.' },
    ],
    applications: [
      { role: 'College & BTech Students', desc: 'Track 75%–85% eligibility, safe bunks, lab vs theory slots, and recovery streaks.', linkSlug: '/75-attendance-calculator/' },
      { role: 'School Students (CBSE/ICSE)', desc: 'Verify Class 10 & 12 board exam 75% registration cutoffs and Net Attendance Ratio.', linkSlug: '/student-class-attendance-calculator/' },
      { role: 'Teachers & School Admins', desc: 'Compute monthly register averages, Average No. on Roll, and class attendance rates.', linkSlug: '/monthly-attendance-calculator/' },
      { role: 'HR, Payroll & BPO Ops', desc: 'Calculate biometric logs, 21-to-20 salary cycles, half-day deductions, and shrinkage %.', linkSlug: '/employee-hr-attendance-calculator/' },
      { role: 'Excel & Google Sheets Users', desc: 'Automate registers with COUNTIF, half-day 0.5 weights, and conditional formatting.', linkSlug: '/excel-attendance-calculator/' },
      { role: 'Developers & ERP Teams', desc: 'Implement SQL SUM(CASE), PHP, and Java attendance calculation formulas cleanly.', linkSlug: '/attendance-percentage-formula/' },
    ],
    relatedCalculators: ['/75-attendance-calculator/', '/bunk-calculator/', '/saveetha-attendance-calculator/', '/excel-attendance-calculator/'],
    relatedBlogs: ['/blog/how-to-calculate-attendance-percentage/', '/blog/75-attendance-means-how-many-days/', '/blog/how-many-classes-can-i-bunk/'],
    faqs: [
      { q: 'How do you calculate attendance percentage?', a: 'Divide the number of classes or days attended by the total number of classes or working days held, then multiply by 100. Formula: Attendance % = (Attended ÷ Total) × 100. For example, 42 out of 50 classes equals 84%.' },
      { q: '75% attendance means how many days in school or college?', a: '75% attendance equals three-quarters of total working days. Out of 60 days you need 45 days; out of 90 days you need 68 days; out of 120 days you need 90 days; and out of 200 school days you need 150 present days.' },
      { q: 'How to calculate how many classes are needed to reach 75% attendance?', a: 'Use the recovery formula: Required Classes = ceil((0.75 × Total − Attended) ÷ (1 − 0.75)). If you attended 30 of 50 classes (60%), you need 30 consecutive classes to reach 60/80 = 75%.' },
      { q: 'How to calculate how many classes you can bunk safely?', a: 'Use the safe-margin formula: Safe Bunks = floor((Attended ÷ Target) − Total). With 45 attended out of 50 classes and a 75% goal, you can skip floor(60 − 50) = 10 classes safely.' },
      { q: 'How is attendance percentage calculated in Excel?', a: 'Use =(COUNTIF(B2:AF2,"P") + 0.5*COUNTIF(B2:AF2,"H")) / COUNTA(B2:AF2) and format the cell as Percentage (%). Replace COUNTA with COUNTIF(B2:AF2,"<>WO") to exclude weekly offs.' },
      { q: 'Does this attendance calculator store my personal data?', a: 'No. All calculations run 100% client-side in your browser memory and optional localStorage convenience rows never leave your device.' },
    ],
    securityNote: 'All inputs and saved subject rows stay 100% inside your browser memory and localStorage — zero personal or academic records are uploaded to any server.',
    illustrationHero: '/illustrations/hero-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'Interactive attendance calculator gauge showing 75% safe zone',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Visual diagram of attendance percentage calculation formula',
    illustrationDetails: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    illustrationDetailsAlt: 'Attendance calculator use cases for students, teachers, Excel, and HR',
  },
  {
    slug: '/75-attendance-calculator/',
    shortName: '75% Attendance Calculator',
    siloName: 'Goal & Bunk',
    siloSlug: '/75-attendance-calculator/',
    engine: 'target-75',
    defaultTarget: 75,
    defaultAttended: 32,
    defaultTotal: 50,
    metaTitle: '75% Attendance Calculator — Classes Needed & Day Chart',
    metaDescription:
      'Use our 75% attendance calculator to find exact consecutive classes needed to reach 75% or safe classes to skip, plus a 75% of X days converter.',
    dateModified: '2026-12-24',
    h1: '75% Attendance Calculator — Check Classes Needed & Safe Margin',
    heroSubtitle:
      'Built for UGC, AICTE, CBSE, and university 75% rules with an instant "75% of X Days" converter.',
    primaryKeyword: '75 attendance calculator',
    secondaryKeywords: ['attendance calculator 75', '75 percent attendance calculator', '75 attendance means how many days', '75 attendance rule'],
    overviewBluf:
      'A 75% attendance calculator determines whether your current attendance meets the mandatory 3-out-of-4 threshold required by CBSE, ICSE, UGC, and AICTE colleges. Below 75%, it computes the exact consecutive classes needed to recover; above 75%, it tells you how many classes you can miss safely.',
    benefits: [
      { title: 'Exact Recovery Streak', desc: 'Know the exact number of back-to-back lectures required to cross 75.0% before internal exams.' },
      { title: 'Built-in Days Converter', desc: 'Instantly see what 75% equals out of 30, 60, 90, 100, 180, or 200 total academic days.' },
      { title: 'Condonation Band Alerts', desc: 'Clearly highlights the 65%–74% medical condonation zone versus sub-65% detention risk.' },
    ],
    guideSteps: [
      { name: 'Input Classes Attended', text: 'Enter the exact number of lectures or school days marked Present so far.' },
      { name: 'Input Total Classes Held', text: 'Enter total working classes conducted to date, excluding holidays.' },
      { name: 'Check Recovery or Day Target', text: 'View your consecutive classes needed or use the 75% of X Days quick converter.' },
    ],
    formula: {
      equation: 'Needed Classes = ceil((0.75 × Total − Attended) ÷ 0.25)',
      variables: ['0.75 = Mandatory 75% threshold', '0.25 = (1 − 0.75) net gain per attended class', 'ceil() = Always round up to whole classes'],
      explanation: 'Every future attended class adds +1 to both numerator and denominator, closing 0.25 of the 75% deficit per class.',
    },
    simpleFormula: {
      ruleOfThumb: 'Multiply your Total Classes by 3, then subtract 4 × Attended. Wait — even simpler: (0.75 × T − A) × 4 gives exact classes needed!',
      quickExamples: ['Short by 1 class on 75% pace? Attend 3 extra classes', '75% of 100 days = 75 days', '75% of 180 days = 135 days'],
    },
    examples: [
      {
        title: 'Mid-Semester Recovery from 64%',
        inputSummary: 'Attended = 32, Total = 50, Target = 75%',
        mathSteps: 'Deficit = 37.5 − 32 = 5.5. Recovery = ceil(5.5 ÷ 0.25) = 22 classes.',
        outcome: 'Attend 22 straight classes to reach 54 / 72 = 75.0%.',
      },
      {
        title: 'Borderline 72% Recovery',
        inputSummary: 'Attended = 72, Total = 100, Target = 75%',
        mathSteps: 'Deficit = 75 − 72 = 3. Recovery = 3 × 4 = 12 classes.',
        outcome: 'Attend 12 straight classes to reach 84 / 112 = 75.0%.',
      },
    ],
    referenceTable: {
      title: '75% Attendance Means How Many Days? (Full Chart)',
      headers: ['Total Working Days / Classes', 'Minimum Present Days (75%)', 'Allowed Absences (25%)', 'Condonation Floor (65%)'],
      rows: [
        ['30 days', '23 days', '7 days', '20 days'],
        ['60 days', '45 days', '15 days', '39 days'],
        ['90 days', '68 days', '22 days', '59 days'],
        ['100 days', '75 days', '25 days', '65 days'],
        ['180 days', '135 days', '45 days', '117 days'],
        ['200 days', '150 days', '50 days', '130 days'],
      ],
    },
    accuracyNotes: [
      'Uses ceil() for recovery classes so 74.9% never displays as "safe" for strict automated ERP cutoffs.',
      'In (0.75 × T − A) ÷ 0.25, dividing by 0.25 is mathematically identical to multiplying the deficit by 4.',
      'Supports custom adjustment if your department requires 75.5% or 80%.',
    ],
    detailsList: [
      { heading: 'UGC & AICTE 75% Mandate', body: 'Most Indian engineering and degree universities mandate 75% aggregate or per-subject attendance to appear in End-Semester Examinations.' },
      { heading: 'CBSE & ICSE Board Cutoffs', body: 'CBSE and CISCE count attendance up to the registration cutoff date; medical exemptions typically cover up to 10%–15% shortage with principal approval.' },
    ],
    relationships: [
      { label: 'Class Bunk Planner', targetSlug: '/bunk-calculator/', anchorText: 'class bunk planner', summary: 'Once above 75%, switch to the bunk planner to model weekly skip limits.' },
      { label: 'General Attendance Hub', targetSlug: '/', anchorText: 'general attendance percentage calculator', summary: 'Return to the main multi-mode calculator for monthly or custom goals.' },
      { label: 'University Calculators', targetSlug: '/saveetha-attendance-calculator/', anchorText: 'Saveetha 80% & university tools', summary: 'Check stricter 80%–85% rules at Saveetha, SRM, VIT, and KL University.' },
    ],
    applications: [
      { role: 'BTech & Degree Students', desc: 'Track per-subject 75% thresholds before mid-terms and final hall tickets.', linkSlug: '/srm-attendance-calculator/' },
      { role: 'CBSE Class 10 & 12', desc: 'Check 75% board exam eligibility before the January cutoff.', linkSlug: '/blog/cbse-icse-class-10-12-attendance-rules/' },
      { role: 'Medical Condonation Planning', desc: 'Calculate exact gap to cross the 65%–74% condonation zone.', linkSlug: '/blog/below-75-attendance-consequences-condonation/' },
    ],
    relatedCalculators: ['/', '/bunk-calculator/', '/srm-attendance-calculator/', '/vit-attendance-calculator/'],
    relatedBlogs: ['/blog/75-attendance-means-how-many-days/', '/blog/below-75-attendance-consequences-condonation/', '/blog/cbse-icse-class-10-12-attendance-rules/'],
    faqs: [
      { q: '75% attendance means how many days out of 100?', a: '75% out of 100 days equals 75 present days and up to 25 permitted absences.' },
      { q: 'Why does missing 1 class require 3 attended classes to maintain 75%?', a: 'Because 75% is a 3:1 ratio of present to absent classes. Each absence needs 3 presences to keep the overall 3-of-4 balance intact.' },
      { q: 'What happens if my attendance is 72% or 74%?', a: 'In many colleges, 65%–74% falls in the condonation band where a medical certificate or condonation fee grants exam permission. Check your academic handbook.' },
      { q: 'How many classes can I miss in a 90-day semester for 75%?', a: 'You can miss at most 22 classes out of 90 (attending 68/90 = 75.56%). Missing 23 leaves you at 67/90 = 74.44%.' },
      { q: 'Is 74.6% rounded up to 75% by university ERPs?', a: 'Most automated college ERPs (such as SRM, VIT, and JNTUH portals) enforce strict >= 75.00% checks without rounding up 74.6%.' },
    ],
    securityNote: 'Private browser-only calculation. No login, roll number, or university ERP credentials requested.',
    illustrationHero: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationHeroAlt: '75 percent attendance safe bunk and recovery meter illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Visual diagram of 75 percent recovery formula',
    illustrationDetails: '/illustrations/university-attendance-calculator-illustration.svg',
    illustrationDetailsAlt: 'University and school 75 percent eligibility chart illustration',
  },
  {
    slug: '/bunk-calculator/',
    shortName: 'Class Bunk Calculator',
    siloName: 'Goal & Bunk',
    siloSlug: '/bunk-calculator/',
    engine: 'bunk-planner',
    defaultTarget: 75,
    defaultAttended: 46,
    defaultTotal: 52,
    metaTitle: 'Class Bunk Calculator — Check Safe Classes You Can Skip',
    metaDescription:
      'Interactive class bunk calculator with a live Skip X Classes slider. See how many lectures you can skip safely without dropping below 75% or 80%.',
    dateModified: '2026-12-24',
    h1: 'Class Bunk Calculator — Check Safe Bunks & Skip Simulator',
    heroSubtitle:
      'Simulate skipping upcoming lectures with a live slider and see your updated percentage before you miss class.',
    primaryKeyword: 'bunk calculator',
    secondaryKeywords: ['class bunk calculator', 'how many classes can i skip', 'safe bunk calculator'],
    overviewBluf:
      'A class bunk calculator computes the maximum number of upcoming classes you can skip while keeping your attendance at or above your target threshold (75%, 80%, or 85%). Using floor((Attended ÷ Target) − Total), it prevents accidental drops into the shortage zone.',
    benefits: [
      { title: 'Live Skip-Class Slider', desc: 'Drag the simulator slider to preview your percentage after skipping 1, 3, 5, or 10 classes.' },
      { title: 'Weekly Bunk Budget', desc: 'Calculates how many weeks of buffer you have based on your classes per week.' },
      { title: 'Lab Weightage Warning', desc: 'Reminders that 2-hour or 3-hour practical labs count for multiple hours in college ERPs.' },
    ],
    guideSteps: [
      { name: 'Enter Current Attendance', text: 'Type classes attended and total classes conducted so far.' },
      { name: 'Set Target Threshold', text: 'Select 75%, 80%, or 85% depending on your college rule.' },
      { name: 'Test With the Skip Slider', text: 'Slide the "Skip X Classes" control to verify your new percentage stays safe.' },
    ],
    formula: {
      equation: 'Safe Bunks = floor((Attended ÷ TargetRatio) − Total)',
      variables: ['Attended = Current present classes', 'Total = Current conducted classes', 'TargetRatio = 0.75, 0.80, or 0.85'],
      explanation: 'Skipping B classes leaves Attended unchanged while Total increases to Total + B. Setting Attended ÷ (Total + B) ≥ TargetRatio yields B ≤ (Attended ÷ TargetRatio) − Total.',
    },
    simpleFormula: {
      ruleOfThumb: 'At 75% target, divide your attended classes by 3, then subtract your already missed classes. That equals safe bunks left!',
      quickExamples: ['45 attended, 5 missed -> (45 ÷ 3) − 5 = 10 safe bunks', '60 attended, 10 missed -> (60 ÷ 3) − 10 = 10 safe bunks'],
    },
    examples: [
      {
        title: 'Planning a 3-Day Trip (6 Classes)',
        inputSummary: 'Attended = 51, Total = 56 (91.1%), Target = 75%',
        mathSteps: 'Safe Bunks = floor((51 ÷ 0.75) − 56) = floor(68 − 56) = 12 classes.',
        outcome: 'Skipping 6 classes drops you to 51 / 62 = 82.3% — completely safe with 6 bunks left.',
      },
      {
        title: '80% Saveetha Bunk Check',
        inputSummary: 'Attended = 44, Total = 50 (88.0%), Target = 80%',
        mathSteps: 'Safe Bunks = floor((44 ÷ 0.80) − 50) = floor(55 − 50) = 5 classes.',
        outcome: 'You can bunk 5 classes and stay at 44 / 55 = 80.0%.',
      },
    ],
    referenceTable: {
      title: 'Safe Bunks Remaining by Current Attendance (75% Goal)',
      headers: ['Attended / Total', 'Current %', 'Safe Bunks Left', '% After Using All Safe Bunks'],
      rows: [
        ['30 / 40', '75.0%', '0 bunks', '75.0%'],
        ['42 / 50', '84.0%', '6 bunks', '75.0%'],
        ['54 / 60', '90.0%', '12 bunks', '75.0%'],
        ['72 / 80', '90.0%', '16 bunks', '75.0%'],
        ['90 / 100', '90.0%', '20 bunks', '75.0%'],
      ],
    },
    accuracyNotes: [
      'Always uses floor() so fractional bunks (e.g., 4.6) report 4 safe bunks, preventing a dip to 74.8%.',
      'Lab sessions often carry 2 or 3 attendance hours per session; count each lab as 2–3 units if your portal tracks hours.',
      'End-of-semester cancelled lectures reduce remaining buffer if total classes stop early.',
    ],
    detailsList: [
      { heading: 'Theory vs Lab Bunk Impact', body: 'Missing one 2-hour practical lab impacts your attendance twice as fast as missing a 1-hour lecture in credit/hour-based ERPs like VIT and SRM.' },
      { heading: 'What If You Over-Bunk?', body: 'Each class skipped beyond your safe buffer requires 3 consecutive attended classes (at 75%) or 4 consecutive classes (at 80%) to recover.' },
    ],
    relationships: [
      { label: '75% Recovery Calculator', targetSlug: '/75-attendance-calculator/', anchorText: '75% attendance recovery calculator', summary: 'Switch here if you over-bunked and need a recovery streak.' },
      { label: 'VIT FFCS Theory & Lab', targetSlug: '/vit-attendance-calculator/', anchorText: 'VIT FFCS attendance calculator', summary: 'Model separate Theory and 2-hour Lab slots.' },
      { label: 'How Many Classes Can I Bunk Guide', targetSlug: '/blog/how-many-classes-can-i-bunk/', anchorText: 'weekly bunk planning strategy guide', summary: 'Read full weekly bunk strategies for 75% and 80% targets.' },
    ],
    applications: [
      { role: 'Hackathon & Fest Leaves', desc: 'Check whether skipping 2 days of classes keeps you eligible before applying for OD.', linkSlug: '/lpu-attendance-calculator/' },
      { role: '80% & 85% Campuses', desc: 'See how rapidly safe bunks shrink when the threshold rises from 75% to 85%.', linkSlug: '/kl-university-attendance-calculator/' },
    ],
    relatedCalculators: ['/75-attendance-calculator/', '/', '/saveetha-attendance-calculator/', '/kl-university-attendance-calculator/'],
    relatedBlogs: ['/blog/how-many-classes-can-i-bunk/', '/blog/below-75-attendance-consequences-condonation/', '/blog/75-attendance-means-how-many-days/'],
    faqs: [
      { q: 'How to calculate how many classes I can bunk safely?', a: 'Use Safe Bunks = floor((Attended ÷ Target) − Total). At 75% (0.75) with 45 attended of 50 total, floor((45 ÷ 0.75) − 50) = 10 classes can be skipped safely.' },
      { q: 'How many classes can I skip out of 40 for 75%?', a: 'You can skip at most 10 classes out of 40 (attending 30/40 = 75%).' },
      { q: 'Why does 80% attendance allow so many fewer bunks than 75%?', a: 'At 75% you can miss 1 in 4 classes (25%). At 80% you can only miss 1 in 5 classes (20%), reducing your skip budget by 20%.' },
      { q: 'Should I count medical leave in safe bunks?', a: 'Keep at least 2–3 unspent safe bunks as an emergency buffer for illness or transport delays rather than spending down to exact 75.0%.' },
      { q: 'Does bunking a 2-hour lab count as 1 or 2 classes?', a: 'In hour-based university ERPs (SRM, VIT, Saveetha), missing a 2-hour lab counts as 2 hours absent.' },
    ],
    securityNote: 'Zero tracking of skip plans — all slider simulations run locally inside your browser tab.',
    illustrationHero: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationHeroAlt: 'Safe bunk meter showing green skip zone vs red recovery zone',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Safe bunk formula diagram',
    illustrationDetails: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    illustrationDetailsAlt: 'Student bunk planner and college scenarios illustration',
  },
  {
    slug: '/monthly-attendance-calculator/',
    shortName: 'Monthly Attendance Calculator',
    siloName: 'School & Monthly',
    siloSlug: '/monthly-attendance-calculator/',
    engine: 'monthly-calendar',
    defaultTarget: 75,
    defaultAttended: 19,
    defaultTotal: 22,
    metaTitle: 'Monthly Attendance Calculator — Calendar & Half-Day Tool',
    metaDescription:
      'Click dates on our interactive monthly attendance calendar to mark Present, Absent, Half-Day (0.5), or Holiday and get instant monthly percentage.',
    dateModified: '2026-12-23',
    h1: 'Monthly Attendance Calculator — Interactive Attendance Calendar',
    heroSubtitle:
      'Tap any calendar day to cycle Present (P), Half-Day (0.5), Absent (A), or Holiday/Off and compute your monthly percentage.',
    primaryKeyword: 'monthly attendance calculator',
    secondaryKeywords: ['attendance calendar', 'average attendance during the month', 'monthly attendance percentage'],
    overviewBluf:
      'A monthly attendance calculator computes attendance percentage across a single calendar month by excluding holidays and weekly offs from working days and counting half-days as 0.5 present units. It helps students, teachers, and office teams track monthly averages accurately.',
    benefits: [
      { title: 'Interactive Clickable Calendar', desc: 'Toggle every date between Present, Absent, Half-Day (0.5), and Holiday with instant color feedback.' },
      { title: 'Automatic Holiday Exclusion', desc: 'Marked holidays and Sundays drop out of total working days automatically.' },
      { title: 'Half-Day (0.5) Precision', desc: 'Accurately handles school half-days and corporate 0.5 leave policies.' },
    ],
    guideSteps: [
      { name: 'Pick Month Length', text: 'Select 28, 30, or 31 days (Sundays default to Off/Holiday).' },
      { name: 'Tap Dates to Toggle Status', text: 'Click any date button to cycle through Present (P), Half-Day (0.5), Absent (A), or Off.' },
      { name: 'Review Monthly Summary', text: 'Inspect working days, effective present days, and monthly attendance percentage instantly.' },
    ],
    formula: {
      equation: 'Monthly % = ((Full Present Days + 0.5 × Half-Days) ÷ Total Working Days) × 100',
      variables: ['Full Present = Days marked P', 'Half-Days = Days marked H (weight 0.5)', 'Working Days = Calendar Days − Holidays/Weekends'],
      explanation: 'Only active instructional or working days appear in the denominator; weekends and declared holidays are excluded.',
    },
    simpleFormula: {
      ruleOfThumb: 'In a typical 22-working-day month, missing 1 day drops monthly attendance by ~4.55%, and a half-day drops it by ~2.27%.',
      quickExamples: ['20 / 22 working days = 90.9%', '18.5 / 22 working days = 84.1%', '17 / 22 working days = 77.3%'],
    },
    examples: [
      {
        title: '24 Working Days With 2 Absences & 1 Half-Day',
        inputSummary: 'Present = 21, Half-Day = 1, Absent = 2, Holidays = 6',
        mathSteps: 'Effective Present = 21 + 0.5 = 21.5. Monthly % = (21.5 ÷ 24) × 100 = 89.58%.',
        outcome: '89.6% monthly attendance across 24 working days.',
      },
      {
        title: 'Short February Month (20 Working Days)',
        inputSummary: 'Present = 15, Absent = 5, Target = 75%',
        mathSteps: 'Monthly % = (15 ÷ 20) × 100 = 75.0%.',
        outcome: 'Exactly 75.0% for the month.',
      },
    ],
    referenceTable: {
      title: 'Monthly Working Days vs 75% & 85% Minimum Present Days',
      headers: ['Working Days in Month', 'Min Days for 75%', 'Min Days for 80%', 'Min Days for 85%'],
      rows: [
        ['20 working days', '15 days', '16 days', '17 days'],
        ['22 working days', '16.5 (17) days', '18 days', '19 days'],
        ['24 working days', '18 days', '19.5 (20) days', '20.5 (21) days'],
        ['26 working days', '19.5 (20) days', '21 days', '22.5 (23) days'],
      ],
    },
    accuracyNotes: [
      'Half-days count as 0.5 in the numerator while still counting as 1.0 working day in the denominator.',
      'Declared holidays and weekends are excluded from the denominator so they never penalize your percentage.',
    ],
    detailsList: [
      { heading: 'School Monthly Registers', body: 'Schools close monthly registers on the last working day and carry cumulative present totals into annual CBSE/ICSE reports.' },
      { heading: 'Corporate 21st–20th Monthly Cycle', body: 'HR payroll teams frequently run monthly attendance from the 21st of the prior month to the 20th of the current month.' },
    ],
    relationships: [
      { label: 'Class Register Average', targetSlug: '/student-class-attendance-calculator/', anchorText: 'school class attendance calculator', summary: 'Aggregate individual monthly totals across all students on roll.' },
      { label: 'Excel Monthly Register', targetSlug: '/excel-attendance-calculator/', anchorText: 'Excel monthly COUNTIF formula', summary: 'Automate 31-day monthly grids inside Excel or Google Sheets.' },
      { label: 'HR 21-to-20 Cycle', targetSlug: '/employee-hr-attendance-calculator/', anchorText: 'HR 21-to-20 payroll calculator', summary: 'Convert monthly working days into prorated salary and overtime.' },
    ],
    applications: [
      { role: 'Students Tracking Monthly Pace', desc: 'Ensure you hit 75%+ every single month so end-semester panic never happens.', linkSlug: '/75-attendance-calculator/' },
      { role: 'Teachers & Office Admins', desc: 'Quickly verify single-student or employee monthly totals before register sign-off.', linkSlug: '/student-class-attendance-calculator/' },
    ],
    relatedCalculators: ['/student-class-attendance-calculator/', '/excel-attendance-calculator/', '/employee-hr-attendance-calculator/', '/'],
    relatedBlogs: ['/blog/teacher-guide-average-monthly-attendance-register/', '/blog/half-day-leave-attendance-formula-excel/', '/blog/why-attendance-calculated-21-to-20-payroll/'],
    faqs: [
      { q: 'How are holidays handled in a monthly attendance calculator?', a: 'Official holidays and weekly offs are excluded from total working days, so only actual working days count toward the denominator.' },
      { q: 'How do you count half-day attendance in monthly percentage?', a: 'Add 0.5 to the present count for each half-day while keeping the working day as 1 in the total working days denominator.' },
      { q: 'What is a good monthly attendance rate in school?', a: 'Most schools expect 75% minimum for exam eligibility and recognize 90%+ as regular attendance.' },
      { q: 'How many days can I miss in a 22-working-day month for 75%?', a: '75% of 22 is 16.5 days, so you must attend at least 17 days (missing at most 5 days) to stay above 75%.' },
      { q: 'Can I save my monthly calendar?', a: 'Yes, your calendar selections save automatically in your browser localStorage so you can update them daily.' },
    ],
    securityNote: 'Calendar date states are saved locally in your browser only.',
    illustrationHero: '/illustrations/hero-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'Monthly attendance calendar tracker illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Monthly attendance formula diagram',
    illustrationDetails: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    illustrationDetailsAlt: 'Monthly register and half-day spreadsheet illustration',
  },
  {
    slug: '/student-class-attendance-calculator/',
    shortName: 'Student & Class Register',
    siloName: 'School & Monthly',
    siloSlug: '/student-class-attendance-calculator/',
    engine: 'student-class',
    defaultTarget: 75,
    defaultAttended: 156,
    defaultTotal: 190,
    metaTitle: 'Student & Class Attendance Calculator — Register & NAR',
    metaDescription:
      'Dual-tab student and class attendance calculator: compute term %, Whole Class Register Average on Roll, and Net Attendance Ratio (Class 10).',
    dateModified: '2026-12-22',
    h1: 'Student & Class Attendance Calculator — Register Average & NAR',
    heroSubtitle:
      'Switch between Single Student Term %, Whole Class Register Average (Average No. on Roll), and Class 10 Net Attendance Ratio.',
    primaryKeyword: 'student attendance calculator',
    secondaryKeywords: ['class attendance calculator', 'average no on roll during the month', 'net attendance ratio class 10'],
    overviewBluf:
      'A student and class attendance calculator handles both individual student term percentages and teacher register metrics: Average Daily Attendance, Average Number on Roll, and Class 10 Economics Net Attendance Ratio (NAR) for the 14–15 age cohort.',
    benefits: [
      { title: 'Whole-Class Register Mode', desc: 'Enter total student-days present, students on roll, and working days to compute exact class average %.' },
      { title: 'Net Attendance Ratio (NAR)', desc: 'Includes built-in Class 10 Social Science / Economics NAR calculator for age 14–15 cohorts.' },
      { title: 'Shaala Siddhi Ready', desc: 'Matches Indian school annual register reporting standards cleanly.' },
    ],
    guideSteps: [
      { name: 'Choose Register Tab', text: 'Select Single Student Term %, Whole Class Register Average, or Net Attendance Ratio (Class 10).' },
      { name: 'Enter Register Totals', text: 'Input total daily attendances, average students on roll, and working days.' },
      { name: 'Copy Register Summary', text: 'Get Average Daily Attendance and class-wide percentage formatted for school registers.' },
    ],
    formula: {
      equation: 'Class Attendance % = (Total Student-Days Present ÷ (Avg No. on Roll × Working Days)) × 100',
      variables: ['Total Student-Days = Sum of daily present counts across the month', 'Avg No. on Roll = (Opening Roll + Closing Roll) ÷ 2', 'NAR = (Attending Children Age 14–15 ÷ Total Children Age 14–15) × 100'],
      explanation: 'Teacher registers divide Total Student-Days Present by Working Days first to obtain Average Daily Attendance, then divide by Average No. on Roll.',
    },
    simpleFormula: {
      ruleOfThumb: 'Average Daily Attendance = Sum of Daily Headcounts ÷ Working Days. Then divide by Class Strength × 100.',
      quickExamples: ['880 student-days across 22 days for 45 students = 40 avg daily -> 88.9%', 'NAR: 42 attending of 50 age-14-15 children = 84%'],
    },
    examples: [
      {
        title: 'Class 10 Monthly Register Calculation',
        inputSummary: 'Total Daily Present Sum = 924, Students on Roll = 48, Working Days = 22',
        mathSteps: 'Avg Daily = 924 ÷ 22 = 42.0 students/day. Class % = (42 ÷ 48) × 100 = 87.5%.',
        outcome: 'Average Daily Attendance = 42.0, Class Attendance Rate = 87.5%.',
      },
      {
        title: 'Net Attendance Ratio (Class 10 Economics)',
        inputSummary: 'Children Age 14–15 Attending School = 68, Total Children Age 14–15 in Area = 85',
        mathSteps: 'NAR = (68 ÷ 85) × 100 = 80.0%.',
        outcome: 'Net Attendance Ratio = 80.0%.',
      },
    ],
    referenceTable: {
      title: 'School Register Metrics Comparison',
      headers: ['Metric Name', 'Numerator', 'Denominator', 'Used By'],
      rows: [
        ['Student Attendance %', 'Days Student Present', 'Total Working Days', 'Students / Parents / CBSE'],
        ['Average Daily Attendance', 'Sum of Daily Class Present', 'Working Days in Month', 'School Teachers'],
        ['Class Attendance Rate %', 'Average Daily Attendance', 'Average No. on Roll', 'Principals / Shaala Siddhi'],
        ['Net Attendance Ratio (NAR)', 'Attending Kids Age 14–15', 'Total Kids Age 14–15', 'Class 10 Economics / Policy'],
      ],
    },
    accuracyNotes: [
      'Uses Average No. on Roll when new admissions or withdrawals happen mid-month.',
      'Keeps NAR strictly bounded to 0–100% with clear age-group definitions.',
    ],
    detailsList: [
      { heading: 'Average Number on Roll Formula', body: 'When student strength changes mid-month, schools compute Average No. on Roll = (Total Daily Roll Sum) ÷ Working Days or (Start Roll + End Roll) ÷ 2.' },
      { heading: 'CBSE Class 10 & 12 Cutoff', body: 'CBSE requires 75% individual student attendance calculated up to the 1st of the month preceding board exams.' },
    ],
    relationships: [
      { label: 'Monthly Calendar', targetSlug: '/monthly-attendance-calculator/', anchorText: 'monthly attendance calendar', summary: 'Track daily Present/Absent/Holiday marks for an individual student.' },
      { label: '75% Eligibility Checker', targetSlug: '/75-attendance-calculator/', anchorText: '75% board exam attendance calculator', summary: 'Verify Class 10 & 12 CBSE/ICSE 75% threshold.' },
      { label: 'NAR Class 10 Guide', targetSlug: '/blog/net-attendance-ratio-class-10-formula/', anchorText: 'Net Attendance Ratio Class 10 guide', summary: 'Full NCERT Class 10 Economics definition and solved Q&A.' },
    ],
    applications: [
      { role: 'School Teachers', desc: 'Eliminate manual calculator errors when closing monthly attendance registers.', linkSlug: '/blog/teacher-guide-average-monthly-attendance-register/' },
      { role: 'Class 10 Board Students', desc: 'Prepare both personal 75% status and Economics NAR exam questions.', linkSlug: '/blog/cbse-icse-class-10-12-attendance-rules/' },
    ],
    relatedCalculators: ['/monthly-attendance-calculator/', '/75-attendance-calculator/', '/excel-attendance-calculator/', '/'],
    relatedBlogs: ['/blog/teacher-guide-average-monthly-attendance-register/', '/blog/net-attendance-ratio-class-10-formula/', '/blog/cbse-icse-class-10-12-attendance-rules/'],
    faqs: [
      { q: 'How is average monthly attendance calculated in a school register?', a: 'Sum daily attendances across the month, divide by working days to get Average Daily Attendance, then divide by Average No. on Roll and multiply by 100.' },
      { q: 'What is Average No. on Roll during the month?', a: 'It is the mean number of enrolled students on the class register during the month, accounting for mid-month admissions or transfers.' },
      { q: 'Which age group is included for Net Attendance Ratio (Class 10)?', a: 'Per NCERT Class 10 Economics, Net Attendance Ratio measures the percentage of children in the 14–15 years age group attending school relative to total children in that same age group.' },
      { q: 'What is Shaala Siddhi annual attendance rate?', a: 'It is the aggregate percentage of student attendance across all instructional days in an academic session for school evaluation.' },
      { q: 'Can CBSE condone attendance below 75%?', a: 'CBSE allows condonation up to 60%–74% only for genuine medical emergencies or national-level sports with documented proof.' },
    ],
    securityNote: 'Register totals stay strictly on your local browser session.',
    illustrationHero: '/illustrations/hero-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'School student and class register attendance calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Class register average and NAR formula diagram',
    illustrationDetails: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    illustrationDetailsAlt: 'Teacher register and student board exam illustration',
  },
  {
    slug: '/saveetha-attendance-calculator/',
    shortName: 'Saveetha Calculator',
    siloName: 'University Tools',
    siloSlug: '/university-attendance-calculators/',
    engine: 'saveetha',
    defaultTarget: 80,
    defaultAttended: 38,
    defaultTotal: 45,
    metaTitle: 'Saveetha Attendance Calculator — 80% Slot & OD Tracker',
    metaDescription:
      'Saveetha attendance calculator (SIMATS/SEC) with preset 80% rule, 75% condonation toggle, subject-wise slots, and OD/Medical Leave adjuster.',
    dateModified: '2026-12-23',
    h1: 'Saveetha Attendance Calculator — 80% Threshold & Slot Tracker',
    heroSubtitle:
      'Preset to Saveetha University (SIMATS/SEC) 80% minimum rule with multi-subject slot rows, OD/Medical toggle, and 75% condonation mode.',
    primaryKeyword: 'saveetha attendance calculator',
    secondaryKeywords: ['attendance calculator saveetha', 'saveetha 80 percent rule', 'simats attendance calculator'],
    overviewBluf:
      'Saveetha University (SIMATS & Saveetha Engineering College) requires 80% minimum attendance per course slot to write end-semester exams, with a 75%–79% condonation band in applicable programs. Our Saveetha attendance calculator tracks multiple subjects, OD/medical hours, and exact 80% recovery classes.',
    benefits: [
      { title: 'Preset 80% & 75% Condonation Toggle', desc: 'Switch instantly between the standard 80% requirement and 75% condonation cutoff.' },
      { title: 'Multi-Subject Slot Rows', desc: 'Track Theory, Lab, and Elective slots side-by-side and save rows locally.' },
      { title: 'OD / Medical Leave Adder', desc: 'Preview how approved On-Duty or Medical hours lift borderline percentages above 80%.' },
    ],
    guideSteps: [
      { name: 'Check 80% or 75% Mode', text: 'Leave the target at 80% (Saveetha standard) or toggle 75% for condonation eligibility.' },
      { name: 'Enter Subject Attended & Conducted Hours', text: 'Type each subject/slot hours from your Saveetha CAMU/ERP portal plus any approved OD hours.' },
      { name: 'Read Margin & Recovery Hours', text: 'See exact consecutive hours needed per course or safe hours remaining.' },
    ],
    formula: {
      equation: '80% Recovery = ceil((0.80 × Total − (Attended + OD)) ÷ 0.20)',
      variables: ['0.80 = Saveetha mandatory 80% minimum', '0.20 = (1 − 0.80) gap closed per hour', 'OD = Approved On-Duty / Medical hours'],
      explanation: 'At an 80% threshold, every 1 missed hour requires 4 consecutive attended hours to recover back to 80%.',
    },
    simpleFormula: {
      ruleOfThumb: 'For Saveetha 80%, attend at least 4 out of every 5 hours. Missing 1 class takes 4 future classes to balance!',
      quickExamples: ['32 of 40 hours = 80.0%', '35 of 45 hours = 77.8% -> Need 5 straight hours for 80%'],
    },
    examples: [
      {
        title: 'Recovering a 76% Slot to Saveetha 80%',
        inputSummary: 'Attended = 38, Total = 50 (76%), Target = 80%',
        mathSteps: 'Deficit = (0.80 × 50) − 38 = 2. Recovery = ceil(2 ÷ 0.20) = 10 consecutive hours.',
        outcome: 'Attend 10 consecutive hours (48 / 60 = 80.0%) to clear the standard rule without condonation.',
      },
    ],
    referenceTable: {
      title: 'Saveetha 80% vs 75% Condonation Threshold Chart',
      headers: ['Conducted Hours', '80% Safe Minimum', '75% Condonation Floor', 'Below 75%'],
      rows: [
        ['40 hours', '32 hours', '30 hours', 'Detained / Repeat'],
        ['45 hours', '36 hours', '34 hours', 'Detained / Repeat'],
        ['60 hours', '48 hours', '45 hours', 'Detained / Repeat'],
        ['75 hours', '60 hours', '57 hours', 'Detained / Repeat'],
      ],
    },
    accuracyNotes: [
      'Always verify your specific school/department handbook inside SIMATS or SEC, as clinical/dental/engineering slots can vary.',
      'Uses Math.ceil for recovery hours so 79.6% is flagged until 80.0% is strictly achieved.',
    ],
    detailsList: [
      { heading: 'Condonation Fee & Medical Rules', body: 'Students falling between 75% and 79.9% may apply for condonation with valid medical documentation and prescribed fee, subject to Dean approval.' },
      { heading: 'Per-Course vs Aggregate', body: 'Saveetha evaluates attendance per registered course/slot rather than overall semester average alone.' },
    ],
    relationships: [
      { label: 'All University Rules Hub', targetSlug: '/university-attendance-calculators/', anchorText: 'all university attendance rules', summary: 'Compare Saveetha 80% against SRM 75%, VIT 75%, and KLU 85%.' },
      { label: 'Safe Bunk Planner', targetSlug: '/bunk-calculator/', anchorText: 'how many classes can I skip safely', summary: 'Plan safe bunks at 80% without risking condonation.' },
      { label: 'Standard 75% Calculator', targetSlug: '/75-attendance-calculator/', anchorText: 'standard 75% calculator', summary: 'Use standard 75% math for condonation checks.' },
    ],
    applications: [
      { role: 'SIMATS & SEC Engineering', desc: 'Track Theory and Lab slots across 45-hour and 60-hour courses.', linkSlug: '/blog/saveetha-university-attendance-rules/' },
      { role: 'Medical & Dental Slots', desc: 'Verify 80% clinical posting requirements accurately.', linkSlug: '/university-attendance-calculators/' },
    ],
    relatedCalculators: ['/university-attendance-calculators/', '/srm-attendance-calculator/', '/bunk-calculator/', '/75-attendance-calculator/'],
    relatedBlogs: ['/blog/saveetha-university-attendance-rules/', '/blog/below-75-attendance-consequences-condonation/', '/blog/how-many-classes-can-i-bunk/'],
    faqs: [
      { q: 'What is the minimum attendance required in Saveetha University?', a: 'Saveetha University generally mandates 80% attendance per course to appear in end-semester examinations without condonation.' },
      { q: 'What is the condonation range in Saveetha?', a: 'Students between 75% and 79.9% may be eligible for condonation with valid medical grounds and fee approval per semester regulations.' },
      { q: 'How many hours can I miss out of 45 in Saveetha?', a: 'To maintain 80% out of 45 hours, you must attend 36 hours and can miss at most 9 hours.' },
      { q: 'Does On-Duty (OD) count as present in Saveetha?', a: 'Yes, approved OD for hackathons, internships, or university events is added to attended hours once updated by faculty.' },
      { q: 'Why does missing 1 class at 80% take 4 classes to recover?', a: 'Because 80% is a 4:1 ratio (4 present for every 1 absent), so balancing 1 absence requires 4 consecutive presences.' },
    ],
    securityNote: 'Independent educational tool not affiliated with SIMATS/SEC. Subject rows save only in your browser.',
    illustrationHero: '/illustrations/university-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'Saveetha University 80 percent attendance rules and slot calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Saveetha 80 percent attendance formula diagram',
    illustrationDetails: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationDetailsAlt: 'Saveetha 80 percent safe zone vs 75 percent condonation meter',
  },
  {
    slug: '/srm-attendance-calculator/',
    shortName: 'SRM Calculator',
    siloName: 'University Tools',
    siloSlug: '/university-attendance-calculators/',
    engine: 'srm',
    defaultTarget: 75,
    defaultAttended: 34,
    defaultTotal: 42,
    metaTitle: 'SRM Attendance Calculator — Subject 75% Margin Checker',
    metaDescription:
      'SRMIST attendance calculator with subject-wise rows for hours conducted, hours attended, and instant 75% Academia margin or required hours.',
    dateModified: '2026-12-23',
    h1: 'SRM Attendance Calculator — Subject-Wise 75% Margin Checker',
    heroSubtitle:
      'Track every SRMIST subject (Theory + Lab) with instant Margin (+) or Required (-) hours just like the Academia ERP.',
    primaryKeyword: 'srm attendance calculator',
    secondaryKeywords: ['attendance calculator srm', 'srmist attendance margin calculator'],
    overviewBluf:
      'SRMIST mandates 75% attendance in every individual course to qualify for End-Semester Examinations. Our SRM attendance calculator replicates subject-wise hour rows and instantly displays your Margin (hours you can miss) or Required (consecutive hours needed) per subject.',
    benefits: [
      { title: 'Academia-Style Margin Column', desc: 'Shows exact +Margin hours (safe skips) or -Required hours for every course.' },
      { title: 'Per-Course Isolation', desc: 'Prevents high attendance in one lab from hiding a shortage in another theory subject.' },
      { title: 'Local Auto-Save', desc: 'Saves your SRM subject list in localStorage for instant checks between classes.' },
    ],
    guideSteps: [
      { name: 'Add Your SRM Courses', text: 'Enter Subject Name, Hours Conducted, and Hours Attended from SRM Academia.' },
      { name: 'Check Margin Per Subject', text: 'Green +Margin shows safe hours left; Red shows consecutive hours needed.' },
      { name: 'Test Upcoming Skips', text: 'Adjust conducted hours to preview the exact impact of missing tomorrow’s lecture.' },
    ],
    formula: {
      equation: 'SRM Margin = floor((Hours Attended ÷ 0.75) − Hours Conducted)',
      variables: ['Hours Attended = Present hours per course', 'Hours Conducted = Total hours taken in that course', '75% = Mandatory per-subject threshold'],
      explanation: 'When Margin >= 0, you are eligible; when negative, Required Hours = ceil((0.75 × Conducted − Attended) ÷ 0.25).',
    },
    simpleFormula: {
      ruleOfThumb: 'In a 45-hour SRM subject, you can miss at most 11 hours (34/45 = 75.56%). Missing hour 12 drops you to 73.33%!',
      quickExamples: ['34 / 45 = 75.6% (+0 Margin)', '39 / 45 = 86.7% (+7 Margin)'],
    },
    examples: [
      {
        title: 'SRM Subject Margin Check',
        inputSummary: 'DSA Theory: Attended = 36, Conducted = 44, Target = 75%',
        mathSteps: 'Current = 81.8%. Margin = floor((36 ÷ 0.75) − 44) = floor(48 − 44) = +4 hours.',
        outcome: 'Eligible with +4 safe margin hours.',
      },
    ],
    referenceTable: {
      title: 'SRM Subject-Wise 75% Margin Reference',
      headers: ['Hours Conducted', 'Minimum Hours Needed (75%)', 'Max Missable Hours'],
      rows: [
        ['30 hrs', '23 hrs', '7 hrs'],
        ['45 hrs', '34 hrs', '11 hrs'],
        ['60 hrs', '45 hrs', '15 hrs'],
      ],
    },
    accuracyNotes: [
      'Matches SRM Academia’s strict per-subject 75% cutoff without cross-subject averaging.',
      'Combined Theory+Lab courses require entering combined hours.',
    ],
    detailsList: [
      { heading: 'Lab + Theory Combined Courses', body: 'If a subject appears as a single combined course code on SRM Academia, add its theory and practical hours together.' },
      { heading: 'Medical Condonation Policy', body: 'Shortages between 65%–74% due to hospitalization or official college events require timely faculty/FA submission before detention lists lock.' },
    ],
    relationships: [
      { label: 'VIT FFCS Calculator', targetSlug: '/vit-attendance-calculator/', anchorText: 'VIT FFCS theory & lab calculator', summary: 'Compare SRM margin tracking with VIT separate Theory/Lab slots.' },
      { label: 'SRM Policy Guide', targetSlug: '/blog/srm-attendance-policy-calculation-guide/', anchorText: 'SRM attendance policy & detained rules guide', summary: 'Detailed SRMIST detention, ML, and OD submission rules.' },
      { label: 'Standard 75% Calculator', targetSlug: '/75-attendance-calculator/', anchorText: 'standard 75% calculator', summary: 'Quick single-course 75% recovery calculator.' },
    ],
    applications: [
      { role: 'SRM KTR, Ramapuram & Vadapalani', desc: 'Monitor every subject margin before CT-1, CT-2, and University exams.', linkSlug: '/blog/srm-attendance-policy-calculation-guide/' },
    ],
    relatedCalculators: ['/vit-attendance-calculator/', '/saveetha-attendance-calculator/', '/bunk-calculator/', '/university-attendance-calculators/'],
    relatedBlogs: ['/blog/srm-attendance-policy-calculation-guide/', '/blog/how-many-classes-can-i-bunk/', '/blog/below-75-attendance-consequences-condonation/'],
    faqs: [
      { q: 'How is attendance calculated in SRM University?', a: 'SRM calculates attendance independently for every course: (Hours Attended ÷ Hours Conducted) × 100, requiring at least 75% per course.' },
      { q: 'What does Margin mean in SRM attendance?', a: 'Margin shows how many upcoming hours you can safely miss in that course while remaining at or above 75%.' },
      { q: 'Can 90% in one SRM subject compensate for 70% in another?', a: 'No. SRM enforces the 75% requirement separately per course code.' },
      { q: 'Does SRM allow medical leave below 75%?', a: 'Medical Leave (ML) or Condonation is considered strictly for documented medical cases typically falling in the 65%–74% window.' },
      { q: 'Are 2-hour labs counted as 2 hours in SRM?', a: 'Yes, each 2-hour lab session adds 2 hours to Hours Conducted and Hours Attended.' },
    ],
    securityNote: 'Unofficial student calculator. All subject hours stay locally in your browser.',
    illustrationHero: '/illustrations/university-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'SRM subject-wise attendance margin calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'SRM margin calculation formula',
    illustrationDetails: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationDetailsAlt: 'SRM 75 percent margin vs detained zone',
  },
  {
    slug: '/vit-attendance-calculator/',
    shortName: 'VIT FFCS Calculator',
    siloName: 'University Tools',
    siloSlug: '/university-attendance-calculators/',
    engine: 'vit-ffcs',
    defaultTarget: 75,
    defaultAttended: 28,
    defaultTotal: 36,
    metaTitle: 'VIT Attendance Calculator — FFCS Theory & Lab Forecast',
    metaDescription:
      'VIT Vellore & Chennai FFCS attendance calculator. Separate Theory (1-hr) & Lab (2-hr) slots, upcoming class forecast, and 75% CAT/FAT eligibility.',
    dateModified: '2026-12-22',
    h1: 'VIT Attendance Calculator — FFCS Theory & Lab Slot Tracker',
    heroSubtitle:
      'Built for VIT Vellore, Chennai, AP & Bhopal FFCS: forecast upcoming 1-hour theory classes and 2-hour lab slots against the 75% FAT/CAT rule.',
    primaryKeyword: 'vit attendance calculator',
    secondaryKeywords: ['attendance calculator vit', 'how to calculate average attendance in vit chennai', 'vit ffcs attendance'],
    overviewBluf:
      'Under VIT’s Fully Flexible Credit System (FFCS), Theory and Lab components of a course are tracked in separate VTOP attendance rows, each requiring 75% eligibility for CAT/FAT exams. Our VIT attendance calculator models upcoming 1-hour lectures and 2-hour labs accurately.',
    benefits: [
      { title: 'Separate Theory & Lab Slots', desc: 'Track Theory (1 unit/class) and Lab (2 hours/session) independently just like VTOP.' },
      { title: 'Upcoming Classes Forecast', desc: 'Simulate attending or missing your next 1–10 lectures or lab sessions.' },
      { title: '9-CGPA Exemption Reminder', desc: 'Includes clear notes to verify current-semester 9-CGPA exemption policies in VTOP.' },
    ],
    guideSteps: [
      { name: 'Select Theory or Lab Slot', text: 'Enter current attended and conducted sessions for your Theory or Lab component.' },
      { name: 'Forecast Upcoming Classes', text: 'Toggle how many upcoming lectures or 2-hour labs you plan to attend or skip.' },
      { name: 'Verify CAT/FAT Status', text: 'Confirm both Theory and Lab rows independently stay >= 75%.' },
    ],
    formula: {
      equation: 'VTOP Slot % = (Attended Sessions ÷ Conducted Sessions) × 100',
      variables: ['Theory = 1 slot per 50-min lecture', 'Lab = 1 lab session (or 2 hours if VTOP splits hours)', 'Target = 75% before CAT-1, CAT-2 & FAT'],
      explanation: 'Even if a course has embedded Theory + Lab, VTOP enforces 75% separately on the Theory slot and the Lab slot.',
    },
    simpleFormula: {
      ruleOfThumb: 'In a typical 14-week VIT lab (14 sessions), missing 4 labs drops you to 10/14 = 71.4% — debarred! Keep lab skips <= 3.',
      quickExamples: ['11 / 14 labs = 78.6% (Safe)', '10 / 14 labs = 71.4% (Debar Risk)'],
    },
    examples: [
      {
        title: 'VIT Lab Slot Check Before FAT',
        inputSummary: 'Lab Attended = 9, Conducted = 12 (75.0%), Upcoming Labs = 2',
        mathSteps: 'If you attend both upcoming labs: 11 / 14 = 78.6%. If you miss 1: 10 / 14 = 71.4%.',
        outcome: 'You must attend both remaining labs to stay FAT-eligible.',
      },
    ],
    referenceTable: {
      title: 'VIT FFCS Theory vs Lab Threshold Guide',
      headers: ['Slot Type', 'Typical Semester Total', 'Minimum Required (75%)', 'Max Safe Skips'],
      rows: [
        ['2-Credit Theory', '28–30 classes', '21–23 classes', '7 classes'],
        ['3-Credit Theory', '42–45 classes', '32–34 classes', '10–11 classes'],
        ['1-Credit Lab', '12–14 sessions', '9–11 sessions', '3 sessions'],
      ],
    },
    accuracyNotes: [
      'Checks whether VTOP counts your lab by session (12–14) or by hours (24–28) so your forecast matches your portal.',
      'Debar lists lock before CAT-1, CAT-2, and FAT cutoffs independently.',
    ],
    detailsList: [
      { heading: '9-CGPA Exemption Note', body: 'VIT has historically offered attendance relaxation to 9.0+ CGPA holders, though exceptions can apply to specific labs or academic calendars — always verify VTOP circulars.' },
      { heading: 'OD & Medical Condonation', body: 'Approved Riviera/Gravitas ODs and medical cases require timely Proctor approval in VTOP before debar generation.' },
    ],
    relationships: [
      { label: 'VIT FFCS Guide', targetSlug: '/blog/vit-ffcs-attendance-calculation-guide/', anchorText: 'VIT FFCS attendance guide', summary: 'Read full CAT/FAT cutoff dates and lab weightage rules.' },
      { label: 'SRM Margin Calculator', targetSlug: '/srm-attendance-calculator/', anchorText: 'SRM attendance calculator', summary: 'Compare VTOP slot tracking with SRM Academia.' },
      { label: 'All University Hub', targetSlug: '/university-attendance-calculators/', anchorText: 'all university attendance rules', summary: 'Browse presets for Anna University, VTU, JNTUH, and AKTU.' },
    ],
    applications: [
      { role: 'VIT Vellore & Chennai Students', desc: 'Avoid accidental Lab FAT debarment caused by missing 4 out of 14 lab sessions.', linkSlug: '/blog/vit-ffcs-attendance-calculation-guide/' },
    ],
    relatedCalculators: ['/srm-attendance-calculator/', '/bunk-calculator/', '/university-attendance-calculators/', '/75-attendance-calculator/'],
    relatedBlogs: ['/blog/vit-ffcs-attendance-calculation-guide/', '/blog/how-many-classes-can-i-bunk/', '/blog/below-75-attendance-consequences-condonation/'],
    faqs: [
      { q: 'Are Theory and Lab attendance calculated separately in VIT?', a: 'Yes, VTOP tracks Theory and Lab components independently, and both must meet 75% unless exempted.' },
      { q: 'How many labs can I miss in VIT?', a: 'In a standard 13–14 session semester lab, you can usually miss at most 3 lab sessions (11/14 = 78.6%). Missing 4 drops you below 75%.' },
      { q: 'How is average attendance calculated in VIT Chennai?', a: 'Each registered slot calculates (Attended ÷ Conducted) × 100 separately; VTOP does not average across unrelated courses for debar checks.' },
      { q: 'Does VIT check attendance before CAT-1 and CAT-2?', a: 'Yes, VIT enforces attendance cutoffs prior to CAT-1, CAT-2, and FAT.' },
      { q: 'Do 9 CGPA students get attendance exemption in VIT?', a: 'Traditionally yes for many theory courses, subject to current-semester Dean/Academic Council circulars.' },
    ],
    securityNote: 'All VTOP slot counts remain locally in your browser.',
    illustrationHero: '/illustrations/university-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'VIT FFCS theory and lab attendance calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'VIT FFCS percentage formula diagram',
    illustrationDetails: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationDetailsAlt: 'VIT CAT and FAT 75 percent threshold meter',
  },
  {
    slug: '/kl-university-attendance-calculator/',
    shortName: 'KL University Calculator',
    siloName: 'University Tools',
    siloSlug: '/university-attendance-calculators/',
    engine: 'kl-ltps',
    defaultTarget: 85,
    defaultAttended: 44,
    defaultTotal: 52,
    metaTitle: 'KL University Attendance Calculator — 85% L-T-P-S Tool',
    metaDescription:
      'KL University (KLU) 85% attendance calculator with Lecture-Tutorial-Practical-Skill (L-T-P-S) components and 75%–84% condonation check.',
    dateModified: '2026-12-22',
    h1: 'KL University Attendance Calculator — 85% Norm & L-T-P-S Tool',
    heroSubtitle:
      'Preset to KLU’s strict 85% attendance requirement with Lecture (L), Tutorial (T), Practical (P), and Skill (S) component inputs plus 75–84% condonation alerts.',
    primaryKeyword: 'kl attendance calculator',
    secondaryKeywords: ['kl calculator', 'klu biometric attendance', 'kl university 85 percent attendance'],
    overviewBluf:
      'KL University enforces an 85% minimum attendance threshold across Lecture (L), Tutorial (T), Practical (P), and Skill (S) components, with 75%–84% falling in the condonation band. Our KLU attendance calculator computes weighted L-T-P-S attendance and exact 85% recovery classes.',
    benefits: [
      { title: 'L-T-P-S Component Inputs', desc: 'Enter Lecture, Tutorial, Practical, and Skill attended/conducted sessions to compute weighted course %.' },
      { title: '85% Strict Threshold', desc: 'Built specifically for KLU’s 85% norm where each missed class needs ~5.67 attended classes to recover.' },
      { title: 'Biometric Sync Tips', desc: 'Guidance on tracking classroom biometric punches versus ERP updates.' },
    ],
    guideSteps: [
      { name: 'Enter L-T-P-S Sessions', text: 'Input Attended and Conducted counts for Lecture, Tutorial, Practical, and Skill.' },
      { name: 'Check 85% Status', text: 'View weighted course attendance and whether you are Safe (>=85%), Condonation (75–84%), or Detained (<75%).' },
      { name: 'Calculate Recovery Streak', text: 'See exact consecutive sessions needed to restore 85.0%.' },
    ],
    formula: {
      equation: '85% Recovery = ceil((0.85 × Total − Attended) ÷ 0.15)',
      variables: ['L-T-P-S = Lecture, Tutorial, Practical, Skill', '0.85 = KLU mandatory 85% threshold', '0.15 = Gap closed per attended session'],
      explanation: 'Because KLU requires 85%, missing 1 session requires ceil(0.85 ÷ 0.15) = 6 consecutive attended sessions to recover back to 85%!',
    },
    simpleFormula: {
      ruleOfThumb: 'At 85%, you can only miss about 1 in every 7 sessions (15%). Missing 1 class takes 6 straight classes to fix.',
      quickExamples: ['51 of 60 sessions = 85.0%', '48 of 60 sessions = 80.0% (Condonation) -> Need 20 straight sessions for 85%'],
    },
    examples: [
      {
        title: 'KLU L-T-P-S Weighted Course Example',
        inputSummary: 'L: 24/28, T: 10/12, P: 12/14, S: 8/10',
        mathSteps: 'Total Attended = 54, Total Conducted = 64. Weighted % = (54 ÷ 64) × 100 = 84.38%.',
        outcome: '84.4% falls just inside the 75–84% condonation band; attend 3 consecutive sessions (57/67 = 85.1%) to clear 85%.',
      },
    ],
    referenceTable: {
      title: 'KL University 85% vs Condonation Band Reference',
      headers: ['Conducted Sessions', '85% Clear Target', '75% Condonation Minimum', 'Max Skips for 85%'],
      rows: [
        ['40 sessions', '34 sessions', '30 sessions', '6 sessions'],
        ['60 sessions', '51 sessions', '45 sessions', '9 sessions'],
        ['80 sessions', '68 sessions', '60 sessions', '12 sessions'],
      ],
    },
    accuracyNotes: [
      'Uses weighted component totals and Math.ceil() for 85% recovery.',
      'Highlights the 75%–84.9% condonation band clearly so students know when medical/condonation rules apply.',
    ],
    detailsList: [
      { heading: 'KLU Biometric vs ERP Sync Lag', body: 'Classroom biometric punches sometimes take 24–48 hours to reflect on the KLU ERP; verify missing punches promptly with your course faculty.' },
      { heading: 'Component-Wise Weights', body: 'Some KLU courses apply custom L-T-P-S weightage factors (e.g. 100% L, 100% P, or 75% L + 25% T) — our calculator supports both simple sum and custom L-T-P-S weights.' },
    ],
    relationships: [
      { label: 'KLU 85% & Biometric Guide', targetSlug: '/blog/kl-university-85-attendance-rule-guide/', anchorText: 'KL University 85% & L-T-P-S guide', summary: 'Deep dive into KLU biometric sync and condonation rules.' },
      { label: 'University Rules Hub', targetSlug: '/university-attendance-calculators/', anchorText: 'all university attendance rules', summary: 'Compare KLU 85% with VTU 85%/75% and Saveetha 80%.' },
    ],
    applications: [
      { role: 'KLU Vijayawada & Hyderabad', desc: 'Monitor L-T-P-S courses before Sem-End detention lists.', linkSlug: '/blog/kl-university-85-attendance-rule-guide/' },
    ],
    relatedCalculators: ['/university-attendance-calculators/', '/saveetha-attendance-calculator/', '/bunk-calculator/', '/75-attendance-calculator/'],
    relatedBlogs: ['/blog/kl-university-85-attendance-rule-guide/', '/blog/how-many-classes-can-i-bunk/', '/blog/below-75-attendance-consequences-condonation/'],
    faqs: [
      { q: 'What is the minimum attendance in KL University?', a: 'KL University requires 85% attendance to appear in regular end-semester exams without condonation.' },
      { q: 'What happens if I have 78% attendance in KLU?', a: 'Attendance between 75% and 84.9% falls in the condonation band, typically requiring medical documentation and condonation approval.' },
      { q: 'What does L-T-P-S mean in KL attendance calculator?', a: 'L-T-P-S stands for Lecture, Tutorial, Practical, and Skill — the four instructional components tracked per course in KLU.' },
      { q: 'How many classes can I miss for 85% out of 60?', a: 'You can miss at most 9 sessions out of 60 (attending 51/60 = 85%).' },
      { q: 'Why did my KLU biometric punch not show on ERP?', a: 'Biometric devices sync on scheduled intervals; report missed syncs to faculty within the same week.' },
    ],
    securityNote: 'Independent calculator for KLU students. No ERP login required.',
    illustrationHero: '/illustrations/university-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'KL University 85 percent L-T-P-S attendance calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'KL University 85 percent formula diagram',
    illustrationDetails: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationDetailsAlt: '85 percent vs 75 percent condonation meter',
  },
  {
    slug: '/lpu-attendance-calculator/',
    shortName: 'LPU UMS Calculator',
    siloName: 'University Tools',
    siloSlug: '/university-attendance-calculators/',
    engine: 'lpu-ums',
    defaultTarget: 75,
    defaultAttended: 36,
    defaultTotal: 48,
    metaTitle: 'LPU Attendance Calculator — 75% UMS & Duty Leave Tool',
    metaDescription:
      'Lovely Professional University (LPU) UMS attendance calculator with 75% aggregate, Duty Leave (DL), and Medical Leave impact adjustments.',
    dateModified: '2026-12-21',
    h1: 'LPU Attendance Calculator — UMS 75% & Duty Leave Tracker',
    heroSubtitle:
      'Calculate LPU UMS aggregate and course-wise attendance including approved Duty Leaves (DL) and Medical Leave adjustments.',
    primaryKeyword: 'lpu attendance calculator',
    secondaryKeywords: ['how to calculate attendance percentage in lpu', 'lpu ums attendance', 'lpu duty leave calculator'],
    overviewBluf:
      'Lovely Professional University (LPU) tracks attendance on UMS with a 75% minimum requirement alongside Duty Leave (DL) and Medical Leave adjustments. Our LPU attendance calculator lets you enter Delivered, Attended, and Duty Leave lectures to check exam eligibility instantly.',
    benefits: [
      { title: 'Duty Leave (DL) Simulator', desc: 'See how pending Duty Leaves lift your aggregate and course percentage above 75%.' },
      { title: 'Aggregate + Course Check', desc: 'Add multiple UMS courses to monitor both per-course and overall semester aggregate.' },
      { title: 'Bonus Marks Slab Awareness', desc: 'Check whether your attendance is near 80%–90%+ bonus slabs where applicable.' },
    ],
    guideSteps: [
      { name: 'Enter Delivered & Attended Lectures', text: 'Copy Delivered and Attended counts from your LPU UMS dashboard.' },
      { name: 'Add Approved/Pending Duty Leaves', text: 'Enter Duty Leave (DL) lectures to see adjusted attendance.' },
      { name: 'Review UMS Eligibility', text: 'Check whether you meet 75% or need consecutive lectures.' },
    ],
    formula: {
      equation: 'LPU Adjusted % = ((Attended + Approved DL) ÷ Total Delivered) × 100',
      variables: ['Delivered = Total classes taken on UMS', 'Attended = Physical present lectures', 'DL = Approved Duty Leave lectures'],
      explanation: 'Duty Leaves convert missed event hours into present equivalents once approved on UMS.',
    },
    simpleFormula: {
      ruleOfThumb: 'Add your approved DL directly to Attended lectures, then divide by Delivered lectures × 100.',
      quickExamples: ['33 attended + 3 DL out of 48 delivered = 36 / 48 = 75.0%'],
    },
    examples: [
      {
        title: 'LPU UMS With Duty Leave Adjustment',
        inputSummary: 'Attended = 34, Delivered = 50, Approved DL = 4',
        mathSteps: 'Adjusted Attended = 34 + 4 = 38. Percentage = (38 ÷ 50) × 100 = 76.0%.',
        outcome: 'Duty Leave lifts attendance from 68% to 76% — eligible for End Term Exams.',
      },
    ],
    referenceTable: {
      title: 'LPU UMS Attendance Bands',
      headers: ['UMS Attendance %', 'Eligibility Status', 'Action Needed'],
      rows: [
        ['75% – 100%', 'Eligible (Safe)', 'Maintain >= 75% through end-term'],
        ['65% – 74.9%', 'Detention Risk / Condonation', 'Verify pending DL or medical condonation rules'],
        ['Below 65%', 'Debarred / Backlog Risk', 'Attend all remaining lectures + check UMS'],
      ],
    },
    accuracyNotes: [
      'Pending Duty Leaves do not raise official UMS eligibility until approved by the concerned mentor/DSA.',
    ],
    detailsList: [
      { heading: 'Duty Leave Application Window', body: 'Apply for Duty Leaves on UMS immediately after placement drives, sports, or cultural events before the term cutoff.' },
      { heading: 'Bonus Marks Rules', body: 'High attendance brackets (e.g., 90%+ or 95%+) may earn bonus marks in eligible LPU courses per current-term policy.' },
    ],
    relationships: [
      { label: 'LPU UMS & DL Guide', targetSlug: '/blog/lpu-attendance-ums-duty-leave-guide/', anchorText: 'LPU UMS & Duty Leave guide', summary: 'Step-by-step guide to LPU DL approvals and aggregate math.' },
      { label: 'All University Hub', targetSlug: '/university-attendance-calculators/', anchorText: 'all university attendance rules', summary: 'Compare LPU against VIT, SRM, Saveetha, and AKTU.' },
    ],
    applications: [
      { role: 'LPU Phagwara & Online Students', desc: 'Simulate pending Duty Leaves before End-Term admit cards generate.', linkSlug: '/blog/lpu-attendance-ums-duty-leave-guide/' },
    ],
    relatedCalculators: ['/university-attendance-calculators/', '/75-attendance-calculator/', '/bunk-calculator/', '/srm-attendance-calculator/'],
    relatedBlogs: ['/blog/lpu-attendance-ums-duty-leave-guide/', '/blog/how-many-classes-can-i-bunk/', '/blog/below-75-attendance-consequences-condonation/'],
    faqs: [
      { q: 'How is attendance percentage calculated in LPU UMS?', a: 'UMS divides (Attended Lectures + Approved Duty Leaves) by Total Delivered Lectures and multiplies by 100.' },
      { q: 'What is the minimum attendance required in LPU?', a: 'LPU requires 75% aggregate/course attendance per current academic regulations.' },
      { q: 'How do Duty Leaves affect LPU attendance?', a: 'Approved Duty Leaves are added to your attended count without increasing delivered classes, directly boosting your percentage.' },
      { q: 'Does LPU give bonus marks for high attendance?', a: 'In applicable courses and terms, students above 80%–90%+ thresholds may receive bonus marks per LPU’s term evaluation policy.' },
      { q: 'Can I calculate multiple LPU subjects here?', a: 'Yes, add multiple UMS subject rows in the hero calculator to compute your combined aggregate.' },
    ],
    securityNote: 'Independent LPU calculator; no UMS credentials needed.',
    illustrationHero: '/illustrations/university-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'LPU UMS attendance and Duty Leave calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'LPU Duty Leave attendance formula diagram',
    illustrationDetails: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationDetailsAlt: 'LPU 75 percent UMS threshold illustration',
  },
  {
    slug: '/university-attendance-calculators/',
    shortName: 'University Rules Hub',
    siloName: 'University Tools',
    siloSlug: '/university-attendance-calculators/',
    engine: 'university-hub',
    defaultTarget: 75,
    defaultAttended: 40,
    defaultTotal: 52,
    metaTitle: 'University Attendance Calculators — VTU, JNTUH, Anna, DU',
    metaDescription:
      'Preset university attendance calculator for VTU (85%), JNTUH (75%), Anna Univ (75%), AKTU (75%), DU (66.67%), Amity (75%), B.Ed (80%), and SBTET.',
    dateModified: '2026-12-24',
    h1: 'University Attendance Calculators — Presets for VTU, JNTUH, Anna, AKTU & DU',
    heroSubtitle:
      'Select your university from the dropdown to dynamically load its official minimum threshold, condonation range, and safe bunk math.',
    primaryKeyword: 'university attendance calculators',
    secondaryKeywords: ['anna university attendance', 'vtu attendance calculator', 'jntuh attendance calculator', 'aktu attendance', 'du 66.67 attendance'],
    overviewBluf:
      'Indian universities enforce distinct attendance mandates ranging from Delhi University’s 66.67% rule to VTU/KLU’s 85% norm and NCTE B.Ed’s 80% requirement. Select your university preset above to immediately calculate eligibility, condonation gaps, and safe bunks using your exact campus rule.',
    benefits: [
      { title: '1-Click University Presets', desc: 'Instant presets for VTU, JNTUH, Anna Univ, AKTU, DU, Amity, MG Univ, TS SBTET, and B.Ed.' },
      { title: 'Side-by-Side Policy Table', desc: 'Compare standard thresholds, condonation floors, and detention cutoffs in one clean HTML table.' },
      { title: 'Direct Spoke Links', desc: 'Jump straight to dedicated calculators for Saveetha, SRM, VIT, KL University, and LPU.' },
    ],
    guideSteps: [
      { name: 'Choose Your University Preset', text: 'Select VTU, JNTUH, Anna Univ, AKTU, DU, Amity, B.Ed, or TS SBTET from the dropdown.' },
      { name: 'Enter Attended & Total Classes', text: 'Type your semester hours or days attended and total conducted.' },
      { name: 'Inspect Eligibility & Condonation Band', text: 'See instantly whether you clear the standard rule or sit inside your university’s condonation band.' },
    ],
    formula: {
      equation: 'University Eligibility = (Attended ÷ Conducted) × 100 >= University Threshold',
      variables: ['VTU: 85% (condonation to 75%)', 'JNTUH / Anna / AKTU / Amity: 75% (65% condonation)', 'DU: 66.67% (two-thirds rule)', 'B.Ed (NCTE): 80% theory / 90% internship'],
      explanation: 'The calculator dynamically swaps the target ratio P (0.6667, 0.75, 0.80, or 0.85) in both recovery and safe bunk equations.',
    },
    simpleFormula: {
      ruleOfThumb: 'DU = 2 of 3 classes (66.67%); JNTUH/Anna/AKTU = 3 of 4 (75%); Saveetha/B.Ed = 4 of 5 (80%); VTU/KLU = 85%.',
      quickExamples: ['DU 66.67% of 60 = 40 classes', 'VTU 85% of 60 = 51 classes'],
    },
    examples: [
      {
        title: 'Delhi University 66.67% Check',
        inputSummary: 'Attended = 38, Total = 60, Preset = DU (66.67%)',
        mathSteps: 'Current = 63.33%. Required for 66.67% = ceil((0.6667 × 60 − 38) ÷ 0.3333) = 6 classes.',
        outcome: 'Attend 6 consecutive classes to reach 44 / 66 = 66.67%.',
      },
    ],
    referenceTable: {
      title: 'Indian University Attendance Rules Comparison Table',
      headers: ['University / Board', 'Minimum Rule', 'Condonation Floor', 'Detained Threshold'],
      rows: [
        ['VTU (Belagavi)', '85%', '75% (Medical/Genuine)', 'Below 75%'],
        ['JNTUH / JNTUK', '75%', '65% (Medical + Fee)', 'Below 65%'],
        ['Anna University', '75%', '65% (Medical)', 'Below 65%'],
        ['AKTU (Lucknow)', '75%', '60%–74% (Director/VC)', 'Below 60%'],
        ['Delhi University (DU)', '66.67%', 'Medical relaxation', 'Below 66.67%'],
        ['TS SBTET / Polytechnic', '75%', '65% (Condonation)', 'Below 65%'],
        ['B.Ed (NCTE)', '80% (90% Prac)', 'Varies by state univ', 'Below 80%'],
      ],
    },
    accuracyNotes: [
      'DU uses exact 2/3 (66.67%) precision in preset mode.',
      'Always confirm current-year autonomous college amendments inside your syllabus handbook.',
    ],
    detailsList: [
      { heading: 'State Technical Universities (VTU, JNTUH, AKTU, Anna)', body: 'State engineering universities strictly lock hall tickets when aggregate or per-subject attendance falls below the condonation floor.' },
      { heading: 'Polytechnic & TS SBTET Rules', body: 'Diploma boards like TS SBTET enforce 75% mandatory attendance with a 65%–74% condonation fee window.' },
    ],
    relationships: [
      { label: 'Saveetha 80% Tool', targetSlug: '/saveetha-attendance-calculator/', anchorText: 'Saveetha 80% attendance calculator', summary: 'Dedicated SIMATS/SEC slot and OD tracker.' },
      { label: 'SRM 75% Tool', targetSlug: '/srm-attendance-calculator/', anchorText: 'SRM attendance calculator', summary: 'Subject-wise SRM Academia margin rows.' },
      { label: 'VIT FFCS Tool', targetSlug: '/vit-attendance-calculator/', anchorText: 'VIT FFCS calculator', summary: 'Theory vs 2-hour Lab forecast for VTOP.' },
      { label: 'KL 85% Tool', targetSlug: '/kl-university-attendance-calculator/', anchorText: 'KL University 85% calculator', summary: 'L-T-P-S weighted component tracker.' },
      { label: 'LPU UMS Tool', targetSlug: '/lpu-attendance-calculator/', anchorText: 'LPU UMS calculator', summary: 'Aggregate + Duty Leave adjustment calculator.' },
    ],
    applications: [
      { role: 'Engineering & Degree Campuses', desc: 'Compare state university detention policies side-by-side.', linkSlug: '/blog/vtu-jntuh-anna-aktu-attendance-rules/' },
    ],
    relatedCalculators: ['/saveetha-attendance-calculator/', '/srm-attendance-calculator/', '/vit-attendance-calculator/', '/kl-university-attendance-calculator/'],
    relatedBlogs: ['/blog/vtu-jntuh-anna-aktu-attendance-rules/', '/blog/below-75-attendance-consequences-condonation/', '/blog/75-attendance-means-how-many-days/'],
    faqs: [
      { q: 'How is attendance calculated in JNTUH and Anna University?', a: 'Both JNTUH and Anna University require 75% attendance across working hours/days, with a 65%–74% medical condonation window.' },
      { q: 'What is the VTU attendance requirement?', a: 'VTU mandates 85% attendance per subject, allowing Principal-approved condonation down to 75% for valid medical or genuine reasons.' },
      { q: 'What is the minimum attendance in Delhi University (DU)?', a: 'Delhi University generally requires 66.67% (two-thirds) attendance across lectures, tutorials, and practicals.' },
      { q: 'What is TS SBTET detention percentage?', a: 'TS SBTET polytechnic students need 75% attendance; 65%–74% is condonable with fee, while below 65% results in detention.' },
      { q: 'What is the B.Ed attendance rule in India?', a: 'NCTE guidelines specify 80% attendance for theory coursework and 90% for school internship.' },
    ],
    securityNote: 'Preset rules are educational summaries; verify your university’s latest academic regulation.',
    illustrationHero: '/illustrations/university-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'University attendance rules comparison illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'University threshold formula diagram',
    illustrationDetails: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationDetailsAlt: 'Detention vs condonation vs safe threshold bar',
  },
  {
    slug: '/excel-attendance-calculator/',
    shortName: 'Excel & Sheets Builder',
    siloName: 'Excel, HR & Tech',
    siloSlug: '/excel-attendance-calculator/',
    engine: 'excel-builder',
    defaultTarget: 75,
    defaultAttended: 22,
    defaultTotal: 25,
    metaTitle: 'Excel Attendance Formula Generator — COUNTIF & Sheets',
    metaDescription:
      'Interactive Excel & Google Sheets attendance formula builder. Customize P/A/H/WO codes and 1-click copy COUNTIF, Half-Day (0.5), and Overtime formulas.',
    dateModified: '2026-12-23',
    h1: 'Excel & Google Sheets Attendance Formula Generator',
    heroSubtitle:
      'Select your cell range, attendance markers (P/A/H/WO), and platform to generate ready-to-paste COUNTIF, Half-Day, and Time-Overtime formulas.',
    primaryKeyword: 'attendance calculation in excel',
    secondaryKeywords: ['how to calculate attendance in excel', 'google sheets attendance formula', 'half day attendance in excel'],
    overviewBluf:
      'To calculate attendance percentage in Excel or Google Sheets, count Present ("P") cells plus 0.5 times Half-Day ("H") cells using COUNTIF, then divide by total working days excluding weekly offs ("WO"). Our interactive formula builder generates exact copy-ready formulas for your sheet range.',
    benefits: [
      { title: '1-Click Copy Formulas', desc: 'Generate bug-free COUNTIF, COUNTIFS, and Google Sheets checkbox formulas customized to your columns.' },
      { title: 'Half-Day (0.5) & Holiday Exclusion', desc: 'Automatically handles half-day weights and excludes WO/Holiday columns from the denominator.' },
      { title: 'Downloadable CSV Template', desc: 'Export a ready-to-open monthly attendance register CSV with built-in Excel formulas.' },
    ],
    guideSteps: [
      { name: 'Pick Your Column Range', text: 'Set start column (e.g. B2) and end column (e.g. AF2) for your 31-day row.' },
      { name: 'Choose Half-Day & Weekly Off Options', text: 'Toggle 0.5 Half-Day support and exclude "WO" / "HLD" cells from total days.' },
      { name: 'Copy Formula & Format as %', text: 'Click Copy Formula, paste into Excel or Google Sheets, and press Ctrl+Shift+%.' },
    ],
    formula: {
      equation: '=(COUNTIF(B2:AF2,"P") + 0.5*COUNTIF(B2:AF2,"H")) / COUNTIF(B2:AF2,"<>WO")',
      variables: ['"P" = Full Present (1.0)', '"H" = Half-Day (0.5)', '"<>WO" = Excludes Weekly Off cells'],
      explanation: 'Format the output cell as Percentage (0.0%) instead of multiplying by 100 so Excel conditional formatting and charts work natively.',
    },
    simpleFormula: {
      ruleOfThumb: 'Basic sheet? =COUNTIF(B2:AF2,"P")/COUNTA(B2:AF2). Google Sheets checkboxes? =COUNTIF(B2:AF2,TRUE)/COUNTA(B2:AF2).',
      quickExamples: ['Overtime / Time Diff: =MOD(Out-In,1)*24', 'Status Alert: =IF(AG2<0.75,"Shortage","Safe")'],
    },
    examples: [
      {
        title: 'Monthly Register With 2 Half-Days & 4 Weekly Offs',
        inputSummary: 'Range B2:AF2 (31 days): 21 P, 2 H, 4 A, 4 WO',
        mathSteps: 'Numerator = 21 + 0.5×2 = 22. Denominator = 31 − 4 = 27. Result = 22 ÷ 27 = 81.5%.',
        outcome: 'Formula outputs 81.5% automatically when formatted as Percentage.',
      },
    ],
    referenceTable: {
      title: 'Copy-Ready Excel & Google Sheets Attendance Formulas',
      headers: ['Use Case', 'Ready Formula', 'Notes'],
      rows: [
        ['Simple Present %', '=COUNTIF(B2:AF2,"P")/COUNTA(B2:AF2)', 'Format cell as %'],
        ['With Half-Day (0.5)', '=(COUNTIF(B2:AF2,"P")+0.5*COUNTIF(B2:AF2,"H"))/COUNTA(B2:AF2)', 'Counts H as 0.5'],
        ['Exclude Weekly Offs', '=(COUNTIF(B2:AF2,"P")+0.5*COUNTIF(B2:AF2,"H"))/COUNTIF(B2:AF2,"<>WO")', 'Skips WO days'],
        ['Google Sheets Checkboxes', '=COUNTIF(B2:AF2,TRUE)/COUNTA(B2:AF2)', 'For ticked checkboxes'],
        ['Punch-In/Out Hours', '=MOD(C2-B2,1)*24', 'Handles night shifts'],
      ],
    },
    accuracyNotes: [
      'Using MOD(Out-In,1) prevents negative hours on overnight shifts crossing midnight.',
      'Use COUNTIFS when filtering by date range and employee department simultaneously.',
    ],
    detailsList: [
      { heading: 'Conditional Formatting Red/Green Rules', body: 'Apply Conditional Formatting -> Less Than 0.75 (Red fill) and Greater Than or Equal to 0.75 (Green fill) on your percentage column.' },
      { heading: 'SQL, PHP & Java Parity', body: 'Backend ERP teams can replicate the exact Excel COUNTIF logic using SQL SUM(CASE WHEN status="P" THEN 1 WHEN status="H" THEN 0.5 ELSE 0 END).' },
    ],
    relationships: [
      { label: 'HR & Payroll Calculator', targetSlug: '/employee-hr-attendance-calculator/', anchorText: 'HR biometric & 21-20 cycle tool', summary: 'Apply Excel attendance totals directly to 21–20 payroll proration.' },
      { label: 'Monthly Calendar Tool', targetSlug: '/monthly-attendance-calculator/', anchorText: 'monthly register calculator', summary: 'Interactive browser alternative when you do not want a spreadsheet.' },
      { label: 'Excel Complete Guide', targetSlug: '/blog/how-to-calculate-attendance-in-excel/', anchorText: 'how to calculate attendance in Excel guide', summary: 'Full tutorial with screenshots and conditional formatting steps.' },
    ],
    applications: [
      { role: 'HR & Admin Teams', desc: 'Automate monthly muster rolls and time-in/time-out overtime sheets.', linkSlug: '/blog/time-attendance-overtime-excel-formula/' },
      { role: 'Teachers & Coordinators', desc: 'Build clean Google Sheets checkbox registers in 2 minutes.', linkSlug: '/blog/google-sheets-attendance-percentage-formula/' },
    ],
    relatedCalculators: ['/employee-hr-attendance-calculator/', '/monthly-attendance-calculator/', '/student-class-attendance-calculator/', '/attendance-percentage-formula/'],
    relatedBlogs: ['/blog/how-to-calculate-attendance-in-excel/', '/blog/half-day-leave-attendance-formula-excel/', '/blog/google-sheets-attendance-percentage-formula/'],
    faqs: [
      { q: 'How to calculate attendance percentage in Excel including half-days?', a: 'Use =(COUNTIF(B2:AF2,"P")+0.5*COUNTIF(B2:AF2,"H"))/COUNTA(B2:AF2) and format the cell as Percentage.' },
      { q: 'How do I exclude Sundays or holidays in Excel attendance?', a: 'Mark off-days as "WO" and use COUNTIF(B2:AF2,"<>WO") as your denominator instead of COUNTA.' },
      { q: 'What is the Google Sheets checkbox attendance formula?', a: 'Insert checkboxes in B2:AF2 and use =COUNTIF(B2:AF2,TRUE)/COUNTA(B2:AF2) formatted as %.' },
      { q: 'How to calculate time difference in Excel for attendance night shifts?', a: 'Use =MOD(TimeOut-TimeIn,1)*24 so shifts crossing midnight calculate positive hours cleanly.' },
      { q: 'Should I multiply by 100 in Excel?', a: 'No — leave out ×100 and apply Excel’s Percentage (%) cell formatting so Excel stores 0.75 cleanly as 75%.' },
    ],
    securityNote: 'Generated formulas and CSV exports are built entirely inside your browser.',
    illustrationHero: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    illustrationHeroAlt: 'Excel COUNTIF attendance formula and spreadsheet grid illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Excel COUNTIF formula structure diagram',
    illustrationDetails: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    illustrationDetailsAlt: 'Excel, Google Sheets, and HR workflow illustration',
  },
  {
    slug: '/employee-hr-attendance-calculator/',
    shortName: 'HR, Payroll & BPO Tool',
    siloName: 'Excel, HR & Tech',
    siloSlug: '/excel-attendance-calculator/',
    engine: 'hr-payroll',
    defaultTarget: 95,
    defaultAttended: 24,
    defaultTotal: 26,
    metaTitle: 'HR Attendance Calculator — 21-20 Payroll & BPO Shrinkage',
    metaDescription:
      'Calculate employee biometric attendance, 21-to-20 payroll salary proration, 28-day/hourly overtime, and BPO attendance shrinkage percentage.',
    dateModified: '2026-12-22',
    h1: 'Employee HR Attendance Calculator — Payroll, 21–20 Cycle & BPO Shrinkage',
    heroSubtitle:
      'Switch between Salary Proration by Present Days, 21st–20th Payroll Cycle, BPO Attendance Shrinkage %, and 28-Day / Hourly Overtime.',
    primaryKeyword: 'employee attendance calculator',
    secondaryKeywords: ['how to calculate biometric attendance', 'attendance shrinkage percentage', 'salary from attendance', '21-20 attendance cycle'],
    overviewBluf:
      'An employee HR attendance calculator converts biometric workdays, paid leaves, and half-days into prorated monthly salary, tracks 21st-to-20th payroll cutoff cycles, computes 28-day or hourly overtime, and measures BPO attendance shrinkage percentage against total rostered shift hours.',
    benefits: [
      { title: '4 HR & Ops Modes in 1 Tool', desc: 'Salary Proration, 21–20 Payroll Cutoff, BPO Shrinkage %, and Overtime Estimator.' },
      { title: 'Biometric Late-Mark Deductions', desc: 'Model half-day penalties (e.g., 3 late marks = 0.5 day) accurately.' },
      { title: 'BPO Shrinkage Precision', desc: 'Separate unplanned absenteeism shrinkage from planned training/break shrinkage.' },
    ],
    guideSteps: [
      { name: 'Select HR Calculation Mode', text: 'Choose Salary Proration, 21–20 Cycle, BPO Shrinkage %, or Overtime.' },
      { name: 'Enter Payroll Days & Gross Salary', text: 'Input monthly gross pay, payable days (including paid leaves/weekly offs), and cycle days.' },
      { name: 'Review Net Payable or Shrinkage %', text: 'Inspect exact prorated salary, deduction amount, or shrinkage percentage.' },
    ],
    formula: {
      equation: 'Prorated Salary = Gross Salary × (Paid Days ÷ Total Cycle Days) | Shrinkage % = (Lost Hours ÷ Scheduled Hours) × 100',
      variables: ['Paid Days = Present + Paid Leaves + Weekly Offs − LOP/Late Deductions', 'Lost Hours = Unplanned Absent + Late + Unscheduled Breaks', '21–20 Cycle = 21st of prev month to 20th of current month'],
      explanation: 'Closing attendance on the 20th gives payroll 8–10 days to reconcile biometric logs, leaves, and bank transfers before the 1st.',
    },
    simpleFormula: {
      ruleOfThumb: 'BPO Attendance Shrinkage = Unplanned Absent Hours ÷ Total Rostered Hours × 100. Target healthy BPO shrinkage under 8%–12%.',
      quickExamples: ['₹30,000 gross, 26/30 paid days = ₹26,000', '48 absent hrs of 800 rostered hrs = 6.0% attendance shrinkage'],
    },
    examples: [
      {
        title: '21-to-20 Payroll Salary Proration',
        inputSummary: 'Monthly Salary = 45,000, Cycle Days = 30, Present + Paid Offs = 27.5 (2.5 LOP)',
        mathSteps: 'Payable = 45,000 × (27.5 ÷ 30) = 41,250.',
        outcome: 'Net Prorated Pay = 41,250 (LOP Deduction = 3,750).',
      },
      {
        title: 'BPO Team Attendance Shrinkage',
        inputSummary: 'Scheduled Team Hours = 1,600, Absenteeism + Late Hours = 112',
        mathSteps: 'Shrinkage % = (112 ÷ 1,600) × 100 = 7.0%.',
        outcome: 'Attendance Shrinkage = 7.0% (93.0% schedule adherence).',
      },
    ],
    referenceTable: {
      title: 'HR & BPO Attendance Metrics Reference',
      headers: ['Metric', 'Formula', 'Healthy Benchmark'],
      rows: [
        ['Salary Proration', 'Gross × (Paid Days ÷ Month Days)', '100% on zero LOP'],
        ['BPO Attendance Shrinkage %', '(Absent + Late Hrs ÷ Scheduled Hrs) × 100', '5% – 10%'],
        ['Total BPO Shrinkage %', '(Internal + External Lost Hrs ÷ Scheduled Hrs) × 100', '15% – 25%'],
        ['Hourly Overtime', '(Gross ÷ (Days × Shift Hrs)) × Multiplier × OT Hrs', '1.5× or 2× per policy'],
      ],
    },
    accuracyNotes: [
      'Supports both 30-day fixed divisor and actual calendar-day (28/29/30/31) payroll divisors.',
      'Half-day late-mark deductions subtract 0.5 days per configured late threshold.',
    ],
    detailsList: [
      { heading: 'Why 21st to 20th Attendance Cycle?', body: 'Large companies freeze attendance on the 20th so HR has 8–10 days to audit biometric missed punches, approve overtime, and file statutory PF/TDS before salary payout on the 1st.' },
      { heading: 'Tally ERP 9 & Attendance Bonus Notes', body: 'In Tally ERP 9 payroll, Attendance/Production types map Present Days and Overtime Hours directly to Earnings/Deductions Pay Heads.' },
    ],
    relationships: [
      { label: 'Excel Time & Overtime', targetSlug: '/excel-attendance-calculator/', anchorText: 'Excel attendance & overtime builder', summary: 'Generate MOD time-difference and COUNTIF payroll formulas.' },
      { label: '21-to-20 Cycle Guide', targetSlug: '/blog/why-attendance-calculated-21-to-20-payroll/', anchorText: 'why attendance is calculated 21st to 20th', summary: 'Full HR rationale and salary reconciliation checklist.' },
      { label: 'BPO Shrinkage Guide', targetSlug: '/blog/bpo-attendance-shrinkage-biometric-guide/', anchorText: 'BPO attendance shrinkage & biometric guide', summary: 'Internal vs external shrinkage formulas and late-mark slabs.' },
    ],
    applications: [
      { role: 'HR & Payroll Specialists', desc: 'Verify biometric cutoff salary proration and 28-day overtime.', linkSlug: '/blog/why-attendance-calculated-21-to-20-payroll/' },
      { role: 'BPO Workforce Management', desc: 'Measure unplanned absenteeism shrinkage before shift rostering.', linkSlug: '/blog/bpo-attendance-shrinkage-biometric-guide/' },
    ],
    relatedCalculators: ['/excel-attendance-calculator/', '/monthly-attendance-calculator/', '/attendance-percentage-formula/', '/'],
    relatedBlogs: ['/blog/why-attendance-calculated-21-to-20-payroll/', '/blog/bpo-attendance-shrinkage-biometric-guide/', '/blog/time-attendance-overtime-excel-formula/'],
    faqs: [
      { q: 'Why is attendance calculated from the 21st to the 20th in companies?', a: 'Closing attendance on the 20th gives payroll teams 8–10 days before month-end to audit biometric punches, approve leave/overtime, and process bank transfers accurately on the 1st.' },
      { q: 'How is attendance shrinkage percentage calculated in a BPO?', a: 'Shrinkage % = (Total Lost Hours ÷ Total Scheduled Hours) × 100. For attendance-only shrinkage, divide unplanned absent/late hours by rostered hours × 100.' },
      { q: 'How do you calculate salary from biometric attendance?', a: 'Compute Paid Days (Present + Paid Leaves + Weekly Offs − LOP), then multiply Monthly Gross by (Paid Days ÷ Total Cycle Days).' },
      { q: 'How does overtime for 28 days work?', a: 'Divide monthly salary by 28 (or actual month days) and shift hours to get hourly rate, then multiply by overtime hours and your OT multiplier (e.g. 1.5× or 2×).' },
      { q: 'Are payroll inputs saved on your server?', a: 'No — salary and attendance numbers never leave your browser.' },
    ],
    securityNote: '100% client-side payroll math — zero salary or employee data leaves your browser.',
    illustrationHero: '/illustrations/excel-attendance-formula-biometric-cycle.svg',
    illustrationHeroAlt: 'Biometric payroll 21-to-20 cycle and BPO shrinkage calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Salary proration and shrinkage formula diagram',
    illustrationDetails: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    illustrationDetailsAlt: 'HR payroll and BPO operations use cases',
  },
  {
    slug: '/attendance-percentage-formula/',
    shortName: 'Formula Guide & Solver',
    siloName: 'Excel, HR & Tech',
    siloSlug: '/attendance-percentage-formula/',
    engine: 'formula-solver',
    defaultTarget: 75,
    defaultAttended: 36,
    defaultTotal: 45,
    metaTitle: 'Attendance Percentage Formula — Live Solver & SQL/Java',
    metaDescription:
      'Interactive step-by-step attendance percentage formula solver with live substituted numbers, all 5 core equations, worked examples, and SQL/PHP/Java code.',
    dateModified: '2026-12-21',
    h1: 'Attendance Percentage Formula — Live Step-by-Step Solver & Code',
    heroSubtitle:
      'Watch your numbers plug directly into the equation (A ÷ T) × 100, recovery formula, safe bunk equation, and SQL/PHP/Java code blocks.',
    primaryKeyword: 'attendance calculation formula',
    secondaryKeywords: ['attendance percentage formula', 'average attendance formula', 'cumulative attendance meaning'],
    overviewBluf:
      'The core attendance percentage formula is Attendance % = (Classes Attended ÷ Total Classes Held) × 100. For planning ahead, use ceil((Target × Total − Attended) ÷ (1 − Target)) to find required classes and floor((Attended ÷ Target) − Total) to find safe bunks.',
    benefits: [
      { title: 'Live Substituted Equation', desc: 'As you type numbers, see them substituted step-by-step inside the mathematical formula.' },
      { title: 'All 5 Core Formulas in One Place', desc: 'Simple %, Recovery Classes, Safe Bunks, Cumulative Term, and Whole-Class Average.' },
      { title: 'Production SQL / PHP / Java Code', desc: 'Ready-to-paste developer snippets for student portals and HR ERPs.' },
    ],
    guideSteps: [
      { name: 'Type Attended & Total', text: 'Enter your sample numbers to watch the live equation substitute your values.' },
      { name: 'Pick Target Ratio', text: 'Compare how 0.75, 0.80, and 0.85 change the recovery and bunk equations.' },
      { name: 'Copy Formula or Code', text: 'Copy plain-text equations or SQL/PHP/Java implementation blocks.' },
    ],
    formula: {
      equation: 'Attendance % = (A ÷ T) × 100 | Recovery = ceil((P×T − A) ÷ (1 − P)) | Safe = floor((A ÷ P) − T)',
      variables: ['A = Attended classes', 'T = Total conducted classes', 'P = Target percentage ÷ 100'],
      explanation: 'All five attendance calculations derive from rearranging the same linear ratio A / T >= P.',
    },
    simpleFormula: {
      ruleOfThumb: 'Divide Attended by Total, move the decimal two places right! E.g. 36 ÷ 45 = 0.80 -> 80%.',
      quickExamples: ['(18 ÷ 20) × 100 = 90%', '(27 ÷ 36) × 100 = 75%'],
    },
    examples: [
      {
        title: 'Cumulative Multi-Subject Attendance',
        inputSummary: 'Math 32/40 + Physics 28/35 + Lab 18/20',
        mathSteps: 'Cumulative Attended = 32 + 28 + 18 = 78. Cumulative Total = 40 + 35 + 20 = 95. % = (78 ÷ 95) × 100 = 82.1%.',
        outcome: 'Cumulative attendance is 82.1% (weighted by conducted classes, not simple average of percentages).',
      },
    ],
    referenceTable: {
      title: 'All 5 Core Attendance Formulas & Rounding Rules',
      headers: ['Formula Purpose', 'Mathematical Equation', 'Rounding Rule'],
      rows: [
        ['Simple Attendance %', '(Attended ÷ Total) × 100', 'Round to 1 or 2 decimals'],
        ['Required Recovery Classes', 'ceil((P × Total − Attended) ÷ (1 − P))', 'Always Math.ceil() (UP)'],
        ['Safe Bunks Remaining', 'floor((Attended ÷ P) − Total)', 'Always Math.floor() (DOWN)'],
        ['Cumulative Semester %', '(Σ Attended_i ÷ Σ Total_i) × 100', 'Weighted by total classes'],
        ['Class Register Average %', '(Σ StudentDays ÷ (AvgRoll × WorkDays)) × 100', 'School register standard'],
      ],
    },
    accuracyNotes: [
      'Never average subject percentages directly (e.g., (80% + 100%) / 2) when subjects have different total conducted hours — always sum numerators and denominators separately.',
    ],
    detailsList: [
      { heading: 'SQL, PHP & Java Implementation Notes', body: 'Use floating-point or DECIMAL casting in SQL (e.g., 100.0 * SUM(present) / NULLIF(COUNT(*), 0)) to prevent integer division returning 0%.' },
      { heading: 'Cumulative vs Monthly Attendance', body: 'Cumulative attendance tracks all sessions from day 1 of the semester; monthly attendance resets every month.' },
    ],
    relationships: [
      { label: 'Code Implementation Guide', targetSlug: '/blog/calculate-attendance-percentage-sql-php-java/', anchorText: 'SQL, PHP & Java attendance code guide', summary: 'Full production queries and helper classes.' },
      { label: 'Cumulative Attendance Guide', targetSlug: '/blog/cumulative-attendance-meaning-formula/', anchorText: 'cumulative attendance meaning & examples', summary: 'Why summing totals beats averaging subject percentages.' },
      { label: 'Interactive Main Calculator', targetSlug: '/', anchorText: 'online attendance calculator', summary: 'Test multi-mode calculations immediately.' },
    ],
    applications: [
      { role: 'Students & Exam Prep', desc: 'Verify manual notebook math against live substituted steps.', linkSlug: '/blog/how-to-calculate-attendance-percentage/' },
      { role: 'Backend & ERP Developers', desc: 'Avoid SQL integer division bugs with our tested queries.', linkSlug: '/blog/calculate-attendance-percentage-sql-php-java/' },
    ],
    relatedCalculators: ['/', '/75-attendance-calculator/', '/excel-attendance-calculator/', '/attendance-percentage-kaise-nikale/'],
    relatedBlogs: ['/blog/how-to-calculate-attendance-percentage/', '/blog/cumulative-attendance-meaning-formula/', '/blog/calculate-attendance-percentage-sql-php-java/'],
    faqs: [
      { q: 'What is the formula for calculating attendance percentage?', a: 'Attendance Percentage = (Number of Classes Attended ÷ Total Number of Classes Held) × 100.' },
      { q: 'What is cumulative attendance meaning?', a: 'Cumulative attendance combines all classes attended across the entire semester (or across multiple subjects) divided by total classes conducted over that full period × 100.' },
      { q: 'Why does integer division in SQL or Java return 0%?', a: 'In SQL, PHP, and Java, dividing two integers (like 36 / 45) truncates to 0 before multiplying by 100. Always cast to float/double or multiply by 100.0 first.' },
      { q: 'How do you calculate average attendance formula for a whole class?', a: 'Divide total student-days present by (Average Number on Roll × Working Days) and multiply by 100.' },
      { q: 'Should recovery classes be rounded up or down?', a: 'Always round UP with Math.ceil() so you reach at least the exact target threshold.' },
    ],
    securityNote: 'Educational formula reference and client-side solver.',
    illustrationHero: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationHeroAlt: 'Visual diagram of attendance percentage calculation formula',
    illustrationFormula: '/illustrations/hero-attendance-calculator-illustration.svg',
    illustrationFormulaAlt: 'Interactive formula solver gauge illustration',
    illustrationDetails: '/illustrations/attendance-calculator-use-cases-illustration.svg',
    illustrationDetailsAlt: 'Formula applications across students, Excel, and developers',
  },
  {
    slug: '/attendance-percentage-kaise-nikale/',
    shortName: 'Kaise Nikale (Hinglish)',
    siloName: 'Goal & Bunk',
    siloSlug: '/attendance-percentage-kaise-nikale/',
    engine: 'hinglish',
    defaultTarget: 75,
    defaultAttended: 40,
    defaultTotal: 50,
    metaTitle: 'Attendance Percentage Kaise Nikale — Free Hinglish Tool',
    metaDescription:
      'Live bilingual Hinglish & English attendance calculator: Kul Din aur Present Din daal kar turant apni attendance percentage aur 75% rule check karein.',
    dateModified: '2026-12-24',
    h1: 'Attendance Percentage Kaise Nikale — Bilingual Hinglish Calculator',
    heroSubtitle:
      'Switch easily between Hinglish ("Present Din / Kul Din") and English labels to check your percentage and 75% rule in seconds.',
    primaryKeyword: 'attendance percentage kaise nikale',
    secondaryKeywords: ['attendance kaise nikalte hain', '75 percent attendance kaise nikale', 'present percentage kaise nikale'],
    overviewBluf:
      'Attendance percentage nikalne ke liye aap jitne din present rahe hain (Attended Din) ko kul working days (Kul Din) se divide karein aur 100 se multiply karein: (Present Din ÷ Kul Din) × 100. Agar 50 din mein se 40 din present hain, to (40 ÷ 50) × 100 = 80% attendance hogi.',
    benefits: [
      { title: 'Simple Hinglish / English Toggle', desc: 'Aasaan Hinglish labels ("Present Din", "Kul Din") aur English labels ke beech ek click mein switch karein.' },
      { title: '75% Kitne Din Hote Hain', desc: 'Turant dekhein ki 75% ke liye kitne aur din lagatar class karni hogi ya kitni chhutti safe hai.' },
      { title: 'Mobile Keyboard Ready', desc: 'Phone par directly number keypad open hota hai taaki lecture ke beech turant check ho sake.' },
    ],
    guideSteps: [
      { name: 'Present Din Daalein', text: 'Aap jitni classes ya din present rahe hain, uska number daalein.' },
      { name: 'Kul Din / Total Classes Daalein', text: 'Ab tak jitni total classes hui hain (holidays chhod kar), woh daalein.' },
      { name: '75% ya 80% Target Chunein', text: 'Apne school ya college ka target select karein aur live result dekhein.' },
    ],
    formula: {
      equation: 'Attendance % = (Present Din ÷ Kul Din) × 100',
      variables: ['Present Din = Aap jitne din class mein upasthit rahe', 'Kul Din = Total working classes (chhuttiyan chhod kar)', '75% Rule = Har 4 mein se 3 din present rehna zaroori'],
      explanation: 'Agar percentage 75% se kam hai to recovery formula batata hai ki lagatar kitne din aur aana hoga.',
    },
    simpleFormula: {
      ruleOfThumb: 'Asaan trick: 4 mein se 3 din aana = 75%. Yaani har 1 chhutti ko cover karne ke liye 3 lagatar classes attend karni padti hain.',
      quickExamples: ['100 din mein 75 din = 75%', '60 din mein 45 din = 75%', '50 din mein 40 din = 80%'],
    },
    examples: [
      {
        title: 'School / College Example (50 Din)',
        inputSummary: 'Present Din = 35, Kul Din = 50, Target = 75%',
        mathSteps: '(35 ÷ 50) × 100 = 70%. 75% ke liye aur classes = ceil((0.75×50 − 35) ÷ 0.25) = 10 din.',
        outcome: 'Lagatar 10 classes attend karne par 45 / 60 = 75% ho jayega.',
      },
    ],
    referenceTable: {
      title: '75% Attendance Chart (Dinon Mein)',
      headers: ['Kul Din (Total Days)', '75% Ke Liye Zaroori Din', 'Kitni Chhutti Safe Hai'],
      rows: [
        ['40 din', '30 din', '10 din'],
        ['60 din', '45 din', '15 din'],
        ['100 din', '75 din', '25 din'],
        ['180 din', '135 din', '45 din'],
        ['200 din', '150 din', '50 din'],
      ],
    },
    accuracyNotes: [
      'Calculator hamesha exact round-up (ceil) aur safe round-down (floor) math use karta hai taaki 74.9% ki galti na ho.',
    ],
    detailsList: [
      { heading: 'School vs College Counting', body: 'School mein poore din (days) count hote hain, jabki BTech aur degree colleges mein har lecture/period (hours) count hote hain.' },
    ],
    relationships: [
      { label: '75% Calculator (English)', targetSlug: '/75-attendance-calculator/', anchorText: '75% attendance calculator', summary: 'Full English 75% rule & condonation calculator.' },
      { label: 'Hinglish Step-by-Step Blog', targetSlug: '/blog/attendance-percentage-kaise-nikale/', anchorText: 'attendance percentage kaise nikale guide', summary: 'Padhein poora Hinglish guide examples ke saath.' },
      { label: 'Bunk Planner', targetSlug: '/bunk-calculator/', anchorText: 'safe bunk calculator', summary: 'Dekhein aap kitni classes bina tension bunk kar sakte hain.' },
    ],
    applications: [
      { role: 'Hindi/Hinglish Medium Students', desc: 'School (Class 9–12) aur college students ke liye sabse aasaan tool.', linkSlug: '/blog/attendance-percentage-kaise-nikale/' },
    ],
    relatedCalculators: ['/', '/75-attendance-calculator/', '/bunk-calculator/', '/attendance-percentage-formula/'],
    relatedBlogs: ['/blog/attendance-percentage-kaise-nikale/', '/blog/how-to-calculate-attendance-percentage/', '/blog/75-attendance-means-how-many-days/'],
    faqs: [
      { q: 'Attendance percentage kaise nikale mobile se?', a: 'Mobile calculator ya hamare tool mein (Present Din ÷ Kul Din) × 100 karein. Jaise 42 ÷ 50 × 100 = 84%.' },
      { q: '75% attendance ka matlab kitne din hota hai?', a: '100 din mein se 75 din, 180 din mein se 135 din, aur 200 din mein se 150 din present hona zaroori hai.' },
      { q: 'Agar attendance 70% hai to 75% kaise karein?', a: 'Lagatar extra classes attend karein — 50 mein 35 present (70%) hone par lagatar 10 classes attend karke 45/60 = 75% ho jata hai.' },
      { q: 'Kya Sunday aur holidays total days mein count hote hain?', a: 'Nahi, official holidays aur Sundays ko Kul Working Days mein nahi gina jata.' },
      { q: 'Kya yeh tool free aur safe hai?', a: 'Haan, yeh bilkul free hai aur aapka koi data save ya upload nahi karta.' },
    ],
    securityNote: '100% browser-only bilingual calculator. No login required.',
    illustrationHero: '/illustrations/hero-attendance-calculator-illustration.svg',
    illustrationHeroAlt: 'Bilingual attendance percentage kaise nikale calculator illustration',
    illustrationFormula: '/illustrations/attendance-percentage-formula-diagram.svg',
    illustrationFormulaAlt: 'Simple Hindi/English attendance percentage formula diagram',
    illustrationDetails: '/illustrations/75-percent-attendance-safe-bunk-meter.svg',
    illustrationDetailsAlt: '75 percent kitne din hote hain meter',
  },
];

export const CALCULATOR_MAP: Record<string, CalculatorPageSpec> = Object.fromEntries(
  CALCULATOR_PAGES.map((c) => [c.slug, c])
);
