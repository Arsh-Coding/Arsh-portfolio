'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 items-center gap-2 rounded-full border border-line-2 bg-card px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
    >
      <Printer aria-hidden="true" className="size-4" />
      Print
    </button>
  );
}
