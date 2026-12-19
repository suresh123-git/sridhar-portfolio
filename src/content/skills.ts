export interface SkillArea {
  name: string;
  color: string;
  skills: string[];
}

export const skillAreas: SkillArea[] = [
  { name: 'Automation', color: '#e0449b', skills: ['Playwright', 'Cypress', 'Mocha'] },
  { name: 'Framework', color: '#3b74e8', skills: ['Process owner', 'Page Object Model', 'Excel-driven data', 'Reusable utilities'] },
  { name: 'API testing', color: '#7c5ce6', skills: ['Postman', 'REST APIs', 'JSON schema', 'Payrun, Leave, Expense'] },
  { name: 'AI-assisted QA', color: '#f08a2a', skills: ['Claude', 'Playwright MCP', 'Script generation', 'Scripts reviewed first'] },
  { name: 'Integrations', color: '#e0453f', skills: ['Beam', 'Deputy', 'Xero', 'Enable HR'] },
  { name: 'Mobile', color: '#17b29a', skills: ['Android APK', 'iOS builds'] },
  { name: 'Compliance', color: '#c99a10', skills: ['STP Phase 2', 'SuperStream', 'Payroll tax', 'Award rules'] },
  { name: 'Product impact', color: '#3aa65a', skills: ['Release calls', 'Impact analysis', 'Agreed fixes'] },
  { name: 'Testing fundamentals', color: '#2aa3d6', skills: ['STLC and SDLC', 'Risk-based regression', 'Quality gates', 'Agile and Scrum'] },
  { name: 'Akrivia HCM', color: '#c04ad0', skills: ['SPOC, four modules', '40% less regression', '100+ test cases'] },
];
