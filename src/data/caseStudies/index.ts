import type { CaseStudy } from '@/types/portfolio';

import { anniversaryCase } from './anniversary';
import { barcodeSystemCase } from './barcodeSystem';
import { eInvoiceCase } from './eInvoice';
import { juliCakeCase } from './juliCake';
import { mamapaCase } from './mamapa';
import { ondaGtCase } from './ondaGt';
import { purchaseRequestCase } from './purchaseRequest';
import { sapDjpCase } from './sapDjp';
import { stockSyncCase } from './stockSync';
import { tanahPenidaCase } from './tanahPenida';
import { uktPaymentCase } from './uktPayment';
import { wmsCase } from './wms';
import { wmsMobileCase } from './wmsMobile';
import { workOrderCase } from './workOrder';

export const caseStudies: CaseStudy[] = [
  wmsCase,
  wmsMobileCase,
  ondaGtCase,
  workOrderCase,
  eInvoiceCase,
  barcodeSystemCase,
  sapDjpCase,
  tanahPenidaCase,
  juliCakeCase,
  uktPaymentCase,
  purchaseRequestCase,
  stockSyncCase,
  mamapaCase,
  anniversaryCase,
];

const bySlug = new Map(caseStudies.map((study) => [study.slug, study]));

export function findCaseStudy(slug: string): CaseStudy | undefined {
  return bySlug.get(slug);
}
