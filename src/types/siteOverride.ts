import type { Locale, PhoneContact, WorkingHourRow } from '../config/site.config';

export interface LocalizedBrandOverride {
  shortName?: string;
  fullName?: string;
  headerSubtitle?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  addressValue?: string;
  directionHint?: string;
  placeholderNotice?: string;
  workingHours?: WorkingHourRow[];
}

export interface ServiceGroupOverride {
  enabled?: boolean;
  shortDesc?: Partial<Record<Locale, string>>;
  items?: Record<string, boolean>;
}

export interface SiteOverridePayload {
  version: 1;
  contact?: {
    coordinates?: string;
    mapUrl?: string;
    mapEmbedUrl?: string;
    phones?: PhoneContact[];
  };
  locales?: {
    vi?: LocalizedBrandOverride;
    en?: LocalizedBrandOverride;
  };
  services?: Record<string, ServiceGroupOverride>;
}

export interface PublicConfigResponse {
  config: SiteOverridePayload | null;
  updatedAt: string | null;
}
