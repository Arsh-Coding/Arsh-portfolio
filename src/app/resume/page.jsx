import { Download } from 'lucide-react';
import ResumeDocument from './Resume';
import PrintButton from './PrintButton';
import { profile } from '../data/profile';
import { ButtonLink, Eyebrow } from '../components/ui';

export const metadata = {
  title: 'Resume',
  description:
    'Resume of Arshpreet Singh, full-stack engineer (Node.js, React, MERN) at JungleWorks. View online or download the PDF.',
};

export default function ResumePage() {
  return (
    <div className="pb-24 pt-10 md:pt-14">
      <div className="shell no-print mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>Resume</Eyebrow>
          <h1 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink">
            One page. Everything that matters.
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PrintButton />
          <ButtonLink
            href={profile.resumePdf}
            download={profile.resumeDownloadName}
            icon={Download}
            arrow={false}
            size="sm"
            className="h-11 px-5"
          >
            Download PDF
          </ButtonLink>
          <ButtonLink href="/contact" variant="accent" size="sm" className="h-11 px-5">
            Let&apos;s talk
          </ButtonLink>
        </div>
      </div>
      <div className="px-3 sm:px-5">
        <ResumeDocument />
      </div>
    </div>
  );
}
