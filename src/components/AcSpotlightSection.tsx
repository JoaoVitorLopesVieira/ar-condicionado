import {
  Check,
  Fan,
  Gauge,
  ShieldAlert,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';
import {WhatsAppIcon} from './WhatsAppIcon';
import {
  AC_BENEFITS,
  AC_PROBLEMS,
  buildWhatsAppUrl,
  MEDIA_ASSETS,
  type ProblemItem,
  WHATSAPP_MESSAGES,
} from '../lib/constants';

function ProblemIcon({icon}: {icon: ProblemItem['icon']}) {
  const cls = 'w-5 h-5 text-sky-600';
  switch (icon) {
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'air':
    default:
      return <Fan className={cls} aria-hidden="true" />;
  }
}

export function AcSpotlightSection() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.ac);

  return (
    <section
      id="beneficios"
      className="w-full overflow-x-clip bg-white py-16 sm:py-22 lg:py-28 border-b border-slate-100"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Top spotlight grid */}
        <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="min-w-0 w-full lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-sky-700">
              Serviço principal · Higienização de ar-condicionado
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#081426] leading-[1.15] text-[clamp(1.75rem,3vw,2.6rem)]"
              style={{textWrap: 'balance'}}
            >
              Seu ar-condicionado pode estar espalhando mais sujeira do que você
              imagina.
            </h2>
            <p className="text-[16px] leading-[1.7] text-slate-600 max-w-[60ch]">
              Com o passar do tempo, filtros, serpentinas, turbinas e
              componentes internos do ar-condicionado acumulam poeira, resíduos
              e umidade. A falta de limpeza adequada pode favorecer o
              aparecimento de odores desagradáveis e a circulação de partículas
              indesejadas no ambiente.
            </p>

            {/* 8 Benefits rendered as crisp editorial list */}
            <div className="pt-2">
              <h3 className="font-display text-[15px] font-semibold text-[#081426] mb-4">
                Benefícios da higienização periódica
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {AC_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Visual editorial frame showing internal cleanliness */}
          <Reveal delayMs={100} className="min-w-0 w-full lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <figure className="space-y-2.5">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-md shadow-slate-900/5 aspect-[4/3] bg-slate-100">
                  <SafeImage
                    src={MEDIA_ASSETS.acDirty}
                    alt="Exemplo ilustrativo de filtros e serpentina de ar-condicionado com poeira e resíduos acumulados"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="text-[13px] text-slate-600 px-1">
                  <strong className="font-semibold text-[#081426]">
                    Sem manutenção:
                  </strong>{' '}
                  filtros e aletas obstruídos por poeira e umidade.
                </figcaption>
              </figure>

              <figure className="space-y-2.5 sm:mt-8">
                <div className="overflow-hidden rounded-2xl border border-sky-200 shadow-md shadow-sky-900/10 aspect-[4/3] bg-slate-100">
                  <SafeImage
                    src={MEDIA_ASSETS.acClean}
                    alt="Exemplo ilustrativo de filtros e serpentina de ar-condicionado higienizados"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="text-[13px] text-slate-600 px-1">
                  <strong className="font-semibold text-sky-700">
                    Após higienização:
                  </strong>{' '}
                  componentes livres de resíduos para melhor circulação do ar.
                </figcaption>
              </figure>
            </div>
            <p className="mt-4 text-[12px] text-slate-500 px-1">
              Imagens ilustrativas para demonstração visual do acúmulo de
              sujeira e do resultado da limpeza.
            </p>
          </Reveal>
        </div>

        {/* Metallic hairline divider */}
        <div className="metallic-rule h-px w-full my-16 sm:my-20" />

        {/* Sub-section: 6 visual problem cards */}
        <Reveal className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-[13px] font-semibold tracking-wide text-sky-700 mb-2">
            Atenção preventiva
          </p>
          <h2
            className="font-display font-bold tracking-[-0.02em] text-[#081426] leading-[1.18] text-[clamp(1.6rem,2.6vw,2.2rem)]"
            style={{textWrap: 'balance'}}
          >
            O que pode acontecer com um ar-condicionado sujo?
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {AC_PROBLEMS.map((problem, index) => (
            <Reveal key={problem.id} delayMs={index * 50}>
              <article className="h-full rounded-2xl bg-[#f5f7fa] p-6 transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(8,20,38,0.07)] border border-slate-200/70">
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm shadow-slate-900/5">
                    <ProblemIcon icon={problem.icon} />
                  </span>
                  <span className="font-display text-[13px] font-semibold text-slate-400 tabular-nums">
                    {problem.number}
                  </span>
                </div>
                <h3 className="font-display text-[18px] font-semibold text-[#081426] mb-2">
                  {problem.title}
                </h3>
                <p className="text-[14.5px] leading-[1.62] text-slate-600">
                  {problem.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* High-impact prevention callout banner */}
        <Reveal className="mt-14 sm:mt-16">
          <div className="rounded-3xl bg-[#081426] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-xl shadow-slate-900/10">
            <div className="max-w-2xl space-y-2">
              <p className="text-[13px] font-medium text-sky-300">
                Cuidado preventivo em Arinos/MG e região
              </p>
              <p
                className="font-display font-bold text-white text-[clamp(1.3rem,2.2vw,1.8rem)] leading-[1.28]"
                style={{textWrap: 'balance'}}
              >
                Não espere o ar-condicionado apresentar problemas para cuidar
                dele. A prevenção começa com a limpeza adequada.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full lg:w-auto max-w-full items-center justify-center gap-2.5 rounded-xl bg-sky-500 px-6 py-4 text-center text-[13.5px] sm:text-[14px] font-bold tracking-[0.02em] text-[#06101f] transition-all duration-200 hover:bg-sky-400 hover:-translate-y-0.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#081426]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>QUERO HIGIENIZAR MEU AR-CONDICIONADO</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
