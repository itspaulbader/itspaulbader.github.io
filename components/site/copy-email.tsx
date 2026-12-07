'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return <button type="button" className="btn btn--secondary btn--sm" onClick={async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { window.location.href = `mailto:${email}`; }
  }}>
    {copied ? <Check aria-hidden="true"/> : <Copy aria-hidden="true"/>}
    <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
  </button>;
}
