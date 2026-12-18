import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from './Contact';
import CopyEmail from '../components/CopyEmail';
import { availability, profile } from '../data/profile';
import { Em, Eyebrow, LiveDot } from '../components/ui';

export const metadata = {
  title: 'Contact',
  description:
    'Hiring for a backend or full-stack role? Send Arshpreet Singh a message, or reach him by email or LinkedIn.',
};

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
  { icon: Github, label: 'GitHub', value: profile.githubLabel, href: profile.github, external: true },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: 'Location', value: profile.location },
];

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-page-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="shell relative grid grid-cols-1 gap-14 pb-24 pt-12 md:pt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1
            id="contact-page-title"
            className="mt-6 font-display text-[clamp(2.6rem,5.6vw,4.9rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink"
          >
            Tell me what you&apos;re <Em>building.</Em>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-ink-2">
            Hiring for a backend or full-stack role, or need help with a Node.js system? Send a note
            and it lands straight in my inbox.
          </p>

          <div className="mt-6">
            <CopyEmail />
          </div>

          <ul className="mt-10 border-b border-line">
            {channels.map(({ icon: Icon, label, value, href, external }) => {
              const body = (
                <>
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-mute" />
                  <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                    {label}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[15px] text-ink">{value}</span>
                  {href ? (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-faint transition-colors group-hover:text-ink"
                    />
                  ) : null}
                </>
              );
              return (
                <li key={label} className="border-t border-line">
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-4 py-4"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 rounded-2xl border border-line bg-card p-6">
            <p className="flex items-center gap-2 text-[15px] font-medium text-live-ink">
              <LiveDot /> Open to opportunities
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              Currently at JungleWorks and exploring the right next role.
            </p>
            <dl className="mt-5 space-y-2.5 text-sm">
              {availability.facts.map((f) => (
                <div key={f.label} className="flex gap-3">
                  <dt className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] leading-5 text-mute">
                    {f.label}
                  </dt>
                  <dd className="text-ink-2">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
