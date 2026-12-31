export interface SequenceStep {
  title: string;
  detail?: string;
}

export interface DeviceShot {
  src: string;
  alt: string;
}

export interface FeaturedCard {
  id: string;
  text: string;
  laptop?: DeviceShot & { ratio?: number };
  phones?: [DeviceShot, DeviceShot];
}

const shot = (path: string, alt: string): DeviceShot => ({ src: `/projects/${path}.webp`, alt });

export const statement =
  'I design and build the whole thing: the screen people use, the service that checks it, the database that remembers it, and the connections to everything else you already run.';

export const statementColors: Record<string, string> = {
  screen: '#a9b2ff',
  service: '#ffb38a',
  database: '#f3cf6b',
  connections: '#7fd6b0',
};

export const heroScreens: DeviceShot[] = [
  shot('tanah-penida/tours', 'Tanah Penida tour website on a laptop'),
  shot('wms/dashboard-live', 'WMS dashboard on a laptop'),
  shot('juli-cake/hero', 'Juli Cake ordering website on a laptop'),
];

export const heroPhones: DeviceShot[] = [
  shot('wo/dashboard-running', 'Work Order app'),
  shot('tanah-penida/mobile-home', 'Tanah Penida website'),
  shot('juli-cake/mobile-home', 'Juli Cake website'),
];

export const featuredCards: FeaturedCard[] = [
  {
    id: 'wms',
    text: 'WMS. Warehouse operations across around 40 sites, kept in step with Oracle NetSuite.',
    laptop: { ...shot('wms/dashboard-live', 'WMS dashboard'), ratio: 1.75 },
  },
  {
    id: 'tanah-penida',
    text: 'Tanah Penida. Bungalows, island tours, and fast boat tickets on one website.',
    laptop: { ...shot('tanah-penida/home', 'Tanah Penida home page'), ratio: 1.7 },
    phones: [
      shot('tanah-penida/mobile-home', 'Tanah Penida home page on a phone'),
      shot('tanah-penida/mobile-tour-price', 'Tanah Penida tour prices on a phone'),
    ],
  },
  {
    id: 'tennis-cam',
    text: 'TennisCam. A camera that catches the swing before you press anything.',
  },
  {
    id: 'wms-mobile',
    text: 'WMS Mobile. Receiving, transfers, and stock counts from a phone.',
    phones: [
      shot('wms-mobile/inventory', 'WMS Mobile inventory menu'),
      shot('wms-mobile/goods-receive', 'WMS Mobile goods receive menu'),
    ],
  },
  {
    id: 'juli-cake',
    text: 'Juli Cake. A bakery storefront that sends the finished order to WhatsApp.',
    laptop: shot('juli-cake/catalog', 'Juli Cake catalogue'),
    phones: [
      shot('juli-cake/mobile-catalog', 'Juli Cake menu on a phone'),
      shot('juli-cake/mobile-cart', 'Juli Cake cart on a phone'),
    ],
  },
  {
    id: 'barcode-system',
    text: 'Ruby Barcode. Price labels, printed straight from the ERP.',
  },
  {
    id: 'work-order',
    text: 'Work Order. Every fleet repair, walked through the same nine steps.',
    phones: [
      shot('wo/dashboard-open', 'Work Order dashboard'),
      shot('wo/dashboard-finished', 'Work Order finished jobs'),
    ],
  },
];

export const wmsSteps: (Required<SequenceStep> & { src: string })[] = [
  {
    title: 'Request',
    detail:
      'A purchase order, a transfer order, an import declaration, or a customer return. Each has its own queue, and each row carries its NetSuite document id from the start.',
    src: '/projects/wms/inbound-po.webp',
  },
  {
    title: 'Goods receive',
    detail: 'What physically arrived is checked against what was ordered, line by line.',
    src: '/projects/wms/inbound-transfer-order.webp',
  },
  {
    title: 'Discrepancy',
    detail:
      'A short count or a damaged part becomes a document, with the material, the bin, and who reported it.',
    src: '/projects/wms/discrepancy-detail.webp',
  },
  {
    title: 'Putaway',
    detail: 'Each material goes to a bin. Stock splits into available, reserved, and in transit.',
    src: '/projects/wms/inventory-detail.webp',
  },
  {
    title: 'Adjustment',
    detail: 'A manager approves it, NetSuite accepts it, and only then does the stock move.',
    src: '/projects/wms/adjustment-create.webp',
  },
  {
    title: 'History',
    detail: 'Ordered quantity, received quantity, and destination bin, together on one row.',
    src: '/projects/wms/inbound-history.webp',
  },
];

export const ondaSteps: SequenceStep[] = [
  {
    title: 'Open the document',
    detail: 'Scan the barcode on the packing list. Its purchase orders are already attached.',
  },
  {
    title: 'Scan the cartons',
    detail: 'Item code, batch, and quantity build up as each carton passes.',
  },
  {
    title: 'Check the summary',
    detail: 'Scanned against expected, line by line, before anything posts.',
  },
  {
    title: 'Post the receipt',
    detail: 'A real goods receipt lands in SAP, with container and seal numbers.',
  },
];

