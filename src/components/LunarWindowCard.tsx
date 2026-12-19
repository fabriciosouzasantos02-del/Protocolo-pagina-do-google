import { Moon } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';

interface LunarWindowCardProps {
  labels: TranslationContent['lunarWidget'];
}

export function LunarWindowCard({ labels }: LunarWindowCardProps) {
  return (
    <div className="border border-[#d4a359]/28 rounded-lg bg-[#0d140f]/95 p-7 md:p-9 text-center space-y-4">
      <div className="w-11 h-11 rounded-full border border-[#d4a359]/30 bg-[#dfb76c]/8 flex items-center justify-center mx-auto">
        <Moon className="w-5 h-5 text-[#dfb76c]" strokeWidth={1.5} aria-hidden="true" />
      </div>

      <h3 className="font-display text-[clamp(1.35rem,2.6vw,1.75rem)] font-medium text-[#fce0ad] leading-snug text-balance">
        {labels.title}
      </h3>

      <p className="text-[15.5px] md:text-[16.5px] leading-[1.72] text-[#c3bdb1] max-w-[60ch] mx-auto">
        {labels.description}
      </p>
    </div>
  );
}
