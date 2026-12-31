import { useId, type ComponentType } from 'react';

import { Box, Dot, Label, Line, motion, Move, range, Tick } from './primitives';

interface Scene {
  background: string;
  fills?: boolean;
  darkText?: boolean;
  Art: ComponentType;
}

const BAR_WIDTHS = [3, 6, 2, 4, 2, 7, 3, 2, 5, 3, 6, 2, 3, 5, 2, 4, 7, 2];

function Barcode({ x, y, height }: { x: number; y: number; height: number }) {
  let left = x;
  return BAR_WIDTHS.map((width, index) => {
    const at = left;
    left += width + 4;
    return <Box key={index} at={[at, y, width, height]} fill="#17181a" />;
  });
}

const CARTON_TONES = ['#f3c65b', '#f2f1ed', '#8fb0ff', '#e98b5c'];
const EMPTY_BINS = new Set([4, 9, 15, 22]);

function WmsArt() {
  return (
    <>
      {range(4, (i) => (
        <Box key={i} at={[58, 76 + i * 68, 524, 5]} rx={2} fill="#0f2866" />
      ))}
      {range(8, (i) => (
        <Box key={i} at={[58 + i * 74, 26, 5, 292]} rx={2} fill="#0f2866" />
      ))}
      {range(28, (i) => {
        if (EMPTY_BINS.has(i)) return null;
        const x = 71 + (i % 7) * 74;
        const height = 30 + ((i * 7) % 4) * 6;
        const y = 76 + Math.floor(i / 7) * 68 - height;
        return (
          <Move key={i} name="drop" seconds={8} delay={i * 0.13}>
            <Box at={[x, y, 52, height]} rx={4} fill={CARTON_TONES[(i * 3) % 4]} />
            <Box at={[x + 22, y, 8, height]} fill="rgba(0,0,0,.16)" />
          </Move>
        );
      })}
      <Move name="glow" seconds={4}>
        <Box at={[281, 162, 74, 63]} rx={6} fill="none" stroke="#fff" strokeWidth={4} />
      </Move>
      <Box at={[222, 340, 196, 40]} rx={20} fill="#fff" />
      <Label at={[320, 366]} size={20} fill="#1d3f94" middle>
        Bin A1-S1-B1
      </Label>
    </>
  );
}

function isQrCell(index: number): boolean {
  const column = index % 7;
  const row = Math.floor(index / 7);
  const topLeft = column < 3 && row < 3 && !(column === 1 && row === 1);
  const topRight = column > 3 && row < 3 && !(column === 5 && row === 1);
  const bottomLeft = column < 3 && row > 3 && !(column === 1 && row === 5);
  return topLeft || topRight || bottomLeft || (index * 5) % 3 === 0;
}

function WmsMobileArt() {
  return (
    <>
      <Box at={[222, 34, 196, 400]} rx={30} fill="#f2f2f0" />
      <Box at={[232, 44, 176, 390]} rx={22} fill="#0f1012" />
      {range(49, (i) =>
        isQrCell(i) ? (
          <Box
            key={i}
            at={[257 + (i % 7) * 18, 104 + Math.floor(i / 7) * 18, 16, 16]}
            rx={2}
            fill="#f2f2f0"
          />
        ) : null,
      )}
      <Move name="scan" seconds={2.6} ease="ease-in-out">
        <Box at={[244, 100, 152, 5]} rx={2} fill="#35d07f" />
      </Move>
      <Label at={[320, 276]} size={19} fill="#f2f2f0" middle>
        Saved on phone
      </Label>
      <Label at={[320, 306]} size={19} fill="#8b8d92" middle>
        9,548 records
      </Label>
      {range(4, (i) => {
        const at: [number, number, number, number] = [486 + i * 26, 214 - i * 22, 17, 40 + i * 22];
        return (
          <g key={i}>
            <Box at={at} rx={4} fill="#4a4d54" />
            <Move name="lose" seconds={6} delay={(3 - i) * 0.35}>
              <Box at={at} rx={4} fill="#35d07f" />
            </Move>
          </g>
        );
      })}
      <Label at={[533, 292]} size={20} fill="#8b8d92" middle>
        Signal
      </Label>
      {range(3, (i) => (
        <Move key={i} name="rise" seconds={3.9} delay={i * 1.3}>
          <Box at={[62, 170, 104, 48]} rx={24} fill="#35d07f" />
          <Label at={[114, 201]} size={24} fill="#0f1012" middle>
            +5
          </Label>
        </Move>
      ))}
      <Label at={[114, 292]} size={20} fill="#8b8d92" middle>
        Scanned
      </Label>
    </>
  );
}

