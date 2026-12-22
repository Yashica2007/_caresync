import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { VoiceWaveform } from './MotionPrimitives';

interface SpeakButtonProps {
  text: string;
  id: string;
  className?: string;
  label?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({ text, id, className, label }) => {
  const { ttsEnabled, speak, stopSpeaking, isSpeaking, isPaused, speakingId } = useAccessibility();
  const { t } = useLanguage();

  if (!ttsEnabled) return null;

  const active = isSpeaking && speakingId === id;

  return (
    <button
      type="button"
      onClick={() => (active ? stopSpeaking() : speak(text, id))}
      aria-label={active ? t('common.stopListening') : t('common.listen')}
      className={cn(
        'cs-hc-surface inline-flex min-h-[54px] items-center gap-2.5 rounded-2xl border-2 px-4 py-2 font-bold cs-sm transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7C3AED]/40',
        active
          ? 'border-[#7C3AED] bg-gradient-to-r from-[#7C3AED] to-[#0F766E] text-white shadow-md'
          : 'border-[#7C3AED]/35 bg-gradient-to-r from-[#EDE9FE] to-[#E0F2FE] text-[#4C1D95] hover:from-[#DDD6FE] hover:to-[#BAE6FD]',
        className
      )}
    >
      {active ? (
        <>
          <VoiceWaveform active paused={isPaused} />
          <VolumeX className="h-5 w-5 shrink-0" />
        </>
      ) : (
        <Volume2 className="h-6 w-6 shrink-0" />
      )}
      <span>{active ? t('common.stopListening') : label ?? t('common.listen')}</span>
    </button>
  );
};
