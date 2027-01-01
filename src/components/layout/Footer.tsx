import { ArrowUpRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export async function Footer() {
  const t = await getTranslations('footer');
  const tNav = await getTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-obsidian text-stone">
      <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Kolumna 1: Marka Angeliki */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-serif text-3xl tracking-widest text-chartreuse">
                AK
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-linen">
                Angelika Kowalska
              </span>
            </div>
            <p className="max-w-sm mt-4 text-sm leading-relaxed text-stone">
              {t('tagline')}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-chartreuse/90">
              {t('nda')}
            </p>
          </div>

          {/* Kolumna 2: Nawigacja */}
          <div className="md:col-span-3">
            <h2 className="text-xs uppercase tracking-[0.22em] text-linen">
              {t('navigation')}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/services" className="inline-flex items-center min-h-10 hover:text-chartreuse">
                  {tNav('services')}
                </Link>
              </li>
              <li>
                <Link href="/services#catering" className="inline-flex items-center min-h-10 hover:text-chartreuse">
                  {tNav('catering')}
                </Link>
              </li>
              <li>
                <Link href="/standards" className="inline-flex items-center min-h-10 hover:text-chartreuse">
                  {tNav('standards')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center min-h-10 hover:text-chartreuse">
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolumna 3: Bezpośredni kontakt */}
          <div className="md:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.22em] text-linen">
              {t('directContact')}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="mailto:akowalska.business@gmail.com"
                  className="inline-flex items-center transition-colors min-h-10 text-linen hover:text-chartreuse"
                >
                  akowalska.business@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+48698315875"
                  className="inline-flex items-center transition-colors min-h-10 hover:text-chartreuse"
                >
                  +48 698 315 875
                </a>
              </li>
              <li className="pt-1 text-xs uppercase tracking-[0.16em] text-stone">
                Isola Village · Nice · Monaco · Poland
              </li>
            </ul>
          </div>
        </div>

        {/* Dolny pasek + Twój dyskretny baner E-Pablo Studio */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 border-t mt-14 border-hairline sm:flex-row sm:items-center">
          <p className="text-xs tracking-wide text-stone">
            © {year} Angelika Kowalska. {t('rights')}
          </p>

          <a
            href="https://e-pablo.pl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-4 text-xs transition-colors border rounded-full group min-h-12 border-hairline bg-obsidian-soft hover:border-chartreuse/70"
          >
            <span className="uppercase tracking-[0.16em] text-stone">
              {t('craftedBy')}
            </span>
            <span className="w-px h-3 bg-hairline" aria-hidden="true" />
            <span className="font-semibold tracking-[0.14em] text-linen transition-colors group-hover:text-chartreuse">
              E-PABLO STUDIO
            </span>
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="text-chartreuse transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
