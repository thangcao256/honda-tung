import { useEffect, useState } from 'react';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import type { Locale, LocalizedSiteContent, PhoneContact } from '../config/site.config';

export type ThemeMode = 'light' | 'dark';

interface HeaderProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  copy: LocalizedSiteContent;
  phones: PhoneContact[];
}

export function Header({
  locale,
  onChangeLocale,
  theme,
  onToggleTheme,
  copy,
  phones,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const isSolidSurface = scrolled || menuOpen;
  const themeLabel =
    theme === 'dark'
      ? copy.a11y.switchToLightLabel
      : copy.a11y.switchToDarkLabel;

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <m.div
            key="mobile-menu-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-[#161819]/45 backdrop-blur-sm dark:bg-[#0B0C0D]/60 md:hidden"
          />
        )}
      </AnimatePresence>

      <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isSolidSurface
          ? 'border-b border-[#D6D9D3] bg-[#F5F6F3]/95 text-[#161819] backdrop-blur-md dark:border-[#2C3135] dark:bg-[#141617]/95 dark:text-[#F5F6F3]'
          : 'border-b border-transparent bg-gradient-to-b from-[#161819]/75 via-[#161819]/35 to-transparent text-[#F5F6F3]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 md:h-20 lg:px-10">
        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B82925]"
        >
          <span
            aria-hidden="true"
            className="h-6 w-[3px] shrink-0 bg-[#B82925] transition-transform duration-300 group-hover:scale-y-110"
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-sm font-semibold tracking-tight sm:text-base">
              {copy.brand.fullName}
            </span>
            <span
              className={`mt-1 hidden font-mono text-[10px] uppercase tracking-[0.14em] sm:block ${
                isSolidSurface
                  ? 'text-[#5A5F62] dark:text-[#9AA1A6]'
                  : 'text-[#F5F6F3]/80'
              }`}
            >
              {copy.brand.headerSubtitle}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-6">
          <nav
            aria-label={copy.a11y.mainNavLabel}
            className="hidden items-center gap-7 md:flex"
          >
            {copy.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B82925] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#B82925] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                  isSolidSurface
                    ? 'text-[#161819]/85 hover:text-[#161819] dark:text-[#F5F6F3]/85 dark:hover:text-[#F5F6F3]'
                    : 'text-[#F5F6F3]/90 hover:text-[#F5F6F3]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className={`inline-flex h-[36px] w-[36px] items-center justify-center rounded-[2px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] ${
              isSolidSurface
                ? 'border-[#D6D9D3] bg-[#ECEEE9] text-[#161819] hover:border-[#849C84] dark:border-[#2C3135] dark:bg-[#1B1E20] dark:text-[#F5F6F3] dark:hover:border-[#C99D28]'
                : 'border-[#F5F6F3]/30 bg-[#181A1B]/55 text-[#F5F6F3] backdrop-blur-xs hover:border-[#F5F6F3]/70'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#C99D28]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label={copy.a11y.languageGroupLabel}
            className={`inline-flex items-center rounded-[2px] border p-0.5 font-mono text-xs ${
              isSolidSurface
                ? 'border-[#D6D9D3] bg-[#ECEEE9] dark:border-[#2C3135] dark:bg-[#1B1E20]'
                : 'border-[#F5F6F3]/30 bg-[#181A1B]/55 backdrop-blur-xs'
            }`}
          >
            {(['vi', 'en'] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeLocale(code)}
                  className={`min-h-[30px] rounded-[1px] px-2.5 py-1 uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B82925] ${
                    active
                      ? isSolidSurface
                        ? 'bg-[#181A1B] font-semibold text-[#F5F6F3] dark:bg-[#F5F6F3] dark:text-[#161819]'
                        : 'bg-[#F5F6F3] font-semibold text-[#161819]'
                      : isSolidSurface
                        ? 'text-[#5A5F62] hover:text-[#161819] dark:text-[#9AA1A6] dark:hover:text-[#F5F6F3]'
                        : 'text-[#F5F6F3]/75 hover:text-[#F5F6F3]'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen ? copy.a11y.closeMenuLabel : copy.a11y.openMenuLabel
            }
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B82925] md:hidden ${
              isSolidSurface
                ? 'border-[#D6D9D3] text-[#161819] hover:bg-[#ECEEE9] dark:border-[#2C3135] dark:text-[#F5F6F3] dark:hover:bg-[#1B1E20]'
                : 'border-[#F5F6F3]/30 text-[#F5F6F3] hover:bg-[#161819]/40'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id="mobile-navigation"
            aria-label={copy.a11y.mobileNavLabel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D6D9D3] bg-[#F5F6F3] dark:border-[#2C3135] dark:bg-[#141617] md:hidden"
          >
            <div className="mx-auto flex max-w-[1400px] flex-col px-4 py-3 sm:px-6">
              {copy.navigation.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between border-b border-[#D6D9D3]/70 py-3 text-base font-medium text-[#161819] active:text-[#B82925] dark:border-[#2C3135] dark:text-[#F5F6F3]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#5A5F62] dark:text-[#9AA1A6]">
                    0{idx + 1}
                  </span>
                </a>
              ))}

              <div className="grid grid-cols-1 gap-2 pt-3 pb-2">
                {phones.map((item) => (
                  <div key={item.display} className="grid grid-cols-[1fr_auto] gap-2">
                    <a
                      href={item.telHref}
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[2px] bg-[#B82925] px-3 font-mono text-xs font-medium text-[#F5F6F3]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.display}</span>
                    </a>
                    <a
                      href={item.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-[2px] border border-[#D6D9D3] bg-[#ECEEE9] px-4 font-mono text-xs font-semibold text-[#161819] dark:border-[#2C3135] dark:bg-[#1B1E20] dark:text-[#F5F6F3]"
                    >
                      Zalo
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
      </header>
    </>
  );
}
