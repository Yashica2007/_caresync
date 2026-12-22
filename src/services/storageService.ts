import { CareSyncState, LanguageCode, TextSizeOption, UserProfile } from '@/types/caresync';

/**
 * LocalStorage persistence adapter.
 *
 * Designed so this module can be swapped with Firebase (Firestore/Auth) or
 * Supabase (Postgres/Realtime/Auth) in production for true cross-device sync.
 */
export const STORAGE_KEYS = {
  STATE: 'caresync_demo_state_v1',
  LANGUAGE: 'caresync_language_v1',
  TEXT_SIZE: 'caresync_text_size_v1',
  HIGH_CONTRAST: 'caresync_high_contrast_v1',
  DARK_MODE: 'caresync_dark_mode_v1',
  TTS_ENABLED: 'caresync_tts_enabled_v1',
  SPEECH_RATE: 'caresync_speech_rate_v1',
  CURRENT_USER: 'caresync_current_user_v1',
  REGISTERED_USERS: 'caresync_registered_users_v1',
} as const;

export function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function loadLanguage(): LanguageCode {
  const val = safeReadJson<string>(STORAGE_KEYS.LANGUAGE, 'en');
  if (val === 'en' || val === 'ta' || val === 'hi' || val === 'te' || val === 'ml' || val === 'kn') {
    return val;
  }
  return 'en';
}

export function saveLanguage(lang: LanguageCode): void {
  safeWriteJson(STORAGE_KEYS.LANGUAGE, lang);
}

export function loadTextSize(): TextSizeOption {
  const val = safeReadJson<string>(STORAGE_KEYS.TEXT_SIZE, 'md');
  if (val === 'sm' || val === 'md' || val === 'lg' || val === 'xl') {
    return val;
  }
  return 'md';
}

export function saveTextSize(size: TextSizeOption): void {
  safeWriteJson(STORAGE_KEYS.TEXT_SIZE, size);
}

export function loadHighContrast(): boolean {
  return safeReadJson<boolean>(STORAGE_KEYS.HIGH_CONTRAST, false);
}

export function saveHighContrast(enabled: boolean): void {
  safeWriteJson(STORAGE_KEYS.HIGH_CONTRAST, enabled);
}

export function loadDarkMode(): boolean {
  return safeReadJson<boolean>(STORAGE_KEYS.DARK_MODE, false);
}

export function saveDarkMode(enabled: boolean): void {
  safeWriteJson(STORAGE_KEYS.DARK_MODE, enabled);
}

export function loadTtsEnabled(): boolean {
  return safeReadJson<boolean>(STORAGE_KEYS.TTS_ENABLED, true);
}

export function saveTtsEnabled(enabled: boolean): void {
  safeWriteJson(STORAGE_KEYS.TTS_ENABLED, enabled);
}

export function loadSpeechRate(): number {
  const val = safeReadJson<number>(STORAGE_KEYS.SPEECH_RATE, 0.95);
  return typeof val === 'number' && val >= 0.6 && val <= 1.5 ? val : 0.95;
}

export function saveSpeechRate(rate: number): void {
  safeWriteJson(STORAGE_KEYS.SPEECH_RATE, rate);
}

export function loadCurrentUser(): UserProfile | null {
  return safeReadJson<UserProfile | null>(STORAGE_KEYS.CURRENT_USER, null);
}

export function saveCurrentUser(user: UserProfile | null): void {
  if (!user) {
    window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    return;
  }
  safeWriteJson(STORAGE_KEYS.CURRENT_USER, user);
}

export function loadRegisteredUsers(): UserProfile[] {
  return safeReadJson<UserProfile[]>(STORAGE_KEYS.REGISTERED_USERS, []);
}

export function saveRegisteredUsers(users: UserProfile[]): void {
  safeWriteJson(STORAGE_KEYS.REGISTERED_USERS, users);
}

export function loadCareSyncState(fallbackFactory: () => CareSyncState): CareSyncState {
  const saved = safeReadJson<CareSyncState | null>(STORAGE_KEYS.STATE, null);
  if (!saved || !saved.elderlyUser || !Array.isArray(saved.medicines)) {
    const initial = fallbackFactory();
    saveCareSyncState(initial);
    return initial;
  }
  return saved;
}

export function saveCareSyncState(state: CareSyncState): void {
  safeWriteJson(STORAGE_KEYS.STATE, state);
}