const REPAIR_STEPS = [
  'Breakdown',
  'Request',
  'Inspection',
  'Report',
  'Parts order',
  'Parts supply',
  'Repair',
  'Ground test',
  'Ready',
];

function WorkOrderArt() {
  const mask = useId();
  const dial = { cx: 320, cy: 200, r: 132, fill: 'none', transform: 'rotate(-90 320 200)' };
  return (
    <>
      <mask id={mask}>
        <circle
          {...dial}
          stroke="#fff"
          strokeWidth={40}
          pathLength={9}
          strokeDasharray="9 9"
          style={motion('dial', 11.7, 0, 'steps(9,jump-none)')}
        />
      </mask>
      <circle
        {...dial}
        stroke="#6570cd"
        strokeWidth={24}
        pathLength={90}
        strokeDasharray="8.6 1.4"
      />
      <g mask={`url(#${mask})`}>
        <circle
          {...dial}
          stroke="#ffd166"
          strokeWidth={24}
          pathLength={90}
          strokeDasharray="8.6 1.4"
        />
      </g>
      {REPAIR_STEPS.map((step, i) => (
        <Move
          key={step}
          name="turn"
          seconds={11.7}
          delay={i * 1.3 - 11.7}
          ease="linear"
          opacity={i === 8 ? 1 : 0}
        >
          <Label at={[320, 212]} size={76} fill="#fff" middle>
            {i + 1}
          </Label>
          <Label at={[320, 248]} size={21} fill="#d5d9ff" middle>
            {step}
          </Label>
        </Move>
      ))}
    </>
  );
}

const CROSSING = 'M98 186C200 90 360 90 470 200';

function TanahPenidaArt() {
  return (
    <>
      {range(7, (i) => (
        <Move key={i} name={i % 2 ? 'sway' : 'swayBack'} seconds={7} ease="ease-in-out">
          <Line
            d={`M-60 ${70 + i * 52}q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0`}
            stroke="#1a7d86"
          />
        </Move>
      ))}
      <path d="M0 60C70 70 96 120 84 178S120 260 92 320 40 392 0 400Z" fill="#e8d7ab" />
      <path d="M0 84C52 92 74 130 62 182S96 256 70 312 26 372 0 378Z" fill="#3e8a57" />
      <path
        d="M476 150c24-34 82-42 118-18s50 78 24 118-88 52-124 26-46-88-18-126Z"
        fill="#e8d7ab"
      />
      <path d="M490 162c20-26 66-32 96-12s38 62 18 92-68 40-96 20-38-70-18-100Z" fill="#3e8a57" />
      <Line d={CROSSING} stroke="#bfe6e4" strokeDasharray="2 13" />
      <Move
        name="sail"
        seconds={7}
        ease="ease-in-out"
        style={{ offsetPath: `path('${CROSSING}')`, offsetDistance: '52%' }}
      >
        <path d="M-26 0H28L18 15H-18Z" fill="#fff" />
        <path d="M-8-4V-14H12L18-4Z" fill="#ffd166" />
      </Move>
      <Label at={[116, 244]} size={26} fill="#fff">
        Sanur
      </Label>
      <Label at={[548, 212]} size={24} fill="#fff" middle>
        Nusa
      </Label>
      <Label at={[548, 240]} size={24} fill="#fff" middle>
        Penida
      </Label>
    </>
  );
}

const CAKE_TIERS: [y: number, width: number, fill: string][] = [
  [294, 210, '#8c2f22'],
  [276, 214, '#fff8ee'],
  [232, 200, '#8c2f22'],
  [214, 204, '#fff8ee'],
  [170, 190, '#8c2f22'],
  [150, 196, '#fff8ee'],
];

function JuliCakeArt() {
  return (
    <>
      <ellipse cx="210" cy="342" rx="150" ry="16" fill="#fff" />
      {CAKE_TIERS.map(([y, width, fill], i) => (
        <Move key={y} name="drop" seconds={7} delay={i * 0.25}>
          <Box at={[210 - width / 2, y, width, 44]} rx={8} fill={fill} />
        </Move>
      ))}
      {range(4, (i) => (
        <Move key={i} name="drop" seconds={7} delay={1.6 + i * 0.12}>
          <Dot at={[144 + i * 44, 142]} r={13} fill="#d0432f" />
        </Move>
      ))}
      <Move name="pop" seconds={7} delay={2.3}>
        <path
          d="M382 92H586a22 22 0 0 1 22 22V214a22 22 0 0 1-22 22H414l-30 24V236a22 22 0 0 1-22-22V114a22 22 0 0 1 20-22Z"
          fill="#1f9d57"
        />
        <Label at={[386, 136]} size={22} fill="#fff">
          1 Red Velvet Cake
        </Label>
        <Label at={[386, 168]} size={22} fill="#fff">
          Ready tomorrow
        </Label>
        <Label at={[386, 206]} size={26} fill="#fff" fontWeight={650}>
          Rp185.000
        </Label>
      </Move>
    </>
  );
}

