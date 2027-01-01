import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { ServicesSection } from './components/ServicesSection';
import type { Locale, WorkshopAssetId } from './config/site.config';
import { getSiteContent } from './config/site.config';
import {
  applyLocalizedOverride,
  applyServiceOverrides,
  applySharedContactOverride,
} from './lib/configOverride';
import type {
  PublicConfigResponse,
  SiteOverridePayload,
} from './types/siteOverride';

const AdminPage = lazy(() => import('./components/AdminPage'));

const STORAGE_KEY = 'honda-tung-locale';
const THEME_STORAGE_KEY = 'honda-tung-theme';

function getInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function getInitialLocale(): Locale {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'en' || paramLang === 'vi') {
      return paramLang;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'vi') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'vi';
}

function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname === '/admin/';
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lightboxAssetId, setLightboxAssetId] =
    useState<WorkshopAssetId | null>(null);
  const [remoteOverride, setRemoteOverride] = useState<SiteOverridePayload | null>(
    null,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (isAdminPath(pathname)) return;
    let active = true;

    fetch('/api/config')
      .then((res) => (res.ok ? (res.json() as Promise<PublicConfigResponse>) : null))
      .then((data) => {
        if (active && data?.config) {
          setRemoteOverride(data.config);
        }
      })
      .catch(() => {
        // Fallback silently to default site.config.ts when offline or without Worker
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  const base = useMemo(() => getSiteContent(locale), [locale]);
  const copy = useMemo(
    () => applyLocalizedOverride(locale, base.copy, remoteOverride),
    [locale, base.copy, remoteOverride],
  );
  const serviceGroups = useMemo(
    () => applyServiceOverrides(base.serviceGroups, remoteOverride),
    [base.serviceGroups, remoteOverride],
  );
  const sharedContact = useMemo(
    () => applySharedContactOverride(remoteOverride),
    [remoteOverride],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    if (!isAdminPath(pathname)) {
      document.title = copy.meta.title;
    } else {
      document.title =
        locale === 'vi'
          ? `${copy.brand.shortName} — Quản trị cấu hình`
          : `${copy.brand.shortName} — Admin Configuration`;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors
    }
  }, [locale, copy.meta.title, copy.brand.shortName, pathname]);

  if (isAdminPath(pathname)) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#F5F6F3] font-mono text-xs text-[#5A5F62] dark:bg-[#141617] dark:text-[#9AA1A6]">
            {locale === 'vi' ? 'Đang tải trang quản trị...' : 'Loading admin panel...'}
          </div>
        }
      >
        <AdminPage />
      </Suspense>
    );
  }

  const orderedScenes = [
    base.assets['hero-workshop'],
    base.assets['workshop-service-bay'],
    base.assets['workshop-parts-bench'],
  ];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F5F6F3] text-[#161819] transition-colors duration-200 dark:bg-[#141617] dark:text-[#F5F6F3]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#B82925] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F5F6F3]"
          >
            {copy.a11y.skipToContent}
          </a>

          <Header
            locale={locale}
            onChangeLocale={setLocale}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            copy={copy}
            phones={sharedContact.phones}
          />

          <main id="main-content">
            <HeroSection
              copy={copy}
              heroAsset={base.assets['hero-workshop']}
            />
            <AboutSection
              copy={copy}
              aboutAsset={base.assets[copy.about.assetId]}
              onOpenLightbox={setLightboxAssetId}
            />
            <ServicesSection
              locale={locale}
              copy={copy}
              serviceGroups={serviceGroups}
            />
            <GallerySection
              copy={copy}
              assets={base.assets}
              equipment={base.equipment}
              onOpenLightbox={setLightboxAssetId}
            />
            <ContactSection copy={copy} sharedContact={sharedContact} />
          </main>

          <Footer copy={copy} sharedContact={sharedContact} />

          <FloatingActions
            copy={copy}
            phones={sharedContact.phones}
            hidden={lightboxAssetId !== null}
          />

          <LightboxModal
            copy={copy}
            assets={orderedScenes}
            activeAssetId={lightboxAssetId}
            onClose={() => setLightboxAssetId(null)}
            onChangeAsset={setLightboxAssetId}
          />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