export const ondaScreens: DeviceShot[] = [
  shot('onda-gt/inbound', 'Onda GT inbound list'),
  shot('onda-gt/packing-list-scanned', 'Onda GT scanned items'),
  shot('onda-gt/packing-list-summary', 'Onda GT scanned against expected'),
  shot('onda-gt/goods-receipt-form', 'Onda GT goods receipt form'),
];

export const barcodeSteps: SequenceStep[] = [
  {
    title: 'Bring the catalogue in',
    detail: 'Fetch items and prices from SAP Business One, or import a spreadsheet.',
  },
  {
    title: 'Pick what changed',
    detail: 'Search, tick, and review only the selected rows.',
  },
  {
    title: 'Print',
    detail: 'Preset, paper size, columns, and a preview of the real label.',
  },
];

export const barcodeScreens: DeviceShot[] = [
  shot('barcode/data-sync', 'Ruby Barcode data sync dialog'),
  shot('barcode/selection', 'Ruby Barcode selected rows'),
  shot('barcode/catalogue', 'Ruby Barcode catalogue and printer settings'),
];

export const penidaScreens: (DeviceShot & { caption: string })[] = [
  {
    ...shot('tanah-penida/mobile-home', 'Tanah Penida home page on a phone'),
    caption: 'The home page',
  },
  {
    ...shot('tanah-penida/mobile-tour-price', 'Tanah Penida tour prices on a phone'),
    caption: 'Tour prices by group size',
  },
  {
    ...shot('tanah-penida/mobile-tax', 'Tanah Penida tax services on a phone'),
    caption: 'Tax services',
  },
];

export interface Cake {
  name: string;
  size: string;
  price: number;
  noticeDays: number;
  notice: string;
  image: string;
}

export const cakes: Cake[] = [
  {
    name: 'Red Velvet Cake',
    size: '16 cm',
    price: 185_000,
    noticeDays: 1,
    notice: '1 day of notice',
    image: '/projects/juli-cake/cake-red-velvet.webp',
  },
  {
    name: 'Rainbow Cake',
    size: '16 cm',
    price: 195_000,
    noticeDays: 2,
    notice: '2 days of notice',
    image: '/projects/juli-cake/cake-rainbow.webp',
  },
  {
    name: 'Brownies Fudge',
    size: 'Regular',
    price: 65_000,
    noticeDays: 0,
    notice: 'Ready stock',
    image: '/projects/juli-cake/cake-brownies.webp',
  },
];

export interface StackRequest {
  id: string;
  label: string;
  trigger: string;
  verb: string;
  hops: { tech: string; detail: string }[];
}

export const stackRequests: StackRequest[] = [
  {
    id: 'receive',
    label: 'Receive goods',
    trigger: 'A picker scans a delivery.',
    verb: 'POST /goods-receive',
    hops: [
      { tech: 'React Native', detail: 'Scanned quantities checked against the receipt note' },
      { tech: 'NestJS', detail: 'Receipt validated against the purchase order' },
      { tech: 'PostgreSQL, BullMQ', detail: 'Stored, and a NetSuite job queued' },
    ],
  },
  {
    id: 'sync',
    label: 'Sync NetSuite',
    trigger: 'A scheduled sync wakes up.',
    verb: 'POST /sync/materials',
    hops: [
      { tech: 'React', detail: 'Job id returned before the work starts' },
      { tech: 'NestJS, BullMQ', detail: 'A worker pages through the Oracle Bridge API' },
      { tech: 'PostgreSQL, Redis', detail: 'Written against the ERP document id' },
    ],
  },
  {
    id: 'faktur',
    label: 'Send faktur',
    trigger: 'Finance resends a fixed document.',
    verb: 'POST /coretax/faktur',
    hops: [
      { tech: 'SAP Business One', detail: 'Resend triggered from the SAP record' },
      { tech: 'Node.js', detail: 'NPWP validated, document mapped for Coretax' },
      { tech: 'SAP Business One', detail: 'Official number and PDF written back' },
    ],
  },
  {
    id: 'cake',
    label: 'Order a cake',
    trigger: 'A customer checks out.',
    verb: 'GET /menu?active=true',
    hops: [
      { tech: 'React Native Web', detail: 'Earliest date set by the slowest item' },
      { tech: 'Supabase API', detail: 'Request checked by row-level security' },
      { tech: 'PostgreSQL', detail: 'Only active menu items come back' },
    ],
  },
];

export const toolGroups: { title: string; items: string }[] = [
  {
    title: 'Frontend and mobile',
    items: 'React, React Native, Flutter, Next.js, Vite, TypeScript, Tailwind CSS',
  },
  {
    title: 'Backend',
    items: 'Node.js, NestJS, Express, Fastify, REST APIs, microservices, payment gateways',
  },
  {
    title: 'Data and integration',
    items:
      'PostgreSQL, SQLite, Redis, BullMQ, Prisma, Sequelize, TypeORM, Oracle NetSuite, SAP Business One, Coretax',
  },
  {
    title: 'Platform and practice',
    items:
      'Docker, Linux servers, Git, staging and production workflows, technical design documents, Automation Anywhere',
  },
];