function StockSyncArt() {
  const tills = [
    { name: 'Till A', y: 92, fill: '#ffb84d', sells: '3', motion: 'buy' },
    { name: 'Till B', y: 236, fill: '#ff6b57', sells: '4', motion: 'refuse' },
  ];
  return (
    <>
      <Box at={[262, 104, 176, 176]} rx={28} fill="#f2f2f0" />
      <Label at={[350, 316]} size={22} fill="#9a9ca1" middle>
        in stock
      </Label>
      <Move name="first" seconds={6} ease="linear" opacity={0}>
        <Label at={[350, 232]} size={116} fill="#17181a" middle>
          5
        </Label>
      </Move>
      <Move name="second" seconds={6} ease="linear">
        <Label at={[350, 232]} size={116} fill="#17181a" middle>
          2
        </Label>
      </Move>
      {tills.map((till) => (
        <g key={till.name}>
          <Box at={[36, till.y, 112, 62]} rx={16} fill="#3a3d43" />
          <Label at={[92, till.y + 39]} size={22} fill="#f2f2f0" middle>
            {till.name}
          </Label>
          <Move name={till.motion} seconds={6} ease="ease-in-out">
            <Dot at={[176, till.y + 31]} r={22} fill={till.fill} />
            <Label at={[176, till.y + 39]} size={23} fill="#17181a" middle>
              {till.sells}
            </Label>
          </Move>
        </g>
      ))}
      <Move name="late" seconds={6} ease="linear">
        <Box at={[464, 132, 148, 46]} rx={23} fill="#ffb84d" />
        <Label at={[538, 162]} size={20} fill="#17181a" middle>
          Counted
        </Label>
      </Move>
      <Move name="later" seconds={6} ease="linear">
        <Box at={[464, 206, 148, 46]} rx={23} fill="#ff6b57" />
        <Label at={[538, 236]} size={20} fill="#17181a" middle>
          Refused
        </Label>
      </Move>
    </>
  );
}

function SapDjpArt() {
  const systems = [
    { name: 'SAP', x: 44, detail: 'Business One' },
    { name: 'Coretax', x: 476, detail: 'DJP' },
  ];
  return (
    <>
      <Line d="M150 206H490" stroke="#3b6294" strokeWidth={4} strokeDasharray="2 14" />
      {systems.map(({ name, x, detail }) => (
        <g key={name}>
          <Box at={[x, 142, 120, 128]} rx={22} fill="#1f4a7e" />
          <Label at={[x + 60, 206]} size={25} fill="#fff" middle>
            {name}
          </Label>
          <Label at={[x + 60, 234]} size={16} fill="#a9c4e6" middle>
            {detail}
          </Label>
        </g>
      ))}
      <Box at={[290, 178, 60, 56]} rx={16} fill="#1f4a7e" />
      <Move name="tax" seconds={7} ease="ease-in-out">
        <g transform="translate(176 148)">
          <Box at={[0, 0, 88, 116]} rx={8} fill="#fff" />
          {range(4, (i) => (
            <Box key={i} at={[14, 18 + i * 15, i === 3 ? 34 : 60, 6]} rx={3} fill="#c5cfdc" />
          ))}
          <Move name="stamp" seconds={7} ease="cubic-bezier(.2,1.6,.4,1)">
            <Dot at={[60, 86]} r={23} fill="#f2c230" />
            <Tick at={[60, 86]} size={9} stroke="#143761" />
          </Move>
        </g>
      </Move>
      <Label at={[320, 334]} size={20} fill="#a9c4e6" middle>
        Number and PDF back on the record
      </Label>
    </>
  );
}

