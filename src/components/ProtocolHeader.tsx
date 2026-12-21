import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  LANG_META,
  SUPPORTED_LANGS,
  SupportedLang,
} from '../i18n/detectLanguage';
import { CHECKOUT_URL, TranslationContent } from '../i18n/translations';
import { LanguageSelector } from './LanguageSelector';

interface ProtocolHeaderProps {
  lang: SupportedLang;
  isAuto: boolean;
  t: TranslationContent;
  onSelectLang: (lang: SupportedLang) => void;
  onResetAuto: () => void;
}

export function ProtocolHeader({
  lang,
  isAuto,
  t,
  onSelectLang,
  onResetAuto,
}: ProtocolHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#protocolo', label: t.nav.protocol },
    { href: '#conteudo', label: t.nav.inside },
    { href: '#garantia', label: t.nav.guarantee },
    { href: '#faq', label: t.nav.faq },
    { href: '#perguntas', label: t.nav.questions },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#080d09]/92 backdrop-blur-md border-b border-[#d4a359]/20">
      <div className="max-w-[1160px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single wordmark */}
        <a
          href="#inicio"
          className="font-display text-[17px] md:text-[19px] font-semibold tracking-[0.02em] text-[#ece6dc] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfb76c] rounded-sm"
        >
          {t.brandName}
          <svg
            className="inline-block align-[-3px] ml-2"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            role="img"
            aria-label={t.verifiedLabel}
          >
            <circle cx="12" cy="12" r="11" fill="#1877F2" />
            <path
              d="M10.6 15.6 7.4 12.4l1.4-1.4 1.8 1.8 4.6-4.6 1.4 1.4z"
              fill="#fff"
            />
          </svg>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#c3bdb1]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#dfb76c] hover:text-[#fce0ad] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfb76c] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + 1 primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <LanguageSelector
            lang={lang}
            isAuto={isAuto}
            autoLabel={t.nav.autoDeviceLabel}
            menuLabel={t.nav.languageMenuLabel}
            onSelectLang={onSelectLang}
            onResetAuto={onResetAuto}
          />

          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-semibold tracking-[0.02em] rounded-lg gold-button whitespace-nowrap shrink-0"
          >
            {t.nav.ctaShort}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden min-h-[40px] min-w-[40px] flex items-center justify-center text-[#ece6dc] rounded-lg border border-[#d4a359]/25 hover:border-[#dfb76c]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#d4a359]/20 bg-[#0b120d] px-5 py-4 space-y-4">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-[15px] font-medium text-[#ece6dc] border-b border-[#d4a359]/12 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2">
            <p className="text-xs text-[#989284] mb-2">{t.nav.languageMenuLabel}</p>
            <div className="grid grid-cols-5 gap-1.5">
              {SUPPORTED_LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    onSelectLang(code);
                    setMobileOpen(false);
                  }}
                  className={`min-h-[40px] rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                    code === lang
                      ? 'bg-[#c5a059] text-[#111712] border-[#c5a059]'
                      : 'bg-transparent text-[#c3bdb1] border-[#d4a359]/25 hover:border-[#dfb76c]'
                  }`}
                >
                  {LANG_META[code].code}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
