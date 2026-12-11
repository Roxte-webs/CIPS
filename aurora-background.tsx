"use client";
import React, { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}
export function AuroraBackground({ className, children, showRadialGradient = true, ...props }: AuroraBackgroundProps) {
  return <main className="relative w-full">
    <div className={cn('relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden bg-[#102f25] text-white transition-colors', className)} {...props}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className={cn(`absolute -inset-[10px] opacity-50 blur-[10px] will-change-transform
          [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]
          [--dark-gradient:repeating-linear-gradient(100deg,var(--black)_0%,var(--black)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--black)_16%)]
          [--aurora:repeating-linear-gradient(100deg,#f4cf45_10%,#9bd6a8_15%,#ef8b35_20%,#b8d8bb_25%,#f4cf45_30%)]
          [background-image:var(--dark-gradient),var(--aurora)] [background-size:300%,_200%] [background-position:50%_50%,50%_50%]
          after:absolute after:inset-0 after:animate-aurora after:[background-image:var(--dark-gradient),var(--aurora)] after:[background-size:200%,_100%] after:mix-blend-screen`,
          showRadialGradient && '[mask-image:radial-gradient(ellipse_at_55%_40%,black_5%,transparent_75%)]')} />
      </div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  </main>;
}
