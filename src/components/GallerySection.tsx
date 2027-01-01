import { Maximize2 } from 'lucide-react';
import type {
  EquipmentItem,
  LocalizedSiteContent,
  ResponsiveImageAsset,
  WorkshopAssetId,
} from '../config/site.config';
import { MediaPicture } from './MediaPicture';
import { Reveal } from './MotionPrimitives';
import { ResponsivePicture } from './ResponsivePicture';

interface GallerySectionProps {
  copy: LocalizedSiteContent;
  assets: Record<WorkshopAssetId, ResponsiveImageAsset>;
  equipment: EquipmentItem[];
  onOpenLightbox: (assetId: WorkshopAssetId) => void;
}

const EQUIPMENT_IMAGE_WIDTHS = [640, 1024] as const;

export function GallerySection({
  copy,
  assets,
  equipment,
  onOpenLightbox,
}: GallerySectionProps) {
  const orderedScenes: ResponsiveImageAsset[] = [
    assets['hero-workshop'],
    assets['workshop-service-bay'],
    assets['workshop-parts-bench'],
  ];

  return (
    <section
      id="khong-gian"
      aria-labelledby="gallery-heading"
      className="border-t border-[#D6D9D3] bg-[#F5F6F3] py-20 transition-colors duration-200 dark:border-[#2C3135] dark:bg-[#141617] md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[#D6D9D3] pb-10 dark:border-[#2C3135] lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#B82925]">
                  {copy.gallery.sectionIndex}
                </span>
                <span className="h-[1px] w-8 bg-[#D6D9D3] dark:bg-[#2C3135]" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5A5F62] dark:text-[#9AA1A6]">
                  {copy.gallery.sectionLabel}
                </span>
              </div>
              <h2
                id="gallery-heading"
                className="mt-4 text-[1.75rem] leading-[1.16] font-semibold tracking-[-0.02em] text-[#161819] dark:text-[#F5F6F3] sm:text-[2.125rem] lg:text-[2.375rem]"
              >
                {copy.gallery.headline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4346] dark:text-[#CFD4D7] sm:text-base">
                {copy.gallery.intro}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {orderedScenes.map((scene, index) => {
            const isHeroScene = index === 0;
            return (
              <Reveal
                key={scene.id}
                delay={index * 0.06}
                className={isHeroScene ? 'md:col-span-2' : ''}
              >
                <figure className="group">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(scene.id)}
                    aria-label={`${copy.a11y.zoomImagePrefix}: ${scene.title}`}
                    className="relative block w-full overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-[#ECEEE9] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B82925] dark:border-[#2C3135] dark:bg-[#1B1E20]"
                  >
                    <div
                      className={`${
                        isHeroScene ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      } w-full overflow-hidden`}
                    >
                      <ResponsivePicture
                        asset={scene}
                        sizes={
                          isHeroScene
                            ? '(max-width: 1400px) 100vw, 1320px'
                            : '(max-width: 768px) 100vw, 50vw'
                        }
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.018]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex h-10 items-center gap-2 rounded-[2px] border border-[#F5F6F3]/30 bg-[#181A1B]/80 px-3 text-xs font-medium text-[#F5F6F3] backdrop-blur-xs transition-colors duration-200 group-hover:border-[#B82925] group-hover:bg-[#B82925]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{copy.gallery.expandLabel}</span>
                    </span>
                  </button>

                  <figcaption className="mt-3 flex flex-col gap-1.5 lg:flex-row lg:items-baseline lg:justify-between">
                    <div className="flex shrink-0 items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#C99D28]">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#161819] dark:text-[#F5F6F3] sm:text-base">
                        {scene.title}
                      </span>
                    </div>
                    <span className="text-xs text-[#5A5F62] dark:text-[#9AA1A6] lg:max-w-md lg:text-right">
                      {scene.caption}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-[#D6D9D3] pt-12 dark:border-[#2C3135]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5A5F62] dark:text-[#9AA1A6]">
                  {copy.gallery.equipmentHeadingEyebrow}
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#161819] dark:text-[#F5F6F3] sm:text-2xl">
                  {copy.gallery.equipmentHeadingTitle}
                </h3>
              </div>
              <p className="text-xs text-[#5A5F62] dark:text-[#9AA1A6]">
                {copy.gallery.illustrativeCaption}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {equipment.map((eq) => (
                <article
                  key={eq.id}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-[#ECEEE9]/50 transition-colors duration-200 hover:border-[#849C84] dark:border-[#2C3135] dark:bg-[#1B1E20]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D6D9D3] bg-[#181A1B] dark:border-[#2C3135]">
                    <MediaPicture
                      slug={eq.imageSlug}
                      widths={EQUIPMENT_IMAGE_WIDTHS}
                      width={1200}
                      height={900}
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      alt={eq.name}
                      imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <h4 className="text-sm font-semibold leading-snug text-[#161819] dark:text-[#F5F6F3] sm:text-base">
                      {eq.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A5F62] dark:text-[#9AA1A6]">
                      {eq.note}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
