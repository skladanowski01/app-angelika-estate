'use client';

import { useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

export type EstateRoomId =
  | 'private-estates'
  | 'luxury-hospitality'
  | 'private-catering'
  | 'post-construction'
  | 'bespoke-concierge';

export interface RoomItem {
  readonly id: EstateRoomId;
  readonly index: string;
  readonly levelLabel: string;
  readonly title: string;
  readonly summary: string;
}

interface VillaBlueprintSceneProps {
  rooms: readonly RoomItem[];
}

interface RoomZone {
  readonly badge: string;
  /** Pozycja pinu i środka soczewki X-Ray na grafice (w %) */
  readonly pinX: number;
  readonly pinY: number;
  /** Promień odsłaniania ścian (w %) */
  readonly revealRadius: number;
  /** Ustawienie wirtualnej kamery GSAP */
  readonly scale: number;
  readonly xPercent: number;
  readonly yPercent: number;
  readonly rotateY: number;
}

const VILLA_EXTERIOR_SRC = '/images/villa/villa-blueprint.jpg';
const VILLA_INTERIOR_SRC = '/images/villa/villa-interior.jpg';

const ROOM_ZONES: Record<EstateRoomId, RoomZone> = {
  'private-estates': {
    badge: 'LEVEL 00 · SALON & RECEPTION',
    pinX: 72,
    pinY: 56,
    revealRadius: 23,
    scale: 1.52,
    xPercent: -17,
    yPercent: -6,
    rotateY: -3,
  },
  'luxury-hospitality': {
    badge: 'LEVEL 01 · MASTER SUITE & WARDROBE',
    pinX: 34,
    pinY: 43,
    revealRadius: 24,
    scale: 1.58,
    xPercent: 16,
    yPercent: 7,
    rotateY: 3,
  },
  'private-catering': {
    badge: 'LEVEL 00 · DINING & CATERING',
    pinX: 31,
    pinY: 59,
    revealRadius: 21,
    scale: 1.62,
    xPercent: 18,
    yPercent: -9,
    rotateY: 2.5,
  },
  'post-construction': {
    badge: 'OUTDOOR · POOL & DETAILING',
    pinX: 52,
    pinY: 73,
    revealRadius: 25,
    scale: 1.52,
    xPercent: -2,
    yPercent: -19,
    rotateY: -2,
  },
  'bespoke-concierge': {
    badge: 'LEVEL 01 · CONCIERGE & STUDY',
    pinX: 67,
    pinY: 40,
    revealRadius: 22,
    scale: 1.56,
    xPercent: -15,
    yPercent: 10,
    rotateY: -2.5,
  },
};

export function VillaBlueprintScene({ rooms }: VillaBlueprintSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const xrayLayerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const roomsKey = rooms.map((r) => r.title).join('|');
  const activeRoom = rooms[activeIndex] ?? rooms[0];
  const activeZone = activeRoom
    ? ROOM_ZONES[activeRoom.id] ?? ROOM_ZONES['private-estates']
    : ROOM_ZONES['private-estates'];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const container = containerRef.current;
        const camera = cameraRef.current;
        const xrayLayer = xrayLayerRef.current;
        if (!container || !camera || !xrayLayer) return;

        // Stan początkowy: pełna bryła willi przed odsłonięciem ścian
        gsap.set(camera, {
          scale: 1.02,
          xPercent: 0,
          yPercent: 0,
          rotateY: 0,
          transformPerspective: 1200,
          transformOrigin: '50% 50%',
        });

        const firstZone =
          rooms[0] ? ROOM_ZONES[rooms[0].id] : ROOM_ZONES['private-estates'];

        gsap.set(xrayLayer, {
          '--sx': `${firstZone.pinX}%`,
          '--sy': `${firstZone.pinY}%`,
          '--sr': '0%',
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top+=100',
            end: 'bottom bottom-=100',
            scrub: 1.1,
            onUpdate: (self) => {
              const idx = Math.min(
                rooms.length - 1,
                Math.floor(self.progress * rooms.length)
              );
              setActiveIndex((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        rooms.forEach((room, idx) => {
          const zone = ROOM_ZONES[room.id] ?? ROOM_ZONES['private-estates'];

          // 1. Płynny lot kamery na aktywny pokój
          tl.to(
            camera,
            {
              scale: zone.scale,
              xPercent: zone.xPercent,
              yPercent: zone.yPercent,
              rotateY: zone.rotateY,
              duration: 1,
              ease: 'power1.inOut',
            },
            idx
          );

          // 2. Soczewka X-Ray przesuwa się na pokój i odsłania jego wnętrze
          tl.to(
            xrayLayer,
            {
              '--sx': `${zone.pinX}%`,
              '--sy': `${zone.pinY}%`,
              '--sr': `${zone.revealRadius}%`,
              duration: 1,
              ease: 'power1.inOut',
            },
            idx
          );
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [roomsKey] }
  );

  const scrollToRoom = (index: number) => {
    const targetEl = stepRefs.current[index];
    if (!targetEl) return;
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const xrayMaskStyle = {
    '--sx': `${activeZone.pinX}%`,
    '--sy': `${activeZone.pinY}%`,
    '--sr': `${activeZone.revealRadius}%`,
    maskImage:
      'radial-gradient(circle var(--sr) at var(--sx) var(--sy), #000 58%, transparent 100%)',
    WebkitMaskImage:
      'radial-gradient(circle var(--sr) at var(--sx) var(--sy), #000 58%, transparent 100%)',
  } as CSSProperties;

  return (
    <section
      ref={containerRef}
      aria-label="Estate walkthrough"
      className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Scena Blueprint 2.5D z efektem X-Ray: mobile sticky u góry, desktop prawa kolumna */}
        <div className="sticky z-20 top-16 lg:order-2 lg:top-24 lg:col-span-7">
          <div className="relative p-4 overflow-hidden border border-hairline bg-obsidian sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 z-20 border border-chartreuse/15 sm:inset-3"
            />

            {/* Górny pasek HUD */}
            <div className="relative z-20 mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-stone sm:mb-4 sm:text-[11px]">
              <span>{activeZone.badge}</span>
              <span className="tabular-nums text-chartreuse">
                {activeRoom?.index ?? '01'} / 05
              </span>
            </div>

            {/* Okno kamery */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
              <div
                ref={cameraRef}
                className="relative w-full h-full will-change-transform"
              >
                {/* Warstwa 1: Zamknięta bryła zewnętrzna (lekko przygaszona) */}
                <Image
                  src={VILLA_EXTERIOR_SRC}
                  alt="Isometric architectural blueprint of a luxury L-shaped villa"
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover opacity-75"
                />

                {/* Warstwa 2: Odsłonięte wnętrze + podświetlone meble przez soczewkę X-Ray */}
                <div
                  ref={xrayLayerRef}
                  aria-hidden="true"
                  style={xrayMaskStyle}
                  className="absolute inset-0 z-10 pointer-events-none"
                >
                  <Image
                    src={VILLA_INTERIOR_SRC}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover brightness-125 contrast-110"
                  />
                </div>

                {/* Interaktywne piny HUD */}
                {rooms.map((room, idx) => {
                  const zone = ROOM_ZONES[room.id] ?? ROOM_ZONES['private-estates'];
                  const isActive = idx === activeIndex;

                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => scrollToRoom(idx)}
                      aria-label={`${room.index} ${room.title}`}
                      aria-current={isActive ? 'step' : undefined}
                      style={{ left: `${zone.pinX}%`, top: `${zone.pinY}%` }}
                      className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer group focus:outline-none"
                    >
                      {/* Płaski pierścień izometryczny */}
                      <span
                        aria-hidden="true"
                        style={{ transform: 'scaleY(0.6)' }}
                        className={`relative block h-7 w-7 rounded-full border transition-all duration-500 ${
                          isActive
                            ? 'border-chartreuse bg-chartreuse/20 shadow-[0_0_16px_rgba(207,214,97,0.55)]'
                            : 'border-stone/40 bg-obsidian/50 group-hover:border-chartreuse/70'
                        }`}
                      >
                        {isActive && (
                          <span className="absolute inset-0 animate-[ping_2.2s_ease-out_infinite] rounded-full border border-chartreuse/70" />
                        )}
                        <span
                          className={`absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors ${
                            isActive ? 'bg-chartreuse' : 'bg-stone/70'
                          }`}
                        />
                      </span>

                      {/* Etykieta numeru */}
                      <span
                        className={`pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap border px-1.5 py-0.5 text-[9px] font-medium tracking-[0.18em] transition-all duration-300 ${
                          isActive
                            ? 'border-chartreuse/70 bg-obsidian/90 text-chartreuse opacity-100'
                            : 'border-hairline bg-obsidian/70 text-stone opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {room.index}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Delikatna winieta wtapiająca krawędzie w #0E1110 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_58%,#0E1110_100%)]"
              />
            </div>

            {/* Dolna nawigacja */}
            <nav
              aria-label="Villa floor navigation"
              className="relative z-20 grid grid-cols-5 gap-2 mt-3 sm:mt-4"
            >
              {rooms.map((room, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => scrollToRoom(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className="group flex min-h-10 cursor-pointer flex-col justify-center gap-1.5 text-left"
                  >
                    <span
                      className={`block h-0.5 w-full transition-colors duration-300 ${
                        idx <= activeIndex
                          ? 'bg-chartreuse'
                          : 'bg-hairline group-hover:bg-stone/60'
                      }`}
                    />
                    <span
                      className={`text-[10px] uppercase tracking-[0.18em] transition-colors ${
                        isActive
                          ? 'text-chartreuse'
                          : 'text-stone group-hover:text-linen'
                      }`}
                    >
                      {room.index}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Lista usług po lewej (F-Pattern) */}
        <div className="space-y-6 lg:order-1 lg:col-span-5 lg:space-y-0">
          {rooms.map((room, index) => {
            const isActive = activeIndex === index;
            return (
              <article
                key={room.id}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                onClick={() => scrollToRoom(index)}
                className={`flex cursor-pointer flex-col justify-center rounded-none border p-5 transition-all duration-500 sm:p-6 lg:min-h-[78vh] lg:border-0 lg:border-l lg:py-12 lg:pl-8 ${
                  isActive
                    ? 'border-chartreuse bg-obsidian-soft/60 opacity-100 lg:bg-transparent'
                    : 'border-hairline bg-obsidian-soft/30 opacity-100 lg:bg-transparent lg:opacity-35 lg:hover:opacity-70'
                }`}
              >
                <span className="font-serif text-2xl tabular-nums text-chartreuse sm:text-3xl">
                  {room.index}
                </span>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-stone">
                  {room.levelLabel}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal text-balance text-linen sm:mt-3 sm:text-4xl">
                  {room.title}
                </h2>
                <p className="max-w-md mt-3 text-sm leading-relaxed text-pretty text-stone sm:mt-4 sm:text-base">
                  {room.summary}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
