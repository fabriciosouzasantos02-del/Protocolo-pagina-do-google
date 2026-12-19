import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check, RotateCcw } from 'lucide-react';
import {
  LANG_META,
  SUPPORTED_LANGS,
  SupportedLang,
} from '../i18n/detectLanguage';

interface LanguageSelectorProps {
  lang: SupportedLang;
  isAuto: boolean;
  autoLabel: string;
  menuLabel: string;
  onSelectLang: (lang: SupportedLang) => void;
  onResetAuto: () => void;
}

export function LanguageSelector({
  lang,
  isAuto,
  autoLabel,
  menuLabel,
  onSelectLang,
  onResetAuto,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={menuLabel}
        className="min-h-[40px] px-3 py-2 rounded-lg border border-[#d4a359]/30 bg-[#111a13]/90 hover:border-[#dfb76c]/60 text-[#ece6dc] text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfb76c]"
      >
        <Globe className="w-3.5 h-3.5 text-[#dfb76c]" aria-hidden="true" />
        <span className="tracking-wide">{LANG_META[lang].code}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#c3bdb1] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={menuLabel}
          className="absolute right-0 mt-2 w-52 rounded-lg border border-[#d4a359]/30 bg-[#0d140f] shadow-2xl py-1.5 z-50"
        >
          {SUPPORTED_LANGS.map((code) => {
            const active = code === lang;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onSelectLang(code);
                  setOpen(false);
                }}
                className={`w-full min-h-[40px] px-3.5 py-2 text-left text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#dfb76c]/12 text-[#fce0ad] font-medium'
                    : 'text-[#c3bdb1] hover:bg-white/5 hover:text-[#ece6dc]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-[11px] font-semibold tracking-wider text-[#dfb76c] w-5">
                    {LANG_META[code].code}
                  </span>
                  <span>{LANG_META[code].nativeName}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-[#dfb76c]" aria-hidden="true" />}
              </button>
            );
          })}

          <div className="my-1.5 border-t border-[#d4a359]/18" />

          <button
            type="button"
            onClick={() => {
              onResetAuto();
              setOpen(false);
            }}
            className={`w-full min-h-[40px] px-3.5 py-2 text-left text-xs flex items-center gap-2 transition-colors cursor-pointer ${
              isAuto
                ? 'text-[#dfb76c] font-medium'
                : 'text-[#989284] hover:text-[#ece6dc] hover:bg-white/5'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{autoLabel}</span>
            {isAuto && <Check className="w-3 h-3 ml-auto shrink-0" aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}
