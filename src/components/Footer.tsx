import { ArrowUp } from 'lucide-react';
import type { LocalizedSiteContent } from '../config/site.config';

interface FooterProps {
  copy: LocalizedSiteContent;
}

export function Footer({ copy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2E3234] bg-[#121415] pt-8 pb-24 text-[#A4AAAE] md:py-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#F5F6F3]">
            <span className="h-3 w-[2px] bg-[#B82925]" aria-hidden="true" />
            <span>{copy.footer.copyrightHolder}</span>
            <span className="text-[#5A5F62]">·</span>
            <span className="font-mono text-xs text-[#A4AAAE]">{currentYear}</span>
          </div>
          <p className="text-xs text-[#A4AAAE]/80">
            {copy.footer.note} {copy.brand.illustrativeNotice}
          </p>
        </div>

        <a
          href="#hero"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start rounded-[2px] border border-[#2E3234] px-3.5 py-2 text-xs font-medium text-[#F5F6F3] transition-colors hover:border-[#F5F6F3]/40 hover:bg-[#181A1B] md:self-auto"
        >
          <span>{copy.footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
