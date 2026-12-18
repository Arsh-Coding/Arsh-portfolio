'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { profile } from '../data/profile';

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  document.execCommand('copy');
  document.body.removeChild(field);
}

/**
 * Email address that copies itself on click.
 * tone="invert" is for use on the accent-coloured CTA band.
 */
export default function CopyEmail({ tone = 'default', size = 'md', className = '' }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await copyText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const invert = tone === 'invert';
  const textSize =
    size === 'xl'
      ? 'text-[clamp(1.05rem,3.4vw,2.6rem)] font-display font-medium tracking-[-0.02em]'
      : 'font-mono text-[13px]';

  return (
    <>
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? 'Email address copied' : `Copy email address ${profile.email}`}
      className={`group/copy inline-flex max-w-full items-center gap-3 rounded-full text-left transition-colors ${
        size === 'xl' ? '' : 'border px-4 py-2'
      } ${
        invert
          ? 'border-white/30 text-white hover:border-white'
          : 'border-line bg-card/70 text-ink-2 hover:border-ink hover:text-ink'
      } ${className}`}
    >
      <span className={`min-w-0 truncate ${textSize}`}>{profile.email}</span>
      <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center rounded-full transition-colors ${
          size === 'xl' ? 'size-10 md:size-12' : 'size-6'
        } ${
          invert
            ? 'bg-white/15 group-hover/copy:bg-white group-hover/copy:text-accent'
            : 'bg-paper-2 group-hover/copy:bg-ink group-hover/copy:text-paper'
        }`}
      >
        {copied ? (
          <Check className={size === 'xl' ? 'size-5' : 'size-3.5'} />
        ) : (
          <Copy className={size === 'xl' ? 'size-5' : 'size-3.5'} />
        )}
      </span>
    </button>
    <span aria-live="polite" className="sr-only">
      {copied ? 'Email address copied to clipboard' : ''}
    </span>
    </>
  );
}
