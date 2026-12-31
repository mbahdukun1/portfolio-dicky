export interface RepairStep {
  title: string;
  status: 'Open' | 'On progress' | 'Waiting' | 'Finish';
  time: string;
  action: string;
  actionColor: string;
  background: string;
  ink: string;
  art: string;
}

const TRUCK =
  'M22 66V34H92V66M92 44H116L132 58V66M22 66H30M50 66H100M120 66H132M31 68a9 9 0 1 0 18 0 9 9 0 1 0-18 0M101 68a9 9 0 1 0 18 0 9 9 0 1 0-18 0';

export const repairSteps: RepairStep[] = [
  {
    title: 'Unit breakdown',
    status: 'Open',
    time: 'No mechanic yet',
    action: 'START',
    actionColor: '#26825a',
    background: '#f7c9b8',
    ink: '#8f2f12',
    art: `${TRUCK}M57 8 69 28H45ZM57 15V21`,
  },
  {
    title: 'Service request',
    status: 'On progress',
    time: '00:07',
    action: 'FINISH',
    actionColor: '#c93b2f',
    background: '#f9dfa3',
    ink: '#6d4a00',
    art: 'M58 14h44a6 6 0 0 1 6 6v56a6 6 0 0 1-6 6H58a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6zM68 14V8H92V20H68ZM64 38H96M64 50H96M64 62H82',
  },
  {
    title: 'Inspection',
    status: 'On progress',
    time: '00:42',
    action: 'FINISH',
    actionColor: '#c93b2f',
    background: '#c5dcf7',
    ink: '#123f7a',
    art: 'M49 42a25 25 0 1 0 50 0 25 25 0 1 0-50 0M92 60 114 82M64 42l8 8 14-16',
  },
  {
    title: 'Inspection report',
    status: 'On progress',
    time: '01:10',
    action: 'FINISH',
    actionColor: '#c93b2f',
    background: '#d3d7f7',
    ink: '#2f3a96',
    art: 'M50 10H94L112 28V84H50ZM94 10V28H112M64 70V56M78 70V44M92 70V50',
  },
  {
    title: 'Parts order',
    status: 'Waiting',
    time: '01:25',
    action: 'Waiting for parts',
    actionColor: '#6b7089',
    background: '#f9dfa3',
    ink: '#6d4a00',
    art: 'M36 18H48L60 60H108L118 30H52M59 74a7 7 0 1 0 14 0 7 7 0 1 0-14 0M95 74a7 7 0 1 0 14 0 7 7 0 1 0-14 0M84 12V38M75 30l9 9 9-9',
  },
  {
    title: 'Parts supply',
    status: 'Waiting',
    time: '01:25',
    action: 'Waiting for parts',
    actionColor: '#6b7089',
    background: '#e9d3b6',
    ink: '#5e3b10',
    art: 'M80 10 122 28V68L80 86 38 68V28ZM38 28 80 46 122 28M80 46V86M60 19 102 37',
  },
  {
    title: 'Repair',
    status: 'On progress',
    time: '02:30',
    action: 'FINISH',
    actionColor: '#c93b2f',
    background: '#f7c9b8',
    ink: '#8f2f12',
    art: 'M42 74 80 36A20 20 0 0 1 106 10L94 22 98 32 108 36 120 24A20 20 0 0 1 94 50L56 88Z',
  },
  {
    title: 'Ground test',
    status: 'On progress',
    time: '03:05',
    action: 'FINISH',
    actionColor: '#c93b2f',
    background: '#c9ead9',
    ink: '#145238',
    art: 'M40 74A42 42 0 1 1 120 74M80 60 100 34M46 56 54 58M58 32 64 38M80 24V32M114 56 106 58M75 60a5 5 0 1 0 10 0 5 5 0 1 0-10 0',
  },
  {
    title: 'Ready for use',
    status: 'Finish',
    time: '03:20',
    action: 'Unit back on the road',
    actionColor: '#26825a',
    background: '#2f9e6b',
    ink: '#ffffff',
    art: `${TRUCK}M46 14l9 9 18-18`,
  },
];
