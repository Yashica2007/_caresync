import React, { createContext, useContext, useEffect, useState } from 'react';
import { createInitialDemoState } from '@/data/demoData';
import {
  loadCareSyncState,
  saveCareSyncState,
  STORAGE_KEYS,
} from '@/services/storageService';
import {
  AppNotification,
  CaregiverConnection,
  CareSyncState,
  ChatMessage,
  EmergencyAlert,
  HealthReading,
  LocationInfo,
  MedicineFrequency,
  MedicineRecord,
  MedicineStatus,
  NotificationPreferences,
  UserProfile,
} from '@/types/caresync';

interface MedicineInput {
  name: string;
  dosage: string;
  time24h: string;
  frequency: MedicineFrequency;
  notes?: string;
}

interface HealthReadingInput {
  heartRate: number;
  systolicBp: number;
  diastolicBp: number;
  bloodSugar: number;
  weight: number;
}

interface CareSyncContextValue {
  state: CareSyncState;
  addMedicine: (input: MedicineInput) => void;
  updateMedicine: (id: string, input: MedicineInput) => void;
  deleteMedicine: (id: string) => void;
  markMedicineStatus: (id: string, status: Extract<MedicineStatus, 'taken' | 'missed'>, actorName: string) => void;
  addHealthReading: (input: HealthReadingInput) => void;
  triggerSosAlert: (elderlyName: string, elderlyPhone: string, locOverride?: LocationInfo) => EmergencyAlert;
  acknowledgeSosAlert: (alertId: string, caregiverName: string) => void;
  updateLocation: (loc: Partial<LocationInfo>) => void;
  addCaregiver: (name: string, relation: string, phone: string, email: string) => void;
  linkCaregiverByCode: (code: string, caregiverName: string, phone: string, email: string) => boolean;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateNotificationPrefs: (prefs: Partial<NotificationPreferences>) => void;
  updateElderlyProfile: (updates: Partial<UserProfile>) => void;
  appendChatMessage: (msg: ChatMessage) => void;
  resetDemoData: () => void;
}

const CareSyncContext = createContext<CareSyncContextValue | undefined>(undefined);

