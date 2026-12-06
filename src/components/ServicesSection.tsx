import {Locale, RESORT_SERVICES} from '../data/hotelData';
import {TranslationSchema} from '../i18n/translations';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  locale: Locale;
  t: TranslationSchema['services'];
  onOpenServicesPage?: () => void;
  compact?: boolean;
}

export function ServicesSection({
  locale,
  t,
  onOpenServicesPage,
  compact = false,
}: ServicesSectionProps) {
  const featured = RESORT_SERVICES.slice(0, 2);
  const additional = RESORT_SERVICES.slice(2);

  return (
    <section id="services-section" className="py-20 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0E5A64] uppercase">{t.eyebrow}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#111C24] tracking-tight">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-[#4E5A63] leading-relaxed">{t.subtitle}</p>
          </div>
          {compact && onOpenServicesPage && (
            <button
              type="button"
              onClick={onOpenServicesPage}
              className="px-5 py-2.5 text-sm font-medium text-[#111C24] border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
            >
              {t.exploreAll}
            </button>
          )}
        </div>

        {/* Two Signature Visual Features: Pier & Ottoman Spa */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {featured.map((service) => (
            <article
              key={service.number}
              className="bg-[#FAFAF8] border border-stone-200 rounded-2xl overflow-hidden flex flex-col"
            >
              {service.image && (
                <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                  <ResilientImage
                    src={service.image}
                    alt={service.title[locale]}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-[#4E5A63]">
                    {service.number}. {service.subtitle[locale]}
                  </div>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#111C24]">
                    {service.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4E5A63] leading-relaxed">
                    {service.description[locale]}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-stone-200/80 text-xs text-[#0E5A64] font-medium">
                  {service.details[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Remaining 4 Services in Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 pt-4 border-t border-stone-200">
          {additional.map((service) => (
            <article key={service.number} className="py-2">
              <div className="text-xs font-medium text-[#B08D57] tabular-nums">
                {service.number}. {service.subtitle[locale]}
              </div>
              <h3 className="mt-1.5 text-2xl font-semibold text-[#111C24]">
                {service.title[locale]}
              </h3>
              <p className="mt-2 text-sm text-[#4E5A63] leading-relaxed">
                {service.description[locale]}
              </p>
              <p className="mt-2.5 text-xs text-[#0E5A64] font-medium">{service.details[locale]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
