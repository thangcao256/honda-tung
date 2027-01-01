import { Maximize2 } from 'lucide-react';
import * as m from 'motion/react-m';
import type {
  EquipmentItem,
  LocalizedSiteContent,
  ResponsiveImageAsset,
  WorkshopAssetId,
} from '../config/site.config';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';
import { ResponsivePicture } from './ResponsivePicture';

interface GallerySectionProps {
  copy: LocalizedSiteContent;
  assets: Record<WorkshopAssetId, ResponsiveImageAsset>;
  equipment: EquipmentItem[];
  selectedEquipmentId: string;
  onSelectEquipment: (equipmentId: string) => void;
  onOpenLightbox: (assetId: WorkshopAssetId) => void;
}

export function GallerySection({
  copy,
  assets,
  equipment,
  selectedEquipmentId,
  onSelectEquipment,
  onOpenLightbox,
}: GallerySectionProps) {
  const orderedScenes: ResponsiveImageAsset[] = [
    assets['hero-workshop'],
    assets['workshop-service-bay'],
    assets['workshop-parts-bench'],
  ];

  const activeEquipment =
    equipment.find((eq) => eq.id === selectedEquipmentId) ?? equipment[0];
  const activeStageAsset = assets[activeEquipment.assetId];
  const isWideStage = activeStageAsset.width / activeStageAsset.height > 1.5;

  return (
    <section
      id="khong-gian"
      aria-labelledby="gallery-heading"
      className="border-t border-[#D6D9D3] bg-[#F5F6F3] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[#D6D9D3] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#B82925]">
                  {copy.gallery.sectionIndex}
                </span>
                <span className="h-[1px] w-8 bg-[#D6D9D3]" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5A5F62]">
                  {copy.gallery.sectionLabel}
                </span>
              </div>
              <h2
                id="gallery-heading"
                className="mt-4 text-[1.75rem] leading-[1.16] font-semibold tracking-[-0.02em] text-[#161819] sm:text-[2.125rem] lg:text-[2.375rem]"
              >
                {copy.gallery.headline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4346] sm:text-base">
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
                    className="relative block w-full overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-[#ECEEE9] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B82925]"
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
                      <span className="text-sm font-semibold text-[#161819] sm:text-base">
                        {scene.title}
                      </span>
                    </div>
                    <span className="text-xs text-[#5A5F62] lg:max-w-md lg:text-right">
                      {scene.caption}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-[#D6D9D3] pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5A5F62]">
                  {copy.gallery.equipmentHeadingEyebrow}
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#161819] sm:text-2xl">
                  {copy.gallery.equipmentHeadingTitle}
                </h3>
              </div>
              <p className="text-xs text-[#5A5F62]">
                {copy.gallery.illustrativeCaption}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-[#181A1B]">
                  <div
                    className={`relative w-full overflow-hidden ${
                      isWideStage ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResponsivePicture
                      asset={activeStageAsset}
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      imgClassName="w-full h-full object-cover"
                    />

                    <m.div
                      key={activeEquipment.id}
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      style={{
                        left: `${activeEquipment.hotspot.x}%`,
                        top: `${activeEquipment.hotspot.y}%`,
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F5F6F3] bg-[#B82925]/90 shadow-md">
                        <span className="h-2 w-2 rounded-full bg-[#F5F6F3]" />
                      </span>
                    </m.div>

                    <button
                      type="button"
                      onClick={() => onOpenLightbox(activeStageAsset.id)}
                      aria-label={`${copy.a11y.zoomEquipmentPrefix} ${activeEquipment.name}`}
                      className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#F5F6F3]/30 bg-[#181A1B]/80 text-[#F5F6F3] backdrop-blur-xs transition-colors hover:border-[#B82925] hover:bg-[#B82925]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-[#2E3234] bg-[#181A1B] px-4 py-3.5 text-[#F5F6F3] md:flex-row md:items-center md:justify-between">
                    <span className="shrink-0 text-sm font-semibold">
                      {activeEquipment.name}
                    </span>
                    <p className="text-xs leading-relaxed text-[#A4AAAE]">
                      {activeEquipment.note}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div
                  role="listbox"
                  aria-label={copy.a11y.equipmentListboxLabel}
                  className="grid grid-cols-2 gap-2 lg:grid-cols-1 xl:grid-cols-2"
                >
                  {equipment.map((eq) => {
                    const isActive = eq.id === activeEquipment.id;
                    return (
                      <button
                        key={eq.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => onSelectEquipment(eq.id)}
                        className={`flex min-h-[52px] items-center justify-between gap-2 rounded-[2px] border px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] sm:px-3.5 ${
                          isActive
                            ? 'border-[#181A1B] bg-[#181A1B] text-[#F5F6F3]'
                            : 'border-[#D6D9D3] bg-[#ECEEE9]/55 text-[#161819] hover:border-[#849C84] hover:bg-[#ECEEE9]'
                        }`}
                      >
                        <span className="line-clamp-2 text-xs leading-snug font-medium sm:text-sm">
                          {eq.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                            isActive ? 'bg-[#B82925]' : 'bg-[#D6D9D3]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
