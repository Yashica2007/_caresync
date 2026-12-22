import React from 'react';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { TextSizeOption } from '@/types/caresync';
import { cn } from '@/lib/utils';

const SIZE_OPTIONS: { value: TextSizeOption; shortLabel: string; key: 'textSize.sm' | 'textSize.md' | 'textSize.lg' | 'textSize.xl' }[] = [
  { value: 'sm', shortLabel: 'A-', key: 'textSize.sm' },
  { value: 'md', shortLabel: 'A', key: 'textSize.md' },
  { value: 'lg', shortLabel: 'A+', key: 'textSize.lg' },
  { value: 'xl', shortLabel: 'XL', key: 'textSize.xl' },
];

export const TextSizeControls: React.FC<{ showFullLabels?: boolean }> = ({
  showFullLabels = false,
}) => {
  const { textSize, setTextSize } = useAccessibility();
  const { t } = useLanguage();

  return (
    <div
      className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-white p-1.5 shadow-sm"
      role="group"
      aria-label={t('common.textSize')}
    >
      {SIZE_OPTIONS.map((opt) => {
        const active = textSize === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setTextSize(opt.value)}
            aria-pressed={active}
            aria-label={t(opt.key)}
            title={t(opt.key)}
            className={cn(
              'min-h-[48px] min-w-[48px] rounded-xl px-3 font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F766E]/40 cursor-pointer',
              active
                ? 'bg-[#0F766E] text-white shadow-sm'
                : 'bg-slate-50 text-[#0F172A] hover:bg-[#CCFBF1]'
            )}
          >
            {showFullLabels ? t(opt.key) : opt.shortLabel}
          </button>
        );
      })}
    </div>
  );
};
