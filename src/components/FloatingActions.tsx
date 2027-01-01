import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ExternalLink, MessageCircle, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import type { LocalizedSiteContent } from '../config/site.config';
import { SHARED_SITE_CONFIG } from '../config/site.config';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface FloatingActionsProps {
  copy: LocalizedSiteContent;
  hidden?: boolean;
}

export function FloatingActions({ copy, hidden = false }: FloatingActionsProps) {
  const [showOnTop, setShowOnTop] = useState(false);
  const [zaloOpen, setZaloOpen] = useState(false);
  const zaloContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowOnTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!zaloOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZaloOpen(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        zaloContainerRef.current &&
        !zaloContainerRef.current.contains(e.target as Node)
      ) {
        setZaloOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [zaloOpen]);

  if (hidden) {
    return null;
  }

  const handleScrollTop = () => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <div
        ref={zaloContainerRef}
        className="fixed left-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 sm:left-6 sm:bottom-6"
      >
        <AnimatePresence>
          {zaloOpen && (
            <m.div
              role="menu"
              aria-label={copy.contact.phone.zaloPickerTitle}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="mb-2.5 w-[236px] overflow-hidden rounded-[2px] border border-[#2E3234] bg-[#181A1B]/95 text-[#F5F6F3] shadow-xl backdrop-blur-md"
            >
              <div className="border-b border-[#2E3234] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A4AAAE]">
                {copy.contact.phone.zaloPickerTitle}
              </div>
              <div className="divide-y divide-[#2E3234]">
                {SHARED_SITE_CONFIG.contact.phones.map((item) => (
                  <a
                    key={item.display}
                    role="menuitem"
                    href={item.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setZaloOpen(false)}
                    className="flex min-h-[48px] items-center justify-between px-3.5 py-2.5 text-sm font-medium text-[#F5F6F3] transition-colors hover:bg-[#0068FF] active:bg-[#0068FF]"
                  >
                    <span className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm">
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.display}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>

        <m.button
          type="button"
          onClick={() => setZaloOpen((prev) => !prev)}
          aria-expanded={zaloOpen}
          aria-haspopup="menu"
          aria-label={copy.a11y.floatingZaloLabel}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4, ease: EDITORIAL_EASE }}
          className={`group inline-flex h-12 items-center gap-2.5 rounded-[2px] border px-3.5 text-sm font-medium shadow-lg backdrop-blur-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068FF] ${
            zaloOpen
              ? 'border-[#0068FF] bg-[#0068FF] text-[#F5F6F3]'
              : 'border-[#2E3234] bg-[#181A1B]/95 text-[#F5F6F3] hover:border-[#0068FF] hover:bg-[#0068FF]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-flex h-6 w-6 items-center justify-center rounded-[2px] transition-colors duration-200 ${
              zaloOpen
                ? 'bg-[#F5F6F3] text-[#0068FF]'
                : 'bg-[#0068FF] text-[#F5F6F3] group-hover:bg-[#F5F6F3] group-hover:text-[#0068FF]'
            }`}
          >
            {zaloOpen ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <MessageCircle className="h-3.5 w-3.5" />
            )}
          </span>
          <span className="font-mono text-xs font-semibold tracking-wide">
            Zalo
          </span>
        </m.button>
      </div>

      <AnimatePresence>
        {showOnTop && (
          <m.button
            type="button"
            onClick={handleScrollTop}
            aria-label={copy.a11y.floatingTopLabel}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-12 w-12 items-center justify-center rounded-[2px] border border-[#2E3234] bg-[#181A1B]/95 text-[#F5F6F3] shadow-lg backdrop-blur-sm transition-colors duration-200 hover:border-[#B82925] hover:bg-[#B82925] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] sm:right-6 sm:bottom-6"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </m.button>
        )}
      </AnimatePresence>
    </>
  );
}
