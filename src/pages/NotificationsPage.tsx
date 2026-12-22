import React from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCheck, HeartPulse, Pill, Siren, Users } from 'lucide-react';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import { AnimatedPage, FloatingBackdrop, FriendlyEmptyState } from '@/components/common/MotionPrimitives';
import { SpeakButton } from '@/components/common/SpeakButton';
import { SubPageHeader } from '@/components/common/SubPageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { TranslationKey } from '@/i18n/translations';
import { formatDateTime } from '@/lib/utils';
import { NotificationType } from '@/types/caresync';

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case 'sos':
      return <Siren className="h-7 w-7 text-[#DC2626]" />;
    case 'medicine_missed':
      return <Pill className="h-7 w-7 text-[#F59E0B]" />;
    case 'medicine_reminder':
      return <Pill className="h-7 w-7 text-[#0F766E]" />;
    case 'health_update':
      return <HeartPulse className="h-7 w-7 text-[#0369A1]" />;
    default:
      return <Users className="h-7 w-7 text-[#16A34A]" />;
  }
}

export const NotificationsPage: React.FC = () => {
  const { currentUser } = useAuth();
  const { state, markNotificationRead, markAllNotificationsRead } = useCareSync();
  const { t } = useLanguage();

  const role = currentUser?.role || 'elderly';
  const items = state.notifications.filter((n) => n.targetRoles.includes(role));

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-6">
          <SubPageHeader
            title={t('notif.title')}
            subtitle={t('notif.subtitle')}
            speakId="notif-header"
          />

          <div className="flex justify-end">
            <Button variant="tealSoft" onClick={markAllNotificationsRead}>
              <CheckCheck className="h-6 w-6" />
              <span>{t('notif.markAllRead')}</span>
            </Button>
          </div>

          {items.length === 0 ? (
            <FriendlyEmptyState icon={<Bell className="h-8 w-8" />} title={t('notif.empty')} />
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => {
                const titleText = item.titleKey
                  ? t(item.titleKey as TranslationKey, item.params)
                  : item.customTitle || '';
                const bodyText = item.messageKey
                  ? t(item.messageKey as TranslationKey, item.params)
                  : item.customMessage || '';

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.04, 0.25) }}
                  >
                    <Card
                      onClick={() => !item.read && markNotificationRead(item.id)}
                      className={
                        item.type === 'sos'
                          ? 'border-2 border-[#DC2626] bg-rose-50/85'
                          : !item.read
                            ? 'border-2 border-[#7C3AED]/50 bg-gradient-to-r from-white to-[#F5F3FF]/60'
                            : 'border-slate-200 bg-white/85'
                      }
                    >
                      <CardContent className="flex flex-wrap items-start justify-between gap-4 p-5">
                        <div className="flex items-start gap-4">
                          <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100">
                            {getNotificationIcon(item.type)}
                          </div>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="cs-lg font-extrabold">{titleText}</h2>
                              {!item.read && <Badge variant="default">New</Badge>}
                            </div>
                            <p className="cs-body text-slate-700 cs-hc-muted">{bodyText}</p>
                            <p className="cs-sm text-slate-500">{formatDateTime(item.timestamp)}</p>
                          </div>
                        </div>

                        <SpeakButton
                          id={`notif-speak-${item.id}`}
                          text={`${titleText}. ${bodyText}`}
                        />
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