function TennisCamArt() {
  return (
    <>
      <Line
        d="M70 60H570V250H70ZM70 92H570M70 218H570M180 92V218M460 92V218M180 155H460"
        stroke="#e9f3ec"
      />
      <Line d="M320 44V266" stroke="#e9f3ec" strokeWidth={5} />
      <Move
        name="ball"
        seconds={4.5}
        ease="cubic-bezier(.3,.1,.5,1)"
        style={{ offsetPath: "path('M110 226Q300 10 540 112')", offsetDistance: '46%' }}
      >
        <Dot at={[0, 0]} r={13} fill="#d9f24b" />
      </Move>
      {range(9, (i) => {
        const x = 76 + i * 55;
        const y = 334 - Math.sin((i / 8) * Math.PI) * 26;
        return (
          <g key={i}>
            <Box at={[x, 296, 48, 62]} rx={7} fill="#1d4f38" />
            <Dot at={[x + 24, y + 12]} r={5} fill="#d9f24b" />
            {i > 1 && i < 7 ? (
              <Move name="keep" seconds={4.5} ease="linear">
                <Box at={[x, 296, 48, 62]} rx={7} fill="none" stroke="#d9f24b" strokeWidth={4} />
              </Move>
            ) : null}
          </g>
        );
      })}
    </>
  );
}

function BarcodeArt() {
  const clip = useId();
  return (
    <>
      <clipPath id={clip}>
        <rect x="180" y="146" width="280" height="260" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {range(2, (i) => (
          <Move key={i} name="print" seconds={5} delay={i * -2.5} ease="linear">
            <Box at={[218, 156, 204, 128]} rx={6} fill="#fff" />
            <Label at={[234, 184]} size={22} fill="#17181a" fontWeight={650}>
              Rp185.000
            </Label>
            <Label at={[234, 206]} size={14} fill="#6b6b6b">
              Cotton shirt, M
            </Label>
            <Barcode x={234} y={218} height={42} />
            <Label at={[320, 276]} size={12} fill="#17181a" middle>
              8 991234 567890
            </Label>
          </Move>
        ))}
      </g>
      <Box at={[150, 56, 340, 100]} rx={18} fill="#2a0a10" />
      <Box at={[196, 138, 248, 10]} rx={5} fill="#0f0305" />
      <Dot at={[456, 88]} r={7} fill="#58d68d" />
      <Box at={[180, 82, 110, 12]} rx={6} fill="#4b1a23" />
      <Box at={[180, 104, 70, 12]} rx={6} fill="#4b1a23" />
    </>
  );
}

function OndaArt() {
  return (
    <>
      <Box at={[0, 290, 640, 24]} fill="#0a3d7d" />
      {range(17, (i) => (
        <Dot key={i} at={[20 + i * 40, 302]} r={7} fill="#5d97dc" />
      ))}
      <g style={motion('belt', 2.6, 0, 'linear')}>
        {range(6, (i) => (
          <g key={i}>
            <Box at={[20 + i * 160, 186, 104, 104]} rx={8} fill={i % 2 ? '#e3b679' : '#d9a562'} />
            <Box at={[64 + i * 160, 186, 16, 104]} fill="#c4904c" />
            <Box at={[34 + i * 160, 250, 32, 22]} rx={2} fill="#fff" />
          </g>
        ))}
      </g>
      <path d="M320 96 236 292H404Z" fill="#ff4d4d" opacity=".22" />
      <Box at={[276, 40, 88, 60]} rx={14} fill="#062a57" />
      <Move name="glow" seconds={1.3}>
        <Box at={[236, 286, 168, 5]} rx={2} fill="#ff5a4d" />
      </Move>
      <Move name="blip" seconds={2.6} delay={0.4} ease="ease-out">
        <Box at={[430, 62, 160, 50]} rx={25} fill="#fff" />
        <Label at={[510, 95]} size={19} fill="#0f55ab" middle>
          Posted to SAP
        </Label>
      </Move>
    </>
  );
}

function AnniversaryArt() {
  return (
    <>
      {range(9, (i) => {
        const x = 40 + i * 70;
        const y = 40 + ((i * 97) % 300);
        return (
          <g key={i} style={motion('petal', 7 + (i % 4), i * -1.1, 'linear')}>
            <ellipse
              cx={x}
              cy={y}
              rx="9"
              ry="5"
              fill="#c4808a"
              opacity=".6"
              transform={`rotate(${i * 40} ${x} ${y})`}
            />
          </g>
        );
      })}
      <path d="M170 180 320 84 470 180V330H170Z" fill="#8f7544" />
      <Move name="letter" seconds={7} ease="ease-in-out">
        <Box at={[196, 128, 248, 170]} rx={6} fill="#f5ecdc" />
        {range(5, (i) => (
          <Box key={i} at={[222, 154 + i * 20, i === 4 ? 96 : 196, 5]} rx={2} fill="#cdbd9f" />
        ))}
      </Move>
      <path d="M170 180 320 278 470 180V336H170Z" fill="#c9a86a" />
      <path d="M170 336 296 262M470 336 344 262" stroke="#a98b52" strokeWidth="3" />
      <Dot at={[320, 276]} r={19} fill="#8e2f33" />
    </>
  );
}

