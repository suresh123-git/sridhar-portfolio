// Source of truth: public/Illa-Bala-Sridhar-QA-Resume.pdf.
// Do not add numbers or claims here that the resume does not contain.
export const profile = {
  name: 'Illa Bala Sridhar',
  role: 'QA Automation Engineer',
  location: 'Hyderabad, Telangana',
  email: 'balasridharilla@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bala-sridhar-illa-6b8256330',
  resume: './Illa-Bala-Sridhar-QA-Resume.pdf',
  portrait: './portrait.jpg',
  openTo:
    'Open to Senior QA, QA Automation and SDET roles. I bring hands-on automation, payroll compliance knowledge and ownership of quality.',
};

export const headline = {
  title: 'QA Automation Engineer for Australian payroll software',
  text: 'Open to Senior QA, QA Automation and SDET roles.',
};

// `short` is the phone version, where the three facts sit side by side.
export const keyFacts = [
  { value: 'Nearly 4 years', label: 'testing payroll and HR platforms', short: ['~4 years', 'payroll and HR'] },
  { value: 'Sole QA engineer', label: 'owning quality for Payroo’s web, API, mobile and partner apps', short: ['Sole QA', 'at Payroo'] },
  { value: 'AI + Playwright', label: 'Claude-assisted test scripts, reviewed before merging', short: ['AI-assisted', 'Playwright tests'] },
];

export const terms = {
  compliance: 'Following Australian pay, tax and superannuation rules when paying employees.',
  stp: 'Single Touch Payroll: employers report pay, tax and super details to the ATO every pay run.',
  superstream: 'The Australian standard for sending super (retirement) payments and data electronically.',
  payrollTax: 'A state and territory tax on wages paid above a set threshold.',
  awards: 'Legal minimum pay rates and conditions for an industry or occupation.',
  ato: 'Reporting pay, tax and super details to the Australian Taxation Office.',
};

export interface Card {
  title: string;
  text: string;
}

export const stack: Card[] = [
  { title: 'Playwright', text: 'TypeScript framework with Page Object Model and Excel-driven data' },
  { title: 'AI-assisted testing', text: 'Claude and Playwright MCP scripts, reviewed before merging' },
  { title: 'Cypress', text: 'Leave module framework with CI/CD integration at Akrivia HCM' },
  { title: 'Postman', text: 'Collections with environments, assertions and JSON schema checks' },
];

export const approach: Card[] = [
  { title: 'Compliance first', text: 'Cases check pay runs, payroll tax, super, STP and award rules' },
  { title: 'Risk-based regression', text: 'Coverage focuses on the highest-risk flows after each product decision' },
  { title: 'Early defect detection', text: 'GitHub Actions runs the suites on every deployment and before every release' },
  { title: 'Integration testing', text: 'Third-party products and mobile builds are checked against requirements before release' },
];

export const path = [
  { dates: 'Jan 2026 – now', text: 'Payroo Australia · Quality Assurance Engineer' },
  { dates: 'Oct 2023 – Dec 2025', text: 'Akrivia HCM · Software Development Engineer in Test' },
  { dates: 'Mar – Sep 2023', text: 'Akrivia HCM · Software Testing Engineer Intern' },
  { dates: '2019 – 2023', text: 'B.Tech, Mechanical Engineering · Raghu Engineering College, Visakhapatnam' },
];
