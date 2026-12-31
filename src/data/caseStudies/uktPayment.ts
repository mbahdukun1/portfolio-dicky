import type { CaseStudy } from '@/types/portfolio';

const base = '/projects/ukt-payment';

export const uktPaymentCase: CaseStudy = {
  slug: 'ukt-payment',
  title: 'UKT Payment - Tuition Billing Platform',
  context: 'Take-home project',
  period: '2026',
  role: 'Full-stack build',
  platform: 'Web app, REST API & mock payment gateway',
  lede: 'Tuition billing for many campuses in one database. Finance issues the invoice, the payment gateway reports back through a signed webhook, and students see their own status.',
  highlights: [
    { value: 'HMAC', label: 'Every webhook is checked against the campus secret' },
    { value: 'Once only', label: 'A repeated notification never counts twice' },
    { value: '3 roles', label: 'Platform admin, finance admin, and student' },
    { value: 'EN / ID', label: 'The whole interface in two languages' },
  ],

  overview: [
    'UKT is the tuition fee Indonesian students pay every semester, and until it is marked as paid they cannot register for classes. A wrong status is not a cosmetic bug: it keeps a student out of a semester, or lets an unpaid one in.',
    'The platform serves many campuses from one database. A finance admin issues invoices for their own campus, the payment gateway sends a notification when something happens to a payment, and the student sees the invoice and its history. A platform admin can look across campuses, but only to read.',
    'I built it as a take-home project, with a small mock gateway beside it so every awkward case can be triggered on purpose: duplicates, bad signatures, wrong amounts, and payments that land after the deadline. The campuses and students in the screens are demo data.',
  ],

  flow: [
    {
      title: 'Finance issues an invoice',
      detail:
        'Pick a student, a period, an amount, and a deadline. Numbers are generated per campus and period, and a second open invoice for the same period is refused.',
    },
    {
      title: 'The gateway reports back',
      detail:
        'A payment or an expiry arrives as a webhook, signed with a secret that belongs to that one campus.',
    },
    {
      title: 'Write it down first',
      detail:
        'The raw notification goes into the log before anything else happens, so broken and forged messages are on record too.',
    },
    {
      title: 'Check the signature',
      detail:
        'The signature is computed over the exact bytes received. A reformatted body, or one signed by another campus, is rejected.',
    },
    {
      title: 'Decide inside a lock',
      detail:
        'The invoice row is locked, duplicates are dropped, and one pure function decides whether the status changes.',
    },
    {
      title: 'The student sees it',
      detail:
        'The invoice page refreshes on its own and shows every notification received, including the ones that changed nothing.',
    },
  ],

  chapters: [
    {
      id: 'billing',
      heading: 'One screen for the finance office',
      body: [
        'The list opens with the totals finance asks about first: how many invoices are unpaid, paid, and expired, and how much money each group holds. Search covers the invoice number, student ID, and name.',
        'Creating an invoice checks the rules that matter. One open invoice per student per period, no new invoice for a period already paid, and a replacement allowed only after the old one expires.',
      ],
      shots: ['invoices'],
    },
    {
      id: 'webhook',
      heading: 'A webhook that can be sent twice',
      body: [
        'Gateways retry. The same notification can arrive again seconds later, or at the same moment as the first one. Each invoice is handled one notification at a time behind a row lock, and a unique constraint on the event id catches whatever slips past. A test sends five identical notifications at once and expects exactly one transaction.',
        'The response code is chosen for the gateway, not for us. Anything handled for good returns 200, even a duplicate, because sending it again would change nothing. A genuine failure returns 500, so the gateway tries again.',
      ],
      shots: ['webhook-logs'],
    },
    {
      id: 'status',
      heading: 'Money received always counts',
      body: [
        'Notifications can arrive out of order. An expiry can show up after the payment, and a student can pay seconds after the deadline. Taking the latest message as the truth would get both wrong.',
        'The rule is a small function with no database access. Paid is final. A matching payment settles an invoice even after it expired, because the money is real. A wrong amount or a second payment is flagged for finance to review instead of being guessed at.',
      ],
      shots: ['invoice-detail'],
    },
    {
      id: 'tenancy',
      heading: 'Campuses that cannot see each other',
      body: [
        'Leaking one campus into another would be the worst failure this system could have, so separation does not rely on someone remembering a filter. The campus always comes from the signed-in session and never from the request. Data from elsewhere answers "not found" rather than "not allowed", so its existence is not revealed either.',
        'The database holds the same line with composite foreign keys: an invoice cannot point at a student from another campus, even if the code tried.',
      ],
      shots: ['login'],
    },
    {
      id: 'student',
      heading: 'What the student needs to know',
      body: [
        'The student page answers one question at the top: is this semester paid, and by when. Earlier periods sit below, each with its own history.',
      ],
      shots: ['student'],
    },
  ],

  gallery: [
    {
      id: 'login',
      src: `${base}/login.webp`,
      title: 'Sign in',
      caption: 'Campus email or username, in English or Indonesian, with demo accounts to try each role.',
      shape: 'wide',
    },
    {
      id: 'invoices',
      src: `${base}/invoices.webp`,
      title: 'Tuition invoices',
      caption: 'Totals per status, search, and a period filter for one campus.',
      shape: 'wide',
    },
    {
      id: 'invoice-detail',
      src: `${base}/invoice-detail.webp`,
      title: 'Invoice detail',
      caption: 'Paid, with a late expiry notice recorded and ignored.',
      shape: 'wide',
    },
    {
      id: 'webhook-logs',
      src: `${base}/webhook-logs.webp`,
      title: 'Notification log',
      caption: 'Every notification as it was received, including duplicates and rejected signatures.',
      shape: 'wide',
    },
    {
      id: 'student',
      src: `${base}/student.webp`,
      title: 'Student view',
      caption: 'The current period first, with its deadline, then the earlier ones.',
      shape: 'wide',
    },
  ],

  outcomes: [
    'Five identical notifications sent at once produce one transaction, and a test proves it.',
    'Every notification leaves a record, including the ones that were rejected.',
    'Unit tests cover the payment rules, and end-to-end tests run against a real PostgreSQL database.',
  ],
};