function formatTime12h(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export const CareSyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CareSyncState>(() =>
    loadCareSyncState(createInitialDemoState)
  );

  const updateState = (updater: (prev: CareSyncState) => CareSyncState) => {
    setState((prev) => {
      const next = updater(prev);
      saveCareSyncState(next);
      return next;
    });
  };

  // Cross-tab demo sync using LocalStorage storage events
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.STATE && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue) as CareSyncState;
          setState(parsed);
        } catch {
          // Ignore malformed storage payload
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addMedicine = (input: MedicineInput) => {
    const now = new Date().toISOString();
    const newMed: MedicineRecord = {
      id: `med-${Date.now()}`,
      elderlyId: state.elderlyUser.id,
      name: input.name.trim(),
      dosage: input.dosage.trim(),
      time24h: input.time24h,
      timeLabel: formatTime12h(input.time24h),
      frequency: input.frequency,
      status: 'upcoming',
      notes: input.notes?.trim(),
      updatedAt: now,
    };

    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      type: 'medicine_reminder',
      titleKey: 'notif.medDueTitle',
      messageKey: 'notif.medDueBody',
      params: { name: newMed.name, time: newMed.timeLabel },
      timestamp: now,
      read: false,
      targetRoles: ['elderly', 'caregiver'],
    };

    updateState((prev) => ({
      ...prev,
      medicines: [...prev.medicines, newMed].sort((a, b) => a.time24h.localeCompare(b.time24h)),
      notifications: [notif, ...prev.notifications],
    }));
  };

  const updateMedicine = (id: string, input: MedicineInput) => {
    const now = new Date().toISOString();
    updateState((prev) => ({
      ...prev,
      medicines: prev.medicines
        .map((m) =>
          m.id === id
            ? {
                ...m,
                name: input.name.trim(),
                dosage: input.dosage.trim(),
                time24h: input.time24h,
                timeLabel: formatTime12h(input.time24h),
                frequency: input.frequency,
                notes: input.notes?.trim(),
                updatedAt: now,
              }
            : m
        )
        .sort((a, b) => a.time24h.localeCompare(b.time24h)),
    }));
  };

  const deleteMedicine = (id: string) => {
    updateState((prev) => ({
      ...prev,
      medicines: prev.medicines.filter((m) => m.id !== id),
    }));
  };

  const markMedicineStatus = (
    id: string,
    status: Extract<MedicineStatus, 'taken' | 'missed'>,
    actorName: string
  ) => {
    const now = new Date().toISOString();
    const target = state.medicines.find((m) => m.id === id);
    if (!target) return;

    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      type: status === 'taken' ? 'medicine_reminder' : 'medicine_missed',
      titleKey: status === 'taken' ? 'notif.medTakenTitle' : 'notif.medMissedTitle',
      messageKey: status === 'taken' ? 'notif.medTakenBody' : 'notif.medMissedBody',
      params: { name: target.name },
      timestamp: now,
      read: false,
      targetRoles: ['elderly', 'caregiver'],
    };

    updateState((prev) => ({
      ...prev,
      medicines: prev.medicines.map((m) =>
        m.id === id ? { ...m, status, updatedAt: now } : m
      ),
      medicineHistory: [
        {
          id: `hist-${Date.now()}`,
          medicineId: target.id,
          medicineName: target.name,
          dosage: target.dosage,
          action: status,
          timestamp: now,
          recordedBy: actorName,
        },
        ...prev.medicineHistory,
      ],
      notifications: [notif, ...prev.notifications],
    }));
  };

  const addHealthReading = (input: HealthReadingInput) => {
    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const entry: HealthReading = {
      id: `hr-${Date.now()}`,
      elderlyId: state.elderlyUser.id,
      dateLabel,
      timestamp: now.toISOString(),
      heartRate: input.heartRate,
      systolicBp: input.systolicBp,
      diastolicBp: input.diastolicBp,
      bloodSugar: input.bloodSugar,
      weight: input.weight,
      source: 'user_recorded',
    };

    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      type: 'health_update',
      titleKey: 'notif.healthAddedTitle',
      messageKey: 'notif.healthAddedBody',
      timestamp: now.toISOString(),
      read: false,
      targetRoles: ['elderly', 'caregiver'],
    };

    updateState((prev) => ({
      ...prev,
      healthReadings: [...prev.healthReadings, entry],
      notifications: [notif, ...prev.notifications],
    }));
  };

  const triggerSosAlert = (
    elderlyName: string,
    elderlyPhone: string,
    locOverride?: LocationInfo
  ): EmergencyAlert => {
    const now = new Date().toISOString();
    const loc = locOverride ?? state.location;
    const alert: EmergencyAlert = {
      id: `sos-${Date.now()}`,
      elderlyId: state.elderlyUser.id,
      elderlyName,
      elderlyPhone,
      createdAt: now,
      status: 'active',
      location: loc,
    };

    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      type: 'sos',
      titleKey: 'notif.sosTitle',
      messageKey: 'notif.sosBody',
      params: { name: elderlyName },
      timestamp: now,
      read: false,
      targetRoles: ['caregiver', 'elderly'],
    };

    updateState((prev) => ({
      ...prev,
      location: loc,
      emergencyAlerts: [alert, ...prev.emergencyAlerts],
      notifications: [notif, ...prev.notifications],
    }));

    return alert;
  };

  const acknowledgeSosAlert = (alertId: string, caregiverName: string) => {
    const now = new Date().toISOString();
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      type: 'sos',
      titleKey: 'notif.sosAckTitle',
      messageKey: 'notif.sosAckBody',
      params: { name: caregiverName },
      timestamp: now,
      read: false,
      targetRoles: ['elderly', 'caregiver'],
    };

    updateState((prev) => ({
      ...prev,
      emergencyAlerts: prev.emergencyAlerts.map((a) =>
        a.id === alertId
          ? {
              ...a,
              status: 'acknowledged',
              acknowledgedBy: caregiverName,
              acknowledgedAt: now,
            }
          : a
      ),
      notifications: [notif, ...prev.notifications],
    }));
  };

  const updateLocation = (loc: Partial<LocationInfo>) => {
    const now = new Date().toISOString();
    updateState((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        ...loc,
        updatedAt: now,
      },
    }));
  };

  const addCaregiver = (name: string, relation: string, phone: string, email: string) => {
    const now = new Date().toISOString();
    const caregiver: CaregiverConnection = {
      id: `cg-${Date.now()}`,
      name: name.trim(),
      relation: relation.trim(),
      phone: phone.trim(),
      email: email.trim(),
      status: 'connected',
      addedAt: now,
    };
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      type: 'family_update',
      titleKey: 'notif.familyConnectedTitle',
      messageKey: 'notif.familyConnectedBody',
      params: { name: caregiver.name },
      timestamp: now,
      read: false,
      targetRoles: ['elderly', 'caregiver'],
    };

    updateState((prev) => ({
      ...prev,
      caregivers: [...prev.caregivers, caregiver],
      notifications: [notif, ...prev.notifications],
    }));
  };

  const linkCaregiverByCode = (
    code: string,
    caregiverName: string,
    phone: string,
    email: string
  ): boolean => {
    if (code.trim().toUpperCase() !== state.elderlyUser.familyCode.toUpperCase()) {
      return false;
    }
    const alreadyExists = state.caregivers.some(
      (c) => c.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!alreadyExists) {
      addCaregiver(caregiverName || 'Family Caregiver', 'Family Member', phone, email);
    }
    return true;
  };

  const markNotificationRead = (id: string) => {
    updateState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    updateState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const updateNotificationPrefs = (prefs: Partial<NotificationPreferences>) => {
    updateState((prev) => ({
      ...prev,
      notificationPrefs: { ...prev.notificationPrefs, ...prefs },
    }));
  };

  const updateElderlyProfile = (updates: Partial<UserProfile>) => {
    updateState((prev) => ({
      ...prev,
      elderlyUser: { ...prev.elderlyUser, ...updates },
    }));
  };

  const appendChatMessage = (msg: ChatMessage) => {
    updateState((prev) => ({
      ...prev,
      chatMessages: [...prev.chatMessages, msg],
    }));
  };

  const resetDemoData = () => {
    const fresh = createInitialDemoState();
    saveCareSyncState(fresh);
    setState(fresh);
  };

  return (
    <CareSyncContext.Provider
      value={{
        state,
        addMedicine,
        updateMedicine,
        deleteMedicine,
        markMedicineStatus,
        addHealthReading,
        triggerSosAlert,
        acknowledgeSosAlert,
        updateLocation,
        addCaregiver,
        linkCaregiverByCode,
        markNotificationRead,
        markAllNotificationsRead,
        updateNotificationPrefs,
        updateElderlyProfile,
        appendChatMessage,
        resetDemoData,
      }}
    >
      {children}
    </CareSyncContext.Provider>
  );
};

export function useCareSync(): CareSyncContextValue {
  const ctx = useContext(CareSyncContext);
  if (!ctx) throw new Error('useCareSync must be used within CareSyncProvider');
  return ctx;
}
