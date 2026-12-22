export type LanguageCode = 'en' | 'ta' | 'hi' | 'te' | 'ml' | 'kn';

export type TextSizeOption = 'sm' | 'md' | 'lg' | 'xl';

export type UserRole = 'elderly' | 'caregiver';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  age?: number;
  relation?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  familyCode: string;
  connectedElderlyIds?: string[];
}

export type MedicineStatus = 'taken' | 'due_soon' | 'upcoming' | 'missed';

export type MedicineFrequency =
  | 'daily_morning'
  | 'daily_afternoon'
  | 'daily_night'
  | 'twice_daily'
  | 'as_needed';

export interface MedicineRecord {
  id: string;
  elderlyId: string;
  name: string;
  dosage: string;
  time24h: string;
  timeLabel: string;
  frequency: MedicineFrequency;
  status: MedicineStatus;
  notes?: string;
  updatedAt: string;
}

export interface MedicineHistoryEntry {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  action: 'taken' | 'missed';
  timestamp: string;
  recordedBy: string;
}

export interface HealthReading {
  id: string;
  elderlyId: string;
  dateLabel: string;
  timestamp: string;
  heartRate: number;
  systolicBp: number;
  diastolicBp: number;
  bloodSugar: number;
  weight: number;
  source: 'user_recorded' | 'demo_seed';
}

export interface LocationInfo {
  latitude: number | null;
  longitude: number | null;
  accuracy?: number;
  manualAddress?: string;
  status: 'available' | 'manual' | 'unavailable';
  sharingEnabled: boolean;
  updatedAt: string;
}

export type EmergencyAlertStatus = 'active' | 'acknowledged';

export interface EmergencyAlert {
  id: string;
  elderlyId: string;
  elderlyName: string;
  elderlyPhone: string;
  createdAt: string;
  status: EmergencyAlertStatus;
  location: LocationInfo;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

export type NotificationType =
  | 'sos'
  | 'medicine_reminder'
  | 'medicine_missed'
  | 'health_update'
  | 'family_update';

export interface AppNotification {
  id: string;
  type: NotificationType;
  titleKey?: string;
  messageKey?: string;
  customTitle?: string;
  customMessage?: string;
  params?: Record<string, string>;
  timestamp: string;
  read: boolean;
  targetRoles: UserRole[];
}

export interface CaregiverConnection {
  id: string;
  name: string;
  relation: string;
  phone: string;
  email: string;
  status: 'connected' | 'pending';
  addedAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: LanguageCode;
}

export interface NotificationPreferences {
  medicineReminders: boolean;
  missedMedicineAlerts: boolean;
  sosSoundAlerts: boolean;
  healthCheckReminders: boolean;
}

export interface CareSyncState {
  elderlyUser: UserProfile;
  caregivers: CaregiverConnection[];
  medicines: MedicineRecord[];
  medicineHistory: MedicineHistoryEntry[];
  healthReadings: HealthReading[];
  emergencyAlerts: EmergencyAlert[];
  notifications: AppNotification[];
  location: LocationInfo;
  notificationPrefs: NotificationPreferences;
  chatMessages: ChatMessage[];
}
