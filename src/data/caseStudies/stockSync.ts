import type { CaseStudy } from '@/types/portfolio';

const base = '/projects/stock-sync';

export const stockSyncCase: CaseStudy = {
  slug: 'stock-sync',
  title: 'Stock Sync - Branch Stock Service',
  context: 'Take-home project',
  period: '2026',
  role: 'Backend build',
  platform: 'REST service with monitoring',
  lede: 'A small service with one job: keep the stock of every branch correct when sales arrive late, twice, or all at the same moment.',
  highlights: [
    { value: 'Safe retry', label: 'The same sale sent twice is counted once' },
    { value: 'No oversell', label: 'Checked in the service and in the database' },
    { value: '3 alerts', label: 'Two wake someone up, one can wait' },
    { value: 'Audit log', label: 'Old value, new value, who, and which sale' },
  ],

  overview: [
    'A shop keeps selling when its internet goes down. Hours later the till comes back online and sends everything at once, sometimes twice, while other tills in the same branch are doing the same. The stock number at the end still has to be right.',
    'Stock Sync takes those sales, subtracts them from the branch balance, and gives the ERP and the warehouse system one place to read stock from. It has four endpoints: record a sale, read a balance, health, and metrics.',
    'I built it as a take-home project in TypeScript with Fastify, Prisma, and PostgreSQL. The branches and products are demo data.',
  ],

  flow: [
    {
      title: 'A sale arrives',
      detail:
        'The till sends its own transaction id, the branch, the time of sale, and the lines. A badly formed payload is refused straight away.',
    },
    {
      title: 'Seen it before?',
      detail:
        'If that transaction id was already recorded, the first result is returned and stock is left alone.',
    },
    {
      title: 'Lock the products',
      detail:
        'Repeated products are merged and sorted, then their stock rows are locked in that order, so two large sales cannot block each other forever.',
    },
    {
      title: 'Check and subtract',
      detail:
        'If any line would push stock below zero, the whole sale is rolled back with a clear answer. A branch can be allowed to go negative, but only on purpose.',
    },
    {
      title: 'Write the trail',
      detail:
        'The old and new quantity are saved in the same transaction as the change, together with who sold it and which sale it was.',
    },
    {
      title: 'Others read it',
      detail:
        'The ERP and the warehouse system ask for the balance of a product in a branch, and always get the same number.',
    },
  ],

  chapters: [
    {
      id: 'race',
      heading: 'Two tills, one product',
      body: [
        'When two sales want the same product, the second waits until the first is finished and then reads the real balance, not the one from a moment ago. The test for this sends five sales of three against a stock of ten: exactly three succeed, two are refused, and one item is left.',
        'I chose a row lock over retrying on conflict because popular products are where the conflicts are, and retries pile up exactly there.',
      ],
      shots: ['concurrent-sales'],
    },
    {
      id: 'retry',
      heading: 'Retrying is always safe',
      body: [
        'The till cannot know whether a request that timed out was saved, so it has to be free to send it again. The guarantee sits in the database as a unique transaction id. If two copies slip past the first check together, one hits the constraint, is rolled back, and gets the answer the winner got.',
      ],
    },
    {
      id: 'monitoring',
      heading: 'Knowing before the shop calls',
      body: [
        'Metrics, logs, and a dashboard come with the project: request rate, errors, latency, and how many sales were created, repeated, or refused. The screenshot shows a local load test with demo data.',
        'There are three alerts, and each says whether it is worth waking someone up. The service being down is. So are errors that will not go away. A rush of refused sales is a ticket for the morning, because the service is healthy and the cause is usually goods not yet received in the system.',
      ],
      shots: ['dashboard'],
    },
    {
      id: 'pipeline',
      heading: 'Checked before it ships',
      body: [
        'Every push runs the linter, strict type checks, tests against a real PostgreSQL database, a secret scan, static analysis, and a scan of the container image. The image runs without root rights, and database migrations run in a separate container, so the service itself never needs permission to change the schema.',
      ],
    },
  ],

  gallery: [
    {
      id: 'dashboard',
      src: `${base}/dashboard.webp`,
      title: 'Monitoring dashboard',
      caption: 'Traffic, latency, sales outcomes, and live logs during a local load test.',
      shape: 'wide',
    },
    {
      id: 'concurrent-sales',
      src: `${base}/concurrent-sales.webp`,
      title: 'Concurrent sales',
      caption: 'Why the second sale is refused instead of selling stock that is no longer there.',
      shape: 'wide',
    },
  ],

  outcomes: [
    'Five sales at once against limited stock never oversell, and a test proves it.',
    'A repeated sale returns the first result and changes nothing.',
    'Every stock change can be traced to a sale, a person, and a time.',
  ],
};
