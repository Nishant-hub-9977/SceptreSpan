import type { ReactNode, CSSProperties } from 'react';

import heroBg from '@assets/sceptrespan_background_1_1779867101631.png';
import governanceBg from '@assets/SceptreSPAN_2_1779868480439.png';
import simulatorBg from '@assets/SCEPTRESPAN_3_1779869770395.png';
import auditBg from '@assets/SCEPTRESPAN_4_1779869964673.png';

// ── Types ──────────────────────────────────────────────────────────────────────

export type CinematicVariant = 'hero' | 'governance' | 'simulator' | 'audit';

// ── Config ─────────────────────────────────────────────────────────────────────

const BG_SRC: Record<CinematicVariant, string> = {
  hero: heroBg,
  governance: governanceBg,
  simulator: simulatorBg,
  audit: auditBg,
};

const BG_POS: Record<CinematicVariant, string> = {
  hero: 'center right',
  governance: '70% center',
  simulator: 'center right',
  audit: 'center right',
};

// ── Background builder ─────────────────────────────────────────────────────────
//
// Uses two CSS background layers stacked on the wrapper element:
//   Layer 1 (top):   gradient veil using the theme's --background CSS variable
//                    → automatically adapts to light and dark mode
//   Layer 2 (bottom): the actual background image
//
// Because both layers are backgrounds on the wrapper div, they sit below all
// child HTML content with no z-index changes required.

function makeBackground(variant: CinematicVariant): CSSProperties {
  const img = `url(${BG_SRC[variant]})`;

  let veil: string;

  if (variant === 'hero') {
    // Solid background color on the left (safe zone for text) fading to
    // semi-transparent on the right so the schematic/robotic imagery shows through.
    veil = [
      `linear-gradient(`,
      `  to right,`,
      `  hsl(var(--background)) 0%,`,
      `  hsl(var(--background)) 38%,`,
      `  hsl(var(--background) / 0.60) 100%`,
      `)`,
    ].join('');
  } else {
    // Uniform semi-transparent veil — image shows subtly in card margins and
    // through the semi-transparent section backgrounds (bg-card/50, bg-card/60).
    veil = `linear-gradient(hsl(var(--background) / 0.82), hsl(var(--background) / 0.82))`;
  }

  return {
    backgroundImage: `${veil}, ${img}`,
    backgroundSize: '100% 100%, cover',
    backgroundPosition: `0 0, ${BG_POS[variant]}`,
    backgroundRepeat: 'no-repeat, no-repeat',
  };
}

// ── Component ──────────────────────────────────────────────────────────────────

interface CinematicSectionProps {
  variant: CinematicVariant;
  children: ReactNode;
  className?: string;
}

/**
 * Wraps a page section with a decorative atmospheric background image.
 *
 * The background is purely decorative (pointer-events: none is not needed here
 * because backgrounds never capture pointer events). Content is real HTML,
 * selectable, accessible, and semantically unchanged.
 *
 * Light / dark mode is handled automatically via the --background CSS variable.
 */
export function CinematicSection({ variant, children, className = '' }: CinematicSectionProps) {
  const bgStyle = makeBackground(variant);

  return (
    <div className={`relative ${className}`} style={bgStyle} data-cinematic={variant}>
      {children}
    </div>
  );
}
