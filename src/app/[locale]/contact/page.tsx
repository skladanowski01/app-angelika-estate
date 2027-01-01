import { getTranslations } from 'next-intl/server';
import { ContactForm } from '@/components/ui/ContactForm';

export default async function ContactPage() {
  const t = await getTranslations('contact');

  return (
    <section className="max-w-4xl px-4 py-16 mx-auto sm:px-6 sm:py-24 lg:px-8">
      <p className="text-xs uppercase tracking-[0.24em] text-chartreuse">
        {t('eyebrow')}
      </p>
      <h1 className="mt-4 font-serif text-4xl font-normal text-balance text-linen sm:text-6xl">
        {t('title')}
      </h1>
      <p className="max-w-2xl mt-5 text-base leading-relaxed text-pretty text-stone">
        {t('subtitle')}
      </p>

      <div className="pt-10 mt-12 border-t border-hairline">
        <ContactForm />
      </div>
    </section>
  );
}
