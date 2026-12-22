import React, { useState } from 'react';
import { ArrowLeft, UserCheck, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import { AnimatedPage, FloatingBackdrop } from '@/components/common/MotionPrimitives';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserRole } from '@/types/caresync';

export const LoginPage: React.FC = () => {
  const { loginWithCredentials, loginAsDemo } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole>('elderly');
  const [email, setEmail] = useState('lakshmi@caresync.demo');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');

  const handleRolePick = (nextRole: UserRole) => {
    setRole(nextRole);
    setEmail(nextRole === 'elderly' ? 'lakshmi@caresync.demo' : 'arjun@caresync.demo');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.trim().length < 4) {
      setError(t('auth.invalidError'));
      return;
    }
    setError('');
    loginWithCredentials(email, role);
    navigate(role === 'elderly' ? '/elderly' : '/caregiver');
  };

  const handleQuickDemo = (demoRole: UserRole) => {
    loginAsDemo(demoRole);
    navigate(demoRole === 'elderly' ? '/elderly' : '/caregiver');
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 space-y-6">
          <Link
            to="/"
            className="cs-hc-surface inline-flex min-h-[56px] items-center gap-2 rounded-2xl border-2 border-purple-200 bg-white px-5 py-2.5 cs-body font-bold text-[#0F172A] shadow-sm hover:bg-[#EDE9FE]"
          >
            <ArrowLeft className="h-6 w-6" />
            <span>{t('common.backHome')}</span>
          </Link>

          <Card className="border-purple-200 bg-gradient-to-br from-white via-[#F5F3FF]/60 to-[#CCFBF1]/40">
            <CardHeader>
              <CardTitle className="cs-heading">{t('auth.loginTitle')}</CardTitle>
              <p className="cs-body text-slate-600 cs-hc-muted">{t('auth.loginSubtitle')}</p>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="rounded-2xl border border-[#0F766E]/30 bg-[#CCFBF1]/55 p-4 cs-sm font-medium text-[#0F172A] cs-hc-surface">
                {t('auth.demoBanner')}
              </div>

              <div className="space-y-3">
                <p className="cs-body font-bold">{t('auth.selectRole')}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleRolePick('elderly')}
                    className={`flex min-h-[90px] flex-col items-start justify-center rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                      role === 'elderly'
                        ? 'border-[#0F766E] bg-gradient-to-br from-[#CCFBF1] to-[#E0F2FE] shadow-sm'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-extrabold cs-lg text-[#0F766E]">
                      <UserCheck className="h-6 w-6" />
                      <span>{t('auth.roleElderly')}</span>
                    </div>
                    <span className="cs-sm text-slate-700">{t('auth.roleElderlyDesc')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRolePick('caregiver')}
                    className={`flex min-h-[90px] flex-col items-start justify-center rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                      role === 'caregiver'
                        ? 'border-[#7C3AED] bg-gradient-to-br from-[#EDE9FE] to-[#E0F2FE] shadow-sm'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-extrabold cs-lg text-[#5B21B6]">
                      <Users className="h-6 w-6" />
                      <span>{t('auth.roleCaregiver')}</span>
                    </div>
                    <span className="cs-sm text-slate-700">{t('auth.roleCaregiverDesc')}</span>
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="mb-1.5 block cs-body font-bold">
                    {t('auth.email')}
                  </label>
                  <Input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="login-password" className="mb-1.5 block cs-body font-bold">
                    {t('auth.password')}
                  </label>
                  <Input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 p-3 cs-sm font-bold text-[#DC2626]">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#0F766E] to-[#7C3AED] text-white"
                  size="lg"
                >
                  {t('auth.submitLogin')}
                </Button>
              </form>

              <div className="grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2">
                <Button variant="tealSoft" onClick={() => handleQuickDemo('elderly')}>
                  {t('landing.tryElderlyDemo')}
                </Button>
                <Button variant="secondary" onClick={() => handleQuickDemo('caregiver')}>
                  {t('landing.tryCaregiverDemo')}
                </Button>
              </div>

              <p className="text-center cs-body text-slate-700">
                {t('auth.noAccount')}{' '}
                <Link to="/register" className="font-extrabold text-[#7C3AED] underline">
                  {t('landing.createAccount')}
                </Link>
              </p>
            </CardContent>
          </Card>
        </main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
