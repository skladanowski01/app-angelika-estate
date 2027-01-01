import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';

const PILLAR_KEYS = ['hospitality', 'karcher', 'nda'] as const;

export default async function StandardsPage() {
  const t = await getTranslations('standardsPage');

  const pillars = PILLAR_KEYS.map((key) => ({
    key,
    index: t(`pillars.${key}.index`),
    title: t(`pillars.${key}.title`),
    description: t(`pillars.${key}.description`),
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

      {/* 3 Filary Standardów */}
      <section
        aria-label="Core quality standards"
        className="grid grid-cols-1 gap-6 mt-16 md:grid-cols-3"
      >
        {pillars.map((pillar) => (
          <article
            key={pillar.key}
            className="relative p-8 border border-hairline bg-obsidian-soft/50"
          >
            <span className="font-serif text-3xl text-chartreuse">
              {pillar.index}
            </span>
            <h2 className="mt-4 font-serif text-2xl font-normal text-balance text-linen">
              {pillar.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-pretty text-stone">
              {pillar.description}
            </p>
          </article>
        ))}
      </section>

      {/* Interaktywny suwak Przed / Po (pod oryginalne zdjęcia realizacji) */}
      <section className="pt-16 mt-20 border-t border-hairline">
        <div className="max-w-2xl mb-8">
          <h2 className="font-serif text-3xl font-normal text-linen sm:text-4xl">
            {t('sliderTitle')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-pretty text-stone sm:text-base">
            {t('sliderSubtitle')}
          </p>
        </div>

        <BeforeAfterSlider
          beforeSrc="/images/work/before.jpg"
          afterSrc="/images/work/after.jpg"
          beforeLabel={t('beforeLabel')}
          afterLabel={t('afterLabel')}
          ariaLabel={t('sliderAria')}
        />
      </section>

      {/* Dolne CTA */}
      <section className="flex flex-col items-start justify-between gap-6 p-8 mt-20 border border-hairline bg-obsidian-soft sm:flex-row sm:items-center sm:p-10">
        <h2 className="max-w-xl font-serif text-2xl font-normal text-balance text-linen sm:text-3xl">
          {t('ctaTitle')}
        </h2>
        <Link
          href="/contact"
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-chartreuse px-7 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-chartreuse-hover"
        >
          {t('ctaButton')}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
