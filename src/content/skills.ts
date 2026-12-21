export interface SkillArea {
  name: string;
  color: string;
  skills: string[];
}

export const skillAreas: SkillArea[] = [
  { name: 'Automation', color: '#e0449b', skills: ['Playwright', 'Cypress', 'Mocha'] },
  { name: 'Framework', color: '#3b74e8', skills: ['CI/CD Pipeline', 'Page Object Model', 'Excel-Driven Data', 'Reusable Utilities'] },
  { name: 'API Testing', color: '#7c5ce6', skills: ['Postman', 'REST APIs', 'JSON Schema', 'Payrun, Leave, Expense'] },
  { name: 'AI-Assisted QA', color: '#f08a2a', skills: ['Claude', 'Playwright MCP', 'Script Generation', 'Scripts Reviewed First'] },
  { name: 'Integrations', color: '#e0453f', skills: ['Beam', 'Deputy', 'Xero', 'Enable HR'] },
  { name: 'Mobile', color: '#17b29a', skills: ['Android APK', 'iOS Builds'] },
  { name: 'Compliance', color: '#c99a10', skills: ['STP Phase 2', 'SuperStream', 'Payroll Tax', 'Award Rules'] },
  { name: 'Product Impact', color: '#3aa65a', skills: ['Release Calls', 'Impact Analysis', 'Agreed Fixes'] },
  { name: 'Testing Fundamentals', color: '#2aa3d6', skills: ['STLC and SDLC', 'Risk-Based Regression', 'Quality Gates', 'Agile and Scrum'] },
  { name: 'Akrivia HCM', color: '#c04ad0', skills: ['SPOC, Four Modules', '40% Less Regression', '100+ Test Cases'] },
];
