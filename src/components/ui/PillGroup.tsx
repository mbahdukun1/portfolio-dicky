import { cn } from '@/lib/cn';

import styles from './PillGroup.module.css';

interface PillGroupProps<T extends string | number> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function PillGroup<T extends string | number>({
  label,
  options,
  value,
  onChange,
  className,
}: PillGroupProps<T>) {
  return (
    <div className={cn(styles.group, className)} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
