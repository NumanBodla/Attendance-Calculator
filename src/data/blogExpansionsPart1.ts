export interface BlogExpansionData {
  extraSections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  extraFaqs: { q: string; a: string }[];
  extraRows?: string[][];
}

export const BLOG_EXPANSIONS_PART_1: Record<number, BlogExpansionData> = {
  1: {
    extraSections: [
      {
        heading: 'Alternative Ways People Search & Calculate Attendance Percentage',
        paragraphs: [
          'Whether you search for how to calculate attendance percentage, how to calculate percentage of attendance, attendance calculation formula, how to check attendance percentage, or attendance percentage kaise nikale, the mathematical foundation remains identical across every board and campus portal. The numerator represents verified present sessions or days, while the denominator captures total instructional sessions or working days officially conducted.',
          'Many students also look for a present percentage calculator, working days attendance calculator, or absent percentage calculator. Knowing your absent percentage is simply the complement of your attendance rate: Absent % = 100 − Attendance %. For example, if your attendance rate is 82.5%, your absence rate is 17.5%. Tracking both numbers side by side gives you immediate clarity when comparing against a mandatory 75% or 80% attendance threshold.',
          'If you manage records across multiple formats—daily school registers, college credit hours, or corporate biometric logs—always confirm the exact unit before dividing. Mixing 1-hour lectures with 2-hour practical labs or mixing full days with half-days (0.5) is the single biggest reason manual calculations disagree with official portal numbers.',
        ],
        bullets: [
          'Present Percentage Formula: (Days or Classes Attended ÷ Total Working Days or Classes) × 100',
          'Absent Percentage Formula: (Total Missed Sessions ÷ Total Conducted Sessions) × 100',
          'Decimal-to-Percentage Shortcut: Multiply the decimal ratio by 100 or move the decimal point two places right',
          'Verification Link: Use our Attendance Percentage Formula Guide or Homepage Multi-Mode Calculator for instant checks',
        ],
      },
      {
        heading: 'School Registers vs College Credit Hours vs Biometric Logs',
        paragraphs: [
          'In CBSE, ICSE, and state school classrooms (Class 1 through Class 12), attendance is almost universally recorded on a daily or half-daily basis. Morning roll call counts as 1 full day, or in double-shift/half-day schedules, 0.5 per session. When calculating annual attendance before board exam registration, teachers sum total present days and divide by actual school working days, leaving out Sundays, summer vacations, and gazetted holidays.',
          'In engineering, medical, and degree colleges (BTech, MBBS, BBA, BCom, BSc), portals like VTOP, SRM Academia, LPU UMS, and SIMATS CAMU track attendance by individual period or hour. A 3-credit lecture course conducts roughly 40 to 45 hours in a semester, while a 2-hour laboratory session adds 2 hours to both conducted and attended columns when you attend, or 2 absent hours when you miss.',
          'In corporate offices and BPO operations, biometric punch machines capture timestamps rather than simple P/A ticks. HR teams convert clock-in and clock-out durations into full days, half-days (typically under 4.5 to 5 worked hours), or Loss of Pay (LOP) deductions across a 21st-to-20th payroll cycle.',
        ],
      },
      {
        heading: 'How to Calculate Future Attendance & Recovery Streaks',
        paragraphs: [
          'Checking your current percentage is only half the workflow. Students most frequently need to know how to calculate future attendance: specifically, how many consecutive classes they must attend to lift a 62% or 68% score up to 75%, or how many classes they can bunk safely without dropping below the line.',
          'To calculate classes required to reach any target percentage P (written as a decimal such as 0.75 for 75%, 0.80 for 80%, or 0.85 for 85%), apply Required Classes = ceil((P × Total − Attended) ÷ (1 − P)). Every class you attend increases both Attended and Total by 1, narrowing your deficit by (1 − P) per lecture.',
          'Conversely, when your attendance already exceeds your target P, compute Safe Bunks = floor((Attended ÷ P) − Total). Using Math.floor() ensures you never overestimate your skip margin and accidentally dip to 74.8% right before hall tickets are generated.',
        ],
        bullets: [
          'At 75% target (P = 0.75): Every 1 missed class requires 3 consecutive attended classes to restore balance',
          'At 80% target (P = 0.80): Every 1 missed class requires 4 consecutive attended classes to restore balance',
          'At 85% target (P = 0.85): Every 1 missed class requires 6 consecutive attended classes (ceil(0.85 / 0.15))',
        ],
      },
      {
        heading: 'Worked Real-World Scenarios Across Different Thresholds',
        paragraphs: [
          'Scenario A — Recovering from 65% to 75%: Suppose you attended 39 out of 60 classes conducted so far (65.0%). Plugging into the recovery equation: (0.75 × 60 − 39) ÷ 0.25 = (45 − 39) ÷ 0.25 = 6 ÷ 0.25 = 24 classes. Attending your next 24 consecutive classes brings your total to 63 attended out of 84 conducted, which equals exactly 75.0%.',
          'Scenario B — Planning Safe Leave Above 80%: Suppose your campus follows an 80% mandate and you currently hold 44 attended out of 50 classes (88.0%). Using Safe Bunks = floor((44 ÷ 0.80) − 50) = floor(55 − 50) = 5 safe classes. Skipping 5 sessions leaves you at 44 / 55 = 80.0%.',
          'Scenario C — Combined Semester Aggregate With Half-Days: Suppose a school term had 120 working days, and you logged 94 full present days plus 4 half-days (4 × 0.5 = 2.0). Your effective attended count is 96.0 days, giving (96 ÷ 120) × 100 = 80.0%.',
        ],
      },
      {
        heading: 'Common Attendance Calculation Mistakes & Portal Audit Checklist',
        paragraphs: [
          'Even students good at math make recurring mistakes when estimating portal percentages by hand. The most common trap is averaging subject percentages instead of summing raw attended and conducted hours. If Subject A has 90% (9/10) and Subject B has 60% (30/50), the simple average of percentages is 75%, yet your true cumulative attendance is 39/60 = 65%!',
          'Another frequent error is assuming 74.6% or 74.9% automatically rounds up to 75%. Automated university ERP databases compare floating-point values strictly (>= 75.00), meaning 74.9% still triggers a shortage flag until faculty or Dean condonation is applied.',
          'Before finalizing any absence or exam eligibility estimate, cross-verify On-Duty (OD) approvals, medical leave submissions, and cancelled classes directly inside your student portal.',
        ],
        bullets: [
          'Never average percentages across subjects with unequal conducted hours — sum raw numerators and denominators',
          'Do not count cancelled classes or declared campus holidays in Total Conducted',
          'Verify whether labs count as 1 session or 2–3 clock hours in your institution’s ERP',
          'Keep a 2-class emergency buffer rather than running down to exact 75.00%',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How do you calculate absent percentage from attendance?', a: 'Subtract your attendance percentage from 100 (for example, 100 − 82% = 18% absent), or divide missed classes by total conducted classes and multiply by 100.' },
      { q: 'How do you calculate attendance percentage if total classes are 0?', a: 'Attendance percentage is undefined when 0 classes have been held because division by zero is invalid. Wait until at least 1 class is conducted.' },
      { q: 'Is attendance calculated overall or subject-wise in college?', a: 'It depends on your university: SRM, Saveetha, VIT, and VTU check each subject/slot separately, while some degree colleges evaluate overall semester aggregate.' },
      { q: 'How do I check attendance percentage on mobile quickly?', a: 'Bookmark our AttendancePulse PWA calculator on your home screen—it opens your numeric keypad immediately and works offline between lectures.' },
    ],
    extraRows: [
      ['50 / 60', '0.833', '83.3%', 'Eligible (+6 Safe Bunks)'],
      ['60 / 80', '0.750', '75.0%', 'Eligible (Exact 75%)'],
      ['76 / 100', '0.760', '76.0%', 'Eligible (+1 Safe Bunk)'],
      ['135 / 180', '0.750', '75.0%', 'Eligible (Exact 75%)'],
    ],
  },
  2: {
    extraSections: [
      {
        heading: '75 Attendance Means How Many Days Across Every Academic Calendar',
        paragraphs: [
          'Students searching for 75 attendance means how many days, 75 percent attendance means how many days in school, or how many days is 75 percent attendance in college usually want an instant number they can compare against their school diary or college academic calendar. Because 75% equals the fraction 3/4, you must be present for three out of every four working days.',
          'Out of a short 20-working-day month, 75% requires 15 present days (allowing 5 absences). Out of a 60-day quarter, 75% requires 45 present days. Out of a standard 90-day college semester, 75% requires 68 present days (67.5 rounded up). Out of a 180-day or 200-day CBSE/ICSE school year, 75% requires 135 or 150 present days respectively.',
          'Remember that weekends, festival breaks, summer/winter vacations, and declared public holidays are NEVER included in the denominator. If your school calendar lists 365 calendar days but only 200 instructional working days, your 75% target is 150 days—not 274 days.',
        ],
        bullets: [
          'Monthly (22 working days): Attend at least 17 days (miss max 5 days)',
          '90-Day Semester: Attend at least 68 days (miss max 22 days)',
          '180-Day Term: Attend at least 135 days (miss max 45 days)',
          '200-Day School Year: Attend at least 150 days (miss max 50 days)',
          '220-Day Full Academic Session: Attend at least 165 days (miss max 55 days)',
        ],
      },
      {
        heading: '75% Attendance Rule in CBSE, ICSE, UGC & AICTE Colleges',
        paragraphs: [
          'The 75% attendance rule is not an arbitrary campus preference; it stems from statutory examination bye-laws across India. CBSE Examination Bye-Laws (Rule 13) and CISCE regulations mandate at least 75% attendance for regular Class 10 and Class 12 board exam candidates calculated from day one of the session up to the pre-board registration cutoff date.',
          'Similarly, UGC and AICTE university frameworks require 75% attendance per semester or per course for BTech, MBA, MCA, BA, BSc, and BCom students. Some specialized institutions enforce stricter rules—for instance, Saveetha University requires 80% per slot, KL University and VTU mandate 85% regular eligibility, and NCTE B.Ed programs specify 80% for theory and 90% for school internships.',
          'If you attend a college with separate subject-wise 75% tracking, meeting 75% of total semester days overall is not enough if a single lab or core subject sits at 69%. Always check per-subject totals in addition to total working days.',
        ],
      },
      {
        heading: 'How Many Days Can You Be Absent Out of 100, 150, or 200 Days?',
        paragraphs: [
          'Your maximum permissible leave budget under a 75% rule is 25% of total conducted working days, rounded DOWN using Math.floor() so you never accidentally slip to 74.7%. Out of 100 working days, 25% equals 25 absent days. Out of 90 working days, 25% of 90 is 22.5, which rounds down to 22 allowed absences.',
          'Notice what happens if you exhaust all 22 absences in the first two months of a 90-day semester: for the remaining month, you must maintain 100% attendance with zero sick days or emergencies. Smart students reserve at least 4 to 5 days of their 25% buffer strictly for illness, family travel, or transit delays.',
          'Use our interactive 75% of X Days quick converter inside the 75% Attendance Calculator to test any custom number of working days—such as 72, 115, or 164 days—before final attendance lock.',
        ],
      },
      {
        heading: 'Day-by-Day Recovery Strategy If You Missed Too Many Days',
        paragraphs: [
          'If you already missed more than 25% of classes conducted so far, every upcoming working day helps repair your ratio. Suppose 80 days have passed and you attended 52 days (65.0%). Using the recovery formula ceil((0.75 × 80 − 52) ÷ 0.25), you need ceil(8 ÷ 0.25) = 32 consecutive present days to reach 84 / 112 = 75.0%.',
          'What if fewer than 32 working days remain before exams? First, calculate the maximum achievable percentage with 100% attendance for the remaining days: (Attended + Remaining) ÷ (Conducted + Remaining) × 100. If that maximum lands between 65% and 74.9%, gather medical prescriptions, hospital discharge notes, or approved On-Duty letters immediately to apply for condonation.',
        ],
      },
    ],
    extraFaqs: [
      { q: '75 attendance means how many days out of 180?', a: '75% of 180 working days equals 135 present days, leaving a maximum allowance of 45 absent days.' },
      { q: 'How many days is 75% attendance in 1 month?', a: 'In a typical 22-working-day month, 75% equals 16.5, so you must attend 17 days. In a 24-working-day month, you need 18 days.' },
      { q: '75 percent attendance out of 60 classes is how many classes?', a: 'Out of 60 classes, 75% equals exactly 45 present classes and up to 15 missed classes.' },
      { q: 'Does 74.5% qualify as 75% in CBSE or college?', a: 'No. Portals and board registers require >= 75.0%; anything from 60%/65% to 74.9% requires formal condonation approval.' },
    ],
    extraRows: [
      ['22 days (1 month)', '17 days', '5 days'],
      ['45 days', '34 days', '11 days'],
      ['75 days', '57 days', '18 days'],
      ['150 days', '113 days', '37 days'],
      ['220 days', '165 days', '55 days'],
    ],
  },
  3: {
    extraSections: [
      {
        heading: 'How to Calculate Future Attendance Before Skipping Classes',
        paragraphs: [
          'Searching for class bunk calculator, how many classes can i skip, bunk meter, or how to calculate future attendance means you want to test tomorrow’s skip before it hurts next month’s hall ticket. Unlike simple percentage calculators that only look backward, a forward bunk simulator previews your exact ratio after adding missed sessions to the denominator.',
          'Suppose you have attended 38 out of 44 lectures (86.4%) and want to take Friday off (5 lectures). Adding 5 to the denominator yields 38 ÷ 49 = 77.6%—still safely above 75%. However, if your campus enforces an 80% rule (like Saveetha University), skipping all 5 classes drops you to 77.6%, pushing you straight into the condonation danger zone!',
          'That is why checking our Skip X Classes Simulator slider inside the Class Bunk Calculator takes five seconds and prevents costly end-semester surprises.',
        ],
        bullets: [
          '75% Safe Bunk Formula: floor((Attended ÷ 0.75) − Total)',
          '80% Safe Bunk Formula: floor((Attended ÷ 0.80) − Total)',
          '85% Safe Bunk Formula: floor((Attended ÷ 0.85) − Total)',
          'Mental Math Shortcut (75%): Divide Attended by 3, then subtract classes already missed!',
        ],
      },
      {
        heading: 'Weekly Bunk Planning: Early Semester vs Mid-Semester Traps',
        paragraphs: [
          'The biggest mistake college students make is treating Week 1 or Week 2 percentages carelessly. When only 8 lectures have been conducted, missing 2 classes drops you immediately from 100% to 75%, leaving zero buffer. By contrast, when 60 lectures have been conducted and you attended 54 (90%), you hold 12 safe bunks.',
          'Divide your remaining semester weeks by your safe bunk counter to set a realistic weekly budget. If you have 10 safe bunks left and 5 weeks remaining before final attendance lock, you can safely skip up to 2 lectures per week—or save 6 bunks for an upcoming hackathon/family wedding and skip none on regular weeks.',
        ],
      },
      {
        heading: 'Why 2-Hour Labs & Practicals Drain Bunk Budgets Twice as Fast',
        paragraphs: [
          'In credit-weighted and hour-based ERP systems such as VIT VTOP, SRM Academia, and Anna University portals, a 1-hour theory lecture changes your total by 1 unit, whereas a 2-hour or 3-hour lab changes your total by 2 or 3 hours (or counts against a tiny 12–14 session lab denominator).',
          'Missing just two 2-hour lab sessions in a 14-session semester drops your lab attendance to 12/14 = 85.7%; missing a third leaves 78.6%; missing a fourth drops you to 71.4%—instant debarment! Always prioritize practical labs when deciding which sessions to attend.',
        ],
      },
      {
        heading: 'Smart Emergency Buffer Rules Every Student Should Follow',
        paragraphs: [
          'Never spend your safe bunks all the way down to exactly 75.0%. Unexpected fever, rain delays, cancelled buses, or faculty marking an accidental absent punch can instantly drop 75.0% to 73.8%. Keeping at least 3 unspent safe bunks (aiming for a personal floor of 78%–80% on a 75% campus) gives you total peace of mind.',
          'If you do cross into negative margin, switch immediately to our 75% Recovery Calculator to count the exact consecutive streak needed to climb back.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How does the 75% mental math bunk shortcut work?', a: 'Divide your Attended classes by 3 and subtract the classes you have already missed (Total − Attended). Example: 45 attended, 5 missed -> (45 ÷ 3) − 5 = 10 safe bunks.' },
      { q: 'How many classes can I skip out of 50 to maintain 75%?', a: 'To hold 75% out of 50 classes, you need 38 attended classes (76%), meaning you can skip at most 12 classes.' },
      { q: 'Can I use a bunk calculator for an 85% attendance college?', a: 'Yes! Set the target chip to 85% in our Class Bunk Calculator to compute exact safe bunks under KLU or VTU 85% norms.' },
      { q: 'What if a teacher cancels class?', a: 'Cancelled lectures do not increase Attended or Total conducted classes, so your safe bunk count stays unchanged.' },
    ],
    extraRows: [
      ['45 / 50 (90.0%)', '10 classes', '6 classes'],
      ['68 / 80 (85.0%)', '10 classes', '5 classes'],
      ['80 / 90 (88.9%)', '16 classes', '10 classes'],
    ],
  },
  4: {
    extraSections: [
      {
        heading: 'Understanding Short Attendance, Detention Lists & Debarred Status',
        paragraphs: [
          'Searching for what happens if attendance is below 75%, short attendance, attendance shortage, or condonation of attendance usually happens right before mid-term or end-semester hall ticket release. Across UGC, AICTE, CBSE, and state engineering universities, falling below 75% triggers one of two administrative states: Condonable Shortage or Debarred / Detained.',
          'Students in the Condonable Band (typically 65% to 74.9%, or 75% to 84.9% on 85% campuses like VTU and KL University) are usually permitted to sit for exams after submitting medical documentation, official On-Duty (OD) slips, and a prescribed condonation fee approved by the Head of Department, Dean, or Principal.',
          'Students below the condonation floor (usually under 65% or 60%) risk formal detention or Repeat Course status, meaning they cannot write the regular examination and must re-register or attend summer makeup classes depending on university regulations.',
        ],
        bullets: [
          '75% and Above: Clear hall ticket eligibility with zero paperwork',
          '65% – 74.9%: Medical/Hardship Condonation window (requires proof + fee)',
          'Below 65%: Strict debarment / semester detention risk in most colleges',
          'Exception Campuses: Saveetha (80% standard, 75–79% condonation); KLU & VTU (85% standard, 75–84% condonation)',
        ],
      },
      {
        heading: 'How to Write a Medical Condonation or Attendance Shortage Application',
        paragraphs: [
          'If your attendance lies between 65% and 74.9% due to illness, surgery, or family emergency, acting before the detention list locks is critical. Universities reject late applications even when medical documents are authentic.',
          'Your condonation packet should include: (1) a formal application letter addressed to the Head of Department / Dean / Principal citing your exact roll number, semester, and affected course codes, (2) original doctor prescriptions, diagnostic lab reports, and fitness certificate covering the exact absent dates, and (3) a printout of your current portal attendance breakdown.',
        ],
      },
      {
        heading: 'On-Duty (OD) & Co-Curricular Credits You Should Audit Immediately',
        paragraphs: [
          'Before assuming you are detained, audit every approved college event, NCC/NSS camp, sports tournament, technical symposium, hackathon, or placement drive you attended. Many faculty coordinators collect OD attendance sheets but forget to upload them into the ERP before the cutoff date.',
          'Getting just 3 or 4 missing OD hours posted can lift a 72.5% subject straight past 75.0% without paying a condonation fee.',
        ],
      },
      {
        heading: 'Fast Recovery Plan When Extra Classes Remain',
        paragraphs: [
          'If 2 to 4 weeks still remain before exams, plug your exact subject counts into our 75% Attendance Calculator to find the exact recovery streak required. Ask subject faculty whether makeup classes, tutorial sessions, or remedial lab slots are scheduled—attending remedial sessions often boosts both Attended and Conducted counts in your favor.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'Can I write board exams with 70% attendance in CBSE?', a: 'You can only write CBSE exams below 75% if the school forwards valid medical or national-sports condonation documents (typically allowed down to 60%) for Regional Officer approval.' },
      { q: 'How much is the attendance condonation fee in college?', a: 'Condonation fees vary by university and state board—typically ranging from a nominal administrative charge to semester-specific per-course fees in private universities.' },
      { q: 'Does short attendance affect CGPA directly?', a: 'Missing classes does not directly deduct GPA points unless attendance bonus marks apply, but being detained causes a backlog/F grade until the course is cleared.' },
      { q: 'Can I recover from 60% attendance in one month?', a: 'Use our 75% Calculator: if you attended 30/50 (60%), you need 30 straight classes (reaching 60/80 = 75%). Whether 30 classes remain depends on your timetable.' },
    ],
  },
  5: {
    extraSections: [
      {
        heading: 'Cumulative Attendance Meaning vs Monthly & Subject Attendance',
        paragraphs: [
          'Many students and HR analysts search for cumulative attendance meaning, how to calculate cumulative attendance, and cumulative attendance percentage formula when reviewing multi-month reports or semester transcripts. Cumulative means running total from day one up to the current date.',
          'Whereas monthly attendance resets on the 1st (or 21st in payroll) of every month, cumulative attendance carries forward every single conducted lecture and attended hour since the start of the term. If you scored 90% in August (18/20) and 65% in September (13/20), your cumulative attendance is NOT (90+65)/2 = 77.5% when months have unequal days—it is (Attended_Aug + Attended_Sep) ÷ (Total_Aug + Total_Sep) × 100.',
        ],
        bullets: [
          'Cumulative Formula: (Σ Attended across all periods ÷ Σ Conducted across all periods) × 100',
          'Why Weighted Aggregation Matters: High-credit 4-hour courses impact cumulative % 4× more than 1-hour seminars',
          'Use Case: Aggregate UMS/ERP checks, annual CBSE/ICSE eligibility, and yearly HR attendance reviews',
        ],
      },
      {
        heading: 'Step-by-Step Multi-Subject Cumulative Calculation',
        paragraphs: [
          'Suppose a BTech semester includes four courses with different lecture loads: Mathematics (34/40 = 85.0%), Data Structures (30/45 = 66.7%), Electronics Lab (18/20 = 90.0%), and Communication Skills (14/15 = 93.3%).',
          'If someone wrongly takes the unweighted average of the four percentages—(85 + 66.7 + 90 + 93.3) ÷ 4—they get 83.75%. The true cumulative attendance sums the raw counts: (34 + 30 + 18 + 14) ÷ (40 + 45 + 20 + 15) = 96 ÷ 120 = 80.0%. Notice the 3.75% gap! Whenever total classes differ, unweighted percentage averaging gives misleading results.',
        ],
      },
      {
        heading: 'How Cumulative Attendance Helps Early Recovery Planning',
        paragraphs: [
          'Tracking cumulative attendance weekly prevents the classic late-semester crash. If your cumulative score dips from 85% in Month 1 to 77% in Month 2, you immediately see that skipping another week will drag your cumulative ratio below 75%.',
          'You can test multi-row cumulative totals live using our Subject-Wise Calculators or verify the algebra inside our Attendance Percentage Formula Solver.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'What is the difference between aggregate and cumulative attendance?', a: 'They are frequently used interchangeably: both mean combining all attended classes across courses or months divided by all total conducted classes × 100.' },
      { q: 'Can cumulative attendance go down even if I attend today?', a: 'No! Attending any class adds +1 to both numerator and denominator, which mathematically always pushes cumulative attendance upward toward 100%.' },
      { q: 'Does cumulative attendance include previous semesters?', a: 'Usually no—attendance resets each new semester or academic year for exam eligibility, though some corporate HR systems track rolling 12-month cumulative attendance.' },
    ],
  },
  6: {
    extraSections: [
      {
        heading: 'Attendance Percentage Kaise Nikale — Poora Hinglish & Hindi Guide',
        paragraphs: [
          'Bharat mein lakhs students aur teachers har roz search karte hain: attendance percentage kaise nikale, attendance kaise nikalte hain, 75 percent attendance kaise nikale, ya present percentage kaise nikale. Chahe aap CBSE/ICSE school mein padhte hon ya BTech/BA/BCom college mein, iska sabse aasaan formula ek hi hai: (Aap Jitne Din Present Rahe ÷ Kul Working Days) × 100.',
          'Maan lijiye aapke college mein ab tak kul 80 lectures hue hain aur aapne 64 lectures attend kiye hain. Sabse pehle apne phone ke calculator mein 64 ÷ 80 type karein, jiska answer 0.80 aayega. Ab 0.80 ko 100 se multiply (guna) karein — aapki attendance turant 80% nikal aayegi.',
          'Agar aapko manual math nahi karni hai, to hamara bilingual Hinglish Attendance Calculator kholein jahan "Present Din" aur "Kul Din" daalte hi bina reload hue turant percentage, 75% target, aur safe chhutti dikh jaati hai.',
        ],
        bullets: [
          'Simple Formula: (Present Din ÷ Kul Din) × 100 = Attendance %',
          '75% Ka Matlab: Har 4 working days mein kam se kam 3 din present rehna zaroori hai',
          'Holidays Rule: Sunday, summer vacation aur sarkari chhuttiyon ko Kul Din mein nahi gina jaata',
          'Half-Day Rule: Agar kisi din aadha din (half-day) school/office gaye hain to use 0.5 count karein',
        ],
      },
      {
        heading: '75% Attendance Ke Liye Kitne Din School Ya College Jaana Padega?',
        paragraphs: [
          'Bahut students poochte hain ki 75 percent attendance kitne din ki hoti hai. Iska seedha jawab aapke total working days par depend karta hai: 40 din mein 30 din, 60 din mein 45 din, 100 din mein 75 din, 180 din mein 135 din, aur 200 working days mein 150 din present rehna hota hai.',
          'Agar aapki attendance 75% se kam (jaise 68% ya 71%) chal rahi hai, to bilkul ghabrayein nahi. Har 1 extra class attend karne se aapka score tezi se upar jaata hai. Hamare Hinglish calculator mein 75% button dabakar turant dekhein ki aapko lagatar kitni classes attend karni hongi.',
        ],
      },
      {
        heading: 'School (Class 9–12) Aur College Attendance Mein Kya Farq Hai?',
        paragraphs: [
          'School mein attendance poore din (days) ke hisaab se register mein lagti hai, aur CBSE/ICSE board exam admit card ke liye kam se kam 75% zaroori hoti hai. College mein har subject ke lectures aur labs (hours) alag-alag count hote hain. Kuch colleges jaise Saveetha (80%) aur KL University (85%) 75% se zyada attendance maangte hain.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'Agar main 60 din mein 40 din present raha to kitni percentage hogi?', a: '(40 ÷ 60) × 100 = 66.67% attendance hogi. 75% poora karne ke liye aapko lagatar 20 aur classes attend karni hongi.' },
      { q: 'College mein attendance 74% ho to exam de sakte hain?', a: 'Zyadatar colleges mein 75% strict rule hota hai. 65%–74% ke beech medical certificate aur condonation application dena padta hai.' },
      { q: 'Excel mein attendance percentage kaise nikale?', a: 'Excel mein =COUNTIF(B2:AF2,"P")/COUNTA(B2:AF2) formula lagayein aur cell ko Percentage (%) format mein badal dein.' },
    ],
  },
  7: {
    extraSections: [
      {
        heading: 'Saveetha University (SIMATS & SEC) 80% Attendance Policy Explained',
        paragraphs: [
          'Saveetha Institute of Medical and Technical Sciences (SIMATS) and Saveetha Engineering College (SEC) stand out from standard 75% colleges by enforcing a strict 80% minimum attendance threshold per course slot. Whether you search for saveetha attendance calculator, attendance calculator saveetha, or simats 80 percent rule, knowing slot-by-slot math is critical before end-semester exams.',
          'Under an 80% policy, your permitted absence margin drops from 25% (1 in 4 classes) to just 20% (1 in 5 classes). Every time you miss 1 hour at 80%, you must attend 4 consecutive hours without missing to return to exact 80.0%.',
        ],
        bullets: [
          '80%–100%: Clear regular exam eligibility in SIMATS / SEC',
          '75%–79.9%: Medical / Condonation zone (requires Dean/Principal approval and condonation fee)',
          'Below 75%: Detained from end-semester exam for that course slot',
        ],
      },
      {
        heading: 'How Slot-Wise Math & CAMU/ERP Updates Work at Saveetha',
        paragraphs: [
          'Saveetha’s flexible slot system tracks every theory, lab, and clinical posting separately. Attending 92% in Slot A does not compensate for 74% in Slot B. Check CAMU/ERP weekly and keep a personal log of On-Duty (OD) forms for workshops, hackathons, and hospital postings.',
          'Use our Saveetha Attendance Calculator to enter multiple subject slots simultaneously, toggle between 80% regular and 75% condonation modes, and test pending OD hours.',
        ],
      },
      {
        heading: 'Condonation, Medical Leave & Recovery Tips for Saveetha Students',
        paragraphs: [
          'If a slot dips into the 75%–79.9% condonation band, submit original medical certificates and fitness letters immediately upon returning to campus rather than waiting until exam registration week. If extra makeup slots are announced, attend 100% of them to climb back above 80.0%.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How many hours can I miss in a 45-hour Saveetha slot?', a: 'At 80%, you must attend at least 36 out of 45 hours, meaning you can miss at most 9 hours.' },
      { q: 'What happens if I get 77% in one Saveetha subject?', a: '77% lies in the 75%–79.9% condonation band—you must apply for condonation/medical approval per your school’s regulations.' },
      { q: 'Does Saveetha round 79.6% up to 80%?', a: 'Automated ERP cutoffs typically check >= 80.00%; do not rely on rounding and aim to attend one extra hour.' },
    ],
  },
  8: {
    extraSections: [
      {
        heading: 'How SRM Academia Calculates Subject-Wise 75% Margin',
        paragraphs: [
          'Students across SRMIST Kattankulathur (KTR), Ramapuram, Vadapalani, NCR, and Tiruchirappalli rely heavily on the Academia portal’s "Margin" column. Whether you search for srm attendance calculator, attendance calculator srm, or how to calculate attendance percentage in srm university, the core rule is strict per-course 75% eligibility.',
          'Margin represents the exact number of upcoming hours you can safely miss while staying >= 75.0%, computed via floor((Attended ÷ 0.75) − Conducted). A negative margin or "Required" count tells you how many consecutive hours you must attend to reach 75.0%.',
        ],
        bullets: [
          'Per-Subject Rule: Every course code on Academia is evaluated independently at 75.00%',
          'Positive Margin (+N): Safe hours you can skip in that subject',
          'Required Hours (-N): Consecutive hours you must attend before CT/University exams',
        ],
      },
      {
        heading: 'Theory vs Lab vs Joint Courses in SRMIST',
        paragraphs: [
          'In SRM, standalone practical labs (2 hours/week) have far fewer total conducted hours than 4-hour theory subjects. Missing just two 2-hour lab sessions (4 hours) out of 20 conducted hours drops you straight to 80%, and missing a third drops you to 70%—detention risk! Joint Theory+Lab courses pool both components under one subject code, which gives slightly more buffer.',
        ],
      },
      {
        heading: 'SRM Medical Leave (ML), OD & Detained List Prevention',
        paragraphs: [
          'SRM grants condonation/ML consideration primarily in the 65%–74.9% window for verified hospitalization or authorized college ODs submitted to your Faculty Advisor (FA) within the deadline. Always verify your Academia log before CT-1, CT-2, and final detention lock.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'What is +5 margin in SRM attendance calculator?', a: 'A +5 margin means you can miss up to 5 upcoming hours in that specific course and still remain at or above 75%.' },
      { q: 'What if I have 74.8% in one SRM course?', a: 'SRM Academia enforces >= 75.00% strictly per course; 74.8% requires attending 1 more hour or getting approved ML/OD.' },
      { q: 'Can I save my SRM subjects in your calculator?', a: 'Yes! Our SRM Attendance Calculator saves your subject rows automatically inside browser localStorage.' },
    ],
  },
  9: {
    extraSections: [
      {
        heading: 'VIT FFCS Attendance Rules: Why Theory & Lab Are Tracked Separately',
        paragraphs: [
          'Under VIT’s Fully Flexible Credit System (FFCS) across Vellore, Chennai, AP, and Bhopal campuses, VTOP displays Theory (TH/ETH) and Lab (LO/ELA) components in distinct attendance rows—even when they share the same parent course code. Searching for vit attendance calculator, attendance calculator vit, or how to calculate average attendance in vit chennai almost always stems from students checking whether both rows clear 75%.',
          'Because a 1-credit lab typically runs 12 to 14 sessions per semester while a 3-credit theory slot runs 42 to 45 lectures, missing 3 lab classes burns nearly your entire lab margin, whereas missing 3 theory lectures barely moves your theory percentage by 6%.',
        ],
        bullets: [
          'Theory Slot (45 lectures): Minimum 34 attended (max 11 skips)',
          'Lab Slot (14 sessions): Minimum 11 attended (max 3 skips)',
          'Checkpoints: VTOP enforces 75% checks before CAT-1, CAT-2, and FAT exams',
        ],
      },
      {
        heading: 'Forecasting Upcoming Classes & 2-Hour Lab Weightage in VTOP',
        paragraphs: [
          'Use the VIT FFCS Calculator’s Upcoming Classes Forecast toggle to model attending or missing your next few lectures or 2-hour labs before CAT/FAT debarment lists publish. If VTOP records your lab by clock hours (2 hours per session) rather than single sessions, toggle the 2-Hour Lab Mode to mirror VTOP accurately.',
        ],
      },
      {
        heading: '9-CGPA Exemption Policy & Proctor OD Verification',
        paragraphs: [
          'While VIT has traditionally extended attendance exemption on theory classes to students holding a 9.0+ CGPA, always inspect each semester’s Academic Council circular on VTOP—certain lab components, soft-skills courses, or special cohorts may remain mandatory. Also verify Proctor approvals for Riviera, Gravitas, or internship ODs early.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'Does VIT check 75% before CAT-1 and CAT-2?', a: 'Yes, VTOP checks attendance eligibility prior to CAT-1, CAT-2, and Final Assessment Test (FAT).' },
      { q: 'If I pass Theory 85% but have 70% in Lab in VIT, am I debarred?', a: 'Yes, Lab components are checked separately and falling below 75% in the Lab slot can debar you from the lab FAT.' },
      { q: 'How do I calculate average attendance in VIT Chennai?', a: 'Divide attended classes by conducted classes per slot × 100. For overall aggregate, sum all attended slots divided by all conducted slots.' },
    ],
  },
  10: {
    extraSections: [
      {
        heading: 'KL University 85% Attendance Norm & L-T-P-S Component Breakdown',
        paragraphs: [
          'KL University (KLU Vijayawada and Hyderabad) enforces an 85% regular attendance threshold—significantly stricter than the standard 75% college rule. Whether you search for kl attendance calculator, kl calculator, or klu biometric attendance, understanding how Lecture (L), Tutorial (T), Practical (P), and Skill (S) sessions combine is essential.',
          'At 85%, your total allowance for absences is just 15%. Missing 1 session out of 40 drops you by 2.5%, and recovering 1 missed class requires attending 6 consecutive sessions back-to-back!',
        ],
        bullets: [
          '85% – 100%: Direct End-Semester Exam eligibility',
          '75% – 84.9%: Condonation band (medical proof + condonation fee required)',
          'Below 75%: Detention / ineligible to appear in regular exams',
        ],
      },
      {
        heading: 'How to Fix KLU Biometric vs ERP Sync Delays',
        paragraphs: [
          'Because KLU relies heavily on classroom biometric scanners synced to the academic ERP, network hiccups or missed finger scans can temporarily show an absent mark. Always wait for the scanner confirmation tone, verify ERP logs within 48 hours, and escalate any mismatch to your course coordinator immediately with lab/class proof.',
        ],
      },
      {
        heading: 'Planning With Our KLU L-T-P-S Calculator',
        paragraphs: [
          'Enter separate Attended and Conducted numbers for L, T, P, and S inside our KL University Attendance Calculator to instantly see both your weighted course percentage and exact recovery streak needed to clear 85% or stay above the 75% condonation floor.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'Is 80% attendance enough in KL University?', a: '80% falls in the 75%–84.9% condonation band; regular direct eligibility without condonation requires 85%.' },
      { q: 'How many classes can I miss in KLU out of 80?', a: 'For 85% out of 80 sessions, you must attend 68 sessions and can miss at most 12 sessions.' },
      { q: 'Do Skill (S) and Practical (P) hours count toward KLU attendance?', a: 'Yes, all four L-T-P-S components contribute toward your course attendance standing.' },
    ],
  },
  11: {
    extraSections: [
      {
        heading: 'LPU UMS Attendance Formula & Duty Leave (DL) Adjustment',
        paragraphs: [
          'Lovely Professional University (LPU) displays both Aggregate and Course-Wise attendance on its University Management System (UMS). Students searching for lpu attendance calculator, how to calculate attendance percentage in lpu, or lpu duty leave calculation need to account for Delivered Lectures, Attended Lectures, and Duty Leaves (DL).',
          'In UMS math, an approved Duty Leave for placement drives, Youth Vibe, One India, sports meets, or tech events adds +1 to your Attended count while leaving Delivered unchanged: Adjusted % = ((Attended + Approved DL) ÷ Delivered) × 100.',
        ],
        bullets: [
          'Minimum Requirement: 75% aggregate/course attendance for End-Term Exams (ETE)',
          'Duty Leave Impact: Each approved DL directly offsets 1 missed lecture',
          'UMS Bonus Marks: Maintain 80%–90%+ to maximize attendance bonus marks where applicable',
        ],
      },
      {
        heading: 'Step-by-Step Duty Leave & Medical Leave Checklist on LPU UMS',
        paragraphs: [
          'Pending Duty Leaves do not unlock hall tickets until approved by the event organizer and mentor on UMS. Submit DL requests immediately after event completion, upload attendance proof/certificates, and verify that UMS reflects the updated count at least 7 days prior to End-Term Exams.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How many bonus marks does LPU give for 90% attendance?', a: 'Bonus mark slabs vary by term and course weightage (typically rewarding 80%+ or 90%+ brackets); check your current LPU UMS course syllabus.' },
      { q: 'Does LPU calculate attendance aggregate or subject-wise?', a: 'LPU monitors both 75% aggregate and minimum subject thresholds—use our LPU UMS calculator to track every course row.' },
      { q: 'Can Medical Leave raise LPU attendance?', a: 'Approved Medical Leave (ML) follows specific hospitalization guidelines and condonation rules per LPU academic regulations.' },
    ],
  },
};