const PLATES = [
  ['#7fae4a', '#d8472f'],
  ['#f0c24b', '#fff3d6'],
  ['#8a3b1e', '#7fae4a'],
];

function MamapaArt() {
  return (
    <>
      <path
        d="M150 46H490a26 26 0 0 1 26 26V122a26 26 0 0 1-26 26H350l-30 26-30-26H150a26 26 0 0 1-26-26V72a26 26 0 0 1 26-26Z"
        fill="#fff"
      />
      <Label at={[320, 108]} size={34} fill="#2b1a0e" fontWeight={600} middle>
        Mau makan apa?
      </Label>
      {PLATES.map(([main, side], i) => {
        const x = 150 + i * 170;
        return (
          <Move key={x} name="pop" seconds={6} delay={0.5 + i * 0.45}>
            <Dot at={[x, 280]} r={68} fill="#fff" />
            <Dot at={[x, 280]} r={50} fill="#f7e6d4" />
            <Dot at={[x - 10, 274]} r={27} fill={main} />
            <Dot at={[x + 20, 292]} r={18} fill={side} />
            <Dot at={[x + 10, 260]} r={10} fill={side} />
          </Move>
        );
      })}
    </>
  );
}

const ISLANDS = ['Bali', 'Lombok', 'Labuan Bajo', 'Raja Ampat'];

function TravelakuArt() {
  return (
    <>
      <g fill="#3d7755">
        <path d="M24 118c30-8 74 26 100 66s52 58 34 68-58-28-82-62-76-62-52-72Z" />
        <path d="M168 268c40-10 98-2 130 8s28 24-6 22-90-6-122-10-24-16-2-20Z" />
        <ellipse cx="338" cy="290" rx="18" ry="13" />
        <ellipse cx="384" cy="292" rx="17" ry="14" />
        <path d="M416 284c26-8 66-2 86 6s4 18-26 16-88-14-60-22Z" />
        <path d="M206 116c32-34 92-38 110 0s-6 88-44 94-92-60-66-94Z" />
        <path d="M362 128c20-10 58-14 66-4s-40 8-44 26 34 12 32 26-34 6-38 26-22-2-20-28-14-36 4-46Z" />
        <path d="M500 140c34-12 60 10 116 18v98c-34 4-44-28-72-34s-20-36-44-44-26-30 0-38Z" />
      </g>
      <Line
        d="M338 276Q360 236 384 276Q416 228 448 280Q470 170 524 154"
        stroke="#8c2f22"
        strokeDasharray="2 10"
      />
      <g style={motion('hop', 8, 0, 'cubic-bezier(.5,0,.3,1)')}>
        <path d="M338 280c-22-28-22-52 0-54s22 26 0 54Z" fill="#c23b27" />
        <Dot at={[338, 244]} r={7} fill="#fff" />
      </g>
      {ISLANDS.map((island, i) => (
        <Move
          key={island}
          name="place"
          seconds={8}
          delay={i * 2 - 8}
          ease="linear"
          opacity={i === 3 ? 1 : 0}
        >
          <Label at={[320, 366]} size={32} fill="#2f2718" fontWeight={600} middle>
            {island}
          </Label>
        </Move>
      ))}
    </>
  );
}

const DESKS = ['Register', 'Triage', 'Doctor', 'Billing', 'Claims'];

function HealthcareArt() {
  return (
    <>
      <Line d="M84 226H556" stroke="#4c59ab" strokeWidth={5} />
      {DESKS.map((desk, i) => {
        const x = 84 + i * 118;
        return (
          <g key={desk}>
            <Dot at={[x, 226]} r={26} fill="#3b479a" />
            <Move name="desk" seconds={7.5} delay={i * 1.25} ease="linear">
              <Dot at={[x, 226]} r={26} fill="#7ee0c8" />
              <Tick at={[x, 226]} size={9} stroke="#27337f" />
            </Move>
            <Label at={[x, 292]} size={20} fill="#d4d9ff" middle>
              {desk}
            </Label>
          </g>
        );
      })}
      <g style={motion('patient', 7.5, 0, 'cubic-bezier(.6,0,.3,1)')}>
        <Box at={[36, 92, 96, 82]} rx={12} fill="#fff" />
        <Dot at={[62, 122]} r={12} fill="#f08a7a" />
        <Box at={[82, 112, 36, 7]} rx={3} fill="#c5cbea" />
        <Box at={[82, 126, 26, 7]} rx={3} fill="#c5cbea" />
        <Box at={[52, 150, 64, 7]} rx={3} fill="#c5cbea" />
        <path d="M78 174H90L84 184Z" fill="#fff" />
      </g>
    </>
  );
}

