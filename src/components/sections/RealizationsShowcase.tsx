import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';

interface ShowcaseCard {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly location: string;
  readonly imageSrc: string;
  readonly variant: 'arch' | 'editorial';
}

const SHOWCASE_ITEMS: readonly ShowcaseCard[] = [
  {
    id: 'estate',
    tag: '01 · Housekeeping & Linen',
    title: 'Private Villa Turnover & Wardrobe Architecture',
    location: 'Nice · Monaco',
    imageSrc: '/images/work/estate.jpg',
    variant: 'editorial',
  },
  {
    id: 'catering',
    tag: '02 · Private Catering',
    title: 'Evening Dining Setup & Discreet Guest Service',
    location: 'Côte d’Azur',
    imageSrc: '/images/work/catering.jpg',
    variant: 'arch',
  },
  {
    id: 'detailing',
    tag: '03 · Steam & Automotive',
    title: 'Kärcher Deep Sanitisation & Interior Detailing',
    location: 'Poland · France',
    imageSrc: '/images/work/detailing.jpg',
    variant: 'editorial',
  },
];

export function RealizationsShowcase() {
  return (
    <section
      aria-label="Selected realizations"
      className="py-24 border-t border-hairline bg-obsidian"
    >
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 mb-16 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-chartreuse">
              Portfolio · Original Work
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-balance text-linen sm:text-5xl">
              Craftsmanship in every detail
            </h2>
          </div>

          <Link
            href="/standards"
            className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap text-xs uppercase tracking-[0.18em] text-stone transition-colors hover:text-chartreuse"
          >
            View all standards
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* Galeria z rytmem kuratorskim (środkowa karta: łuk Belle Époque) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start md:pb-12">
          {SHOWCASE_ITEMS.map((item, idx) => {
            const isArch = item.variant === 'arch';
            const shapeClass = isArch
              ? 'rounded-t-[180px] rounded-b-none'
              : 'rounded-none';
            const innerShapeClass = isArch
              ? 'rounded-t-[168px] rounded-b-none'
              : 'rounded-none';

            return (
              <article
                key={item.id}
                className={`group relative flex min-h-[480px] flex-col justify-end overflow-hidden border border-hairline bg-obsidian-soft p-8 transition-colors duration-500 hover:border-chartreuse/60 ${shapeClass} ${
                  idx === 1 ? 'md:translate-y-10' : ''
                }`}
              >
                {/* Oryginalne zdjęcie realizacji w tle */}
                <div
                  aria-hidden="true"
                  style={{ backgroundImage: `url(${item.imageSrc})` }}
                  className="absolute inset-0 transition-transform duration-1000 ease-out bg-center bg-cover group-hover:scale-105"
                />

                {/* Gradient WCAG 2.2 AA pod czytelność tekstu */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/15"
                />

                {/* Wewnętrzna, artystyczna ramka architektoniczna 1px */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-3 border border-chartreuse/20 transition-colors duration-500 group-hover:border-chartreuse/55 ${innerShapeClass}`}
                />

                {/* Subtelne znaczniki narożne (tylko na kartach editorial) */}
                {!isArch && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute w-3 h-3 border-t border-l pointer-events-none left-3 top-3 border-chartreuse/70"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute w-3 h-3 border-t border-r pointer-events-none right-3 top-3 border-chartreuse/70"
                    />
                  </>
                )}

                {/* Treść (F-Pattern) */}
                <div className="relative z-10 pt-24">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-chartreuse">
                    {item.tag}
                  </p>
                  <h3 className="mt-3 text-balance font-serif text-2xl font-normal leading-snug text-linen sm:text-[26px]">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between pt-4 mt-5 border-t border-hairline/80">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-stone">
                      {item.location}
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="text-chartreuse transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
