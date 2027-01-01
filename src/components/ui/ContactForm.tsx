'use client';

import { useState, type FormEvent } from 'react';
import { Check, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { FormStatus } from '@/lib/types';

const SERVICE_KEYS = [
  'estates',
  'hospitality',
  'catering',
  'postConstruction',
  'concierge',
] as const;

const LOCATION_KEYS = ['pl', 'fr', 'mc'] as const;

export function ContactForm() {
  const t = useTranslations('contact');
  const [selectedServices, setSelectedServices] = useState<string[]>(['catering']);
  const [location, setLocation] = useState<(typeof LOCATION_KEYS)[number]>('mc');
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });

  const toggleService = (key: string) => {
    setSelectedServices((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ state: 'submitting' });

    // Tu w kolejnym kroku podepniemy prawdziwy endpoint (np. Resend / Formspree / Server Action)
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus({ state: 'success', message: t('successMessage') });
  };

  if (status.state === 'success') {
    return (
      <div
        role="status"
        className="p-8 border rounded-none border-chartreuse/60 bg-obsidian-soft text-linen"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-chartreuse text-obsidian">
          <Check size={22} aria-hidden="true" />
        </div>
        <p className="mt-5 font-serif text-2xl text-linen">{status.message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Wybór usług (kafelki M3 >= 48px) */}
      <fieldset>
        <legend className="text-xs uppercase tracking-[0.2em] text-chartreuse">
          {t('serviceLabel')}
        </legend>
        <div className="flex flex-wrap gap-3 mt-4">
          {SERVICE_KEYS.map((key) => {
            const active = selectedServices.includes(key);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(key)}
                className={`min-h-12 cursor-pointer border px-5 text-left text-xs uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-chartreuse bg-chartreuse text-obsidian font-semibold'
                    : 'border-hairline bg-obsidian-soft text-linen hover:border-chartreuse/60'
                }`}
              >
                {t(`services.${key}`)}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Wybór kraju: Polska / Francja / Monako */}
      <fieldset>
        <legend className="text-xs uppercase tracking-[0.2em] text-chartreuse">
          {t('locationLabel')}
        </legend>
        <div className="grid grid-cols-3 gap-3 mt-4 sm:max-w-md">
          {LOCATION_KEYS.map((loc) => {
            const active = location === loc;
            return (
              <button
                key={loc}
                type="button"
                aria-pressed={active}
                onClick={() => setLocation(loc)}
                className={`min-h-12 cursor-pointer border text-xs uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? 'border-chartreuse bg-chartreuse/15 text-chartreuse font-semibold'
                    : 'border-hairline bg-obsidian-soft text-stone hover:text-linen'
                }`}
              >
                {t(`locations.${loc}`)}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Pola tekstowe z wyraźnymi etykietami (WCAG 2.2 AA) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs uppercase tracking-[0.16em] text-stone"
          >
            {t('nameLabel')}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className="w-full px-4 mt-2 text-sm border min-h-12 border-hairline bg-obsidian-soft text-linen placeholder:text-stone/60 focus:border-chartreuse"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs uppercase tracking-[0.16em] text-stone"
          >
            {t('emailLabel')}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="w-full px-4 mt-2 text-sm border min-h-12 border-hairline bg-obsidian-soft text-linen placeholder:text-stone/60 focus:border-chartreuse"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-details"
          className="block text-xs uppercase tracking-[0.16em] text-stone"
        >
          {t('detailsLabel')}
        </label>
        <textarea
          id="contact-details"
          name="details"
          rows={4}
          required
          className="w-full p-4 mt-2 text-sm border border-hairline bg-obsidian-soft text-linen placeholder:text-stone/60 focus:border-chartreuse"
        />
      </div>

      <button
        type="submit"
        disabled={status.state === 'submitting'}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-chartreuse px-8 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-chartreuse-hover disabled:opacity-60"
      >
        <Send size={15} aria-hidden="true" />
        {status.state === 'submitting' ? t('submitting') : t('submit')}
      </button>
    </form>
  );
}
