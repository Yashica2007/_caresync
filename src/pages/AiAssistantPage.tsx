import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Bot, Mic, MicOff, Send, Sparkles, User } from 'lucide-react';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import {
  AnimatedPage,
  FloatingBackdrop,
  SkeletonCard,
  VoiceWaveform,
} from '@/components/common/MotionPrimitives';
import { SpeakButton } from '@/components/common/SpeakButton';
import { SubPageHeader } from '@/components/common/SubPageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { askCareSyncAssistant } from '@/services/aiAssistantService';
import { ChatMessage } from '@/types/caresync';

export const AiAssistantPage: React.FC = () => {
  const { state, appendChatMessage } = useCareSync();
  const { language, speechLang, t } = useLanguage();
  const { isSpeaking, isPaused } = useAccessibility();
  const { supported, isListening, error: micError, startListening, stopListening } =
    useSpeechRecognition(speechLang);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const suggestions = [
    t('ai.q1'),
    t('ai.q2'),
    t('ai.q3'),
    t('ai.q4'),
    t('ai.q5'),
  ];

  const handleSend = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `chat-u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toISOString(),
      language,
    };
    appendChatMessage(userMsg);
    if (!promptText) setInput('');
    setLoading(true);

    try {
      const replyText = await askCareSyncAssistant(text, language, state);
      const botMsg: ChatMessage = {
        id: `chat-a-${Date.now() + 1}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toISOString(),
        language,
      };
      appendChatMessage(botMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleMicToggle = () => {
    if (isListening) {
      stopListening();
      return;
    }
    startListening((recognized) => {
      setInput(recognized);
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-6">
          <SubPageHeader title={t('ai.title')} subtitle={t('ai.subtitle')} speakId="ai-header" />

          {/* Assistant Identity & Safety Disclaimer */}
          <div className="cs-hc-surface flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-purple-200 bg-gradient-to-r from-[#EDE9FE] via-white to-[#CCFBF1]/80 p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#0F766E] text-white shadow-md">
                <Bot className="h-9 w-9" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="cs-lg font-extrabold text-[#0F172A]">CareSync Assistant</span>
                  <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                </div>
                <p className="cs-sm font-semibold text-slate-700 cs-hc-muted">
                  {t('ai.demoAiNote')}
                </p>
              </div>
            </div>

            {isSpeaking && (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED] px-4 py-2 cs-sm font-bold text-white">
                <VoiceWaveform active paused={isPaused} />
                <span>{t('voice.speakingNow')}</span>
              </div>
            )}
          </div>

          <div className="cs-hc-surface flex items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 text-amber-950">
            <AlertTriangle className="h-7 w-7 shrink-0 text-amber-700 mt-0.5" />
            <p className="cs-body font-semibold">{t('ai.disclaimer')}</p>
          </div>

          {/* Suggested Questions */}
          <div className="space-y-2.5">
            <p className="cs-body font-bold text-[#0F172A]">{t('ai.suggestedTitle')}</p>
            <div className="flex flex-wrap gap-2.5">
              {suggestions.map((q) => (
                <motion.button
                  key={q}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSend(q)}
                  className="cs-hc-surface min-h-[54px] rounded-2xl border-2 border-purple-300 bg-gradient-to-r from-white to-[#EDE9FE]/70 px-4 py-2 text-left cs-body font-bold text-[#4C1D95] shadow-sm transition hover:from-[#EDE9FE] hover:to-[#CCFBF1] cursor-pointer"
                >
                  {q}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Chat Thread */}
          <Card className="border-purple-200">
            <CardContent className="p-6 space-y-4">
              <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                {/* Welcome Bubble */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#7C3AED] text-white">
                    <Bot className="h-7 w-7" />
                  </div>
                  <div className="cs-hc-surface flex-1 rounded-2xl rounded-tl-none border-2 border-teal-200 bg-gradient-to-br from-[#CCFBF1]/50 to-[#E0F2FE]/40 p-4 space-y-2">
                    <p className="cs-body font-medium text-[#0F172A]">{t('ai.welcomeMsg')}</p>
                    <SpeakButton id="ai-welcome-msg" text={t('ai.welcomeMsg')} />
                  </div>
                </motion.div>

                {state.chatMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.22 }}
                    className={`flex items-start gap-3 ${
                      msg.sender === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                        msg.sender === 'user'
                          ? 'bg-[#E0F2FE] text-[#0369A1]'
                          : 'bg-gradient-to-br from-[#0F766E] to-[#7C3AED] text-white'
                      }`}
                    >
                      {msg.sender === 'user' ? (
                        <User className="h-7 w-7" />
                      ) : (
                        <Bot className="h-7 w-7" />
                      )}
                    </div>

                    <div
                      className={`cs-hc-surface max-w-[85%] rounded-2xl p-4 space-y-2 ${
                        msg.sender === 'user'
                          ? 'rounded-tr-none border-2 border-sky-300 bg-[#E0F2FE]'
                          : 'rounded-tl-none border-2 border-teal-200 bg-gradient-to-br from-[#CCFBF1]/45 to-[#EDE9FE]/40'
                      }`}
                    >
                      <p className="cs-body font-medium text-[#0F172A]">{msg.text}</p>
                      {msg.sender === 'assistant' && (
                        <SpeakButton id={`ai-msg-${msg.id}`} text={msg.text} />
                      )}
                    </div>
                  </motion.div>
                ))}

                {loading && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 cs-body font-semibold text-[#7C3AED]">
                      <VoiceWaveform active />
                      <span>{t('common.loading')}</span>
                    </div>
                    <SkeletonCard lines={2} />
                  </div>
                )}
              </div>

              {/* Voice Input Status / Unsupported Notice */}
              {isListening && (
                <div className="flex items-center gap-3 rounded-2xl border-2 border-purple-400 bg-[#EDE9FE] px-4 py-3 cs-body font-bold text-[#4C1D95]">
                  <VoiceWaveform active />
                  <span>{t('voice.micListening', { lang: speechLang })}</span>
                </div>
              )}

              {(!supported || micError === 'unsupported') && (
                <p className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2.5 cs-sm font-medium text-slate-700">
                  {t('voice.micUnsupported')}
                </p>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('ai.inputPlaceholder')}
                  aria-label={t('ai.inputPlaceholder')}
                  className="flex-1"
                />

                {supported && (
                  <Button
                    type="button"
                    size="lg"
                    variant={isListening ? 'destructive' : 'secondary'}
                    onClick={handleMicToggle}
                  >
                    {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                    <span>{isListening ? t('voice.micStop') : t('voice.micStart')}</span>
                  </Button>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={loading || !input.trim()}
                  className="bg-gradient-to-r from-[#0F766E] to-[#7C3AED] text-white"
                >
                  <Send className="h-6 w-6" />
                  <span>{t('ai.send')}</span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
