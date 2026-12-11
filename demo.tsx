"use client";
import { motion } from 'framer-motion';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
export function AuroraBackgroundDemo(){return <AuroraBackground><motion.div initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} transition={{duration:.8,ease:'easeOut'}} className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 py-24 text-center"><p className="text-xs font-bold uppercase tracking-[.3em] text-sun">A place to discover your potential</p><h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">Curious minds.<br/><span className="text-sun">Bright futures.</span></h1><p className="max-w-2xl text-base text-white/80 md:text-xl">A joyful, ambitious learning community where every student is encouraged to explore, create and make a difference.</p><LiquidButton variant="gold" size="xl">Explore admissions ↗</LiquidButton></motion.div></AuroraBackground>}
