export const SITE_CONFIG = {
  brandName: 'AttendancePulse',
  domain: 'https://www.attendancecalculators.online',
  editorialEmail: 'mnumanbodla786@gmail.com',
  authorName: 'Numan Shah',
  authorRole: 'Founder & Lead Academic Data Editor',
  lastUpdated: '2026-12-25',
  socialNote: 'Made with ❤️ by Numan',
};

export interface NavItem {
  label: string;
  to: string;
}

export const CORE_NAV_LINKS: NavItem[] = [
  { label: '75% Calculator', to: '/75-attendance-calculator/' },
  { label: 'Bunk Planner', to: '/bunk-calculator/' },
  { label: 'Monthly Calendar', to: '/monthly-attendance-calculator/' },
  { label: 'Student & Class', to: '/student-class-attendance-calculator/' },
  { label: 'Formula Guide', to: '/attendance-percentage-formula/' },
  { label: 'Hinglish Tool', to: '/attendance-percentage-kaise-nikale/' },
];

export const UNIVERSITY_NAV_LINKS: NavItem[] = [
  { label: 'All University Rules Hub', to: '/university-attendance-calculators/' },
  { label: 'Saveetha (80% Rule)', to: '/saveetha-attendance-calculator/' },
  { label: 'SRM (75% Margin)', to: '/srm-attendance-calculator/' },
  { label: 'VIT FFCS (Theory + Lab)', to: '/vit-attendance-calculator/' },
  { label: 'KL University (85% L-T-P-S)', to: '/kl-university-attendance-calculator/' },
  { label: 'LPU (75% UMS + DL)', to: '/lpu-attendance-calculator/' },
];

export const PRO_TOOLS_NAV_LINKS: NavItem[] = [
  { label: 'Excel & Google Sheets', to: '/excel-attendance-calculator/' },
  { label: 'HR, Payroll & BPO Shrinkage', to: '/employee-hr-attendance-calculator/' },
];

export const TRUST_PAGES = [
  { label: 'Write For Us', to: '/write-for-us/' },
  { label: 'About Us', to: '/about/' },
  { label: 'Methodology', to: '/methodology/' },
  { label: 'Contact', to: '/contact/' },
  { label: 'Privacy Policy', to: '/privacy-policy/' },
  { label: 'Terms of Service', to: '/terms/' },
  { label: 'Disclaimer', to: '/disclaimer/' },
  { label: 'HTML Sitemap', to: '/sitemap/' },
];
