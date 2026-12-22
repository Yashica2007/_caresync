import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, MapPin, ShieldAlert, Siren, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { SpeakButton } from '@/components/common/SpeakButton';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { formatDateTime } from '@/lib/utils';
import { EmergencyAlert, LocationInfo } from '@/types/caresync';

function requestBrowserCoordinates(): Promise<LocationInfo> {
  const now = new Date().toISOString();
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve({
        latitude: null,
        longitude: null,
        status: 'unavailable',
        sharingEnabled: true,
        updatedAt: now,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          latitude: Number(pos.coords.latitude.toFixed(5)),
          longitude: Number(pos.coords.longitude.toFixed(5)),
          accuracy: Math.round(pos.coords.accuracy),
          status: 'available',
          sharingEnabled: true,
          updatedAt: new Date().toISOString(),
        });
      },
      () => {
        resolve({
          latitude: null,
          longitude: null,
          status: 'unavailable',
          sharingEnabled: true,
          updatedAt: new Date().toISOString(),
        });
      },
      { enableHighAccuracy: false, timeout: 4000, maximumAge: 60000 }
    );
  });
}

export const SosSection: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { currentUser } = useAuth();
  const { state, triggerSosAlert } = useCareSync();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [activatingRipple, setActivatingRipple] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentAlert, setSentAlert] = useState<EmergencyAlert | null>(null);

  useEffect(() => {
    if (searchParams.get('sos') === '1') {
      setConfirmOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete('sos');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleTapSos = () => {
    setActivatingRipple(true);
    window.setTimeout(() => {
      setActivatingRipple(false);
      setConfirmOpen(true);
    }, 240);
  };

  const handleConfirmSos = async () => {
    setSending(true);
    const loc = await requestBrowserCoordinates();
    const alert = triggerSosAlert(
      currentUser?.name || state.elderlyUser.name,
      currentUser?.phone || state.elderlyUser.phone,
      loc
    );
    setSending(false);
    setConfirmOpen(false);
    setSentAlert(alert);
    showToast(
      t('sos.localAlertNote'),
      'danger',
      loc.status === 'available' ? t('sos.locationGranted') : t('sos.locationDenied')
    );
  };

  return (
    <section
      aria-label="Emergency SOS"
      className="cs-glass cs-hc-surface relative overflow-hidden rounded-[2.25rem] border-2 border-rose-300/90 bg-gradient-to-br from-rose-100/95 via-red-50/90 to-orange-100/90 p-5 sm:p-8 shadow-xl"
    >
      {/* Distinctive Emergency Radial Glow */}
      <div
        aria-hidden="true"
        className="cs-hc-bg-hide pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#DC2626]/25 via-[#F43F5E]/25 to-[#FB923C]/20 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-rose-300 bg-white/90 px-4 py-1.5 cs-sm font-extrabold text-[#DC2626] shadow-sm">
          <ShieldAlert className="h-5 w-5" />
          <span>{t('sos.mainTitle')}</span>
        </div>

        {/* HUGE PERFECTLY CIRCULAR SOS BUTTON */}
        <div className="relative flex items-center justify-center py-2">
          {/* Concentric pulsing outer halo rings */}
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="cs-hc-bg-hide pointer-events-none absolute h-64 w-64 sm:h-72 sm:w-72 rounded-full border-4 border-[#F43F5E]/50"
          />
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.38, 1], opacity: [0.35, 0, 0.35] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
            className="cs-hc-bg-hide pointer-events-none absolute h-64 w-64 sm:h-72 sm:w-72 rounded-full bg-gradient-to-r from-[#DC2626]/20 to-[#FB7185]/20"
          />

          {/* Activation burst ring when tapped */}
          <AnimatePresence>
            {activatingRipple && (
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.9, opacity: 0.9 }}
                animate={{ scale: 1.55, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute h-60 w-60 rounded-full border-4 border-[#DC2626]"
              />
            )}
          </AnimatePresence>

          <motion.button
            id="caresync-sos-trigger"
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleTapSos}
            aria-label={`${t('home.sosLabel')} — ${t('sos.tapForHelp')}`}
            className={`animate-sos-pulse animate-heartbeat relative flex flex-col items-center justify-center rounded-full border-4 border-white/80 bg-gradient-to-br from-[#DC2626] via-[#E11D48] to-[#FB7185] p-4 text-white shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-400 cursor-pointer ${
              compact
                ? 'h-56 w-56 sm:h-64 sm:w-64'
                : 'h-60 w-60 sm:h-72 sm:w-72'
            }`}
          >
            <Siren className="h-12 w-12 sm:h-14 sm:w-14 text-white drop-shadow" aria-hidden="true" />
            <span className="mt-1 text-5xl sm:text-6xl font-black tracking-widest drop-shadow-md leading-none">
              {t('home.sosLabel')}
            </span>
            <span className="mt-2 max-w-[180px] text-sm sm:text-base font-extrabold uppercase tracking-wide text-rose-50 leading-tight">
              {t('sos.tapForHelp')}
            </span>
          </motion.button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <p className="cs-body font-bold text-[#0F172A] cs-hc-muted">{t('home.sosSub')}</p>
          <SpeakButton
            id="sos-instruction-speak"
            text={`${t('sos.mainTitle')}. ${t('sos.tapForHelp')}. ${t('home.sosSub')}`}
          />
        </div>
      </div>

      <AnimatePresence>
        {sentAlert && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10 mt-6 cs-hc-surface rounded-3xl border-2 border-[#16A34A] bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 shadow-lg space-y-3 text-left"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-9 w-9 shrink-0 text-[#16A34A] mt-0.5" />
                <div className="space-y-1.5">
                  <h2 className="cs-subheading font-extrabold text-[#15803D]">
                    {t('sos.localAlertNote')}
                  </h2>
                  <p className="cs-body font-semibold text-[#0F172A]">
                    {sentAlert.location.status === 'available'
                      ? t('home.sosSentWithLoc')
                      : t('home.sosSentNoLoc')}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 cs-sm text-slate-700">
                    <span className="rounded-full bg-white px-3 py-1 border border-emerald-300 font-bold">
                      {formatDateTime(sentAlert.createdAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 border border-teal-300 font-bold">
                      <MapPin className="h-4 w-4 text-[#0F766E]" />
                      {sentAlert.location.status === 'available' &&
                      sentAlert.location.latitude !== null
                        ? `${t('sos.locationGranted')}: ${sentAlert.location.latitude}, ${sentAlert.location.longitude}`
                        : t('sos.locationDenied')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <SpeakButton
                  id="sos-sent-speak"
                  text={`${t('sos.localAlertNote')}. ${
                    sentAlert.location.status === 'available'
                      ? t('home.sosSentWithLoc')
                      : t('home.sosSentNoLoc')
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setSentAlert(null)}
                  aria-label={t('common.close')}
                  className="min-h-[48px] min-w-[48px] rounded-xl p-2 text-slate-600 hover:bg-emerald-100 cursor-pointer"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 cs-sm font-bold text-amber-950">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <p>{t('sos.remoteNotConfigured')}</p>
                <p className="mt-1">{t('home.sosSafetyNote')}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="border-4 border-[#DC2626] bg-gradient-to-b from-rose-50 via-white to-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-5 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#DC2626] to-[#FB7185] text-white shadow-xl"
            >
              <Siren className="h-12 w-12" />
            </motion.div>

            <DialogTitle className="text-[#DC2626]">{t('home.sosModalTitle')}</DialogTitle>
            <DialogDescription className="cs-lg font-medium text-[#0F172A]">
              {t('home.sosModalDesc')}
            </DialogDescription>

            <div className="flex justify-center">
              <SpeakButton
                id="sos-modal-speak"
                text={`${t('home.sosModalTitle')} ${t('home.sosModalDesc')}`}
              />
            </div>

            <div className="grid gap-4 pt-2">
              <Button
                variant="destructive"
                size="lg"
                disabled={sending}
                onClick={handleConfirmSos}
                className="min-h-[76px] w-full bg-gradient-to-r from-[#DC2626] to-[#F43F5E] text-2xl font-black shadow-lg hover:brightness-110"
              >
                {sending ? t('common.loading') : t('home.sosConfirm')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                disabled={sending}
                onClick={() => setConfirmOpen(false)}
                className="min-h-[68px] w-full text-xl font-extrabold"
              >
                {t('home.sosCancel')}
              </Button>
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>
    </section>
  );
};
