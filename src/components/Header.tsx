import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {InstagramIcon} from './InstagramIcon';
import {WhatsAppIcon} from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
} from '../lib/constants';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_2px_16px_rgba(8,20,38,0.06)]'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#inicio"
          aria-label="IMPERATTO CLIMATIZAÇÃO - Ir para o início"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md py-1 shrink-0 min-w-0"
        >
          <BrandMark variant="dark" />
        </a>

        {/* Zone 2: Desktop Horizontal Navigation (cleanly fits from 1280px+) */}
        <nav
          aria-label="Navegação principal"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[13.5px] font-medium text-slate-600 hover:text-[#081426] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-sky-600 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram Icon + Primary WhatsApp Action + Hamburger Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Acompanhar a IMPERATTO CLIMATIZAÇÃO no Instagram (${INSTAGRAM_HANDLE})`}
            title="Instagram oficial"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-[#081426] hover:border-slate-300 hover:bg-slate-50 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <InstagramIcon className="w-[18px] h-[18px]" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-lg bg-[#081426] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
            <span>Solicitar orçamento</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex xl:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#081426] hover:bg-slate-50 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`xl:hidden w-full overflow-hidden border-slate-200 bg-white transition-[max-height,opacity] duration-200 ease-out ${
          menuOpen
            ? 'max-h-[560px] opacity-100 border-t shadow-lg shadow-slate-900/5'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Navegação móvel"
          className="mx-auto max-w-[1280px] flex flex-col px-4 sm:px-6 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-slate-700 hover:bg-slate-50 hover:text-[#081426] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 py-3 text-[15px] font-semibold text-white hover:bg-[#166534] transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Solicitar orçamento</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="flex sm:w-auto items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-[14.5px] font-medium text-[#081426] hover:bg-slate-50 transition-colors"
            >
              <InstagramIcon className="w-5 h-5 text-slate-700" />
              <span>Instagram</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
