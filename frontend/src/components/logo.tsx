import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * SkillConnect Official Vector Logo Symbol — Modern Isometric Nexus Prism
 * 
 * Precision-crafted 3D isometric hyper-prism representing the 3 core pillars of SkillConnect:
 * - Top Facet: Radiant graduation apex diamond (Skills & Academic Excellence)
 * - Left Facet: Vibrant energetic orange plate (Microservices & Engineering Architecture)
 * - Right Facet: High-contrast theme plate (Full-Stack React & Cloud Connectivity)
 * 
 * 100% transparent background — seamlessly blends into both light (#fafaf9) and dark (#09090b) themes.
 * Zero background boxes, zero awkward loops — pure minimalist enterprise geometry.
 * 
 */
export function SkillConnectIcon({ className, size = 32 }: { className?: string; size?: number }) {
  const still = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={{ scale: 0.95 }}
      animate={{ scale: 1 }}
      whileHover={still ? undefined : { scale: 1.08, rotate: 1.5 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={cn('inline-flex items-center justify-center shrink-0 select-none text-foreground', className)}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="overflow-visible"
      >
        <defs>
          {/* Top Diamond Apex Gradient */}
          <linearGradient id="scTopApex" x1="7" y1="5" x2="41" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="40%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>

          {/* Left Engineering Pillar Gradient */}
          <linearGradient id="scLeftPillar" x1="7" y1="17" x2="23" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="60%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>

          {/* Right Connectivity Pillar Gradient */}
          <linearGradient id="scRightPillar" x1="25" y1="17" x2="41" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.75" />
          </linearGradient>

          {/* Core Spark Radial Glow */}
          <radialGradient id="scCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fdba74" stopOpacity="0.8" />
          </radialGradient>
        </defs>

        {/* 1. Top Diamond Apex: Graduation Cap Mortarboard in 3D Isometric View */}
        <polygon
          points="24,4.5 41.5,14.5 24,24.5 6.5,14.5"
          fill="url(#scTopApex)"
        />

        {/* Inner Diamond Inset Accent for Crisp Depth */}
        <polygon
          points="24,8.5 36.5,14.5 24,20.5 11.5,14.5"
          fill="#ffffff"
          fillOpacity="0.22"
        />

        {/* 2. Left Isometric Facet: Microservices Foundation Plate */}
        <polygon
          points="6.5,17 23,26.5 23,42.5 6.5,33"
          fill="url(#scLeftPillar)"
        />

        {/* 3. Right Isometric Facet: Adaptive Theme Plate (Light: Charcoal, Dark: Pure White/Silver) */}
        <polygon
          points="25,26.5 41.5,17 41.5,33 25,42.5"
          fill="url(#scRightPillar)"
        />

        {/* Central Apex Knowledge Node */}
        <circle
          cx="24"
          cy="14.5"
          r="2.5"
          fill="#ffffff"
          className="shadow-sm"
        />

        {/* Precision Connection Accent Ribbons */}
        <path
          d="M24 24.5V26.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="opacity-40"
        />
      </svg>
    </motion.div>
  );
}

/**
 * Wordmark for SkillConnect — Dual-font lockup (Montserrat + Caveat cursive orange)
 */
export function SkillConnectWordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline gap-0.5 font-montserrat font-extrabold text-xl tracking-tight leading-none', className)}>
      <span className="text-foreground">Skill</span>
      <span
        className="text-[1.22em] font-bold leading-none text-orange-500 dark:text-orange-400"
        style={{ fontFamily: "'Caveat', cursive" }}
      >
        Connect
      </span>
    </span>
  );
}

/**
 * Complete SkillConnect Brand Logo Component
 * Fits cleanly into headers, footers, auth cards, and modals.
 */
export function Logo({
  wordmark = true,
  className,
  size = 32
}: {
  wordmark?: boolean;
  className?: string;
  size?: number;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 group cursor-pointer select-none', className)}>
      <SkillConnectIcon size={size} />
      {wordmark && <SkillConnectWordmark />}
    </span>
  );
}

export default Logo;
