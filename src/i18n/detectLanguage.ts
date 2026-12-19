export type SupportedLang = 'pt' | 'en' | 'de' | 'es' | 'fr';

export const SUPPORTED_LANGS: SupportedLang[] = ['pt', 'en', 'de', 'es', 'fr'];

export const LANG_META: Record<
  SupportedLang,
  { code: string; nativeName: string; bcp47: string }
> = {
  pt: { code: 'PT', nativeName: 'Português', bcp47: 'pt-BR' },
  en: { code: 'EN', nativeName: 'English', bcp47: 'en-US' },
  de: { code: 'DE', nativeName: 'Deutsch', bcp47: 'de-DE' },
  es: { code: 'ES', nativeName: 'Español', bcp47: 'es-ES' },
  fr: { code: 'FR', nativeName: 'Français', bcp47: 'fr-FR' },
};

const MANUAL_STORAGE_KEY = 'lunar-protocol-lang-manual';

function normalizeToSupportedLang(raw: string | null | undefined): SupportedLang | null {
  if (!raw || typeof raw !== 'string') return null;
  const cleaned = raw.trim().toLowerCase().replace(/_/g, '-');
  const base = cleaned.split('-')[0];
  if (SUPPORTED_LANGS.includes(base as SupportedLang)) {
    return base as SupportedLang;
  }
  return null;
}

/**
 * Extracts locale hints embedded by in-app social media WebViews
 * (Instagram, Facebook, TikTok, Threads, WhatsApp, LinkedIn, etc.).
 */
function extractUserAgentLocale(ua: string): SupportedLang | null {
  if (!ua) return null;

  // Common WebView locale patterns:
  // e.g. "FBLC/pt_BR", "ByteLocale/es-ES", "; pt-BR;", "; de_DE)"
  const explicitPatterns = [
    /(?:fblc|bytelocale|app_language|lang|locale)[/=:]([a-z]{2}(?:[-_][a-z]{2})?)/i,
    /[;\s(]([a-z]{2}[-_][a-z]{2})[;\s)]/i,
  ];

  for (const pattern of explicitPatterns) {
    const match = ua.match(pattern);
    if (match && match[1]) {
      const normalized = normalizeToSupportedLang(match[1]);
      if (normalized) return normalized;
    }
  }
  return null;
}

/**
 * Detects the visitor's preferred language from URL, manual preference,
 * browser language lists, Intl API (OS locale), and WebView User-Agent.
 */
export function detectDeviceLanguage(): SupportedLang {
  if (typeof window === 'undefined') return 'en';

  // 1. Browser preference list (Chrome, Safari, Firefox, Edge, Samsung Internet, Brave)
  const nav = window.navigator as Navigator & {
    userLanguage?: string;
    browserLanguage?: string;
    systemLanguage?: string;
  };

  if (Array.isArray(nav.languages) && nav.languages.length > 0) {
    for (const candidate of nav.languages) {
      const matched = normalizeToSupportedLang(candidate);
      if (matched) return matched;
    }
  }

  // 2. Primary navigator language & legacy WebView properties
  const fallbacks = [
    nav.language,
    nav.userLanguage,
    nav.browserLanguage,
    nav.systemLanguage,
  ];
  for (const candidate of fallbacks) {
    const matched = normalizeToSupportedLang(candidate);
    if (matched) return matched;
  }

  // 3. Intl resolved OS locale (very reliable in Instagram / TikTok / Facebook / WhatsApp WebViews)
  try {
    const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale;
    const matched = normalizeToSupportedLang(intlLocale);
    if (matched) return matched;
  } catch {
    // Ignore Intl errors in restricted environments
  }

  // 4. User-Agent embedded locale token (fallback for older Android/iOS in-app browsers)
  const uaMatched = extractUserAgentLocale(nav.userAgent || '');
  if (uaMatched) return uaMatched;

  // 5. Fallback if visitor device is in a language outside the 5 supported languages
  return 'en';
}

export function getInitialLanguage(): { lang: SupportedLang; isAuto: boolean } {
  if (typeof window === 'undefined') return { lang: 'en', isAuto: true };

  // Priority 1: Explicit URL query param (?lang=pt|en|de|es|fr) for campaigns/links
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = normalizeToSupportedLang(params.get('lang'));
    if (paramLang) {
      return { lang: paramLang, isAuto: false };
    }
  } catch {
    // Ignore malformed search params
  }

  // Priority 2: Manual user choice saved from the selector
  try {
    const savedManual = normalizeToSupportedLang(localStorage.getItem(MANUAL_STORAGE_KEY));
    if (savedManual) {
      return { lang: savedManual, isAuto: false };
    }
  } catch {
    // Ignore blocked storage in private/in-app WebViews
  }

  // Priority 3: Automatic device / browser / in-app WebView detection
  return { lang: detectDeviceLanguage(), isAuto: true };
}

export function saveManualLanguage(lang: SupportedLang): void {
  try {
    localStorage.setItem(MANUAL_STORAGE_KEY, lang);
  } catch {
    // Ignore blocked storage
  }
}

export function clearManualLanguage(): void {
  try {
    localStorage.removeItem(MANUAL_STORAGE_KEY);
  } catch {
    // Ignore blocked storage
  }
}
