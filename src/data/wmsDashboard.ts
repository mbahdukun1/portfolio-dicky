export type Tone = 'blue' | 'green' | 'rose' | 'violet' | 'amber';
export type DashboardPart = 'work' | 'approve' | 'issue' | 'health';

export interface WorkQueue {
  id: string;
  icon: string;
  tone: Tone;
  title: string;
  documents: Record<string, [open: number, progress?: number]>;
  oldestDays: number;
}

export interface AlertRow {
  id: string;
  icon: string;
  tone: Tone;
  title: string;
  detail: string;
  action: string;
  count: number;
  oldestDays?: number;
  isFailure?: boolean;
}

export const outboundQueues: WorkQueue[] = [
  {
    id: 'pick',
    icon: 'scan',
    tone: 'blue',
    title: 'Picking List',
    documents: { SO: [46, 18], TO: [21, 7] },
    oldestDays: 12,
  },
  {
    id: 'pack',
    icon: 'box',
    tone: 'blue',
    title: 'Packing List',
    documents: { SO: [29, 11], TO: [9, 4] },
    oldestDays: 0,
  },
  {
    id: 'delivery',
    icon: 'truck',
    tone: 'blue',
    title: 'Delivery Plan',
    documents: { SO: [37], TO: [14] },
    oldestDays: 9,
  },
];

export const inboundQueues: WorkQueue[] = [
  {
    id: 'receive',
    icon: 'check',
    tone: 'green',
    title: 'Goods Receive',
    documents: { TO: [33, 12], PIB: [8, 3], PO: [17, 6], CR: [4, 0] },
    oldestDays: 15,
  },
  {
    id: 'putaway',
    icon: 'house',
    tone: 'green',
    title: 'Putaway',
    documents: { TO: [24, 9], PIB: [5, 2], PO: [13, 4] },
    oldestDays: 0,
  },
];

export const approvalRows: AlertRow[] = [
  {
    id: 'adjustment',
    icon: 'lock',
    tone: 'rose',
    title: 'Inventory Adjustment',
    detail: 'waiting for approval',
    action: 'Review',
    count: 14,
    oldestDays: 8,
  },
  {
    id: 'rollback',
    icon: 'history',
    tone: 'rose',
    title: 'Rollback Request',
    detail: 'delete requests waiting',
    action: 'Review',
    count: 3,
  },
];

export const issueRows: AlertRow[] = [
  {
    id: 'inbound',
    icon: 'search',
    tone: 'violet',
    title: 'Inbound Discrepancy',
    detail: 'issues found on receipt',
    action: 'Resolve',
    count: 11,
    oldestDays: 21,
  },
  {
    id: 'outbound',
    icon: 'search',
    tone: 'violet',
    title: 'Outbound Discrepancy',
    detail: 'issues found while picking',
    action: 'Resolve',
    count: 6,
  },
  {
    id: 'sync-delivery',
    icon: 'cloud',
    tone: 'amber',
    title: 'Oracle Sync · Delivery Plan',
    detail: 'fulfillments not confirmed',
    action: 'View',
    count: 5,
    isFailure: true,
  },
  {
    id: 'sync-adjustment',
    icon: 'cloud',
    tone: 'amber',
    title: 'Oracle Sync · Inventory Adjustment',
    detail: 'adjustments rejected by Oracle',
    action: 'View',
    count: 3,
    isFailure: true,
  },
];

export interface Site {
  label: string;
  chip: string;
  share: number;
  syncHealth: number;
  sla: number;
  upToDate?: boolean;
}

export const sites: Site[] = [
  {
    label: 'All warehouses (44 sites)',
    chip: 'Kendari, IWIP, 42+',
    share: 1,
    syncHealth: 98.6,
    sla: 91.4,
  },
  { label: 'Jakarta', chip: 'Jakarta', share: 0.34, syncHealth: 99.1, sla: 93.8 },
  { label: 'Kendari', chip: 'Kendari', share: 0.13, syncHealth: 97.4, sla: 88.9, upToDate: true },
  { label: 'IMIP', chip: 'IMIP', share: 0.21, syncHealth: 98.2, sla: 90.6 },
];

export const recentDocuments: { id: string; status: string; kind: string; color: string }[] = [
  { id: 'PICK-20261231-0412', status: 'On Progress', kind: 'Picking List', color: '#f59e0b' },
  { id: 'GR-20261231-0187', status: 'Done', kind: 'Goods Receive', color: '#10b981' },
  {
    id: 'ADJ-20261231-009',
    status: 'Waiting Approval',
    kind: 'Inventory Adjustment',
    color: '#94a3b8',
  },
  { id: 'DP-20261231-0266', status: 'Open', kind: 'Delivery Plan', color: '#3b82f6' },
  { id: 'PUT-20261231-0154', status: 'On Progress', kind: 'Putaway', color: '#f59e0b' },
  { id: 'PACK-20261231-0398', status: 'Done', kind: 'Packing List', color: '#10b981' },
];

export const dashboardViews: { label: string; part?: DashboardPart; text: string }[] = [
  {
    label: 'Everything',
    text: 'Outbound, inbound, approvals, and errors together, for one site or all of them.',
  },
  {
    label: 'Open work',
    part: 'work',
    text: 'Each queue shows what is open and in progress. Anything older than seven days shows its age.',
  },
  {
    label: 'Approvals',
    part: 'approve',
    text: 'Stock adjustments and rollback requests wait here, one click from the list.',
  },
  {
    label: 'Sync errors',
    part: 'issue',
    text: 'Discrepancies and documents Oracle has not confirmed, before month end finds them.',
  },
  {
    label: 'Health',
    part: 'health',
    text: 'Oracle sync over 30 days, and how many active documents are a week old or newer.',
  },
];
