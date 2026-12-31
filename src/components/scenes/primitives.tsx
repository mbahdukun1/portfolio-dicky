import type { CSSProperties, ReactNode, SVGProps } from 'react';

import { cn } from '@/lib/cn';

import styles from './ProjectScene.module.css';

const EASE = 'cubic-bezier(.3,.7,.2,1)';
const CENTRED = new Set(['pop', 'stamp']);

export function motion(name: string, seconds: number, delay = 0, ease = EASE): CSSProperties {
  return { animation: `${styles[name]} ${seconds}s ${ease} ${delay.toFixed(2)}s infinite both` };
}

export function range<T>(count: number, draw: (index: number) => T): T[] {
  return Array.from({ length: count }, (_, index) => draw(index));
}

interface MoveProps extends Omit<SVGProps<SVGGElement>, 'name'> {
  name: string;
  seconds: number;
  delay?: number;
  ease?: string;
  children: ReactNode;
}

export function Move({ name, seconds, delay, ease, style, children, ...rest }: MoveProps) {
  return (
    <g
      className={cn(CENTRED.has(name) && styles.centred)}
      style={{ ...motion(name, seconds, delay, ease), ...style }}
      {...rest}
    >
      {children}
    </g>
  );
}

interface BoxProps extends SVGProps<SVGRectElement> {
  at: [x: number, y: number, width: number, height: number];
}

export function Box({ at: [x, y, width, height], ...rest }: BoxProps) {
  return <rect x={x} y={y} width={width} height={height} {...rest} />;
}

interface DotProps extends SVGProps<SVGCircleElement> {
  at: [x: number, y: number];
}

export function Dot({ at: [cx, cy], ...rest }: DotProps) {
  return <circle cx={cx} cy={cy} {...rest} />;
}

interface LabelProps extends SVGProps<SVGTextElement> {
  at: [x: number, y: number];
  size: number;
  middle?: boolean;
}

export function Label({ at: [x, y], size, middle = false, ...rest }: LabelProps) {
  return <text x={x} y={y} fontSize={size} textAnchor={middle ? 'middle' : undefined} {...rest} />;
}

export function Line({ strokeWidth = 3, ...rest }: SVGProps<SVGPathElement>) {
  return (
    <path
      fill="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    />
  );
}

interface TickProps {
  at: [x: number, y: number];
  size: number;
  stroke: string;
  strokeWidth?: number;
}

export function Tick({ at: [x, y], size, stroke, strokeWidth = 5 }: TickProps) {
  return (
    <Line
      d={`M${x - size} ${y}l${size * 0.7} ${size * 0.7} ${size * 1.4}-${size * 1.4}`}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  );
}
