import { NAV_LINKS } from '../cms/cmsDefaults';
import SmartImage from './SmartImage';

export default function Footer({
  general,
  recursosYReferencias,
  mediaMap,
  onOpenWriteForm,
  onOpenAdmin,
}) {
  return (
    <footer className="relative bg-pizarra text-white mt-0">
      {/* Onda SVG orgánica superior en azul pizarra */}
      <div className="bg-fondo-pagina-alt leading-none overflow-hidden">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-16 md:h-20 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 32C240 88 480 0 720 40C960 80 1200 12 1440 44V90H0V32Z"
            fill={general.colors?.pizarra || '#1E3A5F'}
          />
        </svg>
      </div>

      {/* Franja superior de orientación gratuita */}
      <div className="border-b border-white/15 bg-pizarraDark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-salviaLight">
              Orientación Gratuita
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold mt-1">
              ¿Necesitas orientación o escucharte en confianza?
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3 shrink-0">
            <a
              href="tel:100"
              className="btn-accent w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm shadow-sm"
            >
              <i className="ph ph-phone-call text-lg" />
              Línea 100 (Atención Gratuita)
            </a>
            <a
              href="#canal-anonimo"
              onClick={onOpenWriteForm}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-pizarra font-semibold text-sm hover:bg-salviaLight transition-colors shadow-sm"
            >
              <i className="ph ph-pencil-simple-line text-lg text-salvia" />
              Escribir a RedContigo
            </a>
          </div>
        </div>
      </div>

      {/* 4 Columnas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Columna 1: Identidad */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm">
              <SmartImage
                src={general.logoImage}
                mediaMap={mediaMap}
                alt="Logo RedContigo"
                className="w-10 h-10 object-contain"
                isLogo
              />
              <div>
                <span className="block font-serif text-lg font-bold text-pizarra leading-tight">
                  {general.siteName}
                </span>
                <span className="block text-[11px] font-medium text-grisMedio">
                  {general.subtitle}
                </span>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">
              {general.footerDescription}
            </p>

            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-1">
              <span className="block font-bold uppercase tracking-wider text-salviaLight">
                Autoras del Proyecto:
              </span>
              <span className="block font-semibold text-white">
                {general.authorsFooter}
              </span>
            </div>
          </div>

          {/* Columna 2: Menú de enlaces internos */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-white">
              Menú de Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-salviaLight transition-colors inline-flex items-center gap-2"
                  >
                    <i className="ph ph-arrow-right text-xs text-terracota" />
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#espacios-igualdad"
                  className="text-white/80 hover:text-salviaLight transition-colors inline-flex items-center gap-2"
                >
                  <i className="ph ph-arrow-right text-xs text-terracota" />
                  Charlas y Citas
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-salviaLight hover:text-white transition-colors inline-flex items-center gap-2 font-semibold pt-1"
                >
                  <i className="ph ph-lock-key text-xs text-terracota" />
                  Panel Administrativo (CMS)
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 3: Recursos y Orientación */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-white">
              Recursos y Orientación
            </h3>
            <ul className="space-y-3 text-sm">
              {recursosYReferencias.resources.map((res) => (
                <li
                  key={res.id || res.name}
                  className="p-3 rounded-2xl bg-white/5 border border-white/10"
                >
                  <a
                    href={res.href || '#'}
                    target={res.href?.startsWith('http') ? '_blank' : undefined}
                    rel={res.href?.startsWith('http') ? 'noreferrer' : undefined}
                    className="font-semibold text-white hover:text-salviaLight transition-colors block"
                  >
                    {res.name}
                  </a>
                  <span className="text-xs text-white/75">
                    {res.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Referencias y Respaldo */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4 text-white">
              Referencias y Respaldo
            </h3>
            <ul className="space-y-3 text-xs leading-relaxed">
              {recursosYReferencias.references.map((ref) => (
                <li
                  key={ref.id || ref.detail}
                  className="border-l-2 border-salvia pl-3"
                >
                  <a
                    href={ref.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-white hover:text-salviaLight transition-colors block"
                  >
                    {ref.org}:
                  </a>
                  <span className="text-white/75">{ref.detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-salvia/30 border border-salviaLight/30 text-xs font-semibold text-salviaLight">
              <i className="ph ph-shield-check text-sm" />
              <span>{recursosYReferencias.badgeText}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-white/75">
          <p>{general.copyrightText}</p>
          <p className="font-serif italic text-salviaLight">
            {general.footerQuote}
          </p>
        </div>
      </div>
    </footer>
  );
}
