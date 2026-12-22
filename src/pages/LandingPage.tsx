import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  HeartHandshake,
  HeartPulse,
  Pill,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import {
  AnimatedPage,
  AnimatedSection,
  FamilyCareIllustration,
  FloatingBackdrop,
} from '@/components/common/MotionPrimitives';
import { SpeakButton } from '@/components/common/SpeakButton';
import { SosSection } from '@/components/elderly/SosSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';

export const LandingPage: React.FC = () => {
  const { loginAsDemo, currentUser } = useAuth();
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const handleDemo = (role: 'elderly' | 'caregiver') => {
    loginAsDemo(role);
    navigate(role === 'elderly' ? '/elderly' : '/caregiver');
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <motion.main
          key={language}
          initial={{ opacity: 0.75 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-8"
        >
          {/* FIRST SCREEN PRIORITY: Immediate SOS Highlight above the fold */}
          <AnimatedSection delay={0.02}>
            <SosSection compact />
          </AnimatedSection>

          {/* Hero Section */}
          <AnimatedSection delay={0.08}>
            <section className="cs-hc-surface rounded-[2rem] border-2 border-purple-200/80 bg-gradient-to-br from-[#EDE9FE]/90 via-white/95 to-[#CCFBF1]/85 p-6 sm:p-10 shadow-xl">
              <div className="grid items-center gap-8 lg:grid-cols-[1.45fr_0.85fr]">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-white/90 px-4 py-2 cs-sm font-extrabold text-[#5B21B6] shadow-sm cs-hc-surface">
                    <HeartHandshake className="h-5 w-5 text-[#0F766E]" />
                    <span>{t('brand.safetyCare')}</span>
                  </div>

                  <h1 className="cs-heading font-black text-[#0F172A]">
                    {t('landing.heroTitle')}
                  </h1>

                  <p className="cs-lg text-slate-700 cs-hc-muted">{t('landing.heroSubtitle')}</p>

                  <div className="pt-1">
                    <SpeakButton
                      id="landing-hero"
                      text={`${t('brand.safetyCare')} ${t('landing.heroTitle')}. ${t('landing.heroSubtitle')}`}
                    />
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.15 }}
                  className="flex flex-col items-center justify-center rounded-3xl border-2 border-teal-200/70 bg-gradient-to-br from-[#E0F2FE]/80 via-white to-[#FFF1F2]/80 p-6 shadow-inner cs-hc-surface"
                >
                  <FamilyCareIllustration />
                  <p className="mt-3 text-center cs-sm font-extrabold text-[#0F766E]">
                    {t('app.tagline')}
                  </p>
                </motion.div>
              </div>

              {/* 1-Tap Demo Portals & Auth */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }}>
                  <Button
                    size="lg"
                    onClick={() => handleDemo('elderly')}
                    className="w-full min-h-[72px] justify-center gap-3 bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0284C7] text-white shadow-lg hover:brightness-110"
                  >
                    <UserCheck className="h-7 w-7 shrink-0" />
                    <span>{t('landing.tryElderlyDemo')}</span>
                  </Button>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }}>
                  <Button
                    size="lg"
                    onClick={() => handleDemo('caregiver')}
                    className="w-full min-h-[72px] justify-center gap-3 bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white shadow-lg hover:brightness-110"
                  >
                    <Users className="h-7 w-7 shrink-0" />
                    <span>{t('landing.tryCaregiverDemo')}</span>
                  </Button>
                </motion.div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                {currentUser ? (
                  <Button
                    variant="tealSoft"
                    onClick={() =>
                      navigate(currentUser.role === 'elderly' ? '/elderly' : '/caregiver')
                    }
                  >
                    {t('common.backHome')} ({currentUser.name})
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="outline" className="border-purple-300 bg-white">
                      <Link to="/login">{t('landing.signIn')}</Link>
                    </Button>
                    <Button asChild variant="outline" className="border-teal-300 bg-white">
                      <Link to="/register">{t('landing.createAccount')}</Link>
                    </Button>
                  </>
                )}
              </div>

              <p className="mt-6 rounded-2xl border border-purple-200 bg-white/90 px-4 py-3 cs-sm font-medium text-slate-700 cs-hc-surface">
                {t('landing.demoNote')}
              </p>
            </section>
          </AnimatedSection>

          {/* Colourful Feature Cards */}
          <AnimatedSection delay={0.14}>
            <section className="grid gap-5 sm:grid-cols-2">
              <motion.div whileHover={{ y: -4 }}>
                <Card className="h-full border-rose-200 bg-gradient-to-br from-[#FFF1F2] via-white to-[#FFEDD5]/70">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#FB7185] text-white shadow-md">
                      <ShieldAlert className="h-9 w-9" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="cs-subheading font-extrabold">{t('landing.featureSosTitle')}</h2>
                      <p className="cs-body text-slate-700 cs-hc-muted">
                        {t('landing.featureSosDesc')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div whileHover={{ y: -4 }}>
                <Card className="h-full border-teal-200 bg-gradient-to-br from-[#CCFBF1]/80 via-white to-[#DCFCE7]/70">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#16A34A] text-white shadow-md">
                      <Pill className="h-9 w-9" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="cs-subheading font-extrabold">{t('landing.featureMedTitle')}</h2>
                      <p className="cs-body text-slate-700 cs-hc-muted">
                        {t('landing.featureMedDesc')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div whileHover={{ y: -4 }}>
                <Card className="h-full border-purple-200 bg-gradient-to-br from-[#EDE9FE]/90 via-white to-[#E0F2FE]/80">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#0284C7] text-white shadow-md">
                      <Globe className="h-9 w-9" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="cs-subheading font-extrabold">{t('landing.featureLangTitle')}</h2>
                      <p className="cs-body text-slate-700 cs-hc-muted">
                        {t('landing.featureLangDesc')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div whileHover={{ y: -4 }}>
                <Card className="h-full border-sky-200 bg-gradient-to-br from-[#E0F2FE]/90 via-white to-[#F3E8FF]/70">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#7C3AED] text-white shadow-md">
                      <HeartPulse className="h-9 w-9" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="cs-subheading font-extrabold">{t('landing.featureCareTitle')}</h2>
                      <p className="cs-body text-slate-700 cs-hc-muted">
                        {t('landing.featureCareDesc')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </section>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="cs-hc-surface flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-teal-200 bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#7C3AED] px-6 py-5 text-white shadow-lg">
              <div className="flex items-center gap-3">
                <Sparkles className="h-7 w-7 text-[#CCFBF1] shrink-0" />
                <p className="cs-lg font-extrabold">{t('home.bottomReminder')}</p>
              </div>
              <SpeakButton
                id="landing-bottom-speak"
                text={t('home.bottomReminder')}
                className="border-white bg-white text-[#0F766E] hover:bg-[#CCFBF1]"
              />
            </div>
          </AnimatedSection>
        </motion.main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
