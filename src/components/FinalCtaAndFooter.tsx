import {ArrowUpRight, MapPin, Phone} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {InstagramIcon} from './InstagramIcon';
import {Reveal} from './Reveal';
import {WhatsAppIcon} from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION_DISPLAY,
  NAV_LINKS,
  PHONE_DISPLAY,
  SERVICES,
  WHATSAPP_MESSAGES,
} from '../lib/constants';

export function FinalCtaAndFooter() {
  const generalWhatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      {/* Final Conversion CTA + Official Instagram Card */}
      <section
        id="contato"
        className="relative w-full overflow-hidden bg-white py-16 sm:py-22 lg:py-26"
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 space-y-6 sm:space-y-8">
          <Reveal>
            <div className="relative w-full overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] bg-[#081426] px-5 py-12 sm:px-12 sm:py-18 text-center text-white shadow-2xl shadow-slate-900/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.24) 0%, rgba(14, 165, 233, 0) 60%)',
                }}
              />

              <div className="relative mx-auto max-w-2xl space-y-5 sm:space-y-6">
                <p className="text-[13px] font-semibold tracking-wide text-sky-300">
                  {LOCATION_DISPLAY}
                  <span className="mx-2 text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">{PHONE_DISPLAY}</span>
                </p>

                <h2
                  className="font-display font-bold tracking-[-0.025em] text-white leading-[1.14] text-[clamp(1.7rem,3.6vw,2.85rem)] break-words"
                  style={{textWrap: 'balance'}}
                >
                  Cuide do ambiente onde você vive e trabalha!
                </h2>

                <p className="text-[15.5px] sm:text-[17px] leading-[1.68] text-slate-300">
                  Conte com a IMPERATTO CLIMATIZAÇÃO para cuidar do seu
                  ar-condicionado, das suas placas solares e da limpeza da sua
                  caixa d&apos;água.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
                  <a
                    href={generalWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center justify-center gap-2.5 rounded-xl bg-[#16a34a] px-6 sm:px-8 py-4 text-center text-[14.5px] sm:text-[15px] font-bold tracking-[0.02em] text-white shadow-lg shadow-emerald-950/40 transition-all duration-200 hover:bg-[#15803d] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081426]"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>FALE CONOSCO PELO WHATSAPP</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Official Instagram Card */}
          <Reveal delayMs={70}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 rounded-3xl border border-slate-200/90 bg-[#f5f7fa] p-6 sm:p-8 lg:p-10 shadow-[0_6px_24px_rgba(8,20,38,0.04)]">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 min-w-0">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#081426] text-white shadow-md shadow-slate-900/15">
                  <InstagramIcon className="w-7 h-7" />
                </span>
                <div className="space-y-1.5 min-w-0">
                  <p className="text-[12.5px] font-semibold text-sky-700">
                    {INSTAGRAM_HANDLE}
                  </p>
                  <h3 className="font-display text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#081426] leading-[1.25]">
                    Acompanhe nosso trabalho no Instagram
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-slate-600 max-w-xl">
                    Confira nossos serviços, novidades e dicas de cuidado com
                    seu ar-condicionado.
                  </p>
                </div>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-[#081426] px-6 py-3.5 text-[14px] font-bold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <InstagramIcon className="w-4.5 h-4.5" />
                <span>VISITAR INSTAGRAM</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="w-full bg-[#06101f] text-slate-300 border-t border-white/10">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand & Contacts */}
            <div className="lg:col-span-5 space-y-4 min-w-0">
              <a
                href="#inicio"
                aria-label="IMPERATTO CLIMATIZAÇÃO - Voltar ao topo"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
              >
                <BrandMark variant="light" />
              </a>
              <p className="text-[14.5px] leading-[1.68] text-slate-400 max-w-sm">
                Soluções em climatização, higienização de ar-condicionado,
                lavagem de placas solares e limpeza de caixas d&apos;água em
                Arinos/MG e regiões próximas.
              </p>
              <div className="space-y-2.5 pt-1 text-[14px]">
                <p className="flex items-center gap-2.5 text-slate-300">
                  <MapPin
                    className="w-4 h-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{LOCATION_DISPLAY}</span>
                </p>
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-fit items-center gap-2.5 text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  <Phone
                    className="w-4 h-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{PHONE_DISPLAY}</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar o Instagram ${INSTAGRAM_HANDLE}`}
                  className="flex w-fit items-center gap-2.5 text-slate-300 hover:text-sky-300 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>

            {/* Navigation links */}
            <div className="lg:col-span-3 space-y-4 min-w-0">
              <h3 className="font-display text-[14px] font-semibold text-white">
                Navegação
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services list */}
            <div className="lg:col-span-4 space-y-4 min-w-0">
              <h3 className="font-display text-[14px] font-semibold text-white">
                Serviços
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-sky-300 transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-slate-400 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} IMPERATTO CLIMATIZAÇÃO. Todos os
              direitos reservados.
            </p>
            <p>{LOCATION_DISPLAY}</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Button with mobile safe-area inset */}
      <a
        href={generalWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a IMPERATTO CLIMATIZAÇÃO pelo WhatsApp"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-[0_8px_24px_rgba(8,20,38,0.28)] transition-all duration-200 hover:bg-[#15803d] hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </>
  );
}
