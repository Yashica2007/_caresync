import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { SpeakButton } from './SpeakButton';

interface SubPageHeaderProps {
  title: string;
  subtitle?: string;
  speakId?: string;
}

export const SubPageHeader: React.FC<SubPageHeaderProps> = ({ title, subtitle, speakId }) => {
  const { currentUser } = useAuth();
  const { t } = useLanguage();
  const backTarget = currentUser?.role === 'caregiver' ? '/caregiver' : '/elderly';

  return (
    <div className="mb-6 space-y-4">
      <Link
        to={backTarget}
        className="inline-flex min-h-[60px] items-center gap-3 rounded-2xl border-2 border-[#0F766E] bg-white px-6 py-3 cs-lg font-extrabold text-[#0F766E] shadow-sm transition hover:bg-[#CCFBF1]"
      >
        <ArrowLeft className="h-7 w-7" />
        <span>{t('common.backHome')}</span>
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-1">
          <h1 className="cs-heading font-extrabold text-[#0F172A]">{title}</h1>
          {subtitle && <p className="cs-body text-slate-700">{subtitle}</p>}
        </div>
        {speakId && (
          <SpeakButton
            id={speakId}
            text={subtitle ? `${title}. ${subtitle}` : title}
          />
        )}
      </div>
    </div>
  );
};
