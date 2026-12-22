import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  loadDarkMode,
  loadHighContrast,
  loadSpeechRate,
  loadTextSize,
  loadTtsEnabled,
  saveDarkMode,
  saveHighContrast,
  saveSpeechRate,
  saveTextSize,
  saveTtsEnabled,
} from '@/services/storageService';
import { TextSizeOption } from '@/types/caresync';
import { useLanguage } from './LanguageContext';

interface AccessibilityContextValue {
  textSize: TextSizeOption;
  setTextSize: (size: TextSizeOption) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  darkMode: boolean;
  setDarkMode: (enabled: boolean) => void;
  ttsEnabled: boolean;
  setTtsEnabled: (enabled: boolean) => void;
  speechRate: number;
  setSpeechRate: (rate: number) => void;
  isSpeaking: boolean;
  isPaused: boolean;
  speakingId: string | null;
  currentText: string | null;
  matchingVoiceName: string | null;
  hasMatchingVoice: boolean;
  ttsFallbackNotice: string | null;
  clearTtsFallbackNotice: () => void;
  speak: (text: string, id?: string) => void;
  pauseSpeaking: () => void;
  resumeSpeaking: () => void;
  stopSpeaking: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

function findBestVoice(voices: SpeechSynthesisVoice[], targetLang: string): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const exact = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
  if (exact) return exact;

  const prefix = targetLang.split('-')[0].toLowerCase();
  const byPrefix = voices.find((v) => v.lang.toLowerCase().startsWith(`${prefix}-`) || v.lang.toLowerCase() === prefix);
  return byPrefix ?? null;
}

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { speechLang, t } = useLanguage();
  const [textSize, setTextSizeState] = useState<TextSizeOption>(() => loadTextSize());
  const [highContrast, setHighContrastState] = useState<boolean>(() => loadHighContrast());
  const [darkMode, setDarkModeState] = useState<boolean>(() => loadDarkMode());
  const [ttsEnabled, setTtsEnabledState] = useState<boolean>(() => loadTtsEnabled());
  const [speechRate, setSpeechRateState] = useState<number>(() => loadSpeechRate());

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [currentText, setCurrentText] = useState<string | null>(null);
  const [ttsFallbackNotice, setTtsFallbackNotice] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize);
  }, [textSize]);

  useEffect(() => {
    document.documentElement.setAttribute('data-high-contrast', highContrast ? 'true' : 'false');
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const syncVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    syncVoices();
    window.speechSynthesis.addEventListener('voiceschanged', syncVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', syncVoices);
  }, []);

  const matchingVoice = useMemo(() => findBestVoice(voices, speechLang), [voices, speechLang]);
  const langPrefix = speechLang.split('-')[0].toLowerCase();
  const hasMatchingVoice = Boolean(matchingVoice) || (langPrefix === 'en' && voices.some((v) => v.lang.toLowerCase().startsWith('en')));

  const setTextSize = (size: TextSizeOption) => {
    setTextSizeState(size);
    saveTextSize(size);
  };

  const setHighContrast = (enabled: boolean) => {
    setHighContrastState(enabled);
    saveHighContrast(enabled);
  };

  const setDarkMode = (enabled: boolean) => {
    setDarkModeState(enabled);
    saveDarkMode(enabled);
  };

  const setSpeechRate = (rate: number) => {
    setSpeechRateState(rate);
    saveSpeechRate(rate);
  };

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
    setSpeakingId(null);
    setCurrentText(null);
  }, []);

  const setTtsEnabled = (enabled: boolean) => {
    setTtsEnabledState(enabled);
    saveTtsEnabled(enabled);
    if (!enabled) {
      stopSpeaking();
    }
  };

  const pauseSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, []);

  const resumeSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  }, []);

  const speak = useCallback(
    (text: string, id?: string) => {
      if (!ttsEnabled) return;
      if (id && speakingId === id && isSpeaking) {
        stopSpeaking();
        return;
      }

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setTtsFallbackNotice(t('common.ttsFallbackNotice', { lang: speechLang }));
        return;
      }

      const freshVoices = window.speechSynthesis.getVoices();
      const chosenVoice = findBestVoice(freshVoices.length ? freshVoices : voices, speechLang);

      // Never pretend to speak Tamil or other Indian languages using an unrelated English voice
      if (!chosenVoice && langPrefix !== 'en') {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        setIsPaused(false);
        setSpeakingId(null);
        setCurrentText(null);
        setTtsFallbackNotice(t('common.ttsFallbackNotice', { lang: speechLang }));
        return;
      }

      setTtsFallbackNotice(null);
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = chosenVoice ? chosenVoice.lang : speechLang;
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }
      utterance.rate = speechRate;

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
        setSpeakingId(id ?? null);
        setCurrentText(text);
      };
      utterance.onpause = () => {
        setIsPaused(true);
      };
      utterance.onresume = () => {
        setIsPaused(false);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setSpeakingId(null);
        setCurrentText(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setSpeakingId(null);
        setCurrentText(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [ttsEnabled, speakingId, isSpeaking, speechLang, langPrefix, voices, speechRate, stopSpeaking, t]
  );

  // Stop speech cleanly if language changes mid-utterance
  useEffect(() => {
    stopSpeaking();
    setTtsFallbackNotice(null);
  }, [speechLang, stopSpeaking]);

  return (
    <AccessibilityContext.Provider
      value={{
        textSize,
        setTextSize,
        highContrast,
        setHighContrast,
        darkMode,
        setDarkMode,
        ttsEnabled,
        setTtsEnabled,
        speechRate,
        setSpeechRate,
        isSpeaking,
        isPaused,
        speakingId,
        currentText,
        matchingVoiceName: matchingVoice?.name ?? null,
        hasMatchingVoice,
        ttsFallbackNotice,
        clearTtsFallbackNotice: () => setTtsFallbackNotice(null),
        speak,
        pauseSpeaking,
        resumeSpeaking,
        stopSpeaking,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}
