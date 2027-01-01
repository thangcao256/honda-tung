import { Maximize2 } from 'lucide-react';
import type {
  LocalizedSiteContent,
  ResponsiveImageAsset,
  WorkshopAssetId,
} from '../config/site.config';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { ResponsivePicture } from './ResponsivePicture';

interface AboutSectionProps {
  copy: LocalizedSiteContent;
  aboutAsset: ResponsiveImageAsset;
  onOpenLightbox: (assetId: WorkshopAssetId) => void;
}

export function AboutSection({
  copy,
  aboutAsset,
  onOpenLightbox,
}: AboutSectionProps) {
  return (
    <section
      id="gioi-thieu"
      aria-labelledby="about-heading"
      className="border-t border-[#D6D9D3] bg-[#F5F6F3] py-20 transition-colors duration-200 dark:border-[#2C3135] dark:bg-[#141617] md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#B82925]">
                  {copy.about.sectionIndex}
                </span>
                <span className="h-[1px] w-8 bg-[#D6D9D3] dark:bg-[#2C3135]" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5A5F62] dark:text-[#9AA1A6]">
                  {copy.about.sectionLabel}
                </span>
              </div>

              <h2
                id="about-heading"
                className="mt-4 text-[1.75rem] leading-[1.16] font-semibold tracking-[-0.02em] text-[#161819] dark:text-[#F5F6F3] sm:text-[2.125rem] lg:text-[2.375rem]"
              >
                {copy.about.headline}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#3F4346] dark:text-[#CFD4D7]">
                {copy.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <StaggerGroup className="mt-10 border-t border-[#D6D9D3] dark:border-[#2C3135]">
              {copy.about.principles.map((item) => (
                <StaggerItem key={item.code}>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#D6D9D3] py-5 dark:border-[#2C3135]">
                    <span className="pt-1 font-mono text-xs font-medium text-[#C99D28]">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#161819] dark:text-[#F5F6F3]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5A5F62] dark:text-[#9AA1A6]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <figure className="group">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(aboutAsset.id)}
                  aria-label={`${copy.a11y.zoomImagePrefix}: ${aboutAsset.title}`}
                  className="relative block w-full overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-[#ECEEE9] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B82925] dark:border-[#2C3135] dark:bg-[#1B1E20]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResponsivePicture
                      asset={aboutAsset}
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#F5F6F3]/30 bg-[#181A1B]/75 text-[#F5F6F3] backdrop-blur-xs transition-colors duration-200 group-hover:border-[#B82925] group-hover:bg-[#B82925]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="mt-3 flex flex-col gap-1 border-t border-[#D6D9D3]/70 pt-3 dark:border-[#2C3135]">
                  <span className="text-sm font-semibold text-[#161819] dark:text-[#F5F6F3]">
                    {aboutAsset.title}
                  </span>
                  <span className="text-xs leading-relaxed text-[#5A5F62] dark:text-[#9AA1A6]">
                    {aboutAsset.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
