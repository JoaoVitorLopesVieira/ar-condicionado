import {AlertTriangle, CheckCircle2, Info} from 'lucide-react';
import {BeforeAfterSlider} from './BeforeAfterSlider';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';
import {MEDIA_ASSETS} from '../lib/constants';

export function BeforeAfterSection() {
  return (
    <section
      id="antes-e-depois"
      className="w-full overflow-x-clip bg-white py-16 sm:py-22 lg:py-28 border-b border-slate-100"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Reveal className="max-w-3xl mb-12 space-y-3">
          <p className="text-[13px] font-semibold tracking-wide text-sky-700">
            Antes e depois
          </p>
          <h2
            className="font-display font-bold tracking-[-0.025em] text-[#081426] leading-[1.14] text-[clamp(1.75rem,3vw,2.6rem)]"
            style={{textWrap: 'balance'}}
          >
            O resultado faz a diferença!
          </h2>
          <p className="text-[15.5px] leading-[1.68] text-slate-600">
            Arraste o controle deslizante nas comparações de ar-condicionado e
            veja como a limpeza periódica transforma o cuidado dos equipamentos.
          </p>
          <div className="inline-flex items-start gap-2 pt-1 text-[13px] text-slate-500">
            <Info
              className="w-4 h-4 text-sky-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>
              As imagens abaixo são ilustrativas e têm finalidade demonstrativa.
              Não representam registros fotográficos de serviços realizados pela
              empresa.
            </span>
          </div>
        </Reveal>

        {/* Comparisons Grid: 2 AC draggable sliders side by side */}
        <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Reveal className="min-w-0 w-full">
            <div className="space-y-3.5">
              <BeforeAfterSlider
                beforeSrc={MEDIA_ASSETS.acDirty}
                afterSrc={MEDIA_ASSETS.acClean}
                beforeAlt="Ilustração de filtros de ar-condicionado sujos com poeira acumulada"
                afterAlt="Ilustração de filtros de ar-condicionado limpos após higienização"
                beforeLabel="Antes · Filtros sujos"
                afterLabel="Depois · Filtros limpos"
                initialPosition={50}
                aspectClass="aspect-[4/3]"
                ariaLabel="Comparar filtros de ar-condicionado antes e depois"
              />
              <div className="px-1">
                <h3 className="font-display text-[18px] font-semibold text-[#081426]">
                  01. Ar-condicionado · Filtros sujos vs. filtros limpos
                </h3>
                <p className="text-[14px] text-slate-600 mt-1">
                  Visualização comparativa da remoção de poeira e resíduos nas
                  telas filtrantes. Imagem ilustrativa.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="min-w-0 w-full">
            <div className="space-y-3.5">
              <BeforeAfterSlider
                beforeSrc={MEDIA_ASSETS.acDirty}
                afterSrc={MEDIA_ASSETS.acClean}
                beforeAlt="Ilustração aproximada da serpentina interna de ar-condicionado suja"
                afterAlt="Ilustração aproximada da serpentina interna de ar-condicionado higienizada"
                beforeLabel="Antes · Interna suja"
                afterLabel="Depois · Higienizada"
                initialPosition={44}
                aspectClass="aspect-[4/3]"
                imageClassName="object-cover object-bottom scale-[1.45] origin-[50%_78%]"
                ariaLabel="Comparar parte interna do ar-condicionado antes e depois"
              />
              <div className="px-1">
                <h3 className="font-display text-[18px] font-semibold text-[#081426]">
                  02. Ar-condicionado · Parte interna e serpentina
                </h3>
                <p className="text-[14px] text-slate-600 mt-1">
                  Detalhe das aletas e serpentina internas livres do acúmulo de
                  sujeira. Imagem ilustrativa.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Comparison 03: Solar Panels Natural Split Photographic Showcase */}
        <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal className="min-w-0 w-full lg:col-span-7 flex flex-col">
            <div className="space-y-3.5 flex-1 flex flex-col">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-slate-200/80 shadow-lg shadow-slate-900/5 bg-slate-100">
                <SafeImage
                  src={MEDIA_ASSETS.solarPair}
                  alt="Comparação ilustrativa de placas solares em telhado brasileiro com acúmulo de poeira à esquerda e limpas à direita"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 rounded-md bg-[#081426]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-white">
                  Antes · Poeira acumulada
                </span>
                <span className="absolute top-3.5 right-3.5 rounded-md bg-sky-600/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-white">
                  Depois · Placas limpas
                </span>
              </div>
              <div className="px-1">
                <h3 className="font-display text-[18px] font-semibold text-[#081426]">
                  03. Placas solares · Acúmulo de poeira vs. placas limpas
                </h3>
                <p className="text-[14px] text-slate-600 mt-1">
                  Contraste entre módulos cobertos por poeira e resíduos e
                  superfície limpa para melhor captação de luz solar. Imagem
                  ilustrativa.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Comparison 04: Water Tank Side-by-Side Honest Visual & Care Breakdown */}
          <Reveal delayMs={90} className="min-w-0 w-full lg:col-span-5 flex flex-col">
            <div className="flex flex-1 flex-col rounded-2xl bg-[#f5f7fa] border border-slate-200/80 overflow-hidden shadow-lg shadow-slate-900/5">
              <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden">
                <SafeImage
                  src={MEDIA_ASSETS.waterTank}
                  alt="Ilustração de limpeza e higienização cuidadosa de caixa d'água residencial"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3.5 right-3.5 rounded-md bg-sky-600/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-white">
                  Reservatório higienizado
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-1 flex-col justify-between gap-4">
                <div>
                  <h3 className="font-display text-[18px] font-semibold text-[#081426]">
                    04. Caixa d&apos;água · Resíduos vs. reservatório limpo
                  </h3>
                  <p className="text-[13.5px] text-slate-600 mt-1">
                    Comparação dos efeitos da falta de limpeza versus a
                    conservação periódica. Imagem ilustrativa.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl bg-white p-3.5 border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-amber-800 mb-1.5">
                      <AlertTriangle
                        className="w-4 h-4 text-amber-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Antes (sem limpeza)</span>
                    </div>
                    <p className="text-[12.5px] leading-[1.5] text-slate-600">
                      Acúmulo de resíduos, partículas e sujeiras nas paredes e
                      no fundo do reservatório.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3.5 border border-sky-200/90">
                    <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-sky-800 mb-1.5">
                      <CheckCircle2
                        className="w-4 h-4 text-sky-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Depois (limpo)</span>
                    </div>
                    <p className="text-[12.5px] leading-[1.5] text-slate-600">
                      Reservatório conservado, limpo e adequado para armazenar a
                      água da casa ou empresa.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
