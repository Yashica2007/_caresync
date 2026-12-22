import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, Square } from 'lucide-react';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { LANGUAGE_OPTIONS } from '@/i18n/translations';
import { VoiceWaveform } from './MotionPrimitives';

const SPEED_OPTIONS = [0.8, 0.95, 1.15];

export const VoiceControlBar: React.FC = () => {
  const {
    isSpeaking,
    isPaused,
    currentText,
    matchingVoiceName,
    speechRate,
    setSpeechRate,
    pauseSpeaking,
    resumeSpeaking,
    stopSpeaking,
  } = useAccessibility();
  const { language, speechLang, t } = useLanguage();

  const langNative =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language)?.nativeName ?? language;

  return (
    <AnimatePresence>
      {isSpeaking && (
        <motion.aside
          aria-label="Voice Playback Controls"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 32 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 left-1/2 z-50 w-[94vw] max-w-2xl -translate-x-1/2 rounded-3xl border-2 border-[#7C3AED] bg-gradient-to-r from-[#4C1D95] via-[#0F766E] to-[#0369A1] p-4 text-white shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
                <VoiceWaveform active paused={isPaused} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="cs-sm font-extrabold">
                    {isPaused ? t('voice.paused') : t('voice.readingLang', { lang: `${langNative} (${speechLang})` })}
                  </p>
                </div>
                {currentText && (
                  <p className="truncate text-sm text-teal-100">{currentText}</p>
                )}
                {matchingVoiceName && (
                  <p className="truncate text-xs text-purple-100">{matchingVoiceName}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={isPaused ? resumeSpeaking : pauseSpeaking}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl bg-white px-4 py-2 font-bold text-[#0F172A] shadow hover:bg-teal-50 cursor-pointer"
              >
                {isPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
                <span>{isPaused ? t('voice.resume') : t('voice.pause')}</span>
              </button>

              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl bg-[#DC2626] px-4 py-2 font-bold text-white shadow hover:bg-[#B91C1C] cursor-pointer"
              >
                <Square className="h-5 w-5" />
                <span>{t('voice.stop')}</span>
              </button>

              <div className="flex items-center gap-1 rounded-xl bg-white/15 p-1">
                {SPEED_OPTIONS.map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setSpeechRate(spd)}
                    className={`min-h-[40px] rounded-lg px-2.5 text-sm font-bold cursor-pointer ${
                      Math.abs(speechRate - spd) < 0.05
                        ? 'bg-white text-[#0F172A]'
                        : 'text-white hover:bg-white/20'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
