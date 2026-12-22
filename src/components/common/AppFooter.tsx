import React from 'react';
import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';

export const AppFooter: React.FC = () => {
  const { currentUser } = useAuth();
  const { t } = useLanguage();

  return (
    <footer className="mt-12 border-t-2 border-purple-200/80 bg-white/85 backdrop-blur cs-hc-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#7C3AED] text-white">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <div>
              <p className="cs-body font-extrabold text-[#0F172A]">{t('footer.rights')}</p>
              <p className="cs-sm text-slate-600 cs-hc-muted">{t('app.tagline')}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 cs-sm font-bold text-[#0F766E]">
            <Link to="/" className="hover:underline">
              {t('app.name')}
            </Link>
            {currentUser && (
              <>
                <Link
                  to={currentUser.role === 'elderly' ? '/elderly' : '/caregiver'}
                  className="hover:underline"
                >
                  {t('common.backHome')}
                </Link>
                <Link to="/notifications" className="hover:underline">
                  {t('common.notifications')}
                </Link>
                <Link to="/settings" className="hover:underline">
                  {t('common.settings')}
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 cs-sm text-slate-700 cs-hc-surface">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
          <span>{t('footer.disclaimer')}</span>
        </div>
      </div>
    </footer>
  );
};