const ATTENDANCE = [
  '#2f7d5b',
  '#2f7d5b',
  '#2f7d5b',
  '#e0a13a',
  '#2f7d5b',
  '#2f7d5b',
  '#cf5a47',
  '#2f7d5b',
];
const PEOPLE = ['#8ba0b5', '#a98f7b', '#7f9a8b', '#9c8aa8'];

function HrisArt() {
  const legend = [
    { name: 'Present', fill: '#2f7d5b', x: 230 },
    { name: 'Leave', fill: '#e0a13a', x: 366 },
    { name: 'Absent', fill: '#cf5a47', x: 482 },
  ];
  return (
    <>
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
        <Label key={day} at={[256 + i * 76, 66]} size={20} fill="#5a6673" middle>
          {day}
        </Label>
      ))}
      {PEOPLE.map((tone, row) => (
        <g key={tone}>
          <Dot at={[82, 116 + row * 62]} r={21} fill={tone} />
          <Box at={[116, 107 + row * 62, [74, 60, 82, 66][row], 9]} rx={4} fill="#a9b6c3" />
          <Box at={[116, 121 + row * 62, 44, 7]} rx={3} fill="#c2ccd6" />
          {range(5, (column) => (
            <Move key={column} name="pop" seconds={7} delay={0.3 + column * 0.45 + row * 0.1}>
              <Box
                at={[230 + column * 76, 96 + row * 62, 52, 40]}
                rx={12}
                fill={ATTENDANCE[(row * 3 + column * 5) % 8]}
              />
            </Move>
          ))}
        </g>
      ))}
      {legend.map(({ name, fill, x }) => (
        <g key={name}>
          <Dot at={[x + 8, 364]} r={8} fill={fill} />
          <Label at={[x + 24, 371]} size={19} fill="#3c4751">
            {name}
          </Label>
        </g>
      ))}
    </>
  );
}

const BLOCKS_X = [30, 80, 210, 280, 400, 510, 570, 30, 230, 380, 520, 580];
const BLOCKS_Y = [40, 150, 40, 150, 140, 30, 160, 330, 330, 330, 330, 220];
const COMPARABLES: [x: number, y: number, distance: string][] = [
  [96, 74, '1.2 km'],
  [548, 92, '0.8 km'],
  [560, 336, '1.6 km'],
  [112, 322, '0.9 km'],
];

function DataPembandingArt() {
  return (
    <>
      <Line d="M-10 110H650M-10 300H650M170-10V410M470-10V410" stroke="#f4f5ef" strokeWidth={26} />
      <Line d="M-10 390L330-10" stroke="#f4f5ef" strokeWidth={16} />
      {BLOCKS_X.map((x, i) => (
        <Box key={i} at={[x, BLOCKS_Y[i], 46, 40]} rx={4} fill="#bcc6ae" />
      ))}
      {COMPARABLES.map(([x, y, distance], i) => (
        <g key={distance}>
          <Line
            d={`M320 206L${x} ${y}`}
            stroke="#8a5a2b"
            pathLength={100}
            strokeDasharray="100"
            style={motion('line', 7, 0.4 + i * 0.5, 'ease')}
          />
          <Move name="pop" seconds={7} delay={0.8 + i * 0.5}>
            <Dot at={[x, y]} r={17} fill="#8a5a2b" />
            <Dot at={[x, y]} r={6} fill="#fff" />
            <Box at={[x - 40, y + 24, 80, 30]} rx={15} fill="#fff" />
            <Label at={[x, y + 45]} size={17} fill="#3f3526" middle>
              {distance}
            </Label>
          </Move>
        </g>
      ))}
      <path d="M282 212 320 172 358 212V250H282Z" fill="#1f3d2d" />
      <Box at={[310, 222, 20, 28]} rx={2} fill="#d6dccd" />
    </>
  );
}

