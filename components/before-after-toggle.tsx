'use client';

import { SegmentedToggle } from './segmented-toggle';

type View = 'before' | 'after';

const options = [
  { value: 'before', label: 'Before' },
  { value: 'after', label: 'After' },
] as const;

export function BeforeAfterToggle({ value, onChange, label }: {
  value: View;
  onChange: (value: View) => void;
  label: string;
}) {
  return <SegmentedToggle value={value} onChange={onChange} label={label}
    options={options} className="case-version-toggle"/>;
}
