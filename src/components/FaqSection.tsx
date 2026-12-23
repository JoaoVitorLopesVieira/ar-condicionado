import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {Reveal} from './Reveal';
import {FAQ_ITEMS} from '../lib/constants';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="w-full overflow-x-clip bg-[#f5f7fa] py-16 sm:py-22 lg:py-28 border-b border-slate-200/70"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(faqJsonLd)}}
      />

      <div className="mx-auto w-full max-w-[920px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-[13px] font-semibold tracking-wide text-sky-700">
            Perguntas frequentes
          </p>
          <h2
            className="font-display font-bold tracking-[-0.025em] text-[#081426] leading-[1.15] text-[clamp(1.75rem,3vw,2.4rem)]"
            style={{textWrap: 'balance'}}
          >
            Tire suas dúvidas sobre nossos serviços.
          </h2>
        </Reveal>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <Reveal key={item.question} delayMs={idx * 30}>
                <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_12px_rgba(8,20,38,0.03)] overflow-hidden transition-colors duration-200">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left font-display text-[16px] sm:text-[17px] font-semibold text-[#081426] hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-sky-600 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    data-open={isOpen}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <p className="px-5 sm:px-7 pb-6 text-[15px] leading-[1.7] text-slate-600 border-t border-slate-100 pt-4">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
