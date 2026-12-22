import React from 'react';
import {
  Bell,
  Contrast,
  HeartHandshake,
  LogOut,
  Moon,
  Settings,
  ShieldCheck,
  Siren,
  Sun,
  UserCircle2,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useAuth } from '@/contexts/AuthContext';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { LANGUAGE_OPTIONS } from '@/i18n/translations';
import { LanguageSelector } from './LanguageSelector';
import { VoiceWaveform } from './MotionPrimitives';
import { TextSizeControls } from './TextSizeControls';

export const AppHeader: React.FC = () => {
  const { currentUser, logout, loginAsDemo } = useAuth();
  const { state } = useCareSync();
  const { language, t } = useLanguage();
  const {
    highContrast,
    setHighContrast,
    darkMode,
    setDarkMode,
    isSpeaking,
    isPaused,
    ttsFallbackNotice,
    clearTtsFallbackNotice,
  } = useAccessibility();
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = currentUser
    ? state.notifications.filter(
        (n) => !n.read && n.targetRoles.includes(currentUser.role)
      ).length
    : 0;

  const homePath = currentUser
    ? currentUser.role === 'elderly'
      ? '/elderly'
      : '/caregiver'
    : '/';

  const langNative =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language)?.nativeName ?? language;

  const handleSwitchRole = () => {
    if (!currentUser) return;
    const nextRole = currentUser.role === 'elderly' ? 'caregiver' : 'elderly';
    loginAsDemo(nextRole);
    navigate(nextRole === 'elderly' ? '/elderly' : '/caregiver');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSosShortcut = () => {
    if (location.pathname !== '/elderly' && location.pathname !== '/') {
      navigate('/elderly?sos=1');
      return;
    }
    const el = document.getElementById('caresync-sos-trigger');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.click();
    }
  };

  return (
    <header className="cs-glass cs-hc-surface sticky top-0 z-40 border-b-2 border-purple-200/80 bg-white/85 shadow-sm">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#7C3AED] via-[#0F766E] via-[#0284C7] to-[#F43F5E]" />
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={homePath}
            className="flex items-center gap-3 rounded-2xl p-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7C3AED]/40"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#7C3AED] text-white shadow-md">
              <HeartHandshake className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-gradient-to-r from-[#0F766E] via-[#7C3AED] to-[#F43F5E] bg-clip-text text-2xl sm:text-3xl font-black tracking-tight text-transparent cs-hc-muted">
                  {t('app.name')}
                </span>
                <ShieldCheck className="h-6 w-6 text-[#16A34A]" aria-hidden="true" />
              </div>
              <p className="cs-sm font-bold text-slate-700 cs-hc-muted">
                {t('brand.safetyCare')}
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSelector compact />
            <TextSizeControls />
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-pressed={darkMode}
              aria-label={t('settings.darkMode')}
              title={t('settings.darkMode')}
              className={`inline-flex min-h-[52px] items-center gap-2 rounded-2xl border-2 px-3.5 py-2 cs-sm font-bold transition cursor-pointer ${
                darkMode
                  ? 'border-indigo-400 bg-indigo-950 text-amber-300'
                  : 'border-sky-200 bg-[#E0F2FE]/80 text-[#0369A1] hover:bg-[#BAE6FD]'
              }`}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => setHighContrast(!highContrast)}
              aria-pressed={highContrast}
              aria-label={t('settings.highContrast')}
              title={t('settings.highContrast')}
              className={`inline-flex min-h-[52px] items-center gap-2 rounded-2xl border-2 px-3.5 py-2 cs-sm font-bold transition cursor-pointer ${
                highContrast
                  ? 'border-black bg-black text-yellow-300'
                  : 'border-purple-200 bg-[#EDE9FE]/80 text-[#5B21B6] hover:bg-[#DDD6FE]'
              }`}
            >
              <Contrast className="h-5 w-5" />
              <span className="hidden xl:inline">{t('settings.highContrast')}</span>
            </button>
          </div>
        </div>

        {/* Live Speaking Language Indicator */}
        {isSpeaking && (
          <div className="mt-2.5 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#0F766E] px-4 py-1.5 cs-sm font-bold text-white shadow">
            <VoiceWaveform active paused={isPaused} />
            <span>{t('voice.readingLang', { lang: langNative })}</span>
          </div>
        )}

        {currentUser && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <UserCircle2 className="h-7 w-7 text-[#7C3AED]" />
              <span className="cs-body font-bold text-[#0F172A]">{currentUser.name}</span>
              <span className="rounded-full bg-gradient-to-r from-[#CCFBF1] to-[#EDE9FE] px-3.5 py-0.5 cs-sm font-bold text-[#0F766E] border border-[#0F766E]/20">
                {currentUser.role === 'elderly' ? t('auth.roleElderly') : t('auth.roleCaregiver')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {currentUser.role === 'elderly' && (
                <button
                  type="button"
                  onClick={handleSosShortcut}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-gradient-to-r from-[#DC2626] to-[#F43F5E] px-4 py-2 cs-sm font-black text-white shadow-md transition hover:brightness-110 active:scale-95 cursor-pointer"
                >
                  <Siren className="h-5 w-5" />
                  <span>{t('sos.shortcut')}</span>
                </button>
              )}

              <Link
                to="/notifications"
                className="relative inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-2 border-sky-200 bg-[#E0F2FE]/80 px-4 py-2 cs-sm font-bold text-[#0369A1] hover:bg-[#BAE6FD] cs-hc-surface"
              >
                <Bell className="h-6 w-6" />
                <span className="hidden sm:inline">{t('common.notifications')}</span>
                {unreadCount > 0 && (
                  <span className="inline-flex h-7 min-w-[28px] items-center justify-center rounded-full bg-[#DC2626] px-2 text-sm font-extrabold text-white">
                    {unreadCount}
                  </span>
                )}
              </Link>

              <Link
                to="/settings"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-2 border-teal-200 bg-[#CCFBF1]/80 px-4 py-2 cs-sm font-bold text-[#0F766E] hover:bg-[#99F6E4] cs-hc-surface"
              >
                <Settings className="h-6 w-6" />
                <span className="hidden sm:inline">{t('common.settings')}</span>
              </Link>

              <button
                type="button"
                onClick={handleSwitchRole}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-2 border-purple-300 bg-[#EDE9FE] px-4 py-2 cs-sm font-bold text-[#5B21B6] hover:bg-[#DDD6FE] cursor-pointer cs-hc-surface"
              >
                <span>{t('common.switchRole')}</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                aria-label={t('common.logout')}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-4 py-2 cs-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer cs-hc-surface"
              >
                <LogOut className="h-5 w-5" />
                <span className="hidden md:inline">{t('common.logout')}</span>
              </button>
            </div>
          </div>
        )}

        {ttsFallbackNotice && (
          <div
            role="status"
            className="mt-3 flex items-center justify-between gap-3 rounded-2xl border-2 border-amber-400 bg-amber-50 px-4 py-3 cs-sm font-bold text-amber-950"
          >
            <span>{ttsFallbackNotice}</span>
            <button
              type="button"
              onClick={clearTtsFallbackNotice}
              className="rounded-xl bg-amber-200 px-3 py-1 font-extrabold text-amber-950 hover:bg-amber-300 cursor-pointer"
            >
              {t('common.close')}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
