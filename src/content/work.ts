export interface WorkCard {
  id: string;
  title: string;
  text: string;
  company: string;
  label: string;
  tilt: number;
}

export const workCards: WorkCard[] = [
  {
    id: 'framework',
    title: 'One Playwright framework for five payroll areas.',
    text: 'Built on the Page Object Model with Excel-driven data, it sets the standard for Payrun, Leave, Expenses, STP and Superannuation scripts.',
    company: 'Payroo',
    label: 'Framework owner',
    tilt: -0.84,
  },
  {
    id: 'regression',
    title: '50% reduction in regression effort.',
    text: 'Came from automating the critical, compliance-heavy payroll workflows.',
    company: 'Payroo',
    label: 'Quality Assurance Engineer',
    tilt: 0.48,
  },
  {
    id: 'ai',
    title: 'AI-assisted, human-reviewed scripts.',
    text: 'Claude and Playwright MCP help generate and debug scripts. Each is reviewed against compliance rules before merging.',
    company: 'Payroo',
    label: 'AI-assisted automation',
    tilt: -0.36,
  },
  {
    id: 'pipeline',
    title: 'Automated checks on every deployment.',
    text: 'A GitHub Actions pipeline runs the suites on each deployment and before every release, with issues routed to Jira.',
    company: 'Payroo',
    label: 'Release quality',
    tilt: 0.6,
  },
  {
    id: 'compliance',
    title: 'ATO compliance, covered by automation.',
    text: 'STP Phase 2, SuperStream, payroll tax, pay condition priority, and the Cleaning and Hospitality awards are automated in Playwright.',
    company: 'Payroo',
    label: 'Australian payroll',
    tilt: -0.6,
  },
  {
    id: 'partners',
    title: 'Quality across partner apps and mobile.',
    text: 'Beam, Deputy, Xero and Enable HR embed Payroo’s payroll features. I direct scope and quality for them, plus the Android and iOS builds.',
    company: 'Payroo',
    label: 'Integrations',
    tilt: 0.3,
  },
  {
    id: 'impact',
    title: 'Testing that shapes product decisions.',
    text: 'After each decision I run impact analysis across payroll, STP, SuperStream and partner apps, and turn findings into agreed fixes.',
    company: 'Payroo',
    label: 'Product impact',
    tilt: -0.54,
  },
  {
    id: 'akrivia',
    title: '40% less regression effort in Leave.',
    text: 'Developed a Cypress framework in CI/CD, ran 100+ cases, and stabilised the Timesheets and Letters suites.',
    company: 'Akrivia HCM',
    label: 'SDET',
    tilt: 0.72,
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
