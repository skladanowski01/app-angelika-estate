import { ArrowRight, Check } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

const SERVICE_KEYS = [
  'estates',
  'hospitality',
  'catering',
  'postConstruction',
  'concierge',
] as const;

export default async function ServicesPage() {
  const t = await getTranslations('servicesPage');

  const services = SERVICE_KEYS.map((key) => ({
    key,
    index: t(`items.${key}.index`),
    anchor: t(`items.${key}.anchor`),
    title: t(`items.${key}.title`),
    lead: t(`items.${key}.lead`),
    points: t.raw(`items.${key}.points`) as string[],
    isFeatured: key === 'catering',
  }));

  return (
    <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 sm:py-24 lg:px-8">
      {/* Nagłówek F-Pattern */}
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.24em] text-chartreuse">
          {t('eyebrow')}
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal leading-tight text-balance text-linen sm:text-6xl">
          {t('title')}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-pretty text-stone sm:text-lg">
          {t('subtitle')}
        </p>
      </header>

      {/* Szybkie kotwice (mobile-first, strefy dotyku min-h-12) */}
      <nav
        aria-label="Service sections"
        className="flex flex-wrap gap-2 py-4 mt-10 border-y border-hairline"
      >
        {services.map((service) => (
          <a
            key={service.key}
            href={`#${service.anchor}`}
            className={`inline-flex min-h-12 items-center gap-2 border px-4 text-xs uppercase tracking-[0.16em] transition-colors ${
              service.isFeatured
                ? 'border-chartreuse/70 bg-chartreuse/10 text-chartreuse hover:bg-chartreuse hover:text-obsidian'
                : 'border-hairline text-stone hover:border-chartreuse/50 hover:text-linen'
            }`}
          >
            <span className="font-serif text-sm">{service.index}</span>
            <span>{service.title}</span>
          </a>
        ))}
      </nav>

      {/* Lista 5 filarów */}
      <div className="mt-16 space-y-10">
        {services.map((service) => (
          <section
            key={service.key}
            id={service.anchor}
            className={`relative scroll-mt-24 border p-6 sm:p-10 lg:p-12 ${
              service.isFeatured
                ? 'border-chartreuse/60 bg-obsidian-soft'
                : 'border-hairline bg-obsidian-soft/40'
            }`}
          >
            {/* Wewnętrzna ramka architektoniczna dla wyróżnionego Cateringu */}
            {service.isFeatured && (
              <div
                aria-hidden="true"
                className="absolute border pointer-events-none inset-3 border-chartreuse/20"
              />
            )}

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Lewa kolumna: Numer, tytuł, lead (F-Pattern) */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-serif text-3xl text-chartreuse">
                    {service.index}
                  </span>
                  {service.isFeatured && (
                    <span className="border border-chartreuse/50 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-chartreuse">
                      {t('featuredBadge')}
                    </span>
                  )}
                </div>

                <h2 className="mt-4 font-serif text-3xl font-normal text-balance text-linen sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-pretty text-stone sm:text-base">
                  {service.lead}
                </p>
              </div>

              {/* Prawa kolumna: Konkretne punkty + CTA */}
              <div className="lg:col-span-7 lg:border-l lg:border-hairline lg:pl-10">
                <ul className="space-y-4">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-linen/90 sm:text-base"
                    >
                      <Check
                        size={18}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-chartreuse"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      service.isFeatured
                        ? 'bg-chartreuse text-obsidian hover:bg-chartreuse-hover'
                        : 'border border-hairline text-linen hover:border-chartreuse hover:text-chartreuse'
                    }`}
                  >
                    {t('inquireCta')}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
