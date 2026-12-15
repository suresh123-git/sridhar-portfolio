// Invented for this site. Do not replace with a real employer's endpoints, data or defects.
const status = (code: number) => `pm.test('Status is ${code}', () => {
  pm.response.to.have.status(${code});
});`;

const schema = `pm.test('Response matches the schema', () => {
  pm.response.to.have.jsonSchema(schema);
});`;

export const apiExamples = [
  {
    folder: 'Leave',
    name: 'Create leave request',
    url: '/leave-requests',
    body: `{
  "employeeId": "{{employeeId}}",
  "type": "Annual leave",
  "startDate": "{{startDate}}",
  "hours": 7.6
}`,
    tests: `${status(201)}\n\n${schema}\n\npm.test('Hours are saved unchanged', () => {
  pm.expect(pm.response.json().hours).to.eql(7.6);
});`,
    status: '201 Created',
    response: `{
  "id": "leave_0001",
  "status": "Pending",
  "hours": 7.6
}`,
    checks: ['Status is 201', 'Response matches the schema', 'Hours are saved unchanged'],
  },
  {
    folder: 'Leave',
    name: 'Reject negative hours',
    url: '/leave-requests',
    body: `{
  "employeeId": "{{employeeId}}",
  "type": "Annual leave",
  "startDate": "{{startDate}}",
  "hours": -1
}`,
    tests: `${status(422)}\n\npm.test('Error names the field', () => {
  pm.expect(pm.response.json().field).to.eql('hours');
});`,
    status: '422 Unprocessable Entity',
    response: `{
  "field": "hours",
  "message": "Hours must be greater than zero"
}`,
    checks: ['Status is 422', 'Error names the field'],
  },
  {
    folder: 'Payrun',
    name: 'Create draft pay run',
    url: '/payruns',
    body: `{
  "schedule": "Weekly",
  "periodStart": "{{startDate}}"
}`,
    tests: `${status(201)}\n\n${schema}\n\npm.test('Pay run starts as a draft', () => {
  pm.expect(pm.response.json().status).to.eql('Draft');
});`,
    status: '201 Created',
    response: `{
  "id": "payrun_0001",
  "status": "Draft",
  "schedule": "Weekly"
}`,
    checks: ['Status is 201', 'Response matches the schema', 'Pay run starts as a draft'],
  },
  {
    folder: 'Expense',
    name: 'Create expense',
    url: '/expenses',
    body: `{
  "employeeId": "{{employeeId}}",
  "category": "Travel",
  "amount": 42.50
}`,
    tests: `${status(201)}\n\n${schema}`,
    status: '201 Created',
    response: `{
  "id": "expense_0001",
  "status": "Submitted",
  "amount": 42.50
}`,
    checks: ['Status is 201', 'Response matches the schema'],
  },
];
