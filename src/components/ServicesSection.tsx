import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type {
  Locale,
  LocalizedSiteContent,
  ServiceGroupConfig,
  VehicleFilter,
  VehicleType,
} from '../config/site.config';
import { MediaPicture } from './MediaPicture';
import { Reveal } from './MotionPrimitives';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesSectionProps {
  locale: Locale;
  copy: LocalizedSiteContent;
  serviceGroups: ServiceGroupConfig[];
}

const VEHICLE_FILTERS: VehicleFilter[] = ['all', 'xe-so', 'xe-tay-con', 'xe-tay-ga'];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function ServicesSection({
  locale,
  copy,
  serviceGroups,
}: ServicesSectionProps) {
  const [vehicleFilter, setVehicleFilter] = useState<VehicleFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGroupCode, setActiveGroupCode] = useState<string | null>(null);

  const normalizedQuery = normalizeText(searchQuery);

  const filteredGroups = useMemo(() => {
    return serviceGroups
      .filter((group) => group.enabled)
      .map((group) => {
        const vehicleMatchedItems = group.items.filter(
          (item) =>
            item.enabled &&
            (vehicleFilter === 'all' || item.vehicleTypes.includes(vehicleFilter)),
        );

        if (vehicleMatchedItems.length === 0) {
          return null;
        }

        const groupMatchesQuery =
          !normalizedQuery ||
          normalizeText(
            `${group.code} ${group.titleVi} ${group.titleEn} ${group.shortDesc[locale]}`,
          ).includes(normalizedQuery);

        const matchedItemsByQuery = normalizedQuery
          ? vehicleMatchedItems.filter((item) =>
              normalizeText(
                `${item.label.vi} ${item.label.en} ${item.conditionNote?.[locale] ?? ''}`,
              ).includes(normalizedQuery),
            )
          : [];

        if (normalizedQuery && !groupMatchesQuery && matchedItemsByQuery.length === 0) {
          return null;
        }

        const supportedVehicles: VehicleType[] = ['xe-so', 'xe-tay-con', 'xe-tay-ga'].filter(
          (vt): vt is VehicleType =>
            vehicleMatchedItems.some((item) => item.vehicleTypes.includes(vt as VehicleType)),
        );

        return {
          group,
          vehicleMatchedItems,
          matchedItemsByQuery,
          supportedVehicles,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [serviceGroups, vehicleFilter, normalizedQuery, locale]);

  const activeModalGroup = useMemo(
    () =>
      activeGroupCode
        ? serviceGroups.find((g) => g.code === activeGroupCode && g.enabled) ?? null
        : null,
    [activeGroupCode, serviceGroups],
  );

  return (
    <section
      id="dich-vu"
      aria-labelledby="services-heading"
      className="border-t border-[#D6D9D3] bg-[#ECEEE9] py-20 transition-colors duration-200 dark:border-[#2C3135] dark:bg-[#1B1E20] md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[#D6D9D3] pb-10 dark:border-[#2C3135] lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#B82925]">
                  {copy.services.sectionIndex}
                </span>
                <span className="h-[1px] w-8 bg-[#C8CCC4] dark:bg-[#3A4045]" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#5A5F62] dark:text-[#9AA1A6]">
                  {copy.services.sectionLabel}
                </span>
              </div>
              <h2
                id="services-heading"
                className="mt-4 text-[1.75rem] leading-[1.16] font-semibold tracking-[-0.02em] text-[#161819] dark:text-[#F5F6F3] sm:text-[2.125rem] lg:text-[2.375rem]"
              >
                {copy.services.headline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3F4346] dark:text-[#CFD4D7] sm:text-base">
                {copy.services.intro}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={copy.services.vehicleFilterAriaLabel}
            className="grid grid-cols-2 gap-2 sm:inline-flex sm:flex-wrap"
          >
            {VEHICLE_FILTERS.map((filterKey) => {
              const isActive = vehicleFilter === filterKey;
              return (
                <button
                  key={filterKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setVehicleFilter(filterKey)}
                  className={`min-h-[44px] rounded-[2px] border px-4 py-2 text-xs font-medium transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] ${
                    isActive
                      ? 'border-[#181A1B] bg-[#181A1B] text-[#F5F6F3] shadow-xs dark:border-[#B82925] dark:bg-[#B82925]'
                      : 'border-[#D6D9D3] bg-[#F5F6F3] text-[#161819] hover:border-[#849C84] hover:bg-[#F5F6F3]/80 dark:border-[#2C3135] dark:bg-[#141617] dark:text-[#F5F6F3] dark:hover:border-[#849C84]'
                  }`}
                >
                  {copy.services.vehicleLabels[filterKey]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A5F62] dark:text-[#9AA1A6]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.services.searchPlaceholder}
              aria-label={copy.services.searchPlaceholder}
              className="min-h-[44px] w-full rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] py-2 pl-10 pr-10 text-sm text-[#161819] placeholder:text-[#5A5F62]/80 focus:border-[#181A1B] focus:outline-none dark:border-[#2C3135] dark:bg-[#141617] dark:text-[#F5F6F3] dark:placeholder:text-[#9AA1A6]/70 dark:focus:border-[#C99D28]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={copy.services.clearSearchLabel}
                className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[2px] text-[#5A5F62] hover:bg-[#ECEEE9] hover:text-[#161819] dark:text-[#9AA1A6] dark:hover:bg-[#222629] dark:hover:text-[#F5F6F3]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {filteredGroups.length === 0 ? (
          <div className="mt-10 rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] p-8 text-center dark:border-[#2C3135] dark:bg-[#141617] sm:p-12">
            <h3 className="text-base font-semibold text-[#161819] dark:text-[#F5F6F3] sm:text-lg">
              {copy.services.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5A5F62] dark:text-[#9AA1A6]">
              {copy.services.emptyDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                setVehicleFilter('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#181A1B] px-5 py-2.5 text-xs font-medium text-[#F5F6F3] transition-colors hover:bg-[#B82925] dark:bg-[#B82925] dark:hover:bg-[#9E211E]"
            >
              {copy.services.resetFiltersLabel}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGroups.map(
              ({ group, vehicleMatchedItems, matchedItemsByQuery, supportedVehicles }) => (
                <button
                  key={group.code}
                  type="button"
                  onClick={() => setActiveGroupCode(group.code)}
                  className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#D6D9D3] bg-[#F5F6F3] text-left transition-colors duration-200 hover:border-[#849C84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] dark:border-[#2C3135] dark:bg-[#222629] dark:hover:border-[#849C84]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#D6D9D3] bg-[#181A1B] dark:border-[#2C3135]">
                    <MediaPicture
                      slug={group.imageSlug}
                      widths={group.imageWidths}
                      width={1344}
                      height={756}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      objectPosition={group.imageFocalPosition}
                      alt={locale === 'vi' ? group.titleVi : group.titleEn}
                      imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded-[2px] bg-[#181A1B]/90 px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#C99D28] backdrop-blur-xs">
                      {group.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-semibold leading-snug text-[#161819] dark:text-[#F5F6F3] sm:text-lg">
                      {locale === 'vi' ? group.titleVi : group.titleEn}
                    </h3>
                    {locale === 'vi' && (
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A5F62] dark:text-[#9AA1A6]">
                        {group.titleEn}
                      </p>
                    )}

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#3F4346] dark:text-[#CFD4D7]">
                      {group.shortDesc[locale]}
                    </p>

                    {matchedItemsByQuery.length > 0 && (
                      <div className="mt-3 border-l-2 border-[#B82925] pl-3 text-xs text-[#161819] dark:text-[#F5F6F3]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#5A5F62] dark:text-[#9AA1A6]">
                          {copy.services.searchMatchPrefix}{' '}
                        </span>
                        <span className="font-medium">
                          {matchedItemsByQuery
                            .slice(0, 2)
                            .map((item) => item.label[locale])
                            .join(', ')}
                          {matchedItemsByQuery.length > 2
                            ? ` (+${matchedItemsByQuery.length - 2})`
                            : ''}
                        </span>
                      </div>
                    )}

                    <div className="mt-auto pt-4">
                      <div className="border-t border-[#D6D9D3] pt-3.5 dark:border-[#2C3135]">
                        <div className="text-[11px] text-[#5A5F62] dark:text-[#9AA1A6]">
                          <span className="font-mono uppercase tracking-[0.06em]">
                            {copy.services.compatibleLabel}:{' '}
                          </span>
                          <span className="font-medium text-[#161819] dark:text-[#F5F6F3]">
                            {supportedVehicles
                              .map((vt) => copy.services.vehicleLabels[vt])
                              .join(' · ')}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#5A5F62] dark:text-[#9AA1A6]">
                            {vehicleMatchedItems.length} {copy.services.itemCountSuffix}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#B82925] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#E0524E]">
                            <span>{copy.services.viewDetailsLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              ),
            )}
          </div>
        )}
      </div>

      <ServiceDetailModal
        locale={locale}
        copy={copy}
        group={activeModalGroup}
        initialVehicleFilter={vehicleFilter}
        onClose={() => setActiveGroupCode(null)}
      />
    </section>
  );
}
