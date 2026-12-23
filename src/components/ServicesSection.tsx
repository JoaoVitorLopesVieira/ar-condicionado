import {ArrowUpRight, Check} from 'lucide-react';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';
import {WhatsAppIcon} from './WhatsAppIcon';
import {buildWhatsAppUrl, SERVICES} from '../lib/constants';

export function ServicesSection() {
  const [primaryService, ...secondaryServices] = SERVICES;

  return (
    <section
      id="servicos"
      className="w-full overflow-x-clip bg-[#f5f7fa] py-16 sm:py-22 lg:py-28 border-b border-slate-200/70"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-[13px] font-semibold tracking-wide text-sky-700">
              Nossos serviços
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#081426] leading-[1.15] text-[clamp(1.75rem,3vw,2.5rem)]"
              style={{textWrap: 'balance'}}
            >
              Soluções especializadas em climatização, limpeza e conservação.
            </h2>
          </div>
          <p className="text-[15px] leading-[1.6] text-slate-600 max-w-md">
            Atendimento cuidadoso para residências e estabelecimentos comerciais
            em Arinos/MG e regiões próximas.
          </p>
        </Reveal>

        {/* Marquee Featured Card: Service 01 (Higienização de Ar-Condicionado) */}
        <Reveal>
          <article className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_rgba(8,20,38,0.06)] border border-slate-200/70 mb-8">
            <div className="min-w-0 lg:col-span-6 relative overflow-hidden bg-slate-100 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]">
              <SafeImage
                src={primaryService.image}
                alt={primaryService.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
              <span className="absolute bottom-3.5 left-3.5 rounded-md bg-[#081426]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
                Imagem ilustrativa
              </span>
            </div>

            <div className="min-w-0 lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[13px] font-semibold text-sky-700 mb-2">
                {primaryService.number}. {primaryService.subtitle}
              </p>
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.02em] text-[#081426] leading-[1.2] mb-4">
                {primaryService.title}
              </h3>
              <p className="text-[15.5px] leading-[1.7] text-slate-600 mb-6">
                {primaryService.description}
              </p>

              <ul className="space-y-2.5 mb-8">
                {primaryService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[14.5px] font-medium text-slate-700"
                  >
                    <Check
                      className="h-4 w-4 text-sky-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div>
                <a
                  href={buildWhatsAppUrl(primaryService.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2.5 rounded-xl bg-[#081426] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors duration-200 hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  <span>{primaryService.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Secondary Services Grid: 02 Solar Panels & 03 Water Tank */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {secondaryServices.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_10px_32px_rgba(8,20,38,0.05)] border border-slate-200/70 transition-shadow duration-200 hover:shadow-[0_16px_42px_rgba(8,20,38,0.09)]">
                <div className="relative overflow-hidden bg-slate-100 aspect-[4/3]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3.5 left-3.5 rounded-md bg-[#081426]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
                    Imagem ilustrativa
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-[13px] font-semibold text-sky-700 mb-1.5">
                    {service.number}. {service.subtitle}
                  </p>
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.015em] text-[#081426] leading-[1.25] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[15px] leading-[1.68] text-slate-600 mb-6 flex-1">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-7">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[14px] text-slate-700"
                      >
                        <Check
                          className="h-4 w-4 text-sky-600 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl bg-[#081426] px-5 py-3 text-center text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                      <span>{service.ctaLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
