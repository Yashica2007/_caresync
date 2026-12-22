import * as React from 'react';
import { cn } from '@/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        'flex min-h-[60px] w-full rounded-2xl border-2 border-slate-300 bg-white px-4 py-3 cs-body text-[#0F172A] placeholder:text-slate-400 focus-visible:outline-none focus-visible:border-[#0F766E] focus-visible:ring-4 focus-visible:ring-[#0F766E]/25 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = 'Input';

export { Input };
