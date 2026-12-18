'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, CircleAlert, LoaderCircle } from 'lucide-react';
import { profile } from '../data/profile';

const intents = ['Full-time role', 'Contract / freelance', 'Collaboration', 'Just saying hi'];

const emptyForm = { name: '', email: '', subject: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please add your name.';
  if (!form.email.trim()) errors.email = 'Please add your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'That email looks off.';
  if (!form.subject.trim()) errors.subject = 'Pick a topic or write a subject.';
  if (!form.message.trim()) errors.message = 'Please write a short message.';
  else if (form.message.trim().length < 10) errors.message = 'A little more detail, please (10+ characters).';
  return errors;
}

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-ink">
        {label}
        {hint ? <span className="font-mono text-[11px] font-normal text-mute">{hint}</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-faint transition-colors focus:bg-card focus:outline-none focus-visible:outline-2 focus-visible:outline-accent ${
    hasError ? 'border-red-600' : 'border-line hover:border-line-2'
  }`;

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [intent, setIntent] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [sentTo, setSentTo] = useState({ name: '', email: '' });

  const update = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const chooseIntent = (value) => {
    // Only overwrite the subject if it is empty or still a previous preset.
    if (!form.subject.trim() || intents.includes(form.subject)) update('subject', value);
    setIntent(value);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setSentTo({ name: form.name.trim(), email: form.email.trim() });
      setForm(emptyForm);
      setIntent('');
      setStatus('sent');
    } catch (err) {
      console.error('Contact form failed:', err);
      setStatus('error');
    }
  };

  const describedBy = (name) => (errors[name] ? `${name}-error` : undefined);

  return (
    <div className="rounded-2xl border border-line bg-card p-6 shadow-[0_30px_60px_-40px_rgb(12_12_11/0.35)] md:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="py-6"
            role="status"
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-live/10 px-3 py-1 font-mono text-xs text-live-ink">
              <Check aria-hidden="true" className="size-3.5" /> 200 OK · message delivered
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-ink">
              Thanks, {sentTo.name.split(' ')[0] || 'friend'}.
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-ink-2">
              Your note is in my inbox. I&apos;ll reply to{' '}
              <span className="font-medium text-ink">{sentTo.email}</span>.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-line-2 px-6 text-[15px] font-medium text-ink transition-colors hover:border-ink"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={onSubmit}
            noValidate
            className="space-y-6"
          >
            <fieldset>
              <legend className="text-sm font-medium text-ink">What&apos;s this about?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {intents.map((value) => (
                  <label key={value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="intent"
                      value={value}
                      checked={intent === value}
                      onChange={() => chooseIntent(value)}
                      className="peer sr-only"
                    />
                    <span className="inline-flex h-10 items-center rounded-full border border-line bg-paper px-4 text-sm text-ink-2 transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                      {value}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-6 md:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy('name')}
                  className={inputClass(errors.name)}
                  placeholder="Your name"
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy('email')}
                  className={inputClass(errors.email)}
                  placeholder="you@company.com"
                />
              </Field>
            </div>

            <Field id="subject" label="Subject" error={errors.subject}>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={(e) => update('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={describedBy('subject')}
                className={inputClass(errors.subject)}
                placeholder="Backend engineer role at …"
              />
            </Field>

            <Field
              id="message"
              label="Message"
              error={errors.message}
              hint={`${form.message.trim().length} chars`}
            >
              <textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={describedBy('message')}
                className={`${inputClass(errors.message)} resize-y`}
                placeholder="The role, the team, the problem you're solving…"
              />
            </Field>

            {status === 'error' ? (
              <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <p>
                  The message didn&apos;t go through. Please email me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="font-medium underline">
                    {profile.email}
                  </a>
                  .
                </p>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group/btn flex h-14 w-full items-center justify-between rounded-full bg-ink pl-7 pr-2 text-base font-medium text-paper transition-colors hover:bg-accent disabled:cursor-wait disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <span className="grid size-10 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover/btn:translate-x-0.5">
                {status === 'sending' ? (
                  <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                ) : (
                  <ArrowRight aria-hidden="true" className="size-4" />
                )}
              </span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
