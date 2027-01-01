'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { gsap } from '@/lib/gsap';


export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === 'pl' ? 'en' : 'pl';

 const router = useRouter();

  // Płynne pojawienie się treści po zmianie języka
  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.set(main, { opacity: 1, clearProps: 'transform' });
      return;
    }

    gsap.fromTo(
      main,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.38,
        ease: 'power2.out',
        clearProps: 'transform', // Kluczowe: nie blokuje position: sticky w scenie willi
      }
    );
  }, [locale]);

  const handleLocaleSwitch = () => {
    const main = document.getElementById('main-content');
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!main || prefersReduced) {
      router.replace(pathname, { locale: nextLocale, scroll: false });
      return;
    }

    gsap.to(main, {
      opacity: 0,
      y: -6,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        router.replace(pathname, { locale: nextLocale, scroll: false });
      },
    });
  };

  const navItems = [
    { href: '/services', label: t('services') },
    { href: '/services#catering', label: t('catering') },
    { href: '/standards', label: t('standards') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-obsidian/90 backdrop-blur-md">
<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
  {/* Lewa kolumna: Logo */}
  <Link
    href="/"
    className="flex items-center gap-3 transition-colors min-h-12 shrink-0 justify-self-start text-linen hover:text-chartreuse"
  >
    <span className="font-serif text-2xl tracking-widest text-chartreuse">
      AK
    </span>
    <span className="hidden whitespace-nowrap text-xs uppercase tracking-[0.2em] text-stone lg:inline">
      Angelika Kowalska
    </span>
  </Link>

  {/* Środkowa kolumna: Nawigacja Desktop (zawsze idealnie na środku) */}
  <nav aria-label="Primary" className="items-center justify-center hidden gap-6 md:flex">
    {navItems.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className="whitespace-nowrap py-2 text-xs uppercase tracking-[0.18em] text-stone transition-colors hover:text-linen"
      >
        {item.label}
      </Link>
    ))}
  </nav>

  {/* Prawa kolumna: Język + CTA o stałej szerokości */}
  <div className="flex items-center justify-end gap-2 shrink-0 justify-self-end">
    <button
      type="button"
      onClick={handleLocaleSwitch}
      aria-label={`Switch language to ${nextLocale.toUpperCase()}`}
      className="flex items-center justify-center text-xs font-medium tracking-widest uppercase transition-colors cursor-pointer min-h-12 min-w-12 text-stone hover:text-chartreuse"
      >
        {nextLocale.toUpperCase()}
    </button>


    <button
      type="button"
      onClick={() => setMenuOpen((prev) => !prev)}
      aria-expanded={menuOpen}
      aria-controls="mobile-menu"
      aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
      className="flex items-center justify-center min-h-12 min-w-12 text-linen md:hidden"
    >
      {menuOpen ? <X size={22} /> : <Menu size={22} />}
    </button>
  </div>
</div>


      {/* Szuflada Mobile */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="px-4 pt-3 pb-6 border-t border-hairline bg-obsidian md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center text-sm uppercase tracking-[0.18em] text-linen transition-colors hover:text-chartreuse"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-chartreuse text-xs font-semibold uppercase tracking-[0.16em] text-obsidian"
          >
            {t('cta')}
          </Link>
        </nav>
      )}
    </header>
  );
}
