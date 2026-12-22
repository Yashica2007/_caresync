import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BellRing, Check, CheckCircle2, Clock, Edit3, History, Pill, Plus, Trash2, XCircle } from 'lucide-react';
import { AppFooter } from '@/components/common/AppFooter';
import { AppHeader } from '@/components/common/AppHeader';
import { useCareSync } from '@/contexts/CareSyncContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import {
  AnimatedPage,
  FloatingBackdrop,
  FriendlyEmptyState,
} from '@/components/common/MotionPrimitives';
import { SpeakButton } from '@/components/common/SpeakButton';
import { SubPageHeader } from '@/components/common/SubPageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { formatDateTime } from '@/lib/utils';
import { MedicineFrequency, MedicineRecord } from '@/types/caresync';

export const MedicinesPage: React.FC = () => {
  const { currentUser } = useAuth();
  const { state, addMedicine, updateMedicine, deleteMedicine, markMedicineStatus } = useCareSync();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time24h, setTime24h] = useState('09:00');
  const [frequency, setFrequency] = useState<MedicineFrequency>('daily_morning');
  const [notes, setNotes] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const actorName = currentUser?.name || state.elderlyUser.name;
  const upcomingList = state.medicines.filter(
    (m) => m.status === 'due_soon' || m.status === 'upcoming'
  );

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDosage('');
    setTime24h('09:00');
    setFrequency('daily_morning');
    setNotes('');
    setShowForm(false);
  };

  const startEdit = (med: MedicineRecord) => {
    setEditingId(med.id);
    setName(med.name);
    setDosage(med.dosage);
    setTime24h(med.time24h);
    setFrequency(med.frequency);
    setNotes(med.notes || '');
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim()) return;
    if (editingId) {
      updateMedicine(editingId, { name, dosage, time24h, frequency, notes });
      showToast(t('settings.savedToast'), 'success', name);
    } else {
      addMedicine({ name, dosage, time24h, frequency, notes });
      showToast(t('med.addNew'), 'success', name);
    }
    resetForm();
  };

  const handleMark = (med: MedicineRecord, status: 'taken' | 'missed') => {
    markMedicineStatus(med.id, status, actorName);
    const msg =
      status === 'taken'
        ? t('notif.medTakenBody', { name: med.name })
        : t('notif.medMissedBody', { name: med.name });
    setFeedbackMsg(msg);
    showToast(
      status === 'taken' ? t('notif.medTakenTitle') : t('notif.medMissedTitle'),
      status === 'taken' ? 'success' : 'warning',
      msg
    );
    window.setTimeout(() => setFeedbackMsg(null), 3200);
  };

  const freqLabel = (f: MedicineFrequency) => {
    switch (f) {
      case 'daily_morning':
        return t('med.freqMorning');
      case 'daily_afternoon':
        return t('med.freqAfternoon');
      case 'daily_night':
        return t('med.freqNight');
      case 'twice_daily':
        return t('med.freqTwice');
      default:
        return t('med.freqAsNeeded');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingBackdrop />
      <AppHeader />

      <AnimatedPage className="flex-1">
        <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
          <SubPageHeader title={t('med.title')} subtitle={t('med.subtitle')} speakId="med-header" />

          <AnimatePresence>
            {feedbackMsg && (
              <motion.div
                role="status"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="flex items-center gap-3 rounded-2xl border-2 border-[#0F766E] bg-gradient-to-r from-[#CCFBF1] to-[#E0F2FE] p-4 cs-body font-extrabold text-[#0F172A] shadow-md"
              >
                <CheckCircle2 className="h-7 w-7 text-[#16A34A] shrink-0" />
                <span>{feedbackMsg}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Upcoming Reminders Highlight */}
          {upcomingList.length > 0 && (
            <Card className="border-amber-300 bg-gradient-to-r from-amber-50 via-white to-orange-50/70">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white">
                    <BellRing className="h-6 w-6" />
                  </div>
                  <CardTitle>{t('home.upcomingReminders')}</CardTitle>
                </div>
                <SpeakButton
                  id="upcoming-reminders-speak"
                  text={upcomingList.map((m) => `${m.timeLabel}: ${m.name}, ${m.dosage}`).join('. ')}
                />
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                {upcomingList.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border-2 border-amber-200 bg-white px-4 py-3 cs-body font-bold shadow-sm"
                  >
                    <span className="text-[#0369A1]">{m.timeLabel}</span> • {m.name}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          <div className="flex justify-end">
            <Button
              onClick={() => {
                if (showForm) resetForm();
                else setShowForm(true);
              }}
              size="lg"
              className="bg-gradient-to-r from-[#0F766E] to-[#7C3AED] text-white shadow-md"
            >
              <Plus className="h-6 w-6" />
              <span>{showForm ? t('common.cancel') : t('med.addNew')}</span>
            </Button>
          </div>

          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Card className="border-2 border-[#7C3AED] bg-gradient-to-br from-white via-[#F5F3FF]/60 to-[#CCFBF1]/40">
                  <CardHeader>
                    <CardTitle>{editingId ? t('med.editTitle') : t('med.addNew')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="med-name" className="mb-1.5 block cs-body font-bold">
                          {t('med.name')}
                        </label>
                        <Input
                          id="med-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="med-dosage" className="mb-1.5 block cs-body font-bold">
                          {t('med.dosage')}
                        </label>
                        <Input
                          id="med-dosage"
                          value={dosage}
                          onChange={(e) => setDosage(e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="med-time" className="mb-1.5 block cs-body font-bold">
                          {t('med.time')}
                        </label>
                        <Input
                          id="med-time"
                          type="time"
                          value={time24h}
                          onChange={(e) => setTime24h(e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="med-freq" className="mb-1.5 block cs-body font-bold">
                          {t('med.frequency')}
                        </label>
                        <select
                          id="med-freq"
                          value={frequency}
                          onChange={(e) => setFrequency(e.target.value as MedicineFrequency)}
                          className="flex min-h-[60px] w-full rounded-2xl border-2 border-slate-300 bg-white px-4 py-3 cs-body text-[#0F172A] focus-visible:border-[#0F766E]"
                        >
                          <option value="daily_morning">{t('med.freqMorning')}</option>
                          <option value="daily_afternoon">{t('med.freqAfternoon')}</option>
                          <option value="daily_night">{t('med.freqNight')}</option>
                          <option value="twice_daily">{t('med.freqTwice')}</option>
                          <option value="as_needed">{t('med.freqAsNeeded')}</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="med-notes" className="mb-1.5 block cs-body font-bold">
                          {t('med.notes')}
                        </label>
                        <Input
                          id="med-notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </div>

                      <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
                        <Button type="submit" size="lg">
                          {t('common.save')}
                        </Button>
                        <Button type="button" variant="outline" size="lg" onClick={resetForm}>
                          {t('common.cancel')}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Medicine List */}
          <Card className="border-teal-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Pill className="h-7 w-7 text-[#0F766E]" />
                <CardTitle>{t('home.todaysMedicines')}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {state.medicines.length === 0 ? (
                <FriendlyEmptyState icon={<Pill className="h-8 w-8" />} title={t('med.empty')} />
              ) : (
                state.medicines.map((med) => (
                  <motion.div
                    key={med.id}
                    layout
                    className={`cs-hc-surface rounded-2xl border-2 p-5 space-y-4 transition-colors ${
                      med.status === 'taken'
                        ? 'border-emerald-300 bg-emerald-50/70'
                        : med.status === 'missed'
                          ? 'border-red-300 bg-rose-50/80'
                          : 'border-slate-200 bg-gradient-to-r from-[#F8FAFC] to-[#E0F2FE]/35'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#E0F2FE] px-3 py-1 cs-body font-extrabold text-[#0369A1]">
                            <Clock className="h-5 w-5" />
                            {med.timeLabel}
                          </span>
                          <Badge variant="neutral">{freqLabel(med.frequency)}</Badge>
                          {med.status === 'taken' && (
                            <Badge variant="success">{t('home.statusTaken')}</Badge>
                          )}
                          {med.status === 'due_soon' && (
                            <Badge variant="warning">{t('home.statusDueSoon')}</Badge>
                          )}
                          {med.status === 'missed' && (
                            <Badge variant="danger">{t('home.statusMissed')}</Badge>
                          )}
                          {med.status === 'upcoming' && (
                            <Badge variant="info">{t('home.statusUpcoming')}</Badge>
                          )}
                        </div>
                        <h3 className="cs-lg font-extrabold">{med.name}</h3>
                        <p className="cs-body text-slate-700 cs-hc-muted">{med.dosage}</p>
                        {med.notes && <p className="cs-sm text-slate-600">{med.notes}</p>}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <SpeakButton
                          id={`med-speak-${med.id}`}
                          text={`${med.timeLabel}. ${med.name}. ${med.dosage}. ${med.notes ?? ''}`}
                        />
                        <Button variant="outline" size="sm" onClick={() => startEdit(med)}>
                          <Edit3 className="h-5 w-5" />
                          <span>{t('common.edit')}</span>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteMedicine(med.id)}
                          className="text-[#DC2626] border-red-200 hover:bg-red-50"
                        >
                          <Trash2 className="h-5 w-5" />
                          <span>{t('common.delete')}</span>
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant={med.status === 'taken' ? 'success' : 'outline'}
                        onClick={() => handleMark(med, 'taken')}
                      >
                        <Check className="h-6 w-6" />
                        <span>{t('home.taken')}</span>
                      </Button>
                      <Button
                        variant={med.status === 'missed' ? 'destructive' : 'outline'}
                        onClick={() => handleMark(med, 'missed')}
                      >
                        <XCircle className="h-6 w-6" />
                        <span>{t('home.missed')}</span>
                      </Button>
                    </div>
                  </motion.div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Medicine History */}
          <Card className="border-purple-200">
            <CardHeader>
              <div className="flex items-center gap-3">
                <History className="h-7 w-7 text-[#7C3AED]" />
                <CardTitle>{t('med.historyTitle')}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {state.medicineHistory.length === 0 ? (
                <FriendlyEmptyState
                  icon={<History className="h-8 w-8" />}
                  title={t('med.noHistory')}
                />
              ) : (
                state.medicineHistory.slice(0, 12).map((entry) => (
                  <div
                    key={entry.id}
                    className="cs-hc-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <p className="cs-body font-bold">{entry.medicineName}</p>
                      <p className="cs-sm text-slate-600">
                        {entry.dosage} • {entry.recordedBy}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={entry.action === 'taken' ? 'success' : 'danger'}>
                        {entry.action === 'taken' ? t('home.statusTaken') : t('home.statusMissed')}
                      </Badge>
                      <span className="cs-sm text-slate-500">{formatDateTime(entry.timestamp)}</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </main>
      </AnimatedPage>

      <AppFooter />
    </div>
  );
};
