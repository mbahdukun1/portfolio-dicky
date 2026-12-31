export interface CareerRole {
  period: string;
  company: string;
  role: string;
  points: string[];
}

export const recentRoles: CareerRole[] = [
  {
    period: 'Dec 2025 to now',
    company: 'Motor Sights International',
    role: 'Full Stack Developer',
    points: [
      'Designs application architecture before the build starts',
      'Leads technical discussions and writes design documents with the system analysts',
      'Builds WMS, WMS Mobile, and Work Order',
      'Runs deployments across development, staging, and production',
    ],
  },
  {
    period: 'Sep to Dec 2025',
    company: 'KJPP Karmanto dan Rekan',
    role: 'Full Stack Developer',
    points: [
      'Moved a valuation firm from legacy processes to digital workflows',
      'Built each application from database to interface',
      'Delivered an HRIS and a comparable data system',
    ],
  },
  {
    period: 'Aug 2023 to Aug 2025',
    company: 'BEONE Solution',
    role: 'Full Stack Developer',
    points: [
      'Built a mobile e-invoicing platform on microservices',
      'Integrated a payment gateway',
      'Connected SAP Business One to handheld, desktop, and tax apps',
    ],
  },
];

export interface CareerRow {
  period: string;
  name: string;
  detail: string;
}

export const earlierRoles: CareerRow[] = [
  {
    period: 'Jul to Aug 2023',
    name: 'Cerberus Technology Solutions',
    detail: 'Full Stack Engineer',
  },
  { period: 'Nov 2022 to Feb 2023', name: 'Sagara Technology', detail: 'Back End Engineer' },
  { period: 'Dec 2021 to May 2022', name: 'PT Reycom Document Solusi', detail: 'RPA Developer' },
  { period: 'Oct to Dec 2021', name: 'PT Reycom Document Solusi', detail: 'Data Entry Specialist' },
];

export const background: CareerRow[] = [
  {
    period: 'Jan to Jun 2023',
    name: 'Hacktiv8 Indonesia',
    detail: 'Full Stack JavaScript Immersive',
  },
  { period: 'Aug 2019 to Aug 2022', name: 'Gunadarma University', detail: 'Computer Engineering' },
  { period: 'Languages', name: 'Indonesian and English', detail: 'Native, professional working' },
];
