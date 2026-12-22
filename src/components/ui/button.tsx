import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 whitespace-normal text-center leading-snug max-w-full rounded-2xl font-bold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F766E]/40 disabled:pointer-events-none disabled:opacity-50 min-h-[60px] px-6 py-3 cs-lg cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-[#0F766E] text-white hover:bg-[#0D5F58] shadow-sm',
        secondary: 'bg-[#E0F2FE] text-[#0F172A] hover:bg-[#BAE6FD] border-2 border-[#7DD3FC]',
        tealSoft: 'bg-[#CCFBF1] text-[#0F766E] hover:bg-[#99F6E4] border-2 border-[#5EEAD4]',
        success: 'bg-[#16A34A] text-white hover:bg-[#15803D] shadow-sm',
        warning: 'bg-[#F59E0B] text-[#0F172A] hover:bg-[#D97706] shadow-sm',
        destructive: 'bg-[#DC2626] text-white hover:bg-[#B91C1C] shadow-md',
        outline: 'border-2 border-slate-300 bg-white text-[#0F172A] hover:bg-slate-100',
        ghost: 'bg-transparent text-[#0F172A] hover:bg-slate-100 min-h-[48px] px-4',
      },
      size: {
        default: 'min-h-[60px] px-6 py-3',
        sm: 'min-h-[48px] px-4 py-2 cs-body',
        lg: 'min-h-[68px] px-8 py-4 cs-lg',
        icon: 'min-h-[54px] min-w-[54px] p-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
