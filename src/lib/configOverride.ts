import type {
  Locale,
  LocalizedSiteContent,
  PhoneContact,
  ServiceGroupConfig,
} from '../config/site.config';
import {
  LOCALIZED_SITE_CONTENT,
  SERVICE_GROUPS_CONFIG,
  SHARED_SITE_CONFIG,
} from '../config/site.config';
import type { SiteOverridePayload } from '../types/siteOverride';

export function buildPhoneContact(display: string): PhoneContact {
  const cleaned = display.trim();
  const digits = cleaned.replace(/[^\d+]/g, '');
  const zaloDigits = digits.replace(/^\+/, '');
  return {
    display: cleaned,
    telHref: digits ? `tel:${digits}` : '',
    zaloUrl: zaloDigits ? `https://zalo.me/${zaloDigits}` : '',
  };
}

export function extractIframeSrc(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/src=["']([^"']+)["']/i);
  return match ? match[1] : trimmed;
}

export function buildEditableOverride(
  override: SiteOverridePayload | null,
): SiteOverridePayload {
  const baseVi = LOCALIZED_SITE_CONTENT.vi;
  const baseEn = LOCALIZED_SITE_CONTENT.en;

  const services: SiteOverridePayload['services'] = {};
  for (const group of SERVICE_GROUPS_CONFIG) {
    const groupOverride = override?.services?.[group.code];
    const items: Record<string, boolean> = {};
    for (const item of group.items) {
      items[item.id] = groupOverride?.items?.[item.id] ?? item.enabled;
    }
    services[group.code] = {
      enabled: groupOverride?.enabled ?? group.enabled,
      shortDesc: {
        vi: groupOverride?.shortDesc?.vi ?? group.shortDesc.vi,
        en: groupOverride?.shortDesc?.en ?? group.shortDesc.en,
      },
      items,
    };
  }

  return {
    version: 1,
    contact: {
      coordinates: override?.contact?.coordinates ?? SHARED_SITE_CONFIG.contact.coordinates,
      mapUrl: override?.contact?.mapUrl ?? SHARED_SITE_CONFIG.contact.mapUrl,
      mapEmbedUrl: override?.contact?.mapEmbedUrl ?? SHARED_SITE_CONFIG.contact.mapEmbedUrl,
      phones:
        override?.contact?.phones && override.contact.phones.length > 0
          ? override.contact.phones
          : [...SHARED_SITE_CONFIG.contact.phones],
    },
    locales: {
      vi: {
        shortName: override?.locales?.vi?.shortName ?? baseVi.brand.shortName,
        fullName: override?.locales?.vi?.fullName ?? baseVi.brand.fullName,
        headerSubtitle:
          override?.locales?.vi?.headerSubtitle ?? baseVi.brand.headerSubtitle,
        heroHeadline: override?.locales?.vi?.heroHeadline ?? baseVi.hero.headline,
        heroSubheadline:
          override?.locales?.vi?.heroSubheadline ?? baseVi.hero.subheadline,
        addressValue:
          override?.locales?.vi?.addressValue ?? baseVi.contact.address.value,
        directionHint:
          override?.locales?.vi?.directionHint ?? baseVi.contact.address.directionHint,
        placeholderNotice:
          override?.locales?.vi?.placeholderNotice ?? baseVi.contact.placeholderNotice,
        workingHours:
          override?.locales?.vi?.workingHours ?? [...baseVi.contact.workingHours],
      },
      en: {
        shortName: override?.locales?.en?.shortName ?? baseEn.brand.shortName,
        fullName: override?.locales?.en?.fullName ?? baseEn.brand.fullName,
        headerSubtitle:
          override?.locales?.en?.headerSubtitle ?? baseEn.brand.headerSubtitle,
        heroHeadline: override?.locales?.en?.heroHeadline ?? baseEn.hero.headline,
        heroSubheadline:
          override?.locales?.en?.heroSubheadline ?? baseEn.hero.subheadline,
        addressValue:
          override?.locales?.en?.addressValue ?? baseEn.contact.address.value,
        directionHint:
          override?.locales?.en?.directionHint ?? baseEn.contact.address.directionHint,
        placeholderNotice:
          override?.locales?.en?.placeholderNotice ?? baseEn.contact.placeholderNotice,
        workingHours:
          override?.locales?.en?.workingHours ?? [...baseEn.contact.workingHours],
      },
    },
    services,
  };
}

export function applyLocalizedOverride(
  locale: Locale,
  base: LocalizedSiteContent,
  override: SiteOverridePayload | null,
): LocalizedSiteContent {
  const loc = override?.locales?.[locale];
  if (!loc) return base;

  return {
    ...base,
    brand: {
      ...base.brand,
      shortName: loc.shortName ?? base.brand.shortName,
      fullName: loc.fullName ?? base.brand.fullName,
      headerSubtitle: loc.headerSubtitle ?? base.brand.headerSubtitle,
    },
    hero: {
      ...base.hero,
      headline: loc.heroHeadline ?? base.hero.headline,
      subheadline: loc.heroSubheadline ?? base.hero.subheadline,
    },
    contact: {
      ...base.contact,
      placeholderNotice: loc.placeholderNotice ?? base.contact.placeholderNotice,
      workingHours:
        loc.workingHours && loc.workingHours.length > 0
          ? loc.workingHours
          : base.contact.workingHours,
      address: {
        ...base.contact.address,
        value: loc.addressValue ?? base.contact.address.value,
        directionHint: loc.directionHint ?? base.contact.address.directionHint,
      },
    },
    footer: {
      ...base.footer,
      copyrightHolder: loc.fullName ?? base.footer.copyrightHolder,
    },
  };
}

export function applyServiceOverrides(
  baseGroups: ServiceGroupConfig[],
  override: SiteOverridePayload | null,
): ServiceGroupConfig[] {
  const svcOverride = override?.services;
  if (!svcOverride) return baseGroups;

  return baseGroups.map((group) => {
    const go = svcOverride[group.code];
    if (!go) return group;

    return {
      ...group,
      enabled: go.enabled ?? group.enabled,
      shortDesc: {
        vi: go.shortDesc?.vi ?? group.shortDesc.vi,
        en: go.shortDesc?.en ?? group.shortDesc.en,
      },
      items: group.items.map((item) => ({
        ...item,
        enabled: go.items?.[item.id] ?? item.enabled,
      })),
    };
  });
}

export function applySharedContactOverride(override: SiteOverridePayload | null) {
  const c = override?.contact;
  return {
    coordinates: c?.coordinates ?? SHARED_SITE_CONFIG.contact.coordinates,
    mapUrl: c?.mapUrl ?? SHARED_SITE_CONFIG.contact.mapUrl,
    mapEmbedUrl: c?.mapEmbedUrl ?? SHARED_SITE_CONFIG.contact.mapEmbedUrl,
    phones:
      c?.phones && c.phones.length > 0
        ? c.phones
        : [...SHARED_SITE_CONFIG.contact.phones],
  };
}
