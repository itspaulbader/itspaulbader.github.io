'use client';

import type { ReactNode } from 'react';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

type SegmentedToggleProps<Value extends string> = {
  value: Value;
  onChange: (value: Value) => void;
  label: string;
  options: readonly { value: Value; label: string }[];
  className?: string;
  children?: ReactNode;
};

export function SegmentedToggle<Value extends string>({
  value, onChange, label, options, className, children,
}: SegmentedToggleProps<Value>) {
  return (
    <Tabs value={value} onValueChange={next => {
      const option = options.find(option => option.value === next);
      if (option) onChange(option.value);
    }} className={className}>
      <TabsList aria-label={label} data-segmented-toggle="">
        {options.map(option => (
          <TabsTrigger key={option.value} value={option.value}>{option.label}</TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
}
