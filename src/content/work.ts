export interface WorkCard {
  id: string;
  area: 'Business logic' | 'Product' | 'Tech';
  title: string;
  text: string;
  company: string;
  label: string;
  tilt: number;
}

export const workCards: WorkCard[] = [
  {
    id: 'compliance',
    area: 'Business logic',
    title: 'Payroll accuracy, protected by automation.',
    text: 'Pay runs, payroll tax, STP Phase 2, SuperStream, pay condition priority and the Cleaning and Hospitality awards are automated in Playwright. Defects lead to rule-engine fixes.',
    company: 'Payroo',
    label: 'Australian payroll',
    tilt: -0.84,
  },
  {
    id: 'impact',
    area: 'Business logic',
    title: 'Tax calculation defect resolved before release.',
    text: 'I identified a tax calculation defect in pre-release testing and drove it to resolution, preventing incorrect pay and tax outcomes for clients. I trace every product decision across payroll, STP, SuperStream and partner apps.',
    company: 'Payroo',
    label: 'Product impact',
    tilt: 0.48,
  },
  {
    id: 'regression',
    area: 'Business logic',
    title: 'Regression cut from 3–4 hours to 1.',
    text: 'I automated the critical, compliance-heavy payroll workflows, so each regression run takes about an hour.',
    company: 'Payroo',
    label: 'Quality Assurance Engineer',
    tilt: -0.36,
  },
  {
    id: 'releases',
    area: 'Product',
    title: 'The QA voice in global release calls.',
    text: 'At release time I work with the global team to agree on product quality, share what testing found, and turn findings into agreed fixes.',
    company: 'Payroo',
    label: 'Global releases',
    tilt: 0.6,
  },
  {
    id: 'partners',
    area: 'Product',
    title: 'Third-party integrations, tested end to end.',
    text: 'I own integration testing between Payroo and the products connected to it: Beam, Deputy, Xero and Enable HR. Each is checked against requirements before release, as are the Android and iOS builds.',
    company: 'Payroo',
    label: 'Integration testing',
    tilt: -0.6,
  },
  {
    id: 'akrivia',
    area: 'Product',
    title: 'Point of contact for four HR modules.',
    text: 'As SPOC for Leave, Time and Attendance, Timesheets and Letters, I guided team members and helped decide on application features.',
    company: 'Akrivia HCM',
    label: 'SPOC and SDET',
    tilt: 0.3,
  },
  {
    id: 'framework',
    area: 'Tech',
    title: 'Architected one framework for five payroll areas.',
    text: 'My Playwright architecture, with Page Object Model and Excel-driven data, sets the standard for Payrun, Leave, Expenses, STP and Superannuation scripts.',
    company: 'Payroo',
    label: 'Framework architect and owner',
    tilt: -0.54,
  },
  {
    id: 'ai',
    area: 'Tech',
    title: 'AI-assisted, human-reviewed scripts.',
    text: 'Claude and Playwright MCP help generate and debug scripts. Each is reviewed against compliance rules before merging.',
    company: 'Payroo',
    label: 'AI-assisted automation',
    tilt: 0.72,
  },
  {
    id: 'akrivia-leave',
    area: 'Tech',
    title: '40% less regression effort in Leave.',
    text: 'Developed a Cypress framework in CI/CD, ran 100+ cases, and stabilised the Timesheets and Letters suites.',
    company: 'Akrivia HCM',
    label: 'SDET',
    tilt: -0.3,
  },
];

export const frameworkSteps = [
  { title: 'Excel drives the data.', text: 'Test data lives in spreadsheets, separate from the scripts.' },
  { title: 'Page objects drive the UI.', text: 'Screens are modelled once in TypeScript and reused.' },
  { title: 'AI helps write scripts.', text: 'Claude and Playwright MCP generate and debug them.' },
  { title: 'Rules decide the review.', text: 'Scripts are reviewed against compliance rules before merging.' },
  { title: 'GitHub Actions runs it.', text: 'Suites run on every deployment and before every release.' },
  { title: 'Issues reach Jira.', text: 'Defects surface early and are routed for fixing.' },
];

export const apiSteps = [
  { title: 'Cover the core APIs.', text: 'Collections for Payrun, Leave and Expense.' },
  { title: 'Separate environments.', text: 'Settings live in Postman environments, outside the requests.' },
  { title: 'Assert the response.', text: 'Scripts check each result against what was expected.' },
  { title: 'Validate the schema.', text: 'JSON schema checks catch missing or changed fields.' },
  { title: 'Back up the UI suite.', text: 'API checks support what Playwright tests on screen.' },
];
