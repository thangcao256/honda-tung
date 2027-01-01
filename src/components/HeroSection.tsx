import { ArrowDownRight, Clock } from 'lucide-react';
import * as m from 'motion/react-m';
import type {
  LocalizedSiteContent,
  ResponsiveImageAsset,
} from '../config/site.config';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { ResponsivePicture } from './ResponsivePicture';

interface HeroSectionProps {
  copy: LocalizedSiteContent;
  heroAsset: ResponsiveImageAsset;
}

export function HeroSection({ copy, heroAsset }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-label={copy.hero.ariaLabel}
      className="relative isolate flex min-h-[640px] h-[100svh] max-h-[1080px] w-full items-end overflow-hidden bg-[#181A1B] text-[#F5F6F3]"
    >
      <m.div
        initial={{ opacity: 0.25, scale: 1.045 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
        className="absolute inset-0 -z-20 will-change-transform"
      >
        <ResponsivePicture
          asset={heroAsset}
          sizes="100vw"
          priority
          alt={`${copy.brand.fullName} — ${heroAsset.title}`}
        />
      </m.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#141617]/92 via-[#141617]/48 to-[#141617]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#141617]/65 to-transparent"
      />

      <div className="mx-auto w-full max-w-[1400px] px-4 pb-20 pt-24 sm:px-6 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EDITORIAL_EASE }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-[2px] w-6 bg-[#C99D28]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F6F3]/85 sm:text-xs">
                {copy.hero.eyebrow}
              </span>
            </m.div>

            <m.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.25, ease: EDITORIAL_EASE }}
              className="max-w-3xl text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] text-[#F5F6F3] sm:text-[2.75rem] lg:text-[3.5rem] xl:text-[3.85rem]"
            >
              {copy.hero.headline}
            </m.h1>

            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-xl border-l-2 border-[#C99D28] bg-[#141617]/55 px-4 py-3 backdrop-blur-xs"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C99D28]">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.contact.workingHoursTitle}</span>
              </div>
              <div className="mt-1.5 space-y-1">
                {copy.contact.workingHours.map((row, idx) => (
                  <div
                    key={idx}
                    className={
                      idx === 0
                        ? 'flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-sm sm:text-base'
                        : 'text-xs leading-relaxed text-[#F5F6F3]/75 sm:text-[13px]'
                    }
                  >
                    {idx === 0 ? (
                      <>
                        <span className="font-mono font-semibold tabular-nums text-[#F5F6F3]">
                          {row.hours}
                        </span>
                        <span className="text-[#F5F6F3]/85">· {row.days}</span>
                      </>
                    ) : (
                      <span>{row.hours}</span>
                    )}
                  </div>
                ))}
              </div>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <a
                href={copy.hero.primaryCta.href}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#B82925] px-5 py-3 text-sm font-medium text-[#F5F6F3] transition-colors duration-200 hover:bg-[#9E211E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F6F3] sm:w-auto"
              >
                <span>{copy.hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={copy.hero.secondaryCta.href}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#F5F6F3]/35 bg-[#181A1B]/50 px-5 py-3 text-sm font-medium text-[#F5F6F3] backdrop-blur-xs transition-colors duration-200 hover:border-[#F5F6F3]/75 hover:bg-[#181A1B]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F6F3] sm:w-auto"
              >
                <Clock className="h-4 w-4 text-[#C99D28]" aria-hidden="true" />
                <span>{copy.hero.secondaryCta.label}</span>
              </a>
            </m.div>
          </div>

          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 lg:text-right"
          >
            <p className="inline-block max-w-xs border-l border-[#C99D28]/70 pl-3 text-left text-xs leading-relaxed text-[#F5F6F3]/72 lg:border-l-0 lg:border-r lg:pl-0 lg:pr-3 lg:text-right">
              {copy.brand.illustrativeNotice}
            </p>
          </m.div>
        </div>
      </div>
    </section>
  );
}