function DongJinArt() {
  return (
    <>
      <Box at={[84, 50, 472, 300]} rx={18} fill="#f2f2f0" />
      <Box at={[84, 50, 472, 40]} rx={18} fill="#dcdcd8" />
      {range(3, (i) => (
        <Dot key={i} at={[110 + i * 20, 70]} r={6} fill="#b3b3ae" />
      ))}
      {range(5, (i) => (
        <g key={i}>
          <Box at={[112, 116 + i * 42, 110, 10]} rx={5} fill="#c9c9c4" />
          <Box at={[112, 132 + i * 42, 180, 10]} rx={5} fill="#e1e1dc" />
        </g>
      ))}
      <Box
        at={[338, 112, 190, 212]}
        rx={14}
        fill="none"
        stroke="#b9b9b3"
        strokeWidth={3}
        strokeDasharray="8 8"
      />
      <Move name="dock" seconds={6} ease="cubic-bezier(.3,1.2,.4,1)">
        <Box at={[338, 112, 190, 212]} rx={14} fill="#e8702c" />
        <Label at={[433, 152]} size={24} fill="#fff" fontWeight={600} middle>
          Add-on
        </Label>
        {range(3, (i) => (
          <g key={i}>
            <Box at={[360, 176 + i * 44, 146, 32]} rx={8} fill="#c95a1c" />
            <Tick at={[484, 192 + i * 44]} size={6} stroke="#fff" strokeWidth={3} />
            <Box at={[372, 188 + i * 44, 74, 8]} rx={4} fill="#f4b28d" />
          </g>
        ))}
      </Move>
    </>
  );
}

function TidArt() {
  const ring = { cx: 196, cy: 200, r: 98, fill: 'none', strokeWidth: 42 };
  const slices = [
    { stroke: '#e6a63a', share: 46, start: 0 },
    { stroke: '#6fb1a0', share: 30, start: 46 },
    { stroke: '#d9694f', share: 20, start: 76 },
  ];
  return (
    <>
      <g transform="rotate(-90 196 200)">
        <circle {...ring} stroke="#454b52" />
        {slices.map(({ stroke, share, start }, i) => (
          <circle
            key={stroke}
            {...ring}
            stroke={stroke}
            pathLength={100}
            strokeDasharray={`${share} 100`}
            strokeDashoffset={-start}
            style={motion('fade', 7, i * 0.5)}
          />
        ))}
      </g>
      <Label at={[196, 196]} size={26} fill="#fff" fontWeight={600} middle>
        MTTR
      </Label>
      <Label at={[196, 222]} size={16} fill="#a9b0b7" middle>
        by order type
      </Label>
      {[120, 176, 92, 210, 150, 236].map((height, i) => (
        <g
          key={height}
          style={{
            transformBox: 'fill-box',
            transformOrigin: '50% 100%',
            ...motion('grow', 7, 0.3 + i * 0.15),
          }}
        >
          <Box
            at={[366 + i * 38, 318 - height, 24, height]}
            rx={6}
            fill={i === 5 ? '#e6a63a' : '#59616a'}
          />
        </g>
      ))}
      <Box at={[354, 326, 240, 4]} rx={2} fill="#59616a" />
    </>
  );
}

function UktPaymentArt() {
  return (
    <>
      <Box at={[300, 76, 286, 246]} rx={20} fill="#fff" />
      <Label at={[328, 122]} size={24} fill="#14284f" fontWeight={600}>
        Tuition invoice
      </Label>
      {[180, 140, 200].map((width, i) => (
        <Box key={width} at={[328, 150 + i * 24, width, 9]} rx={4} fill="#d5dbe8" />
      ))}
      <Label at={[328, 264]} size={20} fill="#6a7690">
        Semester 1
      </Label>
      <Box at={[468, 238, 94, 40]} rx={20} fill="#f1c7a8" />
      <Label at={[515, 265]} size={18} fill="#7a3a12" middle>
        Unpaid
      </Label>
      <Move name="paid" seconds={7} ease="linear">
        <Box at={[468, 238, 94, 40]} rx={20} fill="#2f9e6b" />
        <Label at={[515, 265]} size={18} fill="#fff" middle>
          Paid
        </Label>
      </Move>
      {['hook', 'hookAgain'].map((name, i) => (
        <Move key={name} name={name} seconds={7} ease="ease-in-out">
          <Box at={[44, 116 + i * 110, 104, 70]} rx={10} fill="#ffcf5c" />
          <Line d={`M52 ${126 + i * 110}l44 32 44-32`} stroke="#1a3777" strokeWidth={4} />
        </Move>
      ))}
      <Move name="dupe" seconds={7} ease="linear">
        <Box at={[40, 330, 200, 42]} rx={21} fill="#2a4c97" />
        <Label at={[140, 358]} size={19} fill="#fff" middle>
          Already counted
        </Label>
      </Move>
    </>
  );
}

