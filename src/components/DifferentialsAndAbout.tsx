import {Check, MapPin, ShieldCheck} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {Reveal} from './Reveal';
import {DIFFERENTIALS, LOCATION_DISPLAY, PHONE_DISPLAY} from '../lib/constants';

export function DifferentialsAndAbout() {
  return (
    <>
      {/* Differentials Section */}
      <section className="w-full overflow-x-clip bg-white py-16 sm:py-22 lg:py-28 border-b border-slate-100">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="min-w-0 w-full lg:col-span-5 space-y-4">
              <p className="text-[13px] font-semibold tracking-wide text-sky-700">
                Nossos diferenciais
              </p>
              <h2
                className="font-display font-bold tracking-[-0.025em] text-[#081426] leading-[1.15] text-[clamp(1.75rem,3vw,2.4rem)]"
                style={{textWrap: 'balance'}}
              >
                Por que escolher a Imperatto Climatização?
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-slate-600 max-w-[46ch]">
                Cada atendimento é conduzido com foco na limpeza bem executada,
                no cuidado com o seu ambiente e na praticidade de falar direto
                conosco pelo WhatsApp.
              </p>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIFFERENTIALS.map((item, idx) => (
                <Reveal key={item} delayMs={idx * 45}>
                  <div className="flex items-center gap-3.5 rounded-2xl bg-[#f5f7fa] border border-slate-200/70 px-5 py-4 h-full">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm shadow-slate-900/5">
                      <Check className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <p className="text-[15px] font-medium text-[#081426]">
                      {item}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="sobre"
        className="w-full bg-[#081426] text-white py-16 sm:py-22 lg:py-28 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(14, 165, 233, 0.12) 0%, rgba(14, 165, 233, 0) 50%)',
          }}
        />
        <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="min-w-0 w-full lg:col-span-7 space-y-6">
              <p className="text-[13px] font-semibold tracking-wide text-sky-300">
                Sobre nós
              </p>
              <h2
                className="font-display font-bold tracking-[-0.025em] text-white leading-[1.15] text-[clamp(1.75rem,3vw,2.6rem)]"
                style={{textWrap: 'balance'}}
              >
                Império de cuidado, qualidade e conforto.
              </h2>
              <p className="text-[16px] leading-[1.78] text-slate-300 max-w-[60ch]">
                A IMPERATTO CLIMATIZAÇÃO nasceu com o propósito de oferecer
                soluções de limpeza, higienização e conservação, ajudando
                famílias e empresas a manterem seus ambientes mais limpos,
                confortáveis e bem cuidados.
              </p>
              <p className="text-[16px] leading-[1.78] text-slate-300 max-w-[60ch]">
                Com atenção aos detalhes e compromisso com cada atendimento,
                trabalhamos para oferecer serviços que fazem a diferença no dia
                a dia dos nossos clientes.
              </p>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-9 space-y-6 backdrop-blur-sm">
                <BrandMark variant="light" />
                <div className="h-px w-full bg-white/10" />
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-sky-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[13px] text-slate-400">
                        Área de atendimento
                      </p>
                      <p className="text-[15px] font-semibold text-white">
                        {LOCATION_DISPLAY} e regiões próximas
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="w-5 h-5 text-sky-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[13px] text-slate-400">
                        Atendimento direto pelo WhatsApp
                      </p>
                      <p className="text-[15px] font-semibold text-white tabular-nums">
                        {PHONE_DISPLAY}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
