import { useState } from 'react';
import { Play } from 'lucide-react';
import { PROTOCOL_IMAGES, TranslationContent } from '../i18n/translations';

const YOUTUBE_VIDEO_ID = 'HDDsZjr7LF4';

const THUMBNAIL_CANDIDATES = [
  `https://i.ytimg.com/vi_webp/${YOUTUBE_VIDEO_ID}/maxresdefault.webp`,
  `https://i.ytimg.com/vi_webp/${YOUTUBE_VIDEO_ID}/hqdefault.webp`,
  PROTOCOL_IMAGES.dawn,
];

interface ProtocolVideoPlayerProps {
  labels: TranslationContent['videoPlayer'];
}

export function ProtocolVideoPlayer({ labels }: ProtocolVideoPlayerProps) {
  const [isActivated, setIsActivated] = useState(false);
  const [thumbIndex, setThumbIndex] = useState(0);

  const currentThumb =
    THUMBNAIL_CANDIDATES[thumbIndex] || THUMBNAIL_CANDIDATES[THUMBNAIL_CANDIDATES.length - 1];

  const embedUrl = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  const handleThumbError = () => {
    setThumbIndex((prev) =>
      prev < THUMBNAIL_CANDIDATES.length - 1 ? prev + 1 : prev
    );
  };

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="relative max-w-[820px] mx-auto w-full rounded-xl overflow-hidden border border-[#d4a359]/35 bg-[#0b120d] shadow-[0_24px_60px_rgba(0,0,0,0.55)] select-none"
      style={{ WebkitTouchCallout: 'none' }}
    >
      <div className="relative aspect-video w-full bg-[#080d09]">
        {!isActivated ? (
          <button
            type="button"
            onClick={() => setIsActivated(true)}
            aria-label={labels.playLabel}
            className="relative block w-full h-full cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#dfb76c]"
          >
            <img
              src={currentThumb}
              alt={labels.caption}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={handleThumbError}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* Measured dark scrim so gold play button and text stay crisp over any thumbnail */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#080d09]/85 via-[#080d09]/35 to-[#080d09]/25 transition-colors duration-200 group-hover:via-[#080d09]/25"
              aria-hidden="true"
            />

            {/* Centered gold play button + localized caption */}
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4">
              <span className="w-20 h-20 md:w-22 md:h-22 rounded-full border border-[#fce0ad]/70 gold-button flex items-center justify-center shadow-[0_0_45px_rgba(223,183,108,0.42)] transition-transform duration-200 group-hover:scale-105">
                <Play
                  className="w-8 h-8 md:w-9 md:h-9 text-[#141005] translate-x-0.5"
                  fill="currentColor"
                  aria-hidden="true"
                />
              </span>
              <span className="space-y-1 text-center">
                <span className="block font-display text-[15px] md:text-[17px] font-medium text-[#fce0ad] tracking-[0.02em] drop-shadow">
                  {labels.caption}
                </span>
                <span className="block text-xs text-[#ece6dc]/90 drop-shadow">
                  {labels.soundNote}
                </span>
              </span>
            </span>
          </button>
        ) : (
          <iframe
            src={embedUrl}
            title={labels.caption}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="w-full h-full border-0"
          />
        )}
      </div>
    </div>
  );
}
