import { BlogExpansionData } from './blogExpansionsPart1';

export const BLOG_EXPANSIONS_PART_2: Record<number, BlogExpansionData> = {
  12: {
    extraSections: [
      {
        heading: 'How Attendance Is Calculated in VTU, JNTUH, Anna University & AKTU',
        paragraphs: [
          'Students across state engineering universities frequently search for how attendance is calculated in jntu, vtu attendance percentage rule, anna university attendance percentage, aktu attendance criteria, and ts sbtet detention percentage. While all four belong to AICTE-aligned technical education, their minimum cutoff percentages and condonation thresholds differ significantly.',
          'Visvesvaraya Technological University (VTU) mandates 85% attendance in each subject, allowing Principal-level condonation down to 75% for genuine medical or co-curricular reasons. By contrast, JNTUH, JNTUK, Anna University, and AKTU enforce a 75% regular threshold with medical condonation generally spanning 65%–74.9% (or 60%–74.9% under special VC/Director discretion at AKTU).',
        ],
        bullets: [
          'VTU (Karnataka): 85% regular | 75%–84.9% condonation | < 75% detained',
          'JNTUH / JNTUK (Telangana & AP): 75% regular | 65%–74.9% condonation + fee | < 65% detained',
          'Anna University (Tamil Nadu): 75% regular | 65%–74.9% medical condonation | < 65% repeat',
          'AKTU (Uttar Pradesh): 75% regular | 60%–74.9% institutional condonation | < 60% detained',
          'Delhi University (DU): 66.67% two-thirds rule across lectures, tutorials, and practicals',
          'TS SBTET & Polytechnic: 75% mandatory | 65%–74.9% condonation fee | < 65% detained',
        ],
      },
      {
        heading: 'Polytechnic, B.Ed (NCTE) & Degree University Rules (DU, Amity, MG Univ)',
        paragraphs: [
          'Non-BTech programs follow their own statutory norms. Under NCTE regulations, B.Ed teacher-training students must maintain 80% attendance in theory coursework and 90% during school internship. Delhi University follows the 66.67% (2/3) rule for internal assessment and exam eligibility, while Amity University and MG University generally enforce 75%.',
          'Use our All University Attendance Calculators Hub dropdown to switch instantly between VTU, JNTUH, Anna University, AKTU, DU, Amity, B.Ed, and TS SBTET presets without recalculating formulas manually.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'What is the JNTUH condonation fee and limit?', a: 'JNTUH allows condonation for attendance between 65% and 74.9% on verified medical grounds along with the university’s prescribed condonation fee.' },
      { q: 'Does Anna University calculate attendance hourly or daily?', a: 'Anna University tracks cumulative working periods/hours across the semester, requiring 75% overall (or 65%–74.9% with medical certificate).' },
      { q: 'What is the minimum attendance in Polytechnic (TS SBTET)?', a: 'TS SBTET requires 75% attendance; students in 65%–74.9% can pay condonation with valid proof, while below 65% triggers detention.' },
    ],
  },
  13: {
    extraSections: [
      {
        heading: 'Excel Attendance Sheet Structure: Daily Grid, Status Flags & Percentage Style',
        paragraphs: [
          'Searching for how to calculate attendance in excel, attendance calculation in excel, or excel attendance tracker with formula? The cleanest way to automate daily attendance for a classroom, coaching center, or office team is a horizontal register grid where Row 1 holds dates (1 through 31 across Columns B to AF) and Column A lists student or employee names.',
          'In Column AG (Total Present), enter =COUNTIF(B2:AF2,"P"). In Column AH (Attendance %), enter =COUNTIF(B2:AF2,"P")/COUNTA(B2:AF2), then press Ctrl+Shift+% (Percent Style) instead of multiplying by 100. Storing ratios as true decimals (0.84 displayed as 84%) lets Excel conditional formatting, SUM/AVERAGE functions, and progress charts operate cleanly.',
        ],
        bullets: [
          'Present Days: =COUNTIF(B2:AF2,"P")',
          'Absent Days: =COUNTIF(B2:AF2,"A")',
          'Working Days (Excluding Weekly Offs): =COUNTIF(B2:AF2,"<>WO")',
          'Automatic Shortage Alert: =IF(AH2<0.75,"Shortage (<75%)","Eligible")',
        ],
      },
      {
        heading: 'Dynamic Conditional Formatting & Monthly Summary Dashboards',
        paragraphs: [
          'To highlight shortages visually without manual scanning, select your Attendance % column, open Home -> Conditional Formatting -> Highlight Cell Rules -> Less Than, enter 0.75, and choose Light Red Fill. Add a second rule Greater Than or Equal To 0.75 with Green Fill.',
          'Need a ready-to-paste custom formula for your exact column range? Use our Excel & Google Sheets Formula Builder to toggle Half-Day (0.5) and Weekly Off exclusion and download our starter CSV template.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How do I count multiple attendance codes like P and OD together in Excel?', a: 'Use =COUNTIF(B2:AF2,"P")+COUNTIF(B2:AF2,"OD") or SUM(COUNTIF(B2:AF2,{"P","OD"})) in modern Excel.' },
      { q: 'Why does COUNTA give wrong attendance percentage if cells are blank?', a: 'COUNTA counts every non-empty cell. If future dates are empty it works, but if holidays contain "WO" or "-", use COUNTIF(B2:AF2,"<>WO") so off-days are excluded.' },
    ],
  },
  14: {
    extraSections: [
      {
        heading: 'Half-Day (0.5) & Leave Attendance Logic in Excel Payroll Sheets',
        paragraphs: [
          'When tracking office employees or school half-days, simple P/A formulas fail because a Half-Day ("H") earns 0.5 present credit while still counting as 1 full working day in the denominator. Whether you search for how to calculate half day attendance in excel or attendance leave in excel, the standard weighting equation is =(COUNTIF(B2:AF2,"P")+0.5*COUNTIF(B2:AF2,"H"))/COUNTIF(B2:AF2,"<>WO").',
          'In HR payroll workbooks, you must also distinguish Paid Leave ("PL", "CL", "SL") from Loss of Pay ("LOP" or "A"). If Paid Leaves count toward payable days, add +COUNTIF(B2:AF2,"PL") to your numerator.',
        ],
        bullets: [
          'Full Present ("P"): 1.0 weight',
          'Half-Day ("H"): 0.5 weight',
          'Paid Leave ("PL"): 1.0 payable day in HR payroll (optional in student registers)',
          'Weekly Off / Gazetted Holiday ("WO" / "HLD"): Excluded from working days denominator',
        ],
      },
    ],
    extraFaqs: [
      { q: 'Can I mark half-day as "0.5" directly instead of "H" in Excel?', a: 'Yes! If you mix text "P" and numeric 0.5, use =COUNTIF(B2:AF2,"P")+0.5*COUNTIF(B2:AF2,0.5) so both calculate cleanly.' },
      { q: 'How do I exclude both WO and HLD holidays in one Excel formula?', a: 'Use COUNTIFS(B2:AF2,"<>WO",B2:AF2,"<>HLD",B2:AF2,"<>") as your denominator.' },
    ],
  },
  15: {
    extraSections: [
      {
        heading: 'Building a Live Google Sheets Attendance Tracker With Checkboxes & Sparklines',
        paragraphs: [
          'Teachers and remote teams love Google Sheets for its interactive checkboxes and cloud sharing. Searching for attendance percentage formula in google sheets or daily attendance percentage tracker? Select your date cells (B2:AF2), click Insert -> Checkbox, and write =COUNTIF(B2:AF2, TRUE)/COUNTA(B2:AF2) in your percentage column.',
          'Because Google Sheets checkboxes store boolean TRUE when ticked and FALSE when unticked, COUNTIF(..., TRUE) counts present marks cleanly without typos from lowercase "p" or trailing spaces.',
        ],
        bullets: [
          'Checkbox Percentage: =COUNTIF(B2:AF2, TRUE)/COUNTA(B2:AF2)',
          'Progress Sparkline: =SPARKLINE(AG2, {"charttype","bar";"max",1;"color1","#0B5D51"})',
          'Skip Unmarked Future Days: =COUNTIF(B2:AF2, TRUE)/(COUNTIF(B2:AF2, TRUE)+COUNTIF(B2:AF2, FALSE))',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How do I handle holidays if using checkboxes in Google Sheets?', a: 'Leave holiday cells blank (delete the checkbox on Sundays/holidays) and use =COUNTIF(B2:AF2, TRUE)/(COUNTIF(B2:AF2, TRUE)+COUNTIF(B2:AF2, FALSE)).' },
    ],
  },
  16: {
    extraSections: [
      {
        heading: 'Biometric Clock-In / Clock-Out Time Difference & Overtime in Excel',
        paragraphs: [
          'HR teams processing raw biometric machine exports often encounter negative time errors when employees work night shifts (for example, punching in at 21:30 and out at 06:00). Searching for how to calculate time difference in excel for attendance or overtime in excel? Wrapping time subtraction inside MOD(TimeOut - TimeIn, 1) handles midnight rollover automatically.',
          'Multiply the result by 24 to convert Excel’s fractional day value into standard decimal hours: =MOD(C2-B2, 1)*24. For an 8-hour standard shift, calculate daily overtime with =MAX(0, (MOD(C2-B2, 1)*24) - 8).',
        ],
        bullets: [
          'Worked Hours (Decimal): =MOD(Out-In,1)*24',
          'Formatted HH:MM Duration: =MOD(Out-In,1) formatted as [h]:mm',
          'Auto Half-Day Flag (< 4.5 hrs): =IF((MOD(Out-In,1)*24)<4.5,"Half-Day","Full Day")',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How do I sum total overtime hours above 24 hours in Excel?', a: 'Format the total sum cell using custom number format [h]:mm so Excel does not wrap past 24 hours back to 0.' },
    ],
  },
  17: {
    extraSections: [
      {
        heading: 'Production SQL, PHP, Java & Tally ERP 9 Attendance Implementations',
        paragraphs: [
          'Developers building college ERPs, school LMS portals, or HR payroll modules search for attendance percentage in sql, attendance percentage in php, attendance percentage in java, and tally erp 9 attendance payroll integration. The #1 bug across all three languages is integer division: dividing two integers (like 35 / 50) returns 0 instead of 0.70!',
          'In SQL (PostgreSQL, MySQL, SQL Server), always multiply by 100.0 and guard against divide-by-zero with NULLIF(COUNT(*), 0). In Java, cast to double before dividing ((attended * 100.0) / total). In PHP, guard $total > 0 before dividing and apply round(..., 2).',
        ],
        bullets: [
          'SQL Safe Formula: ROUND(100.0 * SUM(CASE WHEN status=\'P\' THEN 1 WHEN status=\'H\' THEN 0.5 ELSE 0 END) / NULLIF(COUNT(*), 0), 2)',
          'Java Helper: double pct = total > 0 ? Math.round(((attended * 100.0) / total) * 100.0) / 100.0 : 0.0;',
          'PHP Helper: $pct = $total > 0 ? round(($attended / $total) * 100, 2) : 0.0;',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How does Tally ERP 9 calculate attendance for payroll?', a: 'In Tally ERP 9 Payroll, you create Attendance/Production Types (Present, Absent, Overtime Hours) and link them to Earnings Pay Heads set to "On Attendance" calculation.' },
    ],
  },
  18: {
    extraSections: [
      {
        heading: 'CBSE & ICSE Class 10 & 12 Attendance Rules Before Admit Cards Lock',
        paragraphs: [
          'Every winter, Class 10 and Class 12 students and parents search for attendance required in class 12, cbse registration attendance, and icse class 10 attendance rule. Under CBSE Examination Bye-Laws and CISCE regulations, candidates must achieve at least 75% attendance calculated from the opening day of the academic session up to the 1st of the month preceding board exams.',
          'Schools compile shortage cases in January and submit condonation files (for students between 60% and 74.9% with hospitalization, infectious illness, or national sports participation) to the CBSE Regional Office or CISCE Council.',
        ],
        bullets: [
          'CBSE Class 10 & 12 Minimum: 75% working days',
          'ICSE Class 10 & ISC Class 12 Minimum: 75% working days',
          'Medical Condonation Window: Typically 60%–74.9% with Principal endorsement and medical proof',
        ],
      },
    ],
    extraFaqs: [
      { q: 'Does Class 11 attendance count toward Class 12 CBSE board eligibility?', a: 'No, Class 12 board eligibility counts working days attended during the Class 12 academic session.' },
    ],
  },
  19: {
    extraSections: [
      {
        heading: 'Average Number on Roll & Shaala Siddhi Register Math for Teachers',
        paragraphs: [
          'Primary and secondary school teachers closing monthly attendance registers regularly calculate average attendance of students, average no on roll during the month, and Shaala Siddhi annual attendance percentages. Unlike a single student’s percentage, a class register measures collective daily attendance across the entire enrolled cohort.',
          'First, sum the daily headcount of present students across all school working days in the month (Total Student-Days Present). Divide by Working Days to obtain Average Daily Attendance. Next, compute Average No. on Roll (accounting for mid-month admissions or TC withdrawals) and divide Average Daily Attendance by Average No. on Roll × 100.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'What is the difference between Average Daily Attendance and Class Attendance %?', a: 'Average Daily Attendance is a headcount (e.g., 40 students/day), whereas Class Attendance % expresses that headcount as a percentage of Average No. on Roll (e.g., 40/45 = 88.9%).' },
    ],
  },
  20: {
    extraSections: [
      {
        heading: 'Net Attendance Ratio Class 10 Economics: Definition, Formula & Exam Notes',
        paragraphs: [
          'CBSE Class 10 Social Science (Economics Chapter 1: Development) frequently tests two questions: what is net attendance ratio class 10 and which age group is included for net attendance ratio? Per NCERT, Net Attendance Ratio (NAR) is the total number of children of age group 14 and 15 years attending school as a percentage of total number of children in the same age group.',
          'Remember that older NCERT editions previously referenced ages 6–10, while current NCERT textbooks standardize on the 14–15 years secondary-school cohort. Always state "14–15 years age group" clearly in board exam answers alongside the formula NAR = (Attending Children Age 14–15 ÷ Total Children Age 14–15) × 100.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'Why is Net Attendance Ratio important for economic development?', a: 'Along with Infant Mortality Rate and Literacy Rate, NAR shows real human-capital participation beyond per-capita income alone.' },
    ],
  },
  21: {
    extraSections: [
      {
        heading: 'Why Companies Use the 21st-to-20th Attendance Cycle for Payroll Accuracy',
        paragraphs: [
          'Employees often wonder why attendance is calculated 21-20 in companies or how salary from attendance is computed when joining mid-month. Freezing attendance on the 20th gives HR, finance, and payroll administrators 8 to 11 calendar days before salary day (1st of the next month) to resolve biometric missed punches, approve overtime for 28/30 days, calculate statutory PF/ESIC/TDS deductions, and upload bank NEFT batches.',
          'Any unpaid leave (LOP) or overtime occurring between the 21st and month-end simply carries cleanly into the subsequent payroll window without delaying everyone’s salary.',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How is salary calculated if I join on the 25th during a 21–20 cycle?', a: 'Your first payroll covers 25th through 20th (or rolls into the next full cycle depending on HR cutoff policy), prorated by Payable Days ÷ Cycle Days.' },
    ],
  },
  22: {
    extraSections: [
      {
        heading: 'BPO Attendance Shrinkage %, Biometric Late Marks & Shift Adherence',
        paragraphs: [
          'Workforce Management (WFM) analysts in call centers and BPOs track how to calculate attendance shrinkage percentage, biometric attendance, late attendance percentage, and bpo attendance rate to protect Service Level Agreements (SLAs). Unplanned absenteeism directly reduces active agent seats on the floor.',
          'Split shrinkage into External Shrinkage (unplanned absent hours, sick leave, PTO) and Internal Shrinkage (paid breaks, team huddles, training, coaching). For biometric late-mark rules, clearly define grace minutes (e.g., 10 min) and slab deductions (e.g., 3 late marks = 0.5 day LOP or attendance bonus disqualification).',
        ],
      },
    ],
    extraFaqs: [
      { q: 'How do you calculate biometric late attendance percentage?', a: 'Divide total late-arrival punches by total working days attended during the cycle and multiply by 100.' },
    ],
  },
};
