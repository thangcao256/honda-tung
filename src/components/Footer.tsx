import {
  ArrowUp,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
} from 'lucide-react';
import type { LocalizedSiteContent } from '../config/site.config';
import type { ResolvedContactConfig } from './ContactSection';

interface FooterProps {
  copy: LocalizedSiteContent;
  sharedContact: ResolvedContactConfig;
}

export function Footer({ copy, sharedContact }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2E3234] bg-[#121415] text-[#A4AAAE]">
      <div className="mx-auto max-w-[1400px] px-4 pt-14 pb-10 sm:px-6 lg:px-10 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              className="group inline-flex items-center gap-3 text-[#F5F6F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B82925]"
            >
              <span
                aria-hidden="true"
                className="h-7 w-[3px] bg-[#B82925] transition-transform duration-300 group-hover:scale-y-110"
              />
              <span className="flex flex-col leading-none">
                <span className="text-base font-semibold tracking-tight">
                  {copy.brand.fullName}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A4AAAE]">
                  {copy.brand.headerSubtitle}
                </span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A4AAAE]">
              {copy.footer.note}
            </p>

            <p className="mt-4 max-w-sm border-l border-[#2E3234] pl-3 text-xs leading-relaxed text-[#A4AAAE]/75">
              {copy.brand.illustrativeNotice}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F5F6F3]">
              {copy.footer.quickLinksTitle}
            </h3>
            <nav
              aria-label={copy.footer.quickLinksTitle}
              className="mt-4 flex flex-col gap-2.5"
            >
              {copy.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-sm text-[#A4AAAE] transition-colors hover:text-[#F5F6F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Address & Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F5F6F3]">
              {copy.footer.contactTitle}
            </h3>

            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B82925]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p className="text-sm leading-relaxed text-[#F5F6F3]/90">
                    {copy.contact.address.value}
                  </p>
                  <a
                    href={sharedContact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C99D28] transition-colors hover:underline"
                  >
                    <span>{copy.footer.mapLinkLabel}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#2E3234] pt-3">
                {sharedContact.phones.map((item) => (
                  <div
                    key={item.display}
                    className="flex items-center justify-between gap-2"
                  >
                    <a
                      href={item.telHref}
                      className="inline-flex min-h-[36px] items-center gap-2 font-mono text-sm font-medium text-[#F5F6F3] transition-colors hover:text-[#C99D28]"
                    >
                      <Phone
                        className="h-3.5 w-3.5 text-[#B82925]"
                        aria-hidden="true"
                      />
                      <span>{item.display}</span>
                    </a>

                    <a
                      href={item.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-[2px] border border-[#2E3234] px-2.5 py-1 font-mono text-[11px] text-[#A4AAAE] transition-colors hover:border-[#0068FF] hover:text-[#F5F6F3]"
                    >
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      <span>Zalo</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 4: Opening Hours */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F5F6F3]">
              <Clock className="h-3.5 w-3.5 text-[#C99D28]" aria-hidden="true" />
              <span>{copy.footer.hoursTitle}</span>
            </h3>

            <dl className="mt-4 divide-y divide-[#2E3234] border-t border-[#2E3234]">
              {copy.contact.workingHours.map((row, idx) => (
                <div key={idx} className="py-2.5">
                  <dt className="text-xs font-medium text-[#F5F6F3]/90">
                    {row.days}
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs tabular-nums text-[#C99D28]">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Utility Bar */}
      <div className="border-t border-[#2E3234] bg-[#0E1011]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 pt-5 pb-24 sm:px-6 md:flex-row md:items-center md:justify-between md:py-5 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A4AAAE]">
            <span className="font-mono text-[#F5F6F3]">© {currentYear}</span>
            <span>{copy.footer.copyrightHolder}</span>
            <span className="text-[#5A5F62]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[11px] text-[#A4AAAE]/75">
              {sharedContact.coordinates}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/admin"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#2E3234] px-3 py-1.5 font-mono text-[11px] text-[#A4AAAE] transition-colors hover:border-[#F5F6F3]/35 hover:text-[#F5F6F3]"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.footer.adminLabel}</span>
            </a>

            <a
              href="#hero"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[#2E3234] px-3.5 py-1.5 text-xs font-medium text-[#F5F6F3] transition-colors hover:border-[#B82925] hover:bg-[#B82925]"
            >
              <span>{copy.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
