import { useState } from 'react';
import { NAV_LINKS } from '../cms/cmsDefaults';
import SmartImage from './SmartImage';

export default function Navbar({
  general,
  mediaMap,
  onOpenCodeModal,
  onOpenSupportForm,
  onOpenAdmin,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]/80">
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-5 xl:gap-8">
          {/* Izquierda: logotipo sin caja de fondo */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 xl:shrink-0 group focus:outline-none"
          >
            <SmartImage
              src={general.logoImage}
              mediaMap={mediaMap}
              alt="Logo RedContigo"
              className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
              isLogo
            />
            <div className="leading-tight min-w-0">
              <span className="block font-serif text-lg sm:text-2xl font-bold text-pizarra tracking-tight whitespace-nowrap">
                {general.sitePrefix}
                <span className="text-salvia">{general.siteHighlight}</span>
              </span>
              <span className="block text-[10px] sm:text-xs font-medium text-grisMedio truncate xl:overflow-visible xl:whitespace-nowrap">
                {general.subtitle}
              </span>
            </div>
          </a>

          {/* Centro (desktop) */}
          <nav
            aria-label="Navegación principal"
            className="hidden xl:flex items-center gap-5 2xl:gap-7 shrink-0"
          >
            {NAV_LINKS.map((link) => {
              const isCanal = link.href === '#canal-anonimo';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-[13px] 2xl:text-sm font-semibold text-carbon hover:text-salvia transition-colors whitespace-nowrap"
                >
                  {isCanal && (
                    <span className="w-2 h-2 rounded-full bg-salvia inline-block" />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Derecha */}
          <div className="hidden lg:flex items-center gap-2 2xl:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCodeModal}
              className="inline-flex items-center gap-1.5 2xl:gap-2 px-3.5 py-2 2xl:px-4 2xl:py-2.5 rounded-full border border-pizarra/25 bg-white text-pizarra text-xs 2xl:text-sm font-semibold hover:bg-arenaDark transition-colors whitespace-nowrap"
            >
              <i className="ph ph-key text-sm 2xl:text-base text-salvia" />
              Tengo un Código
            </button>
            <a
              href="#canal-anonimo"
              onClick={onOpenSupportForm}
              className="btn-accent inline-flex items-center gap-1.5 2xl:gap-2 px-4 py-2 2xl:px-5 2xl:py-2.5 rounded-full text-xs 2xl:text-sm font-semibold shadow-sm whitespace-nowrap"
            >
              <i className="ph ph-hand-heart text-sm 2xl:text-base" />
              Pedir Apoyo Anónimo
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              title="Acceso al Panel CMS"
              className="inline-flex items-center gap-1.5 px-3 py-2 2xl:py-2.5 rounded-full border border-[#E5E7EB] bg-arena text-pizarra text-xs font-semibold hover:bg-arenaDark transition-colors whitespace-nowrap"
            >
              <i className="ph ph-sliders-horizontal text-sm text-salvia" />
              CMS
            </button>
          </div>

          {/* Botón Menú Móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden shrink-0 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl border border-[#E5E7EB] bg-white text-pizarra hover:bg-arenaDark transition-colors"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            <i className={`ph ${mobileOpen ? 'ph-x' : 'ph-list'} text-2xl`} />
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable (#mobile-menu) */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="xl:hidden border-t border-[#E5E7EB] bg-white/95 backdrop-blur-md animate-fade-slide max-h-[calc(100dvh-4.25rem)] overflow-y-auto shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isCanal = link.href === '#canal-anonimo';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-3 py-2.5 rounded-xl text-base font-semibold text-carbon hover:bg-arenaDark hover:text-salvia transition-colors inline-flex items-center gap-2"
                >
                  {isCanal && (
                    <span className="w-2 h-2 rounded-full bg-salvia inline-block" />
                  )}
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-1 border-t border-[#E5E7EB] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCodeModal();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-pizarra/25 bg-white text-pizarra text-sm font-semibold hover:bg-arenaDark transition-colors"
              >
                <i className="ph ph-key text-base text-salvia" />
                Tengo un Código
              </button>
              <a
                href="#canal-anonimo"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSupportForm();
                }}
                className="btn-accent flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-semibold"
              >
                <i className="ph ph-hand-heart text-base" />
                Pedir Apoyo Anónimo
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#E5E7EB] bg-arena text-pizarra text-sm font-semibold hover:bg-arenaDark transition-colors"
              >
                <i className="ph ph-sliders-horizontal text-base text-salvia" />
                Panel CMS
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
