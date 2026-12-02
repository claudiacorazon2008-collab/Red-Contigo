import SmartImage from './SmartImage';

const BORDER_TONE_CLASSES = {
  terracota: 'border-t-4 border-t-terracota',
  salvia: 'border-t-4 border-t-salvia',
  pizarra: 'border-t-4 border-t-pizarra',
};

const BADGE_TONE_CLASSES = {
  terracota: 'bg-terracota/10 text-terracotaDark',
  salvia: 'bg-salviaLight text-salvia',
  pizarra: 'bg-pizarra/10 text-pizarra',
};

export function ProjectSection({ fundamentos, mediaMap }) {
  return (
    <section
      id="problematica"
      className="py-12 sm:py-16 lg:py-24 bg-fondo-pagina border-t border-pizarra/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-salvia mb-2">
            <i className="ph ph-compass-rose text-base" />
            {fundamentos.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-pizarra">
            {fundamentos.title}
          </h2>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-lg text-grisMedio leading-relaxed">
            {fundamentos.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {fundamentos.cards.map((card) => (
            <article
              key={card.id || card.title}
              className={`card-editorial overflow-hidden flex flex-col ${
                BORDER_TONE_CLASSES[card.borderTone] || 'border-t-4 border-t-pizarra'
              }`}
            >
              <div className="h-48 sm:h-56 overflow-hidden bg-arenaDark">
                <SmartImage
                  src={card.image}
                  mediaMap={mediaMap}
                  alt={card.alt || card.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={card.title}
                  fallbackIcon="ph-shield-check"
                />
              </div>
              <div className="p-5 sm:p-7 flex-1 flex flex-col">
                <span
                  className={`inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full text-xs font-bold mb-3 ${
                    BADGE_TONE_CLASSES[card.borderTone] || 'bg-pizarra/10 text-pizarra'
                  }`}
                >
                  {card.roman}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-pizarra mb-2.5 sm:mb-3">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-grisMedio leading-relaxed flex-1">
                  {card.description}
                </p>
                {card.quote && (
                  <blockquote className="mt-5 pt-4 border-t border-[#E5E7EB] font-serif italic text-sm text-pizarra">
                    “{card.quote}”
                  </blockquote>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConceptsSection({ conceptos, mediaMap }) {
  return (
    <section
      id="conceptos"
      className="py-12 sm:py-16 lg:py-24 bg-fondo-pagina-alt border-y border-pizarra/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-terracota mb-2">
            <i className="ph ph-book-open-text text-base" />
            {conceptos.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-pizarra">
            {conceptos.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-10">
          {conceptos.cards.map((item, idx) => (
            <article
              key={item.id || item.title}
              className="card-editorial overflow-hidden flex flex-col"
            >
              <div className="h-52 sm:h-64 overflow-hidden bg-arenaDark">
                <SmartImage
                  src={item.image}
                  mediaMap={mediaMap}
                  alt={item.alt || item.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title}
                  fallbackIcon={item.icon || 'ph-book-open'}
                />
              </div>
              <div className="p-5 sm:p-8 flex-1">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      idx === 0
                        ? 'bg-salviaLight text-salvia'
                        : 'bg-pizarra/10 text-pizarra'
                    }`}
                  >
                    {item.badge}
                  </span>
                  <div
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-2xl ${
                      idx === 0
                        ? 'text-salvia bg-salviaLight'
                        : 'text-pizarra bg-pizarra/10'
                    }`}
                  >
                    <i className={`ph ${item.icon || 'ph-scales'} text-xl`} />
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-pizarra mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-grisMedio leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bloque destacado azul pizarra */}
        <div className="rounded-3xl bg-pizarra text-white p-5 sm:p-10 shadow-xl">
          <div className="mb-6 sm:mb-8 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-salviaLight">
              {conceptos.pillarsBlock.eyebrow}
            </span>
            <h3 className="font-serif text-xl sm:text-3xl font-bold mt-1">
              {conceptos.pillarsBlock.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {conceptos.pillarsBlock.pillars.map((pillar) => (
              <div
                key={pillar.id || pillar.title}
                className="rounded-2xl bg-white/10 border border-white/15 p-5 sm:p-6 backdrop-blur-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-salvia text-white flex items-center justify-center mb-4">
                  <i className={`ph ${pillar.icon || 'ph-sparkle'} text-2xl`} />
                </div>
                <h4 className="font-serif text-xl font-bold mb-2">
                  {pillar.title}
                </h4>
                <p className="text-sm text-white/85 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
