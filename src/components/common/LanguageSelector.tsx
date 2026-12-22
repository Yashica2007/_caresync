import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { LANGUAGE_OPTIONS } from '@/i18n/translations';
import { LanguageCode } from '@/types/caresync';

interface LanguageSelectorProps {
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false }) => {
  const { language, setLanguage, t } = useLanguage();
  const { showToast } = useToast();

  const handleChange = (nextLang: LanguageCode) => {
    setLanguage(nextLang);
    const label = LANGUAGE_OPTIONS.find((o) => o.code === nextLang)?.nativeName ?? nextLang;
    showToast(t('toast.languageChanged', { lang: label }), 'info');
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="caresync-language-select" className="sr-only">
        {t('common.language')}
      </label>
      <div className="relative flex items-center">
        <Globe
          className="pointer-events-none absolute left-3.5 h-6 w-6 text-[#7C3AED]"
          aria-hidden="true"
        />
        <select
          id="caresync-language-select"
          aria-label={t('common.language')}
          value={language}
          onChange={(e) => handleChange(e.target.value as LanguageCode)}
          className={`min-h-[54px] max-w-full cursor-pointer rounded-2xl border-2 border-purple-300 bg-white/95 pl-12 pr-4 font-bold text-[#0F172A] shadow-sm transition hover:border-[#7C3AED] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7C3AED]/30 ${
            compact ? 'cs-body' : 'cs-lg'
          }`}
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.nativeName} ({opt.englishName})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
