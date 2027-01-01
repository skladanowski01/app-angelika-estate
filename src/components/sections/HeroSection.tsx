import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export async function HeroSection() {
  const t = await getTranslations('hero');

  return (
    <section className="relative border-b border-hairline">
      <div className="px-4 pb-16 mx-auto max-w-7xl pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <p className="text-xs uppercase tracking-[0.24em] text-chartreuse">
          {t('locations')}
        </p>

        <p className="mt-3 text-xs uppercase tracking-[0.18em] text-stone">
          {t('eyebrow')}
        </p>

        <h1 className="mt-5 max-w-4xl font-serif text-4xl font-normal leading-[1.08] tracking-tight text-linen sm:text-6xl lg:text-7xl">
          {t('title')}
        </h1>

        <p className="max-w-2xl mt-6 text-base leading-relaxed text-stone sm:text-lg">
          {t('subtitle')}
        </p>

        <div className="flex flex-col gap-3 mt-10 sm:flex-row sm:items-center">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-chartreuse px-7 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-chartreuse-hover"
          >
            {t('primaryCta')}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <Link
            href="/standards"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-hairline px-7 text-xs font-medium uppercase tracking-[0.16em] text-linen transition-colors hover:border-chartreuse hover:text-chartreuse"
          >
            {t('secondaryCta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
