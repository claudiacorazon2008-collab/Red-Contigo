import { useEffect, useState } from 'react';
import SmartImage from './SmartImage';

function EqualityScaleSvg() {
  return (
    <svg
      viewBox="0 0 180 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-32 h-20 mx-auto"
      aria-label="Ilustración de balanza equilibrada"
    >
      <path d="M58 98H122" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" />
      <path d="M90 16V98" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" />
      <circle cx="90" cy="14" r="5" fill="#D97736" />
      <path d="M36 28H144" stroke="#1E3A5F" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M36 28L22 64M36 28L50 64" stroke="#2A7B6F" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 64C18 72 54 72 54 64H18Z" fill="#EBF5F3" stroke="#2A7B6F" strokeWidth="2.4" />
      <path d="M144 28L130 64M144 28L158 64" stroke="#2A7B6F" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M126 64C126 72 162 72 162 64H126Z" fill="#EBF5F3" stroke="#2A7B6F" strokeWidth="2.4" />
    </svg>
  );
}

export default function HeroSection({
  hero,
  mediaMap,
  onOpenCodeModal,
  onOpenWriteForm,
}) {
  const [bgOpacity, setBgOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      const nextOpacity = Math.max(0, 1 - scrollY / 520);
      setBgOpacity(nextOpacity);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-fondo-pagina pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-16 lg:pb-24"
    >
      {/* Fondo superior: ancho completo sin recortes, nítida, difuminada únicamente en su borde inferior */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 transition-opacity duration-75"
        style={{ opacity: bgOpacity }}
      >
        <SmartImage
          src={hero.backgroundImage}
          mediaMap={mediaMap}
          alt="Fondo superior de RedContigo"
          className="w-full h-auto block hero-bg-mask"
          hideOnError
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Columna izquierda (editorial) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/95 border border-[#E5E7EB] shadow-sm text-xs sm:text-sm font-semibold text-pizarra">
              <i className="ph ph-sparkle text-terracota text-base" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="font-serif text-[2rem] sm:text-5xl lg:text-[3.35rem] font-bold text-pizarra leading-[1.14] tracking-tight">
              {hero.titleLead}{' '}
              <span className="text-salvia italic font-semibold">
                {hero.titleHighlight}
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-grisMedio leading-relaxed max-w-2xl">
              {hero.description}
            </p>

            {/* Dos botones */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-3.5 pt-1">
              <a
                href="#canal-anonimo"
                onClick={onOpenWriteForm}
                className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base shadow-md"
              >
                <i className="ph ph-paper-plane-tilt text-lg" />
                {hero.primaryButtonText}
              </a>
              <button
                type="button"
                onClick={onOpenCodeModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white border border-pizarra/25 text-pizarra font-semibold text-sm sm:text-base shadow-sm hover:bg-arenaDark transition-colors"
              >
                <i className="ph ph-magnifying-glass text-lg text-terracota" />
                {hero.secondaryButtonText}
              </button>
            </div>

            {/* 3 pilares numéricos/clave */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 pt-2 sm:pt-4 max-w-2xl">
              {hero.metrics.map((metric, idx) => (
                <div
                  key={metric.value + idx}
                  className="bg-white/95 border border-[#E5E7EB] rounded-2xl p-3.5 sm:p-4 shadow-sm flex items-center gap-3 sm:block"
                >
                  <p
                    className={`font-serif text-lg sm:text-2xl font-bold shrink-0 min-w-[4.5rem] sm:min-w-0 ${
                      idx === 0
                        ? 'text-pizarra'
                        : idx === 1
                        ? 'text-salvia'
                        : 'text-terracota'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-grisMedio sm:mt-1 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Columna derecha: tarjeta visual de confianza */}
          <div className="lg:col-span-5">
            <div className="card-editorial p-5 sm:p-7 space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3.5 sm:pb-4">
                <div>
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-salvia">
                    {hero.trustCard.headerLeft}
                  </span>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-pizarra">
                    {hero.trustCard.headerRight}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-salviaLight text-salvia text-xs font-bold shrink-0">
                  <span className="w-2 h-2 rounded-full bg-salvia animate-pulse" />
                  Código: {hero.trustCard.chatUserCode}
                </span>
              </div>

              {/* Ilustración SVG de balanza equilibrada */}
              <div className="bg-arena rounded-2xl p-3.5 sm:p-4 border border-[#E5E7EB]/80 text-center">
                <EqualityScaleSvg />
                <p className="text-xs font-semibold text-pizarra mt-1">
                  {hero.trustCard.scalePhrase}
                </p>
              </div>

              {/* Ejemplo visual de conversación bidireccional */}
              <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                <div className="bg-arenaDark rounded-2xl rounded-tl-sm p-3 sm:p-3.5 text-carbon">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold text-pizarra mb-1">
                    <span>{hero.trustCard.chatUserLabel}</span>
                    <span className="text-grisMedio">
                      Código: {hero.trustCard.chatUserCode}
                    </span>
                  </div>
                  <p className="leading-snug">{hero.trustCard.chatUserMessage}</p>
                </div>

                <div className="bg-salviaLight border border-salvia/20 rounded-2xl rounded-tr-sm p-3 sm:p-3.5 text-carbon ml-2 sm:ml-4">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold text-salvia mb-1">
                    <span>{hero.trustCard.chatAdminLabel}</span>
                    <span>Confidencial</span>
                  </div>
                  <p className="leading-snug">{hero.trustCard.chatAdminMessage}</p>
                </div>
              </div>

              {/* Cuadro de imagen 16:9 mostrando apoyo-de-manos.jpg */}
              <div className="pt-1">
                <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white aspect-video">
                  <SmartImage
                    src={hero.trustCard.handsImage}
                    mediaMap={mediaMap}
                    alt="Manos unidas simbolizando red de apoyo"
                    className="w-full h-full object-contain"
                    fallbackTitle="Apoyo mutuo y red solidaria"
                    fallbackIcon="ph-hand-heart"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
