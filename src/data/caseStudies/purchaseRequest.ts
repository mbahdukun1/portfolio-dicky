import type { CaseStudy } from '@/types/portfolio';

const base = '/projects/purchase-request';

export const purchaseRequestCase: CaseStudy = {
  slug: 'purchase-request',
  title: 'Purchase Request - Approval Workflow App',
  context: 'Take-home project',
  period: '2026',
  role: 'Full-stack build',
  platform: 'Web app & REST API',
  lede: 'Employees list what they need to buy, a manager approves or rejects it, and every step stays on the record, even when two managers press the button at the same time.',
  highlights: [
    { value: '4 states', label: 'Draft, submitted, approved, rejected' },
    { value: '1 decision', label: 'Enforced by the database, not only the code' },
    { value: 'Audit trail', label: 'Saved together with the change it describes' },
    { value: '1 command', label: 'Docker starts the app, API, and database' },
  ],

  overview: [
    'Asking for a new printer sounds simple until two managers answer at once, or someone edits the request after it was approved. This app covers the whole path, from draft to decision, and concentrates on the moments where an approval flow usually goes wrong.',
    'An employee creates a request with one or more items and submits it. A manager other than the requester approves it, or rejects it with a reason. After that the request is closed, and the history shows who did what and when.',
    'I built it as a take-home project with NestJS, PostgreSQL, and React. The people and purchases in the screens are demo data.',
  ],

  flow: [
    {
      title: 'Write the request',
      detail:
        'Add items with a quantity and a unit price. The total updates while typing, and a draft can be saved and finished later.',
    },
    {
      title: 'The server does the maths',
      detail:
        'Whatever total the browser shows, the server works it out again from quantity and price before saving.',
    },
    {
      title: 'Submit it',
      detail: 'Submitting needs at least one item. From here the requester can no longer edit it.',
    },
    {
      title: 'A manager picks it up',
      detail:
        'Requests waiting for a decision show as a count in the menu. Managers never see other people’s drafts, and cannot decide on their own requests.',
    },
    {
      title: 'Approve or reject',
      detail: 'A comment is optional when approving and required when rejecting.',
    },
    {
      title: 'The record stays',
      detail: 'The request is final, and its history lists every step with a name and a time.',
    },
  ],

  chapters: [
    {
      id: 'list',
      heading: 'Money first, then the list',
      body: [
        'The list starts with the total value in each state, because "how much is waiting for approval" is the question managers ask. Each row leads with what is being bought, not with a document number.',
      ],
      shots: ['request-list', 'create-request'],
    },
    {
      id: 'decision',
      heading: 'Two managers, one answer',
      body: [
        'A decision carries the version of the request the manager was looking at. The update only goes through if the status and version are still the same, so when two managers decide together, one succeeds and the other is told the request has changed.',
        'The same check covers a quieter problem. If the requester changed the items while the page was open, the manager cannot approve something they never read.',
      ],
      shots: ['manager-decision'],
    },
    {
      id: 'history',
      heading: 'History that cannot drift',
      body: [
        'The status change and its history entry are written in one transaction. A test makes the history insert fail on purpose and checks that the approval is undone with it, so there is never a decision without a record.',
        'The database repeats the most important rules as a last line of defence: a line total must equal quantity times price, a rejection must have a reason, and a request can hold only one final decision.',
      ],
      shots: ['approved-history', 'rejected'],
    },
    {
      id: 'api',
      heading: 'The server owns the rules',
      body: [
        'Totals sent by the browser are ignored and worked out again on the server. Roles are read from the database on every call, so a role change takes effect immediately, without waiting for a new sign-in.',
        'The API tells the interface what the current user may do, and the buttons follow from that. The rules live in one policy file instead of being repeated in the front end. Swagger documents every endpoint.',
      ],
      shots: ['api-docs'],
    },
  ],

  gallery: [
    {
      id: 'request-list',
      src: `${base}/request-list.webp`,
      title: 'Request list',
      caption: 'Totals per status, with a count of what is waiting for this manager.',
      shape: 'wide',
    },
    {
      id: 'create-request',
      src: `${base}/create-request.webp`,
      title: 'New request',
      caption: 'Items with quantity and unit price, and a running total.',
      shape: 'wide',
    },
    {
      id: 'manager-decision',
      src: `${base}/manager-decision.webp`,
      title: 'Manager decision',
      caption: 'The items, the total, the history so far, and two clear buttons.',
      shape: 'wide',
    },
    {
      id: 'approved-history',
      src: `${base}/approved-history.webp`,
      title: 'Approved',
      caption: 'Closed, with every step recorded by name and time.',
      shape: 'wide',
    },
    {
      id: 'rejected',
      src: `${base}/rejected.webp`,
      title: 'Rejected',
      caption: 'A rejection always comes with its reason.',
      shape: 'wide',
    },
    {
      id: 'login',
      src: `${base}/login.webp`,
      title: 'Sign in',
      caption: 'Employees and managers use the same door and see different things.',
      shape: 'wide',
    },
    {
      id: 'api-docs',
      src: `${base}/api-docs.webp`,
      title: 'API documentation',
      caption: 'Every endpoint and schema in Swagger UI.',
      shape: 'wide',
    },
  ],

  outcomes: [
    'Of two decisions sent at the same moment, exactly one is accepted.',
    'No approval can exist without its history entry.',
    'The app, the API, and the database start with one Docker command, demo data included.',
  ],
};
