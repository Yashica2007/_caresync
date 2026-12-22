import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-bold cs-sm border',
  {
    variants: {
      variant: {
        default: 'bg-[#CCFBF1] text-[#0F766E] border-[#5EEAD4]',
        info: 'bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]',
        success: 'bg-green-100 text-[#15803D] border-green-300',
        warning: 'bg-amber-100 text-amber-900 border-amber-300',
        danger: 'bg-red-100 text-[#DC2626] border-red-300',
        neutral: 'bg-slate-100 text-slate-700 border-slate-300',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge: React.FC<BadgeProps> = ({ className, variant, ...props }) => (
  <span className={cn(badgeVariants({ variant }), className)} {...props} />
);
