import { useEffect, useState } from 'react';
import { ArrowDownRight, Check, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import type {
  Locale,
  LocalizedSiteContent,
  ServiceGroupConfig,
  VehicleFilter,
  VehicleType,
} from '../config/site.config';
import { MediaPicture } from './MediaPicture';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface ServiceDetailModalProps {
  locale: Locale;
  copy: LocalizedSiteContent;
  group: ServiceGroupConfig | null;
  initialVehicleFilter: VehicleFilter;
  onClose: () => void;
}

const VEHICLE_FILTERS: VehicleFilter[] = ['all', 'xe-so', 'xe-tay-con', 'xe-tay-ga'];

export function ServiceDetailModal({
  locale,
  copy,
  group,
  initialVehicleFilter,
  onClose,
}: ServiceDetailModalProps) {
  const [modalFilter, setModalFilter] = useState<VehicleFilter>(initialVehicleFilter);

  useEffect(() => {
    setModalFilter(initialVehicleFilter);
  }, [group?.code, initialVehicleFilter]);

  useEffect(() => {
    if (!group) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [group, onClose]);

  const enabledItems = group
    ? group.items.filter((item) => item.enabled)
    : [];

  const filteredItems = enabledItems.filter(
    (item) => modalFilter === 'all' || item.vehicleTypes.includes(modalFilter),
  );

  const availableVehicleTypes = new Set<VehicleType>();
  enabledItems.forEach((item) => {
    item.vehicleTypes.forEach((vt) => availableVehicleTypes.add(vt));
  });

  return (
    <AnimatePresence>
      {group && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#141617]/80 p-0 backdrop-blur-sm sm:items-center sm:p-4 lg:p-8"
        >
          <m.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[4px] border border-[#D6D9D3] bg-[#F5F6F3] text-[#161819] shadow-2xl dark:border-[#2C3135] dark:bg-[#1B1E20] dark:text-[#F5F6F3] sm:rounded-[2px]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D6D9D3] bg-[#ECEEE9] px-4 py-4 dark:border-[#2C3135] dark:bg-[#141617] sm:px-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block rounded-[2px] bg-[#181A1B] px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#C99D28] dark:border dark:border-[#2C3135]">
                    {group.code}
                  </span>
                  {locale === 'vi' && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5A5F62] dark:text-[#9AA1A6]">
                      {group.titleEn}
                    </span>
                  )}
                </div>
                <h3
                  id="service-modal-title"
                  className="mt-2 text-lg font-semibold leading-snug text-[#161819] dark:text-[#F5F6F3] sm:text-xl"
                >
                  {locale === 'vi' ? group.titleVi : group.titleEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={copy.services.modal.closeLabel}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] text-[#161819] transition-colors hover:border-[#B82925] hover:text-[#B82925] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] dark:border-[#2C3135] dark:bg-[#1B1E20] dark:text-[#F5F6F3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="relative h-40 w-full overflow-hidden border-b border-[#D6D9D3] bg-[#181A1B] sm:h-48">
                <MediaPicture
                  slug={group.imageSlug}
                  widths={group.imageWidths}
                  width={1344}
                  height={756}
                  sizes="(max-width: 640px) 100vw, 672px"
                  objectPosition={group.imageFocalPosition}
                  alt={locale === 'vi' ? group.titleVi : group.titleEn}
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-6 p-4 sm:p-6">
                <p className="text-sm leading-relaxed text-[#3F4346] dark:text-[#CFD4D7] sm:text-base">
                  {group.shortDesc[locale]}
                </p>

                <div>
                  <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5F62] dark:text-[#9AA1A6]">
                    {copy.services.modal.vehicleFilterLabel}
                  </div>
                  <div
                    role="tablist"
                    aria-label={copy.services.modal.vehicleFilterLabel}
                    className="grid grid-cols-2 gap-1.5 sm:inline-flex sm:flex-wrap"
                  >
                    {VEHICLE_FILTERS.map((filterKey) => {
                      const isDisabled =
                        filterKey !== 'all' && !availableVehicleTypes.has(filterKey);
                      const isActive = modalFilter === filterKey;
                      return (
                        <button
                          key={filterKey}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          disabled={isDisabled}
                          onClick={() => setModalFilter(filterKey)}
                          className={`min-h-[40px] rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] ${
                            isActive
                              ? 'border-[#181A1B] bg-[#181A1B] text-[#F5F6F3] dark:border-[#B82925] dark:bg-[#B82925]'
                              : isDisabled
                                ? 'cursor-not-allowed border-[#D6D9D3]/60 bg-[#ECEEE9]/40 text-[#5A5F62]/45 dark:border-[#2C3135]/50 dark:bg-[#141617]/40 dark:text-[#9AA1A6]/40'
                                : 'border-[#D6D9D3] bg-[#ECEEE9]/70 text-[#161819] hover:border-[#849C84] hover:bg-[#ECEEE9] dark:border-[#2C3135] dark:bg-[#141617] dark:text-[#F5F6F3] dark:hover:border-[#849C84]'
                          }`}
                        >
                          {copy.services.vehicleLabels[filterKey]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between border-b border-[#D6D9D3] pb-2 dark:border-[#2C3135]">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#5A5F62] dark:text-[#9AA1A6]">
                      {copy.services.modal.itemsHeading}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#B82925] dark:text-[#E0524E]">
                      {filteredItems.length} {copy.services.itemCountSuffix}
                    </span>
                  </div>

                  {filteredItems.length === 0 ? (
                    <p className="py-8 text-center text-sm text-[#5A5F62] dark:text-[#9AA1A6]">
                      {copy.services.modal.noItemsForVehicle}
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#D6D9D3]/80 dark:divide-[#2C3135]">
                      {filteredItems.map((item, idx) => (
                        <li
                          key={item.id}
                          className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#ECEEE9] font-mono text-[10px] font-medium text-[#5A5F62] dark:bg-[#141617] dark:text-[#9AA1A6]">
                              {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                            </span>
                            <div>
                              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#161819] dark:text-[#F5F6F3]">
                                <Check
                                  className="h-3.5 w-3.5 shrink-0 text-[#B82925] dark:text-[#E0524E]"
                                  aria-hidden="true"
                                />
                                <span>{item.label[locale]}</span>
                              </span>
                              {item.conditionNote && (
                                <p className="mt-0.5 pl-5 text-xs text-[#5A5F62] dark:text-[#9AA1A6]">
                                  {item.conditionNote[locale]}
                                </p>
                              )}
                            </div>
                          </div>

                          <span className="shrink-0 pl-7 font-mono text-[11px] text-[#5A5F62] dark:text-[#9AA1A6] sm:pl-0">
                            {item.vehicleTypes
                              .map((vt) => copy.services.vehicleLabels[vt])
                              .join(' · ')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#D6D9D3] bg-[#ECEEE9] px-4 py-3.5 dark:border-[#2C3135] dark:bg-[#141617] sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-[11px] leading-relaxed text-[#5A5F62] dark:text-[#9AA1A6]">
                {copy.services.modal.disclaimer}
              </p>
              <a
                href="#lien-he"
                onClick={onClose}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-[2px] bg-[#181A1B] px-4 py-2 text-xs font-medium text-[#F5F6F3] transition-colors hover:bg-[#B82925] dark:bg-[#B82925] dark:hover:bg-[#9E211E]"
              >
                <span>{copy.services.modal.contactCta}</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
