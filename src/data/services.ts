import type { Faq, ProcessStep, Service } from '@/types/portfolio';

export const services: Service[] = [
  {
    id: 'business-systems',
    icon: 'database',
    title: 'Business systems',
    brief:
      'Inventory, orders, warehouse, or approvals moved out of spreadsheets and into one web app your team uses.',
    summary:
      'Inventory, orders, warehouse, or approvals that still live in spreadsheets and chat groups — turned into one web app your team actually uses.',
    includes: [
      'Admin dashboard with roles and permissions',
      'Stock, order, and transaction flows modelled on how you already work',
      'Reports and exports your accountant will accept',
      'Deployment to your server or a managed cloud',
    ],
    timeline: 'Usually 4 to 10 weeks',
    startingPrice: 8_000_000,
    stack: ['React', 'NestJS', 'PostgreSQL'],
    proof: { label: 'See the WMS case study', to: '/projects/wms' },
  },
  {
    id: 'mobile-apps',
    icon: 'code',
    title: 'Mobile apps',
    brief:
      'Android and iOS apps for field teams or customers, including apps that keep working offline.',
    summary:
      'Android and iOS apps for field teams or customers, including apps that keep working offline and sync when the signal comes back.',
    includes: [
      'Flutter or React Native, one codebase for both platforms',
      'Offline-first storage and background sync',
      'Barcode scanning, camera, and device printing',
      'Play Store and App Store release',
    ],
    timeline: 'Usually 4 to 8 weeks',
    startingPrice: 8_000_000,
    stack: ['Flutter', 'React Native', 'Node.js'],
    proof: { label: 'See the WMS Mobile case study', to: '/projects/wms-mobile' },
  },
  {
    id: 'integrations',
    icon: 'server',
    title: 'ERP and API integrations',
    brief: 'ERP, tax, payment gateways, and marketplaces connected, so nobody copies data by hand.',
    summary:
      'Connecting the systems you already pay for — ERP, tax, payment gateways, marketplaces — so data stops being copied by hand.',
    includes: [
      'Middleware between your apps and SAP, NetSuite, or other ERPs',
      'Payment gateway and e-invoicing integration',
      'Queues and retries so a failed sync never loses data',
      'Monitoring and logs you can read without me',
    ],
    timeline: 'Usually 2 to 6 weeks',
    startingPrice: 5_000_000,
    stack: ['NestJS', 'Redis', 'BullMQ'],
    proof: { label: 'See the SAP to DJP case study', to: '/projects/sap-djp' },
  },
  {
    id: 'websites',
    icon: 'globe',
    title: 'Websites for small businesses',
    brief: 'A fast site with a catalogue, WhatsApp ordering, and pages you can update yourself.',
    summary:
      'A fast, good-looking site with the pieces a small business needs: menu or catalogue, ordering through WhatsApp, and a page you can update yourself.',
    includes: [
      'Responsive design that works on phones first',
      'Product catalogue and WhatsApp order flow',
      'Basic SEO, analytics, and Google Business setup',
      'Domain, hosting, and SSL handled for you',
    ],
    timeline: 'Usually 1 to 3 weeks',
    startingPrice: 1_500_000,
    stack: ['React', 'TypeScript', 'Supabase'],
    proof: { label: 'See the Juli Cake case study', to: '/projects/juli-cake' },
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: 'Discovery call',
    description:
      'A free 30-minute call to understand the problem, the people using it, and what success looks like.',
  },
  {
    title: 'Scope and fixed quote',
    description:
      'A written scope with features, milestones, and a fixed price, so neither side is guessing about what is included.',
  },
  {
    title: 'Build in milestones',
    description:
      'Work ships to a staging link you can click through, with a short demo at the end of every milestone.',
  },
  {
    title: 'Launch and support',
    description:
      'Deployment, a handover of code and credentials, and 30 days of bug fixes included. Monthly maintenance is optional.',
  },
];

export const faqs: Faq[] = [
  {
    question: 'How is the final price decided?',
    answer:
      'The starting prices cover a small, well-defined version of each service. After the discovery call you get a fixed quote based on the actual scope, and it does not change unless the scope does.',
  },
  {
    question: 'How does payment work?',
    answer:
      'A down payment of 30–50% starts the project, and the rest is split across milestones. Invoices are in Rupiah for local clients and USD for international ones.',
  },
  {
    question: 'Who owns the code?',
    answer:
      'You do. Once the final payment clears, the repository, the deployment, and every credential are handed over to you.',
  },
  {
    question: 'Can you work on an existing system?',
    answer:
      'Yes. Many projects start as fixes or new features on an existing app. I begin with a short audit so the quote reflects what is really there.',
  },
  {
    question: 'Do you take small projects?',
    answer:
      'Yes, as long as the scope is clear. A landing page or a single integration is a perfectly good place to start working together.',
  },
  {
    question: 'Which languages do you work in?',
    answer: 'Bahasa Indonesia and English, for both calls and written documentation.',
  },
];
