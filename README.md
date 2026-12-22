# CareSync — AI-Powered Elderly Safety & Care App

**Tagline:** *One App. One Family. Safer Aging.*

CareSync is a responsive, elderly-first healthcare and safety web application built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui-style Radix components, and Recharts.

## Key Features
- **Elderly-First Accessibility:** Large readable typography (21px default body), 4 dynamic text-size settings (`A- Small`, `A Medium`, `A+ Large`, `Extra Large`), >=60px touch targets, high-contrast colors, keyboard focus rings, and Web Speech API Text-to-Speech (`Listen`) support.
- **6-Language Support:** Instant full-app switching across **English**, **தமிழ் (Tamil)**, **हिन्दी (Hindi)**, **తెలుగు (Telugu)**, **മലയാളം (Malayalam)**, and **ಕನ್ನಡ (Kannada)** with Unicode Noto Sans fonts and LocalStorage persistence.
- **Emergency SOS Flow:** High-visibility Emergency SOS button with confirmation dialog, browser geolocation capture (with graceful unavailable fallback), and live Caregiver Dashboard emergency cards (`CALL`, `VIEW LOCATION`, `ACKNOWLEDGE`).
- **Elderly & Caregiver Portals:**
  - **Elderly:** Dashboard, Medicine Management (add/edit/delete/mark taken or missed + history), Health Monitoring (manual entry + Recharts trends), CareSync AI Care Assistant (safe non-diagnostic multilingual demo responses), Location Sharing, and Family connections (`CARE-7429` invite code).
  - **Caregiver:** Emergency alert management, medicine & health monitoring, family linking via invite code, Notification Centre, and Settings.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS + Radix UI primitives + Lucide React
- React Router + Context API + LocalStorage (structured for future Firebase / Supabase & backend AI proxy integration)
- Recharts

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

> **Demo Mode Notice:** Persistence and authentication in this prototype use browser `LocalStorage` on the current device and do not connect to real emergency dispatch services.
