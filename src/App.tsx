import { useState, useEffect, useCallback } from 'react';
import {
  Moon,
  FlaskConical,
  Leaf,
  Microscope,
  CheckSquare,
  ShieldCheck,
  RefreshCw,
  Globe,
  Sunrise,
  Brain,
  Scale,
  Sparkles,
  Feather,
  ChevronDown,
  ArrowUpRight,
  ArrowDown,
} from 'lucide-react';
import {
  clearManualLanguage,
  detectDeviceLanguage,
  getInitialLanguage,
  LANG_META,
  saveManualLanguage,
  SUPPORTED_LANGS,
  SupportedLang,
} from './i18n/detectLanguage';
import { CHECKOUT_URL, PROTOCOL_IMAGES, TRANSLATIONS } from './i18n/translations';
import { ProtocolHeader } from './components/ProtocolHeader';
import { LunarWindowCard } from './components/LunarWindowCard';
import { ProtocolVideoPlayer } from './components/ProtocolVideoPlayer';
import { ResilientImage } from './components/ResilientImage';
import { GoldHeadingText, RichParagraphBlock } from './components/RichText';

const TRANS_ICONS = [Sunrise, Brain, Scale, Moon, Sparkles, Feather];
const INSIDE_ICONS = [
  Moon,
  FlaskConical,
  Leaf,
  Microscope,
  CheckSquare,
  ShieldCheck,
  RefreshCw,
  Globe,
];

