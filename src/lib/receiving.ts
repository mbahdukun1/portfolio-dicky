export const ORDERED = 100;
export const SCAN_SIZE = 5;
const START = 75;
const MASTER_RECORDS = 9548;

export type ReceivingAction = 'scan' | 'signal' | 'reset';

interface Scan {
  id: number;
  waiting: boolean;
}

export interface ReceivingState {
  received: number;
  online: boolean;
  scans: Scan[];
  note: string;
}

export const initialReceiving: ReceivingState = {
  received: START,
  online: true,
  scans: [],
  note: 'Signal on. Scans sync straight away.',
};

export function waitingItems(state: ReceivingState): number {
  return state.scans.filter((scan) => scan.waiting).length * SCAN_SIZE;
}

export function isComplete(state: ReceivingState): boolean {
  return state.received >= ORDERED;
}

export function recordCount(state: ReceivingState): number {
  return MASTER_RECORDS + state.scans.length;
}

export function queueCounts(state: ReceivingState) {
  const done = isComplete(state);
  return [
    { id: 'MRN', count: done ? 27 : 28 },
    { id: 'GR List', count: done ? 18 : 17 },
    { id: 'Grouping', count: 0 },
    { id: 'Putaway', count: done ? 12 : 11 },
    { id: 'History', count: 12 },
  ];
}

export function receivingReducer(state: ReceivingState, action: ReceivingAction): ReceivingState {
  if (action === 'reset') return initialReceiving;

  if (action === 'signal') {
    const waiting = waitingItems(state);
    if (state.online) {
      return { ...state, online: false, note: 'Signal off. Scanning still works.' };
    }
    return {
      ...state,
      online: true,
      scans: state.scans.map((scan) => ({ ...scan, waiting: false })),
      note: waiting
        ? `Signal back. ${waiting} items synced.`
        : 'Signal on. Scans sync straight away.',
    };
  }

  if (isComplete(state)) return state;

  const next: ReceivingState = {
    ...state,
    received: state.received + SCAN_SIZE,
    scans: [{ id: state.scans.length + 1, waiting: !state.online }, ...state.scans],
  };
  const outcome = next.online
    ? 'Synced.'
    : `Saved on the phone. ${waitingItems(next)} waiting to sync.`;

  return { ...next, note: `${isComplete(next) ? 'Delivery complete. ' : ''}${outcome}` };
}
