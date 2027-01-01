import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

interface TimelineEntry {
  period: string;
  role: string;
  place: string;
  description: string;
}

interface CredentialEntry {
  label: string;
  value: string;
}

export default async function AboutPage() {
  const t = await getTranslations('aboutPage');
  const timeline = t.raw('timeline') as TimelineEntry[];
  const credentials = t.raw('credentials') as CredentialEntry[];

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

      {/* Główna siatka: Oś czasu po lewej + Kwalifikacje po prawej */}
      <div className="grid grid-cols-1 gap-12 pt-12 mt-16 border-t border-hairline lg:grid-cols-12">
        {/* Oś doświadczenia */}
        <section aria-label={t('timelineTitle')} className="lg:col-span-8">
          <h2 className="text-xs uppercase tracking-[0.22em] text-chartreuse">
            {t('timelineTitle')}
          </h2>

          <ol className="pl-6 mt-8 space-y-8 border-l border-hairline sm:pl-8">
            {timeline.map((item) => (
              <li key={`${item.period}-${item.place}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-chartreuse bg-obsidian sm:-left-[37px]"
                />
                <p className="font-serif text-xl tabular-nums text-chartreuse">
                  {item.period}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-normal text-linen">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone">
                  {item.place}
                </p>
                <p className="max-w-2xl mt-3 text-sm leading-relaxed text-pretty text-stone sm:text-base">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Panel kwalifikacji (Sticky na desktopie) */}
        <aside className="lg:col-span-4">
          <div className="p-8 border border-hairline bg-obsidian-soft lg:sticky lg:top-24">
            <h2 className="text-xs uppercase tracking-[0.22em] text-chartreuse">
              {t('credentialsTitle')}
            </h2>

            <dl className="mt-6 divide-y divide-hairline">
              {credentials.map((cred) => (
                <div key={cred.label} className="py-4 first:pt-0 last:pb-0">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-stone">
                    {cred.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-linen">
                    {cred.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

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
