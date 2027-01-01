import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { LocalizedSiteContent, PhoneContact } from '../config/site.config';
import { Reveal } from './MotionPrimitives';

export interface ResolvedContactConfig {
  coordinates: string;
  mapUrl: string;
  mapEmbedUrl: string;
  phones: PhoneContact[];
}

interface ContactSectionProps {
  copy: LocalizedSiteContent;
  sharedContact: ResolvedContactConfig;
}

export function ContactSection({ copy, sharedContact }: ContactSectionProps) {
  const { address, phone, workingHours, workingHoursTitle, placeholderNotice } =
    copy.contact;

  return (
    <section
      id="lien-he"
      aria-labelledby="contact-heading"
      className="border-t border-[#2E3234] bg-[#181A1B] py-20 text-[#F5F6F3] md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[#2E3234] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#B82925]">
                  {copy.contact.sectionIndex}
                </span>
                <span className="h-[1px] w-8 bg-[#2E3234]" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A4AAAE]">
                  {copy.contact.sectionLabel}
                </span>
              </div>
              <h2
                id="contact-heading"
                className="mt-4 text-[1.75rem] leading-[1.16] font-semibold tracking-[-0.02em] text-[#F5F6F3] sm:text-[2.125rem] lg:text-[2.375rem]"
              >
                {copy.contact.headline}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="border-l border-[#C99D28]/70 pl-3 text-xs leading-relaxed text-[#A4AAAE] sm:text-sm">
                {placeholderNotice}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <Reveal delay={0.05}>
              <div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F5F6F3]">
                  <Clock className="h-4 w-4 text-[#C99D28]" aria-hidden="true" />
                  <span>{workingHoursTitle}</span>
                </div>

                <div className="mt-4 border-t border-[#2E3234]">
                  {workingHours.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col gap-1 border-b border-[#2E3234] py-3.5 sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <div>
                        <span className="text-sm font-medium text-[#F5F6F3]">
                          {row.days}
                        </span>
                        {row.statusNote && (
                          <span className="ml-2 text-xs text-[#A4AAAE]">
                            ({row.statusNote})
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#C99D28] sm:text-sm">
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[2px] border border-[#2E3234] bg-[#222526]/70 p-6">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#A4AAAE]">
                  <Phone className="h-4 w-4 text-[#B82925]" aria-hidden="true" />
                  <span>{phone.label}</span>
                </div>

                <div className="mt-4 divide-y divide-[#2E3234]">
                  {sharedContact.phones.map((item) => (
                    <div
                      key={item.display}
                      className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <a
                        href={item.telHref}
                        className="font-mono text-xl font-semibold tracking-tight text-[#F5F6F3] transition-colors hover:text-[#C99D28] sm:text-[1.35rem]"
                      >
                        {item.display}
                      </a>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={item.telHref}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] bg-[#B82925] px-3.5 py-2 text-xs font-medium text-[#F5F6F3] transition-colors hover:bg-[#9E211E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F6F3]"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{phone.callButtonLabel}</span>
                        </a>

                        <a
                          href={item.zaloUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-[#F5F6F3]/25 bg-[#181A1B] px-3.5 py-2 text-xs font-medium text-[#F5F6F3] transition-colors hover:border-[#C99D28] hover:text-[#C99D28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99D28]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{phone.zaloButtonLabel}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-[2px] border border-[#2E3234] bg-[#222526]/70 p-6">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#A4AAAE]">
                  <MapPin className="h-4 w-4 text-[#B82925]" aria-hidden="true" />
                  <span>{address.label}</span>
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#F5F6F3] sm:text-base">
                  {address.value}
                </p>
                <p className="mt-2 font-mono text-xs text-[#A4AAAE]">
                  {address.coordinatesLabel}: {sharedContact.coordinates}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#A4AAAE]">
                  {address.directionHint}
                </p>
                <a
                  href={sharedContact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C99D28]/60 bg-[#C99D28]/10 px-4 py-2.5 text-xs font-medium text-[#C99D28] transition-colors hover:bg-[#C99D28] hover:text-[#181A1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99D28]"
                >
                  <span>{address.openMapLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="-mx-4 flex h-full flex-col overflow-hidden border-y border-[#2E3234] bg-[#222526] sm:mx-0 sm:rounded-[2px] sm:border">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E3234] bg-[#181A1B] px-4 py-3">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F5F6F3]">
                  HONDA TÙNG — Google Maps
                </span>
                <span className="font-mono text-[11px] text-[#A4AAAE]">
                  {sharedContact.coordinates}
                </span>
              </div>

              <div className="w-full h-[360px] sm:h-[420px] lg:h-[520px]">
                <iframe
                  src={sharedContact.mapEmbedUrl}
                  title={copy.a11y.mapIframeTitle}
                  width="100%"
                  height="100%"
                  style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
