import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Droplets,
  HeartPulse,
  Minus,
  Scale,
} from 'lucide-react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import {
  AnimatedCounter,
  AnimatedPage,
  FloatingBackdrop,
} from '@/components/common/MotionPrimitives';
import { SpeakButton } from '@/components/common/SpeakButton';
import { SubPageHeader } from '@/components/common/SubPageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { formatDateTime } from '@/lib/utils';

export const HealthPage: React.FC = () => {
  const { state, addHealthReading } = useCareSync();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [heartRate, setHeartRate] = useState('75');
  const [systolicBp, setSystolicBp] = useState('124');
  const [diastolicBp, setDiastolicBp] = useState('80');
  const [bloodSugar, setBloodSugar] = useState('118');
  const [weight, setWeight] = useState('62');

  const latest = state.healthReadings[state.healthReadings.length - 1];
  const prev =
    state.healthReadings.length >= 2
      ? state.healthReadings[state.healthReadings.length - 2]
      : undefined;

  const renderTrend = (currVal: number, prevVal?: number) => {
    if (prevVal === undefined || Math.abs(currVal - prevVal) < 0.5) {
      return (
        <span className="inline-flex items-center gap-1 cs-sm font-bold text-slate-600">
          <Minus className="h-4 w-4" />
          {t('health.trendStable')}
        </span>
      );
    }
    if (currVal > prevVal) {
      return (
        <span className="inline-flex items-center gap-1 cs-sm font-bold text-amber-700">
          <ArrowUpRight className="h-4 w-4" />
          {t('health.trendUp')}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 cs-sm font-bold text-[#16A34A]">
        <ArrowDownRight className="h-4 w-4" />
        {t('health.trendDown')}
      </span>
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hr = Number(heartRate);
    const sys = Number(systolicBp);
    const dia = Number(diastolicBp);
    const sugar = Number(bloodSugar);
    const wt = Number(weight);

    if ([hr, sys, dia, sugar, wt].some((n) => Number.isNaN(n) || n <= 0)) return;

    addHealthReading({
      heartRate: hr,
      systolicBp: sys,
      diastolicBp: dia,
      bloodSugar: sugar,
      weight: wt,
    });
    showToast(t('notif.healthAddedTitle'), 'success', `BP ${sys}/${dia} • HR ${hr}`);
  };

  const chartData = state.healthReadings.map((r) => ({
    name: r.dateLabel,
    systolic: r.systolicBp,
    diastolic: r.diastolicBp,
    heartRate: r.heartRate,
    bloodSugar: r.bloodSugar,
  }));

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
          <SubPageHeader
            title={t('health.title')}
            subtitle={t('health.subtitle')}
            speakId="health-header"
          />

          {/* Medical & Manual Sensor Disclaimer */}
          <div className="cs-hc-surface flex items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 text-amber-950">
            <AlertCircle className="h-7 w-7 shrink-0 text-amber-700 mt-0.5" />
            <div className="space-y-1">
              <p className="cs-body font-bold">{t('health.disclaimer')}</p>
              <p className="cs-sm font-semibold">{t('health.manualSourceNote')}</p>
            </div>
          </div>

          {/* Latest Summary Cards with Trend Indicators */}
          {latest && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-rose-200 bg-gradient-to-br from-[#FFF1F2] to-white">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#DC2626] cs-sm">
                    <HeartPulse className="h-6 w-6" />
                    <span>{t('home.heartRate')}</span>
                  </div>
                  <p className="text-3xl font-black">
                    <AnimatedCounter value={latest.heartRate} /> {t('health.heartRateUnit')}
                  </p>
                  {renderTrend(latest.heartRate, prev?.heartRate)}
                </CardContent>
              </Card>

              <Card className="border-teal-200 bg-gradient-to-br from-[#CCFBF1]/80 to-white">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#0F766E] cs-sm">
                    <Activity className="h-6 w-6" />
                    <span>{t('home.bloodPressure')}</span>
                  </div>
                  <p className="text-3xl font-black">
                    <AnimatedCounter value={latest.systolicBp} />/
                    <AnimatedCounter value={latest.diastolicBp} />
                  </p>
                  {renderTrend(latest.systolicBp, prev?.systolicBp)}
                </CardContent>
              </Card>

              <Card className="border-sky-200 bg-gradient-to-br from-[#E0F2FE] to-white">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#0369A1] cs-sm">
                    <Droplets className="h-6 w-6" />
                    <span>{t('home.bloodSugar')}</span>
                  </div>
                  <p className="text-3xl font-black">
                    <AnimatedCounter value={latest.bloodSugar} /> {t('health.sugarUnit')}
                  </p>
                  {renderTrend(latest.bloodSugar, prev?.bloodSugar)}
                </CardContent>
              </Card>

              <Card className="border-emerald-200 bg-gradient-to-br from-[#DCFCE7] to-white">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#16A34A] cs-sm">
                    <Scale className="h-6 w-6" />
                    <span>{t('home.weight')}</span>
                  </div>
                  <p className="text-3xl font-black">
                    <AnimatedCounter value={latest.weight} decimals={1} /> {t('health.weightUnit')}
                  </p>
                  {renderTrend(latest.weight, prev?.weight)}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Manual Entry Form */}
          <Card className="border-purple-200 bg-gradient-to-br from-white via-[#F5F3FF]/40 to-[#CCFBF1]/30">
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
              <CardTitle>{t('health.addEntry')}</CardTitle>
              {latest && (
                <SpeakButton
                  id="health-summary-speak"
                  text={`${t('home.heartRate')} ${latest.heartRate}. ${t('home.bloodPressure')} ${latest.systolicBp}/${latest.diastolicBp}. ${t('home.bloodSugar')} ${latest.bloodSugar}. ${t('home.weight')} ${latest.weight}`}
                />
              )}
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label htmlFor="hr-input" className="mb-1.5 flex items-center gap-2 cs-body font-bold">
                    <HeartPulse className="h-5 w-5 text-[#DC2626]" />
                    <span>
                      {t('home.heartRate')} ({t('health.heartRateUnit')})
                    </span>
                  </label>
                  <Input
                    id="hr-input"
                    type="number"
                    min={30}
                    max={220}
                    value={heartRate}
                    onChange={(e) => setHeartRate(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="sys-input" className="mb-1.5 flex items-center gap-2 cs-body font-bold">
                    <Activity className="h-5 w-5 text-[#0F766E]" />
                    <span>{t('health.systolic')}</span>
                  </label>
                  <Input
                    id="sys-input"
                    type="number"
                    min={60}
                    max={260}
                    value={systolicBp}
                    onChange={(e) => setSystolicBp(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="dia-input" className="mb-1.5 flex items-center gap-2 cs-body font-bold">
                    <Activity className="h-5 w-5 text-[#0F766E]" />
                    <span>{t('health.diastolic')}</span>
                  </label>
                  <Input
                    id="dia-input"
                    type="number"
                    min={40}
                    max={160}
                    value={diastolicBp}
                    onChange={(e) => setDiastolicBp(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="sugar-input" className="mb-1.5 flex items-center gap-2 cs-body font-bold">
                    <Droplets className="h-5 w-5 text-[#0369A1]" />
                    <span>
                      {t('home.bloodSugar')} ({t('health.sugarUnit')})
                    </span>
                  </label>
                  <Input
                    id="sugar-input"
                    type="number"
                    min={40}
                    max={500}
                    value={bloodSugar}
                    onChange={(e) => setBloodSugar(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="wt-input" className="mb-1.5 flex items-center gap-2 cs-body font-bold">
                    <Scale className="h-5 w-5 text-[#16A34A]" />
                    <span>
                      {t('home.weight')} ({t('health.weightUnit')})
                    </span>
                  </label>
                  <Input
                    id="wt-input"
                    type="number"
                    step="0.1"
                    min={20}
                    max={250}
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-end">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-[#0F766E] to-[#7C3AED] text-white"
                  >
                    {t('health.saveReading')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Animated Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-teal-200">
              <CardHeader>
                <CardTitle>{t('health.bpChartTitle')}</CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" tick={{ fontSize: 14, fill: '#0F172A' }} />
                    <YAxis tick={{ fontSize: 14, fill: '#0F172A' }} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="systolic"
                      name={t('health.systolic')}
                      stroke="#7C3AED"
                      strokeWidth={3.5}
                      dot={{ r: 5 }}
                      isAnimationActive
                    />
                    <Line
                      type="monotone"
                      dataKey="diastolic"
                      name={t('health.diastolic')}
                      stroke="#0F766E"
                      strokeWidth={3.5}
                      dot={{ r: 5 }}
                      isAnimationActive
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-sky-200">
              <CardHeader>
                <CardTitle>{t('health.vitalsChartTitle')}</CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" tick={{ fontSize: 14, fill: '#0F172A' }} />
                    <YAxis tick={{ fontSize: 14, fill: '#0F172A' }} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="heartRate"
                      name={t('home.heartRate')}
                      stroke="#DC2626"
                      strokeWidth={3.5}
                      dot={{ r: 5 }}
                      isAnimationActive
                    />
                    <Line
                      type="monotone"
                      dataKey="bloodSugar"
                      name={t('home.bloodSugar')}
                      stroke="#0284C7"
                      strokeWidth={3.5}
                      dot={{ r: 5 }}
                      isAnimationActive
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Records History */}
          <Card>
            <CardHeader>
              <CardTitle>{t('health.recordsTable')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[...state.healthReadings].reverse().map((r) => (
                <div
                  key={r.id}
                  className="cs-hc-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant={r.source === 'user_recorded' ? 'default' : 'info'}>
                      {r.source === 'user_recorded'
                        ? t('common.userRecordedBadge')
                        : t('common.demoBadge')}
                    </Badge>
                    <span className="cs-body font-bold">
                      BP: {r.systolicBp}/{r.diastolicBp} • HR: {r.heartRate} • Sugar: {r.bloodSugar}{' '}
                      • {r.weight} kg
                    </span>
                  </div>
                  <span className="cs-sm text-slate-600">{formatDateTime(r.timestamp)}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
