import React, { createContext, useContext, useState } from 'react';
import { DEMO_CAREGIVER_USER, DEMO_ELDERLY_USER } from '@/data/demoData';
import {
  loadCurrentUser,
  loadRegisteredUsers,
  saveCurrentUser,
  saveRegisteredUsers,
} from '@/services/storageService';
import { UserProfile, UserRole } from '@/types/caresync';

interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  familyCode?: string;
}

interface AuthContextValue {
  currentUser: UserProfile | null;
  loginAsDemo: (role: UserRole) => UserProfile;
  loginWithCredentials: (email: string, role: UserRole, nameFallback?: string) => UserProfile;
  registerAccount: (payload: RegisterPayload) => UserProfile;
  updateCurrentUserProfile: (updates: Partial<UserProfile>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Demo Authentication Context.
 * Clearly separated from production authentication (Firebase Auth / Supabase Auth).
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => loadCurrentUser());

  const persistUser = (user: UserProfile | null) => {
    setCurrentUser(user);
    saveCurrentUser(user);
  };

  const loginAsDemo = (role: UserRole): UserProfile => {
    const profile = role === 'elderly' ? { ...DEMO_ELDERLY_USER } : { ...DEMO_CAREGIVER_USER };
    persistUser(profile);
    return profile;
  };

  const loginWithCredentials = (
    email: string,
    role: UserRole,
    nameFallback?: string
  ): UserProfile => {
    const registered = loadRegisteredUsers();
    const existing = registered.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.role === role
    );
    if (existing) {
      persistUser(existing);
      return existing;
    }

    const demoMatch =
      role === 'elderly'
        ? { ...DEMO_ELDERLY_USER, email: email.trim() || DEMO_ELDERLY_USER.email }
        : { ...DEMO_CAREGIVER_USER, email: email.trim() || DEMO_CAREGIVER_USER.email };

    if (nameFallback && nameFallback.trim()) {
      demoMatch.name = nameFallback.trim();
    }
    persistUser(demoMatch);
    return demoMatch;
  };

  const registerAccount = (payload: RegisterPayload): UserProfile => {
    const newUser: UserProfile = {
      id: `${payload.role}-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      role: payload.role,
      familyCode: payload.familyCode?.trim().toUpperCase() || 'CARE-7429',
      emergencyContactName: payload.role === 'elderly' ? 'Arjun Kumar' : undefined,
      emergencyContactPhone: payload.role === 'elderly' ? '+91 98401 99887' : undefined,
      connectedElderlyIds: payload.role === 'caregiver' ? ['elderly-1'] : undefined,
    };

    const existing = loadRegisteredUsers();
    saveRegisteredUsers([...existing, newUser]);
    persistUser(newUser);
    return newUser;
  };

  const updateCurrentUserProfile = (updates: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    persistUser(updated);
  };

  const logout = () => {
    persistUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loginAsDemo,
        loginWithCredentials,
        registerAccount,
        updateCurrentUserProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
