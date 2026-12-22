import React, { useState } from 'react';
import { Contrast, LogOut, MapPin, Moon, RotateCcw, Save, Volume2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { AnimatedPage, FloatingBackdrop } from '@/components/common/MotionPrimitives';
import { SubPageHeader } from '@/components/common/SubPageHeader';
import { TextSizeControls } from '@/components/common/TextSizeControls';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useAuth } from '@/contexts/AuthContext';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';

const SPEED_CHOICES = [0.75, 0.95, 1.15, 1.3];

export const SettingsPage: React.FC = () => {
  const { currentUser, updateCurrentUserProfile, logout } = useAuth();
  const {
    state,
    updateNotificationPrefs,
    updateElderlyProfile,
    updateLocation,
    resetDemoData,
  } = useCareSync();
  const {
    highContrast,
    setHighContrast,
    darkMode,
    setDarkMode,
    ttsEnabled,
    setTtsEnabled,
    speechRate,
    setSpeechRate,
    hasMatchingVoice,
    matchingVoiceName,
    speak,
  } = useAccessibility();
  const { speechLang, t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(currentUser?.name || state.elderlyUser.name);
  const [phone, setPhone] = useState(currentUser?.phone || state.elderlyUser.phone);
  const [ecName, setEcName] = useState(state.elderlyUser.emergencyContactName || '');
  const [ecPhone, setEcPhone] = useState(state.elderlyUser.emergencyContactPhone || '');
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile({ name, phone });
    if (currentUser?.role === 'elderly') {
      updateElderlyProfile({
        name,
        phone,
        emergencyContactName: ecName,
        emergencyContactPhone: ecPhone,
      });
    } else {
      updateElderlyProfile({
        emergencyContactName: ecName,
        emergencyContactPhone: ecPhone,
      });
    }
    setSavedMsg(true);
    showToast(t('settings.savedToast'), 'success');
    setTimeout(() => setSavedMsg(false), 2500);
  };

  const handleTestLocation = () => {
    if (!navigator.geolocation) {
      updateLocation({ status: 'unavailable' });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        updateLocation({
          latitude: Number(pos.coords.latitude.toFixed(5)),
          longitude: Number(pos.coords.longitude.toFixed(5)),
          status: 'available',
        });
      },
      () => {
        updateLocation({ status: state.location.manualAddress ? 'manual' : 'unavailable' });
      }
    );
  };

  const handleReset = () => {
    resetDemoData();
    setSavedMsg(true);
    showToast(t('settings.resetDemo'), 'info');
    setTimeout(() => setSavedMsg(false), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-6">
          <SubPageHeader
            title={t('settings.title')}
            subtitle={t('settings.subtitle')}
            speakId="settings-header"
          />

          {/* Language, Text Size, High Contrast & Voice */}
          <Card className="border-purple-200">
            <CardHeader>
              <CardTitle>{t('settings.accessibility')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <p className="cs-body font-bold">{t('common.language')}</p>
                <LanguageSelector />
              </div>

              <div className="space-y-2">
                <p className="cs-body font-bold">{t('common.textSize')}</p>
                <TextSizeControls showFullLabels />
              </div>

              <div className="cs-hc-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-sky-200 bg-[#E0F2FE]/50 p-4">
                <div className="flex items-start gap-3">
                  <Moon className="h-7 w-7 text-[#0369A1] mt-0.5" />
                  <div>
                    <p className="cs-body font-bold">{t('settings.darkMode')}</p>
                    <p className="cs-sm text-slate-700 cs-hc-muted">
                      {t('settings.darkModeDesc')}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                  aria-label={t('settings.darkMode')}
                />
              </div>

              <div className="cs-hc-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-purple-200 bg-[#EDE9FE]/40 p-4">
                <div className="flex items-start gap-3">
                  <Contrast className="h-7 w-7 text-[#5B21B6] mt-0.5" />
                  <div>
                    <p className="cs-body font-bold">{t('settings.highContrast')}</p>
                    <p className="cs-sm text-slate-700 cs-hc-muted">
                      {t('settings.highContrastDesc')}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={highContrast}
                  onCheckedChange={setHighContrast}
                  aria-label={t('settings.highContrast')}
                />
              </div>

              <div className="cs-hc-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-3">
                  <Volume2 className="h-7 w-7 text-[#0F766E]" />
                  <span className="cs-body font-bold">{t('settings.ttsToggle')}</span>
                </div>
                <Switch
                  checked={ttsEnabled}
                  onCheckedChange={setTtsEnabled}
                  aria-label={t('settings.ttsToggle')}
                />
              </div>

              {ttsEnabled && (
                <div className="space-y-4 rounded-2xl border-2 border-teal-200 bg-[#F0FDFA] p-4 cs-hc-surface">
                  <div className="space-y-2">
                    <p className="cs-body font-bold">{t('voice.speed')}</p>
                    <div className="flex flex-wrap gap-2">
                      {SPEED_CHOICES.map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setSpeechRate(spd)}
                          className={`min-h-[48px] rounded-xl border-2 px-4 py-2 cs-body font-bold cursor-pointer ${
                            Math.abs(speechRate - spd) < 0.05
                              ? 'border-[#0F766E] bg-[#0F766E] text-white'
                              : 'border-slate-300 bg-white text-[#0F172A]'
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="cs-sm font-semibold text-slate-700">
                    {hasMatchingVoice
                      ? t('voice.voiceAvailable', { voice: matchingVoiceName || speechLang })
                      : t('voice.voiceMissing', { lang: speechLang })}
                  </p>

                  <Button
                    variant="tealSoft"
                    onClick={() => speak(t('home.bottomReminder'), 'settings-test-voice')}
                  >
                    <Volume2 className="h-6 w-6" />
                    <span>{t('settings.testVoice')}</span>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Notification Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>{t('settings.notifPrefs')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="cs-hc-surface flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <span className="cs-body font-semibold">{t('settings.prefMedReminders')}</span>
                <Switch
                  checked={state.notificationPrefs.medicineReminders}
                  onCheckedChange={(v) => updateNotificationPrefs({ medicineReminders: v })}
                />
              </div>

              <div className="cs-hc-surface flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <span className="cs-body font-semibold">{t('settings.prefMissedAlerts')}</span>
                <Switch
                  checked={state.notificationPrefs.missedMedicineAlerts}
                  onCheckedChange={(v) => updateNotificationPrefs({ missedMedicineAlerts: v })}
                />
              </div>

              <div className="cs-hc-surface flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <span className="cs-body font-semibold">{t('settings.prefSosSound')}</span>
                <Switch
                  checked={state.notificationPrefs.sosSoundAlerts}
                  onCheckedChange={(v) => updateNotificationPrefs({ sosSoundAlerts: v })}
                />
              </div>

              <div className="cs-hc-surface flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <span className="cs-body font-semibold">{t('settings.prefHealthReminders')}</span>
                <Switch
                  checked={state.notificationPrefs.healthCheckReminders}
                  onCheckedChange={(v) => updateNotificationPrefs({ healthCheckReminders: v })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Profile & Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle>{t('settings.profile')}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="set-name" className="mb-1.5 block cs-body font-bold">
                    {t('auth.fullName')}
                  </label>
                  <Input id="set-name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div>
                  <label htmlFor="set-phone" className="mb-1.5 block cs-body font-bold">
                    {t('auth.phone')}
                  </label>
                  <Input id="set-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>

                <div>
                  <label htmlFor="set-ec-name" className="mb-1.5 block cs-body font-bold">
                    {t('settings.emergencyContactName')}
                  </label>
                  <Input
                    id="set-ec-name"
                    value={ecName}
                    onChange={(e) => setEcName(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="set-ec-phone" className="mb-1.5 block cs-body font-bold">
                    {t('settings.emergencyContactPhone')}
                  </label>
                  <Input
                    id="set-ec-phone"
                    value={ecPhone}
                    onChange={(e) => setEcPhone(e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-2">
                  <Button type="submit" size="lg">
                    <Save className="h-6 w-6" />
                    <span>{t('common.save')}</span>
                  </Button>
                  {savedMsg && (
                    <span className="cs-body font-bold text-[#16A34A]">
                      {t('settings.savedToast')}
                    </span>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Location, Reset & Logout */}
          <Card>
            <CardHeader>
              <CardTitle>{t('settings.locationPerm')}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Button variant="secondary" onClick={handleTestLocation}>
                <MapPin className="h-6 w-6 text-[#0F766E]" />
                <span>{t('loc.requestBrowser')}</span>
              </Button>

              <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="h-6 w-6" />
                <span>{t('settings.resetDemo')}</span>
              </Button>

              <Button variant="destructive" onClick={handleLogout}>
                <LogOut className="h-6 w-6" />
                <span>{t('common.logout')}</span>
              </Button>
            </CardContent>
          </Card>
        </main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
