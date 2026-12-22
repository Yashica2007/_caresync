import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartPulse,
  History,
  MapPin,
  Phone,
  Pill,
  ShieldAlert,
  Siren,
  UserCheck,
  Users,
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
  FriendlyEmptyState,
  SkeletonCard,
} from '@/components/common/MotionPrimitives';
import { SpeakButton } from '@/components/common/SpeakButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { TranslationKey } from '@/i18n/translations';
import { formatDateTime, formatPhoneHref, isValidPhoneNumber } from '@/lib/utils';
import { EmergencyAlert } from '@/types/caresync';

export const CaregiverDashboardPage: React.FC = () => {
  const { currentUser } = useAuth();
  const { state, acknowledgeSosAlert, linkCaregiverByCode } = useCareSync();
  const { language, t } = useLanguage();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('overview');
  const [tabLoading, setTabLoading] = useState(false);
  const [locModalAlert, setLocModalAlert] = useState<EmergencyAlert | null>(null);
  const [inviteCode, setInviteCode] = useState('');
  const [joinMsg, setJoinMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const caregiverName = currentUser?.name || 'Arjun Kumar';
  const activeAlerts = state.emergencyAlerts.filter((a) => a.status === 'active');
  const takenCount = state.medicines.filter((m) => m.status === 'taken').length;
  const missedCount = state.medicines.filter((m) => m.status === 'missed').length;
  const latestHealth = state.healthReadings[state.healthReadings.length - 1];

  const chartData = state.healthReadings.map((r) => ({
    name: r.dateLabel,
    systolic: r.systolicBp,
    diastolic: r.diastolicBp,
    heartRate: r.heartRate,
    bloodSugar: r.bloodSugar,
  }));

  const handleTabChange = (nextTab: string) => {
    setActiveTab(nextTab);
    setTabLoading(true);
    window.setTimeout(() => setTabLoading(false), 180);
  };

  const handleAcknowledge = (alertId: string) => {
    acknowledgeSosAlert(alertId, caregiverName);
    showToast(t('notif.sosAckTitle'), 'success', t('notif.sosAckBody', { name: caregiverName }));
  };

  const handleJoinCode = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = linkCaregiverByCode(
      inviteCode,
      caregiverName,
      currentUser?.phone || '',
      currentUser?.email || ''
    );
    setJoinMsg({
      ok,
      text: ok ? t('caregiver.joinSuccess') : t('caregiver.joinInvalid'),
    });
    showToast(
      ok ? t('caregiver.joinSuccess') : t('caregiver.joinInvalid'),
      ok ? 'success' : 'warning'
    );
    if (ok) setInviteCode('');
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
          className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6"
        >
          {/* Header Banner */}
          <div className="cs-glass cs-hc-surface flex flex-wrap items-start justify-between gap-4 rounded-3xl border-2 border-purple-200 bg-gradient-to-r from-[#EDE9FE]/90 via-white/85 to-[#CCFBF1]/85 p-6 sm:p-8 shadow-lg">
            <div>
              <h1 className="cs-heading font-black text-[#0F172A]">{t('caregiver.title')}</h1>
              <p className="cs-body text-slate-700 cs-hc-muted mt-1">{t('caregiver.subtitle')}</p>
            </div>
            <SpeakButton
              id="caregiver-header-speak"
              text={`${t('caregiver.title')}. ${t('caregiver.subtitle')}`}
            />
          </div>

          {/* Local Browser Sync Transparency Notice */}
          <div className="cs-glass cs-hc-surface flex items-start gap-3 rounded-2xl border-2 border-sky-300 bg-[#E0F2FE]/85 p-4 cs-body font-semibold text-[#0F172A]">
            <AlertCircle className="h-6 w-6 shrink-0 text-[#0369A1] mt-0.5" />
            <span>{t('caregiver.localSyncNotice')}</span>
          </div>

          {/* Emergency Notification Cards */}
          <section id="caregiver-sos-section" aria-label="Emergency Alerts" className="space-y-4">
            {state.emergencyAlerts.length > 0 ? (
              state.emergencyAlerts.map((alert) => {
                const isActive = alert.status === 'active';
                const hasPhone = isValidPhoneNumber(alert.elderlyPhone);
                const hasCoords =
                  alert.location.latitude !== null && alert.location.longitude !== null;

                return (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <Card
                      className={
                        isActive
                          ? 'border-4 border-[#DC2626] bg-gradient-to-br from-rose-100/95 via-white/95 to-red-50 shadow-2xl'
                          : 'border-2 border-slate-300 bg-white/90'
                      }
                    >
                      <CardContent className="p-6 space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div
                              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${
                                isActive
                                  ? 'animate-heartbeat bg-gradient-to-br from-[#DC2626] to-[#F43F5E] text-white shadow-md'
                                  : 'bg-green-100 text-[#16A34A]'
                              }`}
                            >
                              {isActive ? (
                                <Siren className="h-9 w-9" />
                              ) : (
                                <CheckCircle2 className="h-9 w-9" />
                              )}
                            </div>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h2
                                  className={`cs-subheading font-black ${
                                    isActive ? 'text-[#DC2626]' : 'text-[#0F172A]'
                                  }`}
                                >
                                  {t('caregiver.emergencyBannerTitle')}
                                </h2>
                                <Badge variant={isActive ? 'danger' : 'success'}>
                                  {isActive
                                    ? t('caregiver.statusActive')
                                    : t('caregiver.statusAck')}
                                </Badge>
                              </div>

                              <p className="cs-lg font-bold text-[#0F172A]">
                                {t('caregiver.elderlyName')}: {alert.elderlyName}
                              </p>
                              <p className="cs-body text-slate-700">
                                {t('caregiver.alertTime')}: {formatDateTime(alert.createdAt)}
                              </p>
                              <p className="cs-body text-slate-700 flex flex-wrap items-center gap-2">
                                <MapPin className="h-5 w-5 text-[#0F766E]" />
                                <span>
                                  {t('caregiver.location')}:{' '}
                                  {hasCoords
                                    ? `${alert.location.latitude}, ${alert.location.longitude}`
                                    : alert.location.manualAddress || t('loc.statusUnavailable')}
                                </span>
                              </p>
                            </div>
                          </div>

                          <SpeakButton
                            id={`sos-card-speak-${alert.id}`}
                            text={`${t('caregiver.emergencyBannerTitle')}. ${alert.elderlyName}. ${
                              isActive ? t('caregiver.statusActive') : t('caregiver.statusAck')
                            }`}
                          />
                        </div>

                        <div className="flex flex-wrap gap-3">
                          {hasPhone ? (
                            <Button asChild variant="success" size="lg">
                              <a href={formatPhoneHref(alert.elderlyPhone)}>
                                <Phone className="h-6 w-6" />
                                <span>{t('caregiver.callBtn')}</span>
                              </a>
                            </Button>
                          ) : (
                            <Button disabled variant="outline" size="lg">
                              <Phone className="h-6 w-6" />
                              <span>{t('common.phoneNotConfigured')}</span>
                            </Button>
                          )}

                          <Button
                            variant="secondary"
                            size="lg"
                            onClick={() => setLocModalAlert(alert)}
                          >
                            <MapPin className="h-6 w-6 text-[#0F766E]" />
                            <span>{t('caregiver.viewLocBtn')}</span>
                          </Button>

                          {isActive && (
                            <Button
                              variant="destructive"
                              size="lg"
                              onClick={() => handleAcknowledge(alert.id)}
                            >
                              <CheckCircle2 className="h-6 w-6" />
                              <span>{t('caregiver.ackBtn')}</span>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            ) : (
              <FriendlyEmptyState
                icon={<CheckCircle2 className="h-8 w-8" />}
                title={t('caregiver.noActiveSos')}
              />
            )}
          </section>

          {/* Elderly Person's Profile Card */}
          <Card className="border-teal-200 bg-gradient-to-br from-[#CCFBF1]/65 via-white/85 to-[#EDE9FE]/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <UserCheck className="h-7 w-7 text-[#0F766E]" />
                <span>{t('caregiver.elderlyProfile')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="cs-lg font-extrabold text-[#0F172A]">
                  {state.elderlyUser.name}
                  {state.elderlyUser.age ? ` • ${state.elderlyUser.age}` : ''}
                </p>
                <p className="cs-body text-slate-700">
                  {state.elderlyUser.phone} • {state.elderlyUser.email}
                </p>
                <p className="cs-sm font-semibold text-[#0F766E]">
                  {t('family.inviteCodeLabel')}: {state.elderlyUser.familyCode}
                </p>
              </div>
              <div className="space-y-2 text-left sm:text-right">
                <Badge
                  variant={
                    state.location.status === 'available'
                      ? 'success'
                      : state.location.status === 'manual'
                        ? 'warning'
                        : 'danger'
                  }
                >
                  {state.location.status === 'available'
                    ? t('loc.statusAvailable')
                    : state.location.status === 'manual'
                      ? t('loc.statusManual')
                      : t('loc.statusUnavailable')}
                </Badge>
                <p className="cs-sm text-slate-600">
                  {state.location.latitude !== null
                    ? `${state.location.latitude}, ${state.location.longitude}`
                    : state.location.manualAddress || t('loc.statusUnavailable')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Interactive Summary Stats Cards */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleTabChange('family')}
              className="text-left cursor-pointer"
            >
              <Card className="h-full border-purple-200 bg-gradient-to-br from-[#EDE9FE]/90 to-white">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-[#5B21B6] font-bold cs-sm">
                    <Users className="h-6 w-6" />
                    <span>{t('caregiver.statConnected')}</span>
                  </div>
                  <p className="mt-2 text-3xl font-black">
                    <AnimatedCounter value={1} />
                  </p>
                  <p className="cs-sm text-slate-600">{state.elderlyUser.name}</p>
                </CardContent>
              </Card>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleTabChange('medicines')}
              className="text-left cursor-pointer"
            >
              <Card className="h-full border-emerald-200 bg-gradient-to-br from-[#DCFCE7] to-white">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-[#16A34A] font-bold cs-sm">
                    <Pill className="h-6 w-6" />
                    <span>{t('caregiver.statMedsTaken')}</span>
                  </div>
                  <p className="mt-2 text-3xl font-black">
                    <AnimatedCounter value={takenCount} /> / {state.medicines.length}
                  </p>
                </CardContent>
              </Card>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleTabChange('medicines')}
              className="text-left cursor-pointer"
            >
              <Card className="h-full border-amber-200 bg-gradient-to-br from-[#FFEDD5] to-white">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-amber-800 font-bold cs-sm">
                    <Clock className="h-6 w-6" />
                    <span>{t('caregiver.statMedsMissed')}</span>
                  </div>
                  <p className="mt-2 text-3xl font-black">
                    <AnimatedCounter value={missedCount} />
                  </p>
                </CardContent>
              </Card>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                document
                  .getElementById('caregiver-sos-section')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="text-left cursor-pointer"
            >
              <Card
                className={
                  activeAlerts.length > 0
                    ? 'h-full border-[#DC2626] bg-rose-50'
                    : 'h-full border-sky-200 bg-gradient-to-br from-[#E0F2FE] to-white'
                }
              >
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-[#DC2626] font-bold cs-sm">
                    <ShieldAlert className="h-6 w-6" />
                    <span>{t('caregiver.statAlerts')}</span>
                  </div>
                  <p className="mt-2 text-3xl font-black">
                    <AnimatedCounter value={activeAlerts.length} />
                  </p>
                </CardContent>
              </Card>
            </motion.button>
          </section>

          {/* Tabs with Skeleton Shimmer Transition */}
          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList>
              <TabsTrigger value="overview">{t('caregiver.tabOverview')}</TabsTrigger>
              <TabsTrigger value="medicines">{t('caregiver.tabMedicines')}</TabsTrigger>
              <TabsTrigger value="health">{t('caregiver.tabHealth')}</TabsTrigger>
              <TabsTrigger value="family">{t('caregiver.tabFamily')}</TabsTrigger>
            </TabsList>

            {tabLoading ? (
              <div className="mt-6 space-y-4">
                <SkeletonCard lines={3} />
              </div>
            ) : (
              <>
                <TabsContent value="overview" className="space-y-6">
                  {latestHealth && (
                    <Card>
                      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
                        <CardTitle>{t('home.healthStatusTitle')}</CardTitle>
                        <Badge variant="info">
                          {latestHealth.source === 'demo_seed'
                            ? t('common.demoBadge')
                            : t('common.userRecordedBadge')}
                        </Badge>
                      </CardHeader>
                      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="cs-hc-surface rounded-2xl border border-rose-200 bg-[#FFF1F2] p-4">
                          <p className="cs-sm font-bold text-[#DC2626]">{t('home.heartRate')}</p>
                          <p className="text-2xl font-extrabold">
                            {latestHealth.heartRate} {t('health.heartRateUnit')}
                          </p>
                        </div>
                        <div className="cs-hc-surface rounded-2xl border border-teal-200 bg-[#CCFBF1]/60 p-4">
                          <p className="cs-sm font-bold text-[#0F766E]">
                            {t('home.bloodPressure')}
                          </p>
                          <p className="text-2xl font-extrabold">
                            {latestHealth.systolicBp}/{latestHealth.diastolicBp} {t('health.bpUnit')}
                          </p>
                        </div>
                        <div className="cs-hc-surface rounded-2xl border border-sky-200 bg-[#E0F2FE] p-4">
                          <p className="cs-sm font-bold text-[#0369A1]">{t('home.bloodSugar')}</p>
                          <p className="text-2xl font-extrabold">
                            {latestHealth.bloodSugar} {t('health.sugarUnit')}
                          </p>
                        </div>
                        <div className="cs-hc-surface rounded-2xl border border-emerald-200 bg-[#DCFCE7] p-4">
                          <p className="cs-sm font-bold text-[#16A34A]">{t('home.weight')}</p>
                          <p className="text-2xl font-extrabold">
                            {latestHealth.weight} {t('health.weightUnit')}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <History className="h-6 w-6 text-[#7C3AED]" />
                          <CardTitle>{t('caregiver.recentActivities')}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {state.medicineHistory.slice(0, 5).map((entry) => (
                          <div
                            key={entry.id}
                            className="cs-hc-surface flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                          >
                            <div>
                              <p className="cs-body font-bold">{entry.medicineName}</p>
                              <p className="cs-sm text-slate-600">{entry.recordedBy}</p>
                            </div>
                            <Badge variant={entry.action === 'taken' ? 'success' : 'danger'}>
                              {entry.action === 'taken'
                                ? t('home.statusTaken')
                                : t('home.statusMissed')}
                            </Badge>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Bell className="h-6 w-6 text-[#0F766E]" />
                          <CardTitle>{t('home.recentNotifications')}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {state.notifications
                          .filter((n) => n.targetRoles.includes('caregiver'))
                          .slice(0, 5)
                          .map((n) => (
                            <div
                              key={n.id}
                              className="cs-hc-surface flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                            >
                              <div>
                                <p className="cs-body font-bold">
                                  {n.titleKey
                                    ? t(n.titleKey as TranslationKey, n.params)
                                    : n.customTitle}
                                </p>
                                <p className="cs-sm text-slate-700">
                                  {n.messageKey
                                    ? t(n.messageKey as TranslationKey, n.params)
                                    : n.customMessage}
                                </p>
                              </div>
                              <span className="cs-sm text-slate-500">
                                {formatDateTime(n.timestamp)}
                              </span>
                            </div>
                          ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="medicines">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('home.todaysMedicines')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {state.medicines.map((med) => (
                        <div
                          key={med.id}
                          className="cs-hc-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-slate-200 bg-[#F8FAFC] p-4"
                        >
                          <div>
                            <p className="cs-body font-extrabold">
                              {med.timeLabel} — {med.name}
                            </p>
                            <p className="cs-sm text-slate-700">{med.dosage}</p>
                          </div>
                          <Badge
                            variant={
                              med.status === 'taken'
                                ? 'success'
                                : med.status === 'missed'
                                  ? 'danger'
                                  : med.status === 'due_soon'
                                    ? 'warning'
                                    : 'info'
                            }
                          >
                            {med.status === 'taken'
                              ? t('home.statusTaken')
                              : med.status === 'missed'
                                ? t('home.statusMissed')
                                : med.status === 'due_soon'
                                  ? t('home.statusDueSoon')
                                  : t('home.statusUpcoming')}
                          </Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="health" className="space-y-6">
                  <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Activity className="h-6 w-6 text-[#0F766E]" />
                          <span>{t('health.bpChartTitle')}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line
                              type="monotone"
                              dataKey="systolic"
                              name={t('health.systolic')}
                              stroke="#7C3AED"
                              strokeWidth={3}
                              isAnimationActive
                            />
                            <Line
                              type="monotone"
                              dataKey="diastolic"
                              name={t('health.diastolic')}
                              stroke="#0F766E"
                              strokeWidth={3}
                              isAnimationActive
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <HeartPulse className="h-6 w-6 text-[#DC2626]" />
                          <span>{t('health.vitalsChartTitle')}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line
                              type="monotone"
                              dataKey="heartRate"
                              name={t('home.heartRate')}
                              stroke="#DC2626"
                              strokeWidth={3}
                              isAnimationActive
                            />
                            <Line
                              type="monotone"
                              dataKey="bloodSugar"
                              name={t('home.bloodSugar')}
                              stroke="#0284C7"
                              strokeWidth={3}
                              isAnimationActive
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="family" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('caregiver.joinWithCodeTitle')}</CardTitle>
                      <p className="cs-body text-slate-600">{t('caregiver.joinWithCodeDesc')}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <form onSubmit={handleJoinCode} className="flex flex-col gap-3 sm:flex-row">
                        <Input
                          value={inviteCode}
                          onChange={(e) => setInviteCode(e.target.value)}
                          placeholder="CARE-7429"
                          className="flex-1"
                        />
                        <Button type="submit" size="lg">
                          {t('caregiver.joinBtn')}
                        </Button>
                      </form>

                      {joinMsg && (
                        <p
                          className={`rounded-2xl p-4 cs-body font-bold ${
                            joinMsg.ok
                              ? 'bg-green-50 text-[#15803D] border border-green-300'
                              : 'bg-red-50 text-[#DC2626] border border-red-300'
                          }`}
                        >
                          {joinMsg.text}
                        </p>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>{t('family.title')}</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 sm:grid-cols-2">
                      {state.caregivers.map((cg) => (
                        <div
                          key={cg.id}
                          className="cs-hc-surface rounded-2xl border-2 border-slate-200 bg-[#F8FAFC] p-4 space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="cs-lg font-extrabold">{cg.name}</span>
                            <Badge variant="success">{t('family.connectedBadge')}</Badge>
                          </div>
                          <p className="cs-body text-[#0F766E] font-semibold">{cg.relation}</p>
                          <p className="cs-sm text-slate-700">{cg.phone}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>
              </>
            )}
          </Tabs>

          {/* Location Details Modal */}
          <Dialog open={!!locModalAlert} onOpenChange={(open) => !open && setLocModalAlert(null)}>
            <DialogContent>
              {locModalAlert && (
                <div className="space-y-4">
                  <DialogTitle>{t('caregiver.location')}</DialogTitle>
                  <DialogDescription>
                    {locModalAlert.elderlyName} • {formatDateTime(locModalAlert.createdAt)}
                  </DialogDescription>

                  {locModalAlert.location.latitude !== null &&
                  locModalAlert.location.longitude !== null ? (
                    <div className="space-y-3 rounded-2xl border-2 border-[#0F766E]/30 bg-[#CCFBF1]/40 p-4">
                      <p className="cs-body font-bold">
                        {t('loc.coordinates')}: {locModalAlert.location.latitude},{' '}
                        {locModalAlert.location.longitude}
                      </p>
                      <Button asChild variant="default" className="w-full">
                        <a
                          href={`https://www.openstreetmap.org/?mlat=${locModalAlert.location.latitude}&mlon=${locModalAlert.location.longitude}#map=16/${locModalAlert.location.latitude}/${locModalAlert.location.longitude}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink className="h-5 w-5" />
                          <span>{t('caregiver.viewLocBtn')}</span>
                        </a>
                      </Button>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 cs-body text-amber-950">
                      {locModalAlert.location.manualAddress || t('loc.statusUnavailable')}
                    </div>
                  )}

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setLocModalAlert(null)}
                  >
                    {t('common.close')}
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </motion.main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
