import { useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { ServicesSection } from './components/ServicesSection';
import type { Locale, WorkshopAssetId } from './config/site.config';
import { getSiteContent } from './config/site.config';

const STORAGE_KEY = 'honda-tung-locale';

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

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [lightboxAssetId, setLightboxAssetId] =
    useState<WorkshopAssetId | null>(null);

  const { copy, assets, equipment, serviceGroups } = getSiteContent(locale);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string>(
    equipment[0].id,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.meta.title;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors
    }
  }, [locale, copy.meta.title]);

  const orderedScenes = [
    assets['hero-workshop'],
    assets['workshop-service-bay'],
    assets['workshop-parts-bench'],
  ];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#F5F6F3] text-[#161819]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#B82925] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F5F6F3]"
          >
            {copy.a11y.skipToContent}
          </a>

          <Header
            locale={locale}
            onChangeLocale={setLocale}
            copy={copy}
          />

          <main id="main-content">
            <HeroSection
              copy={copy}
              heroAsset={assets['hero-workshop']}
            />
            <AboutSection
              copy={copy}
              aboutAsset={assets[copy.about.assetId]}
              onOpenLightbox={setLightboxAssetId}
            />
            <ServicesSection
              locale={locale}
              copy={copy}
              assets={assets}
              serviceGroups={serviceGroups}
            />
            <GallerySection
              copy={copy}
              assets={assets}
              equipment={equipment}
              selectedEquipmentId={selectedEquipmentId}
              onSelectEquipment={setSelectedEquipmentId}
              onOpenLightbox={setLightboxAssetId}
            />
            <ContactSection copy={copy} />
          </main>

          <Footer copy={copy} />

          <FloatingActions
            copy={copy}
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
