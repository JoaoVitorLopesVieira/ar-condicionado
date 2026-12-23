import {ArrowDown, Building2, CheckCircle2, MessageCircle} from 'lucide-react';
import {BeforeAfterSlider} from './BeforeAfterSlider';
import {WhatsAppIcon} from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  LOCATION_DISPLAY,
  MEDIA_ASSETS,
  WHATSAPP_MESSAGES,
} from '../lib/constants';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.ac);

  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden bg-[#081426] text-white"
    >
      {/* Subtle architectural navy lighting gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 24%, rgba(14, 165, 233, 0.16) 0%, rgba(14, 165, 233, 0) 48%), radial-gradient(circle at 12% 85%, rgba(2, 132, 199, 0.1) 0%, rgba(2, 132, 199, 0) 42%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-20 lg:pb-24">
        <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Column 1: Title, Subtitle, Buttons (strict mobile order 1 → 2 → 3 → 4) */}
          <div className="min-w-0 w-full lg:col-span-6 flex flex-col items-start text-left gap-5 sm:gap-6">
            {/* 1. Título principal */}
            <h1
              className="w-full font-display font-bold tracking-[-0.025em] text-white leading-[1.15] text-[clamp(1.75rem,3.6vw,3rem)] break-words"
              style={{textWrap: 'balance'}}
            >
              Respire melhor. Cuide do seu ar-condicionado com quem entende de
              limpeza e climatização.
            </h1>

            {/* 2. Texto de apresentação */}
            <p className="w-full text-[15.5px] sm:text-[17px] leading-[1.68] text-slate-300 max-w-[54ch] break-words">
              Serviços especializados em higienização de ar-condicionado,
              lavagem de placas solares e limpeza de caixas d&apos;água em{' '}
              {LOCATION_DISPLAY}. Mais cuidado, eficiência e qualidade para sua
              casa ou empresa.
            </p>

            {/* 3 & 4. Botões (WhatsApp primeiro, Serviços depois) */}
            <div className="w-full flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center justify-center gap-2.5 rounded-xl bg-[#16a34a] px-5 py-3.5 text-center text-[14.5px] font-semibold text-white shadow-lg shadow-emerald-950/30 transition-all duration-200 hover:bg-[#15803d] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081426]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Solicitar orçamento pelo WhatsApp</span>
              </a>

              <a
                href="#servicos"
                className="inline-flex max-w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-center text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Conhecer nossos serviços</span>
                <ArrowDown className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Imagem principal / Comparativo (mobile order 5) */}
          <div className="min-w-0 w-full lg:col-span-6">
            <div className="w-full space-y-2.5">
              <BeforeAfterSlider
                beforeSrc={MEDIA_ASSETS.acDirty}
                afterSrc={MEDIA_ASSETS.acClean}
                beforeAlt="Ar-condicionado split com filtros e serpentina sujos antes da higienização"
                afterAlt="Ar-condicionado split com filtros e serpentina limpos após higienização"
                beforeLabel="Sem limpeza"
                afterLabel="Higienizado"
                initialPosition={48}
                aspectClass="aspect-[4/3]"
                darkFrame
                ariaLabel="Comparar ar-condicionado antes e depois da higienização"
              />
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-0.5 text-[12px] sm:text-[12.5px] text-slate-400">
                <span>Arraste a barra para comparar o antes e o depois</span>
                <span>Imagem ilustrativa</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width bottom trust strip */}
        <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          <div className="flex items-start gap-3 min-w-0">
            <Building2
              className="w-5 h-5 text-sky-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-display text-[14.5px] font-semibold text-white">
                Atendimento residencial e comercial
              </p>
              <p className="text-[13px] leading-[1.55] text-slate-400 mt-0.5">
                Cuidado para residências e empresas em Arinos/MG e região.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 min-w-0">
            <CheckCircle2
              className="w-5 h-5 text-sky-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-display text-[14.5px] font-semibold text-white">
                Profissionalismo e cuidado
              </p>
              <p className="text-[13px] leading-[1.55] text-slate-400 mt-0.5">
                Atenção aos detalhes em cada etapa do serviço executado.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 min-w-0">
            <MessageCircle
              className="w-5 h-5 text-sky-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-display text-[14.5px] font-semibold text-white">
                Orçamento pelo WhatsApp
              </p>
              <p className="text-[13px] leading-[1.55] text-slate-400 mt-0.5">
                Contato direto pelo (38) 99895-1053 com resposta ágil.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