export default function App() {
  const [{ lang, isAuto }, setLangState] = useState(() => getInitialLanguage());
  const [showStickyCta, setShowStickyCta] = useState(false);

  const t = TRANSLATIONS[lang];

  // Sync <html lang>, <title>, and meta description dynamically
  useEffect(() => {
    document.documentElement.lang = LANG_META[lang].bcp47;
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.metaTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.metaDescription);
  }, [lang, t.metaTitle, t.metaDescription]);

  // Listen to live OS / browser language changes when on automatic mode
  useEffect(() => {
    if (!isAuto) return;
    const handleLanguageChange = () => {
      const detected = detectDeviceLanguage();
      setLangState({ lang: detected, isAuto: true });
    };
    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, [isAuto]);

  // Sticky bottom CTA appears after scrolling past the hero
  useEffect(() => {
    const onScroll = () => setShowStickyCta(window.scrollY > 720);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectLang = useCallback((nextLang: SupportedLang) => {
    saveManualLanguage(nextLang);
    setLangState({ lang: nextLang, isAuto: false });
  }, []);

  const handleResetAuto = useCallback(() => {
    clearManualLanguage();
    setLangState({ lang: detectDeviceLanguage(), isAuto: true });
  }, []);

  return (
    <div className="min-h-screen relative text-[#ece6dc] bg-[#080d09] selection:bg-[#dfb76c]/25 selection:text-[#fce0ad]">
      {/* Fixed low-contrast archival lunar background with measured obsidian scrim */}
      <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
        <img
          src={PROTOCOL_IMAGES.backdrop}
          alt=""
          className="w-full h-full object-cover object-top opacity-20"
        />
      </div>
      <div
        className="fixed inset-0 -z-10 pointer-events-none bg-gradient-to-b from-[#080d09]/65 via-[#080d09]/92 to-[#080d09]"
        aria-hidden="true"
      />

      <ProtocolHeader
        lang={lang}
        isAuto={isAuto}
        t={t}
        onSelectLang={handleSelectLang}
        onResetAuto={handleResetAuto}
      />

      <main className="max-w-[1040px] mx-auto px-5 md:px-8 pb-24">
        {/* HERO */}
        <section
          id="inicio"
          className="pt-12 pb-16 md:pt-20 md:pb-24 text-center border-b border-[#d4a359]/18"
        >
          <div className="max-w-[820px] mx-auto space-y-6">
            <div className="flex justify-center">
              <Moon
                className="w-11 h-11 md:w-12 md:h-12 text-[#dfb76c]"
                strokeWidth={1.25}
                aria-hidden="true"
              />
            </div>

            <p className="text-[13px] md:text-[14px] tracking-[0.2em] uppercase text-[#c5a059] font-medium">
              {t.kicker}
            </p>

            <h1 className="font-display font-medium text-[clamp(2rem,4.8vw,3.5rem)] leading-[1.15] tracking-[-0.01em] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.h1} />
            </h1>

            <p className="font-editorial text-[clamp(1.2rem,2.2vw,1.5rem)] leading-[1.5] text-[#c3bdb1] max-w-[680px] mx-auto">
              {t.subtitle}
            </p>

            {/* Video Player Slot (below hero subtitle, manual play with audio, download disabled) */}
            <div className="pt-4">
              <ProtocolVideoPlayer labels={t.videoPlayer} />
            </div>

            <div className="pt-4 flex flex-col items-center gap-3.5">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-xl text-[15.5px] md:text-[16px] font-semibold tracking-[0.01em] gold-button max-w-full"
              >
                <span>{t.cta}</span>
                <ArrowUpRight className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#protocolo"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('protocolo')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl text-[14.5px] font-medium text-[#fce0ad] border border-[#d4a359]/40 bg-[#111a13]/70 hover:bg-[#dfb76c]/12 hover:border-[#dfb76c]/75 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfb76c]"
              >
                <span>{t.learnMore}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 01: THE UNCOMFORTABLE TRUTH */}
        <section id="protocolo" className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[780px] mx-auto text-center space-y-3 mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.shockLabel}
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.5rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.shockH} />
            </h2>
            <p className="font-editorial italic text-[19px] md:text-[21px] text-[#c3bdb1]">
              {t.shockSub}
            </p>
          </div>

          <RichParagraphBlock paragraphs={t.shockBody} className="max-w-[700px] mx-auto" />

          <figure className="my-10 md:my-12 max-w-[820px] mx-auto">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#d4a359]/28 bg-[#0d140f]">
              <ResilientImage
                src={PROTOCOL_IMAGES.microscope}
                alt={t.alt1}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="font-editorial italic text-[16px] text-[#989284] text-center mt-3.5 max-w-[640px] mx-auto">
              {t.cap1}
            </figcaption>
          </figure>

          <RichParagraphBlock paragraphs={t.shockBody2} className="max-w-[700px] mx-auto" />
        </section>

        {/* SECTION 02: ORGANS / MIGRATION */}
        <section className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[780px] mx-auto text-center space-y-3 mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.organsLabel}
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.5rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.organsH} />
            </h2>
            <p className="font-editorial italic text-[19px] md:text-[21px] text-[#c3bdb1]">
              {t.organsSub}
            </p>
          </div>

          <figure className="mb-10 md:mb-12 max-w-[820px] mx-auto">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#d4a359]/28 bg-[#0d140f]">
              <ResilientImage
                src={PROTOCOL_IMAGES.intestine}
                alt={t.alt2}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="font-editorial italic text-[16px] text-[#989284] text-center mt-3.5">
              {t.cap2}
            </figcaption>
          </figure>

          <RichParagraphBlock paragraphs={t.organsBody} className="max-w-[700px] mx-auto" />
        </section>

        {/* SECTION 03: MIND & ENERGY */}
        <section className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[780px] mx-auto text-center space-y-3 mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.entityLabel}
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.5rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.entityH} />
            </h2>
            <p className="font-editorial italic text-[19px] md:text-[21px] text-[#c3bdb1]">
              {t.entitySub}
            </p>
          </div>

          <figure className="mb-10 md:mb-12 max-w-[820px] mx-auto">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#d4a359]/28 bg-[#0d140f]">
              <ResilientImage
                src={PROTOCOL_IMAGES.mind}
                alt={t.alt3}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="font-editorial italic text-[16px] text-[#989284] text-center mt-3.5">
              {t.cap3}
            </figcaption>
          </figure>

          <RichParagraphBlock paragraphs={t.entityBody} className="max-w-[700px] mx-auto" />

          <div className="text-center mt-10">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl text-[15px] font-semibold gold-button"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* SECTION 04: TRANSFORMATION */}
        <section className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[780px] mx-auto text-center space-y-3 mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.transLabel}
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.45rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.transH} />
            </h2>
          </div>

          <div className="aspect-[16/9] w-full max-w-[920px] mx-auto overflow-hidden rounded-lg border border-[#d4a359]/28 bg-[#0d140f] mb-10">
            <ResilientImage
              src={PROTOCOL_IMAGES.dawn}
              alt={t.altDawn}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.transCards.map((card, idx) => {
              const Icon = TRANS_ICONS[idx % TRANS_ICONS.length];
              return (
                <article
                  key={card.title}
                  className="rounded-lg border border-[#d4a359]/20 bg-[#111a13]/85 p-6 space-y-3"
                >
                  <Icon
                    className="w-5 h-5 text-[#dfb76c]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[18px] font-medium text-[#fce0ad] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#c3bdb1]">{card.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 05: WHAT AWAITS INSIDE */}
        <section id="conteudo" className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[780px] mx-auto text-center space-y-3 mb-12">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.insideLabel}
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.5rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.insideH} />
            </h2>
            <p className="font-editorial italic text-[19px] md:text-[21px] text-[#c3bdb1]">
              {t.insideSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.cards.map((card, idx) => {
              const Icon = INSIDE_ICONS[idx % INSIDE_ICONS.length];
              return (
                <article
                  key={card.title}
                  className="rounded-lg border border-[#d4a359]/20 bg-[#0d140f]/90 p-6 md:p-7 flex gap-5 items-start"
                >
                  <div className="w-10 h-10 rounded-full border border-[#d4a359]/30 bg-[#dfb76c]/8 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon
                      className="w-4.5 h-4.5 text-[#dfb76c]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-2 min-w-0">
                    <h3 className="font-display text-[18px] font-medium text-[#ece6dc] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-[#c3bdb1]">{card.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 06: NOT A PDF — A PLATFORM + LIVE LUNAR CALENDAR */}
        <section className="py-16 md:py-24 border-b border-[#d4a359]/16 space-y-10">
          <div className="max-w-[780px] mx-auto text-center space-y-3">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.platformLabel}
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.5rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.platformH} />
            </h2>
            <p className="font-editorial italic text-[19px] md:text-[21px] text-[#c3bdb1]">
              {t.platformSub}
            </p>
          </div>

          <RichParagraphBlock paragraphs={t.platformBody} className="max-w-[720px] mx-auto" />

          <div className="max-w-[760px] mx-auto pt-2">
            <LunarWindowCard labels={t.lunarWidget} />
          </div>
        </section>

        {/* SECTION 07: HOW TO RECEIVE ACCESS */}
        <section className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[780px] mx-auto text-center space-y-3 mb-12">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.accessLabel}
            </p>
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.5rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              <GoldHeadingText data={t.accessH} />
            </h2>
            <p className="font-editorial italic text-[19px] md:text-[21px] text-[#c3bdb1]">
              {t.accessSub}
            </p>
          </div>

          <ol className="max-w-[680px] mx-auto divide-y divide-[#d4a359]/16">
            {t.steps.map((step, idx) => (
              <li key={step.title} className="py-6 first:pt-0 last:pb-0 flex gap-5 items-start">
                <span className="w-10 h-10 rounded-full border border-[#dfb76c]/50 text-[#dfb76c] font-display text-sm font-semibold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  0{idx + 1}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-[18px] font-medium text-[#ece6dc]">
                    {step.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-[#c3bdb1]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="text-center mt-12">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-xl text-[15.5px] font-semibold gold-button"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* SECTION 08: 15-DAY GUARANTEE */}
        <section id="garantia" className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[700px] mx-auto rounded-lg border border-[#d4a359]/28 bg-[#0d140f]/95 px-7 py-12 md:px-12 md:py-14 text-center space-y-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#c5a059] tabular-nums">
              {t.guaranteeLabel}
            </p>
            <div className="w-40 h-40 md:w-44 md:h-44 mx-auto rounded-full overflow-hidden border border-[#d4a359]/35 shadow-[0_0_40px_rgba(212,163,89,0.22)]">
              <ResilientImage
                src={PROTOCOL_IMAGES.guaranteeSeal}
                alt={t.guarAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] font-medium text-[#fce0ad]">
              {t.guarH}
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[1.7] text-[#c3bdb1] max-w-[54ch] mx-auto">
              {t.guarP}
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 md:py-24 border-b border-[#d4a359]/16">
          <div className="max-w-[780px] mx-auto text-center space-y-3 mb-10">
            <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.5rem)] font-medium leading-[1.2] text-[#ece6dc]">
              <GoldHeadingText data={t.faqH} />
            </h2>
            <p className="font-editorial italic text-[19px] md:text-[21px] text-[#c3bdb1]">
              {t.faqSub}
            </p>
          </div>

          <div className="max-w-[740px] mx-auto space-y-3">
            {t.faq.map((item) => (
              <details
                key={item.q}
                className="group rounded-lg border border-[#d4a359]/20 bg-[#0d140f]/90 open:border-[#dfb76c]/45 transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4.5 cursor-pointer text-[16px] md:text-[17px] font-medium text-[#fce0ad] select-none">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#c5a059] shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-5 text-[15px] md:text-[15.5px] leading-[1.7] text-[#c3bdb1] border-t border-[#d4a359]/12 pt-3.5">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* THREE HONEST QUESTIONS (micro-yes before final block) */}
        <section id="perguntas" className="pt-16 md:pt-24 scroll-mt-20">
          <div className="max-w-[700px] mx-auto text-center space-y-6">
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.3rem)] font-medium leading-[1.2] text-[#ece6dc] text-balance">
              {t.yesH}
            </h2>
            <ul className="space-y-4 text-left">
              {[t.yes1, t.yes2, t.yes3].map((q) => (
                <li
                  key={q}
                  className="rounded-lg border border-[#d4a359]/20 bg-[#0d140f]/90 px-6 py-5 font-editorial italic text-[18px] md:text-[19px] leading-[1.55] text-[#c3bdb1]"
                >
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="pt-16 md:pt-24">
          <div className="rounded-lg border border-[#d4a359]/30 bg-[#0d140f]/95 px-6 py-14 md:px-12 md:py-18 text-center space-y-6">
            <div className="flex justify-center">
              <Moon
                className="w-10 h-10 text-[#dfb76c]"
                strokeWidth={1.25}
                aria-hidden="true"
              />
            </div>

            <h2 className="font-display text-[clamp(1.7rem,3.8vw,2.6rem)] font-medium leading-[1.2] text-[#ece6dc] max-w-[700px] mx-auto text-balance">
              <GoldHeadingText data={t.finalH} />
            </h2>

            <p className="font-editorial italic text-[20px] md:text-[22px] text-[#c3bdb1] max-w-[580px] mx-auto">
              {t.finalSub}
            </p>

            <p className="text-[14.5px] leading-[1.65] text-[#989284] max-w-[520px] mx-auto">
              {t.moonNote}
            </p>

            <div className="pt-3">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-xl text-[15.5px] md:text-[16px] font-semibold gold-button"
              >
                <span>{t.cta}</span>
                <ArrowUpRight className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#d4a359]/18 bg-[#070b08] pb-28">
        <div className="max-w-[920px] mx-auto px-5 md:px-8 pt-10 space-y-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
            {SUPPORTED_LANGS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleSelectLang(code)}
                className={`py-1 transition-colors cursor-pointer ${
                  code === lang
                    ? 'text-[#fce0ad] font-semibold border-b border-[#dfb76c]'
                    : 'text-[#989284] hover:text-[#ece6dc]'
                }`}
              >
                {LANG_META[code].nativeName}
              </button>
            ))}
          </div>

          <p className="text-[13px] leading-[1.7] text-[#989284] max-w-[720px] mx-auto">
            {t.footer}
          </p>
        </div>
      </footer>

      {/* Compact Sticky Scroll CTA (strictly <= 72px height for mobile cap) */}
      <div
        className={`fixed left-0 right-0 bottom-0 z-30 px-4 py-2.5 bg-[#080d09]/95 backdrop-blur-md border-t border-[#d4a359]/25 transition-transform duration-300 ${
          showStickyCta ? 'translate-y-0' : 'translate-y-full'
        }`}
        aria-hidden={!showStickyCta}
      >
        <a
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={showStickyCta ? 0 : -1}
          className="flex items-center justify-center gap-2 max-w-[520px] mx-auto min-h-[44px] px-5 py-2.5 rounded-xl text-[14.5px] font-semibold gold-button whitespace-nowrap truncate"
        >
          <span className="truncate">{t.cta}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
