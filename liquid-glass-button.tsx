"use client";
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva('inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 disabled:pointer-events-none disabled:opacity-50', {
  variants: { variant: { default:'bg-forest text-white hover:bg-leaf', destructive:'bg-red-600 text-white hover:bg-red-700', cool:'border border-white/20 bg-gradient-to-b from-leaf to-forest text-white shadow-lg shadow-forest/30 hover:brightness-110', outline:'border border-forest/20 bg-transparent text-forest hover:bg-forest/5', secondary:'bg-sun text-forest hover:bg-yellow-300', ghost:'text-forest hover:bg-forest/5', link:'text-forest underline-offset-4 hover:underline' },
    size: { default:'h-10 px-5 py-2', sm:'h-8 px-3 text-xs', lg:'h-12 px-7', icon:'h-10 w-10' } }, defaultVariants:{variant:'default',size:'default'}
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild=false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({variant,size,className}))} ref={ref} {...props}/>;
});
Button.displayName = 'Button';

const liquidbuttonVariants = cva('relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 disabled:pointer-events-none disabled:opacity-50', {
  variants:{variant:{default:'bg-white/10 text-white backdrop-blur-xl hover:bg-white/20',primary:'bg-transparent text-forest hover:scale-105',gold:'bg-sun/90 text-forest shadow-lg shadow-yellow-500/20 hover:bg-yellow-300',success:'bg-leaf/90 text-white shadow-lg shadow-green-900/20 hover:bg-leaf',outline:'border border-white/40 bg-white/10 text-white backdrop-blur-xl hover:bg-white/20'},
  size:{default:'h-10 px-5',sm:'h-8 px-4 text-xs',lg:'h-12 px-7',xl:'h-14 px-9 text-base',xxl:'h-16 px-10 text-lg',icon:'size-10'}},defaultVariants:{variant:'default',size:'xxl'}
});
export function LiquidButton({className,variant,size,asChild=false,children,...props}: React.ComponentProps<'button'> & VariantProps<typeof liquidbuttonVariants> & {asChild?:boolean}) {
  const Comp = asChild ? Slot : 'button';
  return <Comp data-slot="button" className={cn('group relative isolate overflow-hidden',liquidbuttonVariants({variant,size,className}))} {...props}>
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] border border-white/40 bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,.45),0_8px_28px_rgba(0,0,0,.14)] backdrop-blur-xl"/>
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-gradient-to-br from-white/25 via-transparent to-black/10 opacity-80"/>
    <span className="relative z-10">{children}</span>
  </Comp>;
}
export { buttonVariants, liquidbuttonVariants };

type ColorVariant = 'default'|'primary'|'success'|'error'|'gold'|'bronze';
interface MetalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: ColorVariant }
const metalColors: Record<ColorVariant,{outer:string;inner:string;button:string;text:string}> = {
 default:{outer:'from-neutral-800 to-neutral-400',inner:'from-white via-neutral-500 to-neutral-200',button:'from-neutral-500 to-neutral-700',text:'text-white'},
 primary:{outer:'from-forest to-emerald-300',inner:'from-emerald-100 via-forest to-emerald-200',button:'from-leaf to-forest',text:'text-white'},
 success:{outer:'from-emerald-900 to-emerald-300',inner:'from-emerald-100 via-emerald-800 to-emerald-200',button:'from-emerald-400 to-emerald-700',text:'text-white'},
 error:{outer:'from-red-950 to-red-300',inner:'from-red-100 via-red-800 to-red-200',button:'from-red-400 to-red-700',text:'text-white'},
 gold:{outer:'from-yellow-800 to-yellow-200',inner:'from-yellow-100 via-yellow-700 to-yellow-200',button:'from-yellow-300 to-yellow-700',text:'text-white'},
 bronze:{outer:'from-orange-950 to-orange-300',inner:'from-orange-100 via-orange-800 to-orange-200',button:'from-orange-300 to-orange-700',text:'text-white'}
};
export const MetalButton = React.forwardRef<HTMLButtonElement,MetalButtonProps>(({children,className,variant='default',...props},ref)=>{
 const [pressed,setPressed]=React.useState(false); const [hovered,setHovered]=React.useState(false); const c=metalColors[variant];
 return <span className={cn('inline-flex rounded-xl bg-gradient-to-b p-[2px] shadow-lg transition-all duration-200',c.outer,pressed?'translate-y-[2px]':'hover:-translate-y-0.5')}>
  <span className={cn('rounded-[10px] bg-gradient-to-b p-[2px]',c.inner)}>
   <button ref={ref} className={cn('relative inline-flex h-11 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b px-6 text-sm font-bold shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-yellow-300',c.button,c.text,className)} {...props}
    onMouseDown={e=>{setPressed(true);props.onMouseDown?.(e)}} onMouseUp={e=>{setPressed(false);props.onMouseUp?.(e)}} onMouseLeave={e=>{setPressed(false);setHovered(false);props.onMouseLeave?.(e)}} onMouseEnter={e=>{setHovered(true);props.onMouseEnter?.(e)}} onTouchStart={e=>{setPressed(true);props.onTouchStart?.(e)}} onTouchEnd={e=>{setPressed(false);props.onTouchEnd?.(e)}}>
    <span aria-hidden="true" className={cn('pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-opacity duration-300',pressed?'opacity-30':'opacity-0')}/>{children || 'Button'}{hovered&&!pressed&&<span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white/5"/>}
   </button>
  </span>
 </span>
});
MetalButton.displayName='MetalButton';
