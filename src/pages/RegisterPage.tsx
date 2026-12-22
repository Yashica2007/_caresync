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
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserRole } from '@/types/caresync';

export const RegisterPage: React.FC = () => {
  const { registerAccount } = useAuth();
  const { linkCaregiverByCode, updateElderlyProfile } = useCareSync();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole>('elderly');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [familyCode, setFamilyCode] = useState('CARE-7429');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || password.trim().length < 4) {
      setError(t('auth.invalidError'));
      return;
    }
    setError('');
    const user = registerAccount({ name, email, phone, role, familyCode });
    if (role === 'elderly') {
      updateElderlyProfile({ name: user.name, email: user.email, phone: user.phone });
      navigate('/elderly');
    } else {
      if (familyCode.trim()) {
        linkCaregiverByCode(familyCode, user.name, user.phone, user.email);
      }
      navigate('/caregiver');
    }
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

          <Card className="border-purple-200 bg-gradient-to-br from-white via-[#F5F3FF]/60 to-[#E0F2FE]/45">
            <CardHeader>
              <CardTitle className="cs-heading">{t('auth.registerTitle')}</CardTitle>
              <p className="cs-body text-slate-600 cs-hc-muted">{t('auth.registerSubtitle')}</p>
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
                    onClick={() => setRole('elderly')}
                    className={`flex min-h-[90px] flex-col items-start justify-center rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                      role === 'elderly'
                        ? 'border-[#0F766E] bg-gradient-to-br from-[#CCFBF1] to-[#E0F2FE]'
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
                    onClick={() => setRole('caregiver')}
                    className={`flex min-h-[90px] flex-col items-start justify-center rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                      role === 'caregiver'
                        ? 'border-[#7C3AED] bg-gradient-to-br from-[#EDE9FE] to-[#E0F2FE]'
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
                  <label htmlFor="reg-name" className="mb-1.5 block cs-body font-bold">
                    {t('auth.fullName')}
                  </label>
                  <Input
                    id="reg-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="mb-1.5 block cs-body font-bold">
                    {t('auth.email')}
                  </label>
                  <Input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="reg-phone" className="mb-1.5 block cs-body font-bold">
                    {t('auth.phone')}
                  </label>
                  <Input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98401 23456"
                  />
                </div>

                <div>
                  <label htmlFor="reg-password" className="mb-1.5 block cs-body font-bold">
                    {t('auth.password')}
                  </label>
                  <Input
                    id="reg-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {role === 'caregiver' && (
                  <div>
                    <label htmlFor="reg-code" className="mb-1.5 block cs-body font-bold">
                      {t('auth.familyCodeOptional')}
                    </label>
                    <Input
                      id="reg-code"
                      value={familyCode}
                      onChange={(e) => setFamilyCode(e.target.value)}
                    />
                  </div>
                )}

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
                  {t('auth.submitRegister')}
                </Button>
              </form>

              <p className="text-center cs-body text-slate-700">
                {t('auth.haveAccount')}{' '}
                <Link to="/login" className="font-extrabold text-[#7C3AED] underline">
                  {t('landing.signIn')}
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
