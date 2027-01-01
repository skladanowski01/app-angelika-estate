'use client';

import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  ariaLabel: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  ariaLabel,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-obsidian-soft select-none">
      {/* Warstwa PO (tło bazowe — pełna szerokość) */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${afterSrc})` }}
        className="absolute inset-0 bg-center bg-cover bg-obsidian-soft"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-obsidian/70 via-transparent to-chartreuse/10" />
      </div>

      {/* Warstwa PRZED (przycinana przez clip-path — zero reflow, czyste GPU) */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: `url(${beforeSrc})`,
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
        className="absolute inset-0 bg-center bg-cover bg-obsidian"
      >
        <div className="absolute inset-0 bg-obsidian/55" />
      </div>

      {/* Wewnętrzna ramka architektoniczna */}
      <div
        aria-hidden="true"
        className="absolute border pointer-events-none inset-3 border-chartreuse/25"
      />

      {/* Etykiety Przed / Po */}
      <span className="pointer-events-none absolute left-6 top-6 z-10 border border-hairline bg-obsidian/85 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-stone">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-6 top-6 z-10 border border-chartreuse/60 bg-obsidian/85 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-chartreuse">
        {afterLabel}
      </span>

      {/* Pionowa linia podziału + uchwyt 48x48px (M3 / WCAG) */}
      <div
        aria-hidden="true"
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 z-10 w-px -translate-x-1/2 pointer-events-none bg-chartreuse"
      >
        <div className="absolute flex items-center justify-center w-12 h-12 -translate-x-1/2 -translate-y-1/2 border rounded-full shadow-lg left-1/2 top-1/2 border-chartreuse bg-obsidian text-chartreuse">
          <MoveHorizontal size={18} />
        </div>
      </div>

      {/* Natywny suwak dostępny dla myszy, dotyku i klawiatury */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        aria-label={ariaLabel}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}
