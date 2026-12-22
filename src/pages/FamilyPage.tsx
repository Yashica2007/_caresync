import React, { useState } from 'react';
import { Check, Copy, Phone, UserPlus, Users } from 'lucide-react';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import { AnimatedPage, FloatingBackdrop } from '@/components/common/MotionPrimitives';
import { SubPageHeader } from '@/components/common/SubPageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatPhoneHref, isValidPhoneNumber } from '@/lib/utils';

export const FamilyPage: React.FC = () => {
  const { state, addCaregiver } = useCareSync();
  const { t } = useLanguage();

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(state.elderlyUser.familyCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleAddCaregiver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !relation.trim()) return;
    addCaregiver(name, relation, phone, email);
    setName('');
    setRelation('');
    setPhone('');
    setEmail('');
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
          <SubPageHeader
            title={t('family.title')}
            subtitle={t('family.subtitle')}
            speakId="family-header"
          />

          {/* Invitation Code Card */}
          <Card className="border-purple-300 bg-gradient-to-r from-[#EDE9FE] via-white to-[#CCFBF1]">
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div className="space-y-1">
                <p className="cs-body font-bold text-[#5B21B6]">{t('family.inviteCodeLabel')}</p>
                <p className="text-3xl sm:text-4xl font-black tracking-widest text-[#0F172A]">
                  {state.elderlyUser.familyCode}
                </p>
                <p className="cs-sm text-slate-700 cs-hc-muted">{t('family.inviteHelp')}</p>
              </div>
              <Button
                onClick={handleCopy}
                size="lg"
                className="bg-gradient-to-r from-[#7C3AED] to-[#0F766E] text-white"
              >
                {copied ? <Check className="h-6 w-6" /> : <Copy className="h-6 w-6" />}
                <span>{copied ? t('common.copied') : t('common.copy')}</span>
              </Button>
            </CardContent>
          </Card>

          {/* Connected Caregivers */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Users className="h-7 w-7 text-[#0F766E]" />
                <CardTitle>{t('family.title')}</CardTitle>
                <Badge variant="info">{t('common.demoBadge')}</Badge>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {state.caregivers.map((cg) => {
                const validPhone = isValidPhoneNumber(cg.phone);
                return (
                  <div
                    key={cg.id}
                    className="cs-hc-surface flex flex-col justify-between gap-4 rounded-2xl border-2 border-teal-200 bg-gradient-to-br from-[#F0FDFA] to-white p-5"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="cs-lg font-extrabold">{cg.name}</h3>
                        <Badge variant="success">{t('family.connectedBadge')}</Badge>
                      </div>
                      <p className="cs-body font-semibold text-[#0F766E]">{cg.relation}</p>
                      <p className="cs-sm text-slate-700">
                        {cg.phone || t('common.phoneNotConfigured')}
                      </p>
                      {cg.email && <p className="cs-sm text-slate-600">{cg.email}</p>}
                    </div>

                    {validPhone ? (
                      <Button asChild variant="success" className="w-full">
                        <a href={formatPhoneHref(cg.phone)}>
                          <Phone className="h-6 w-6" />
                          <span>{t('family.callNow')}</span>
                        </a>
                      </Button>
                    ) : (
                      <Button disabled variant="outline" className="w-full">
                        <span>{t('common.phoneNotConfigured')}</span>
                      </Button>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Add Caregiver Demo Form */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <UserPlus className="h-7 w-7 text-[#7C3AED]" />
                <CardTitle>{t('family.addCaregiver')}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddCaregiver} className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cg-name" className="mb-1.5 block cs-body font-bold">
                    {t('family.caregiverName')}
                  </label>
                  <Input
                    id="cg-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cg-relation" className="mb-1.5 block cs-body font-bold">
                    {t('family.relation')}
                  </label>
                  <Input
                    id="cg-relation"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cg-phone" className="mb-1.5 block cs-body font-bold">
                    {t('auth.phone')}
                  </label>
                  <Input
                    id="cg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98401 11223"
                  />
                </div>

                <div>
                  <label htmlFor="cg-email" className="mb-1.5 block cs-body font-bold">
                    {t('auth.email')}
                  </label>
                  <Input
                    id="cg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <Button type="submit" size="lg">
                    {t('common.add')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
