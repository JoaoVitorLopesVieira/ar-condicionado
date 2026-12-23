import {Droplets, Sun} from 'lucide-react';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';
import {WhatsAppIcon} from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  MEDIA_ASSETS,
  WHATSAPP_MESSAGES,
} from '../lib/constants';

export function OtherServicesImportance() {
  return (
    <section className="w-full overflow-x-clip bg-[#f5f7fa] py-16 sm:py-22 lg:py-28 border-b border-slate-200/70">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-24">
        {/* Solar Panels Importance */}
        <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          <Reveal className="min-w-0 w-full lg:col-span-6 order-2 lg:order-1 space-y-5">
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-sky-700">
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>Lavagem de placas solares</span>
            </div>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#081426] leading-[1.16] text-[clamp(1.6rem,2.6vw,2.2rem)]"
              style={{textWrap: 'balance'}}
            >
              Poeira, folhas e resíduos podem reduzir a captação de luz solar.
            </h2>
            <p className="text-[15.5px] leading-[1.72] text-slate-600 max-w-[58ch]">
              Com a exposição constante ao tempo, poeira, folhas e outros
              resíduos se acumulam sobre o vidro dos painéis solares. Essa
              camada de sujeira pode dificultar a passagem da luz solar e afetar
              o desempenho do sistema ao longo dos meses.
            </p>
            <p className="text-[15.5px] leading-[1.72] text-slate-600 max-w-[58ch]">
              A limpeza adequada, periódica e segura ajuda a preservar a
              superfície dos módulos e manter seu investimento fotovoltaico bem
              cuidado durante todo o ano.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.solar)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl border border-[#081426] bg-white px-5 py-3 text-[14px] font-semibold text-[#081426] transition-colors hover:bg-[#081426] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                <span>Orçamento para placas solares</span>
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="min-w-0 w-full lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-[0_14px_38px_rgba(8,20,38,0.08)] border border-slate-200/70 bg-slate-200">
              <SafeImage
                src={MEDIA_ASSETS.solarCleaning}
                alt="Técnico realizando limpeza segura de placas solares em telhado com escova macia"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3.5 right-3.5 rounded-md bg-[#081426]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
                Imagem ilustrativa
              </span>
            </div>
          </Reveal>
        </div>

        {/* Hairline divider */}
        <div className="metallic-rule h-px w-full" />

        {/* Water Tank Importance */}
        <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          <Reveal className="min-w-0 w-full lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-[0_14px_38px_rgba(8,20,38,0.08)] border border-slate-200/70 bg-slate-200">
              <SafeImage
                src={MEDIA_ASSETS.waterTank}
                alt="Cuidado e higienização periódica de caixa d'água residencial"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3.5 left-3.5 rounded-md bg-[#081426]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
                Imagem ilustrativa
              </span>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="min-w-0 w-full lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-sky-700">
              <Droplets className="w-4 h-4" aria-hidden="true" />
              <span>Limpeza de caixa d&apos;água</span>
            </div>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#081426] leading-[1.16] text-[clamp(1.6rem,2.6vw,2.2rem)]"
              style={{textWrap: 'balance'}}
            >
              A conservação do reservatório protege a água do seu dia a dia.
            </h2>
            <p className="text-[15.5px] leading-[1.72] text-slate-600 max-w-[58ch]">
              A caixa d&apos;água armazena um recurso essencial para a rotina de
              residências e empresas. Com o tempo, partículas e resíduos podem
              se depositar no fundo e nas paredes internas do reservatório.
            </p>
            <p className="text-[15.5px] leading-[1.72] text-slate-600 max-w-[58ch]">
              Realizar a limpeza periódica é fundamental para prevenir o acúmulo
              de sujeiras, conservar o reservatório e ajudar a manter a
              qualidade da água utilizada pela sua família ou equipe.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.waterTank)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl border border-[#081426] bg-white px-5 py-3 text-[14px] font-semibold text-[#081426] transition-colors hover:bg-[#081426] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                <span>Orçamento para caixa d&apos;água</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