function PurchaseRequestArt() {
  const cursors = [
    { name: 'cursorA', x: 60, y: 330, fill: '#ffc857' },
    { name: 'cursorB', x: 560, y: 340, fill: '#ff8f70' },
  ];
  return (
    <>
      <Box at={[150, 56, 340, 252]} rx={20} fill="#fff" />
      <Label at={[178, 102]} size={24} fill="#22302a" fontWeight={600}>
        Purchase request
      </Label>
      {range(3, (i) => (
        <g key={i}>
          <Box at={[178, 128 + i * 26, 170, 9]} rx={4} fill="#d6dcd8" />
          <Box at={[410, 128 + i * 26, 52, 9]} rx={4} fill="#d6dcd8" />
        </g>
      ))}
      <Box at={[178, 232, 134, 48]} rx={24} fill="#2f7d5b" />
      <Label at={[245, 263]} size={20} fill="#fff" middle>
        Approve
      </Label>
      <Box at={[328, 232, 134, 48]} rx={24} fill="#e6e9e7" />
      <Label at={[395, 263]} size={20} fill="#22302a" middle>
        Reject
      </Label>
      {cursors.map(({ name, x, y, fill }) => (
        <Move key={name} name={name} seconds={6} ease="cubic-bezier(.5,0,.2,1)">
          <path
            d={`M${x} ${y}l0 38 10-9 8 17 9-4-8-17 14-1Z`}
            fill={fill}
            stroke="#22302a"
            strokeWidth="2.5"
          />
        </Move>
      ))}
      <Move name="win" seconds={6} ease="linear">
        <Box at={[178, 232, 284, 48]} rx={24} fill="#2f7d5b" />
        <Label at={[320, 263]} size={20} fill="#fff" middle>
          Approved, decided once
        </Label>
      </Move>
    </>
  );
}

function EInvoiceArt() {
  return (
    <>
      <Line d="M120 192H520" stroke="#1f6050" strokeWidth={8} />
      <Line
        d="M120 192H520"
        stroke="#d8f3a2"
        strokeWidth={8}
        pathLength={100}
        strokeDasharray="100"
        style={motion('line', 6.5, 0, 'linear')}
      />
      {['Request', 'Approve', 'Settle'].map((stage, i) => {
        const x = 54 + i * 200;
        return (
          <g key={stage}>
            <Box at={[x, 118, 132, 148]} rx={20} fill="#fff" />
            <Box at={[x + 22, 142, 60, 8]} rx={4} fill="#cfe2dc" />
            <Box at={[x + 22, 158, 88, 8]} rx={4} fill="#cfe2dc" />
            <Move name="pop" seconds={6.5} delay={0.3 + i * 1.6}>
              <Dot at={[x + 66, 218]} r={27} fill="#2a7a66" />
              <Tick at={[x + 66, 218]} size={10} stroke="#d8f3a2" />
            </Move>
            <Label at={[x + 66, 310]} size={24} fill="#fff" middle>
              {stage}
            </Label>
          </g>
        );
      })}
    </>
  );
}

export const scenes: Record<string, Scene> = {
  wms: { background: '#1d3f94', Art: WmsArt },
  'wms-mobile': { background: '#1b1d21', Art: WmsMobileArt },
  'work-order': { background: '#4753b8', Art: WorkOrderArt },
  'tanah-penida': { background: '#0e6b74', fills: true, Art: TanahPenidaArt },
  'juli-cake': { background: '#efd6bd', darkText: true, Art: JuliCakeArt },
  'stock-sync': { background: '#26282c', Art: StockSyncArt },
  'sap-djp': { background: '#143761', Art: SapDjpArt },
  'tennis-cam': { background: '#2a6a4c', Art: TennisCamArt },
  'barcode-system': { background: '#96202f', Art: BarcodeArt },
  'onda-gt': { background: '#0f55ab', fills: true, Art: OndaArt },
  anniversary: { background: '#1b1714', Art: AnniversaryArt },
  mamapa: { background: '#dd7426', Art: MamapaArt },
  travelaku: { background: '#d9c49a', fills: true, darkText: true, Art: TravelakuArt },
  'healthcare-automation': { background: '#27337f', Art: HealthcareArt },
  'kjpp-hris': { background: '#d8e0e8', darkText: true, Art: HrisArt },
  'kjpp-data-pembanding': {
    background: '#d6dccd',
    fills: true,
    darkText: true,
    Art: DataPembandingArt,
  },
  'sap-addon-dongjin': { background: '#2c2f35', Art: DongJinArt },
  'tid-sparepart': { background: '#30353a', Art: TidArt },
  'ukt-payment': { background: '#1a3777', Art: UktPaymentArt },
  'purchase-request': { background: '#3d5149', Art: PurchaseRequestArt },
  'e-invoice': { background: '#2a7a66', Art: EInvoiceArt },
};
