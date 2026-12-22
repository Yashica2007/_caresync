import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const FloatingBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="cs-hc-bg-hide pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  >
    <div className="animate-mesh-float absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-[#A78BFA]/45 via-[#C4B5FD]/30 to-transparent blur-3xl" />
    <div
      className="animate-mesh-float absolute right-[-6rem] top-16 h-[30rem] w-[30rem] rounded-full bg-gradient-to-bl from-[#2DD4BF]/40 via-[#99F6E4]/30 to-transparent blur-3xl"
      style={{ animationDelay: '2s' }}
    />
    <div
      className="animate-mesh-float absolute bottom-[-7rem] left-1/4 h-[26rem] w-[26rem] rounded-full bg-gradient-to-tr from-[#FDA4AF]/40 via-[#FDBA74]/30 to-transparent blur-3xl"
      style={{ animationDelay: '4s' }}
    />
    <div
      className="animate-mesh-float absolute bottom-10 right-10 h-96 w-96 rounded-full bg-gradient-to-tl from-[#7DD3FC]/40 via-[#E0F2FE]/35 to-transparent blur-3xl"
      style={{ animationDelay: '6s' }}
    />
    <div
      className="animate-mesh-float absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#F0ABFC]/25 via-[#A5F3FC]/25 to-transparent blur-3xl"
      style={{ animationDelay: '3s' }}
    />
  </div>
);

export const AnimatedPage: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className={className}
  >
    {children}
  </motion.div>
);

export const AnimatedSection: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.38, delay, ease: 'easeOut' }}
    className={className}
  >
    {children}
  </motion.div>
);

export const AnimatedCounter: React.FC<{ value: number; suffix?: string; decimals?: number }> = ({
  value,
  suffix = '',
  decimals = 0,
}) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    let frame = 0;
    const start = display;
    const diff = value - start;
    if (Math.abs(diff) < 0.01) {
      setDisplay(value);
      return;
    }
    const steps = 18;
    const id = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / steps);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + diff * eased);
      if (progress >= 1) window.clearInterval(id);
    }, 22);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
};

export const VoiceWaveform: React.FC<{ active?: boolean; paused?: boolean; className?: string }> = ({
  active = true,
  paused = false,
  className,
}) => {
  const bars = [0, 0.15, 0.3, 0.1, 0.25];
  return (
    <span aria-hidden="true" className={cn('inline-flex h-5 items-center gap-0.5', className)}>
      {bars.map((delay, idx) => (
        <span
          key={idx}
          style={{
            animationDelay: `${delay}s`,
          }}
          className={cn(
            'inline-block w-1 rounded-full bg-current transition-all',
            active && !paused ? 'h-5 animate-wave-bar' : 'h-2 opacity-70'
          )}
        />
      ))}
    </span>
  );
};

export const SkeletonCard: React.FC<{ lines?: number }> = ({ lines = 3 }) => (
  <div className="cs-glass cs-hc-surface rounded-3xl border-2 border-purple-100 bg-white/75 p-6 shadow-sm space-y-3 animate-pulse">
    <div className="h-7 w-1/3 rounded-xl bg-gradient-to-r from-purple-200/70 to-teal-200/70" />
    {Array.from({ length: lines }).map((_, idx) => (
      <div
        key={idx}
        className="h-5 rounded-xl bg-slate-200/70"
        style={{ width: `${88 - idx * 14}%` }}
      />
    ))}
  </div>
);

export const FriendlyEmptyState: React.FC<{
  icon?: React.ReactNode;
  title: string;
  description?: string;
}> = ({ icon, title, description }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.97 }}
    animate={{ opacity: 1, scale: 1 }}
    className="cs-glass cs-hc-surface flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-purple-300 bg-gradient-to-br from-[#EDE9FE]/55 via-white/80 to-[#CCFBF1]/55 p-8 text-center"
  >
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#0F766E] text-white shadow-md">
      {icon ?? <Sparkles className="h-8 w-8" />}
    </div>
    <p className="cs-lg font-extrabold text-[#0F172A]">{title}</p>
    {description && <p className="cs-body text-slate-600 cs-hc-muted">{description}</p>}
  </motion.div>
);

export const FamilyCareIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 260 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={cn('w-full max-w-[240px]', className)}
  >
    <circle cx="130" cy="100" r="88" fill="url(#csOrbGrad)" opacity="0.95" />
    <rect x="44" y="54" width="172" height="108" rx="28" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
    <circle cx="95" cy="96" r="20" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
    <path d="M68 144C68 128 80 119 95 119C110 119 122 128 122 144" fill="#99F6E4" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
    <circle cx="163" cy="92" r="22" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="3" />
    <path d="M134 144C134 126 147 117 163 117C179 117 192 126 192 144" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
    <circle cx="130" cy="48" r="22" fill="#DC2626" />
    <path d="M130 37V59M119 48H141" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
    <defs>
      <linearGradient id="csOrbGrad" x1="30" y1="20" x2="220" y2="185" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A78BFA" stopOpacity="0.45" />
        <stop offset="0.5" stopColor="#2DD4BF" stopOpacity="0.45" />
        <stop offset="1" stopColor="#FDA4AF" stopOpacity="0.45" />
      </linearGradient>
    </defs>
  </svg>
);
