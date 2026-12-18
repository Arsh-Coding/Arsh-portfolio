import { metrics } from '../data/profile';
import CountUp from './CountUp';
import Reveal from './Reveal';

export default function Metrics() {
  return (
    <section aria-label="Impact in numbers" className="border-y border-line bg-card/50">
      <Reveal className="shell">
        <dl className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end bg-paper px-1 py-8 sm:px-6 md:py-10">
              <dt className="mt-3 text-[15px] leading-snug text-ink-2">
                {m.label}
                <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                  {m.context}
                </span>
              </dt>
              <dd className="font-display text-[clamp(2.6rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                <CountUp to={m.value} prefix={m.prefix} suffix={m.suffix} format={m.format} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
