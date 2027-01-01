import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import type {
  LocalizedSiteContent,
  ResponsiveImageAsset,
  WorkshopAssetId,
} from '../config/site.config';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { ResponsivePicture } from './ResponsivePicture';

interface LightboxModalProps {
  copy: LocalizedSiteContent;
  assets: ResponsiveImageAsset[];
  activeAssetId: WorkshopAssetId | null;
  onClose: () => void;
  onChangeAsset: (assetId: WorkshopAssetId) => void;
}

export function LightboxModal({
  copy,
  assets,
  activeAssetId,
  onClose,
  onChangeAsset,
}: LightboxModalProps) {
  const activeIndex = activeAssetId
    ? assets.findIndex((item) => item.id === activeAssetId)
    : -1;
  const activeAsset = activeIndex >= 0 ? assets[activeIndex] : null;

  useEffect(() => {
    if (!activeAsset) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % assets.length;
        onChangeAsset(assets[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (activeIndex - 1 + assets.length) % assets.length;
        onChangeAsset(assets[prevIdx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeAsset, activeIndex, assets, onChangeAsset, onClose]);

  return (
    <AnimatePresence>
      {activeAsset && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={activeAsset.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141617]/95 p-4 text-[#F5F6F3] backdrop-blur-sm sm:p-6 lg:p-10"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-[#2E3234] pb-3"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#C99D28]">
                0{activeIndex + 1} / 0{assets.length}
              </span>
              <span className="text-sm font-medium text-[#F5F6F3] sm:text-base">
                {activeAsset.title}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={copy.a11y.closeLightboxLabel}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#2E3234] text-[#F5F6F3] transition-colors hover:border-[#F5F6F3]/60 hover:bg-[#222526] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1280px] flex-1 items-center justify-center"
          >
            <m.div
              key={activeAsset.id}
              initial={{ opacity: 0.4, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="flex max-h-full max-w-full items-center justify-center overflow-hidden rounded-[2px] border border-[#2E3234] bg-[#181A1B]"
            >
              <ResponsivePicture
                asset={activeAsset}
                sizes="(max-width: 1024px) 95vw, 1280px"
                className="flex max-h-[72vh] w-auto items-center justify-center"
                imgClassName="max-h-[72vh] w-auto object-contain"
              />
            </m.div>

            <button
              type="button"
              onClick={() => {
                const prevIdx = (activeIndex - 1 + assets.length) % assets.length;
                onChangeAsset(assets[prevIdx].id);
              }}
              aria-label={copy.a11y.prevImageLabel}
              className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[2px] border border-[#F5F6F3]/20 bg-[#181A1B]/80 text-[#F5F6F3] transition-colors hover:border-[#F5F6F3]/60 hover:bg-[#B82925] sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                const nextIdx = (activeIndex + 1) % assets.length;
                onChangeAsset(assets[nextIdx].id);
              }}
              aria-label={copy.a11y.nextImageLabel}
              className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[2px] border border-[#F5F6F3]/20 bg-[#181A1B]/80 text-[#F5F6F3] transition-colors hover:border-[#F5F6F3]/60 hover:bg-[#B82925] sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 border-t border-[#2E3234] pt-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-xs leading-relaxed text-[#A4AAAE] sm:text-sm">
              {activeAsset.caption}
            </p>
            <p className="shrink-0 font-mono text-[11px] text-[#A4AAAE]/80">
              {copy.gallery.illustrativeCaption}
            </p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
