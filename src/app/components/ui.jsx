import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const base =
  'group/btn inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:scale-[0.98]';

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 pl-7 pr-2.5 text-base',
};

const variants = {
  primary:
    'bg-ink text-paper shadow-[0_10px_24px_-14px_rgb(12_12_11/0.7)] hover:bg-accent hover:shadow-[0_14px_30px_-14px_rgb(47_69_255/0.75)]',
  accent: 'bg-accent text-white hover:bg-accent-2',
  secondary: 'border border-line-2 bg-card text-ink hover:border-ink',
  ghost: 'text-ink hover:bg-paper-2',
  invert: 'bg-white text-ink hover:bg-ink hover:text-white',
  outlineInvert: 'border border-white/45 text-white hover:border-white hover:bg-white/10',
};

// Colour of the round arrow chip used by size="lg".
const chips = {
  primary: 'bg-white/15',
  accent: 'bg-white/15',
  secondary: 'bg-paper-2',
  ghost: 'bg-paper-2',
  invert: 'bg-accent text-white group-hover/btn:bg-white group-hover/btn:text-ink',
  outlineInvert: 'bg-white/15',
};

/**
 * One button style for internal links, external links and file downloads.
 * size="lg" renders the arrow inside a round chip for primary calls to action.
 */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  external = false,
  download,
  icon: Icon,
  arrow = !Icon,
  className = '',
  ...rest
}) {
  const ArrowIcon = external ? ArrowUpRight : ArrowRight;
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" className="size-4 shrink-0" /> : null}
      <span>{children}</span>
      {arrow ? (
        size === 'lg' ? (
          <span
            aria-hidden="true"
            className={`ml-2 grid size-9 place-items-center rounded-full transition-[transform,background-color,color] duration-300 group-hover/btn:translate-x-0.5 ${chips[variant]}`}
          >
            <ArrowIcon className="size-4" />
          </span>
        ) : (
          <ArrowIcon
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5"
          />
        )
      ) : null}
    </>
  );

  if (external || download) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: typeof download === 'string' ? download : '' } : {})}
        {...rest}
      >
        {content}
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}

/** Mono "01 / Work" style eyebrow. */
export function Eyebrow({ index, children, className = '', tone = 'default' }) {
  const muted = tone === 'invert' ? 'text-white/90' : 'text-mute';
  const accent = tone === 'invert' ? 'text-white' : 'text-accent';
  return (
    <p
      className={`font-mono text-xs uppercase tracking-[0.18em] ${muted} ${className}`}
    >
      {index ? <span className={accent}>{index}</span> : null}
      {index ? <span aria-hidden="true"> / </span> : null}
      {children}
    </p>
  );
}

export function SectionHeading({ id, index, label, title, intro, action }) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <Eyebrow index={index}>{label}</Eyebrow>
        <h2
          id={id}
          className="mt-5 font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-ink"
        >
          {title}
        </h2>
        {intro ? (
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{intro}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Italic serif accent used inside display headings. */
export function Em({ children }) {
  return (
    <span className="font-serif font-normal italic tracking-[-0.01em]">{children}</span>
  );
}

/** Renders "**metric**" segments as emphasised text. */
export function Rich({ text }) {
  const parts = text.split('**');
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function LiveDot({ className = '' }) {
  return (
    <span aria-hidden="true" className={`relative inline-flex size-2 ${className}`}>
      <span className="absolute inset-0 rounded-full bg-live opacity-60 motion-safe:animate-ping" />
      <span className="relative inline-flex size-2 rounded-full bg-live" />
    </span>
  );
}
