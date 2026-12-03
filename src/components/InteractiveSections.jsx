import { useEffect, useState } from 'react';
import {
  addAnonymousSubmission,
  addAppointmentRecord,
  sendNotificationEmail,
} from '../cms/cmsStore';
import SmartImage from './SmartImage';

export function SafeSpacesTalksSection({
  charlasYCitas,
  mediaMap,
  registeredCode,
  showToast,
  onInboxUpdated,
}) {
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [categoria, setCategoria] = useState('');
  const [codigo, setCodigo] = useState('');
  const [solicitud, setSolicitud] = useState('');

  useEffect(() => {
    const savedCode =
      registeredCode || localStorage.getItem('redcontigo_ultimo_codigo') || '';
    if (savedCode) {
      setCodigo(savedCode);
    }
  }, [registeredCode, showAppointmentForm]);

  const handleSubmitAppointment = (e) => {
    e.preventDefault();
    const cleanCode = codigo.trim().toUpperCase() || 'SIN-CODIGO';
    const cleanCat = categoria.trim();
    addAppointmentRecord({
      categoria: cleanCat,
      codigo: cleanCode,
      solicitud: solicitud.trim(),
    });
    if (onInboxUpdated) onInboxUpdated();

    sendNotificationEmail(`Nueva Cita Agendada (${cleanCode})`, {
      Tipo: 'Cita / Charla',
      Codigo: cleanCode,
      Categoria: cleanCat,
      Solicitud: solicitud.trim(),
      Fecha: new Date().toLocaleString('es-PE'),
    });

    setCategoria('');
    setSolicitud('');
    setShowAppointmentForm(false);
    showToast(
      `Cita registrada en "${cleanCat}" con el código ${cleanCode}.`
    );
  };

  return (
    <section
      id="espacios-igualdad"
      className="py-12 sm:py-16 lg:py-24 bg-fondo-pagina border-b border-pizarra/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-salvia mb-2">
            <i className="ph ph-chats-circle text-base" />
            {charlasYCitas.eyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-pizarra">
            {charlasYCitas.title}
          </h2>
        </div>

        {/* 2 tarjetas informativas con imagen debajo del texto */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-10">
          {charlasYCitas.talks.map((talk) => {
            const isSalvia = talk.borderTone === 'salvia';
            return (
              <article
                key={talk.id || talk.tag}
                className={`card-editorial p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6 border-t-4 ${
                  isSalvia ? 'border-t-salvia' : 'border-t-pizarra'
                }`}
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-3 ${
                      isSalvia
                        ? 'bg-salviaLight text-salvia'
                        : 'bg-pizarra/10 text-pizarra'
                    }`}
                  >
                    <i className="ph ph-microphone-stage" />
                    {talk.tag}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-pizarra mb-2.5 sm:mb-3">
                    {talk.title}
                  </h3>
                  <p className="text-sm sm:text-base text-grisMedio leading-relaxed">
                    {talk.description}
                  </p>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] aspect-[16/10] bg-arenaDark">
                  <SmartImage
                    src={talk.image}
                    mediaMap={mediaMap}
                    alt={talk.alt || talk.title}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle={talk.title}
                    fallbackIcon="ph-users-four"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Botón centrado Agendar una Cita */}
        <div className="text-center space-y-2">
          {charlasYCitas.appointmentsEnabled ? (
            <button
              type="button"
              onClick={() => setShowAppointmentForm((prev) => !prev)}
              className="btn-accent inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold text-base shadow-md"
            >
              <i className="ph ph-calendar-plus text-xl" />
              Agendar una Cita
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-arenaDark text-grisMedio text-sm font-semibold border border-[#E5E7EB]">
              <i className="ph ph-calendar-x text-lg text-terracota" />
              Las citas están temporalmente pausadas desde el CMS.
            </div>
          )}
          {charlasYCitas.availabilityNote && (
            <p className="text-xs text-grisMedio">
              {charlasYCitas.availabilityNote}
            </p>
          )}
        </div>

        {/* Formulario desplegable #form-agendar-cita */}
        {showAppointmentForm && charlasYCitas.appointmentsEnabled && (
          <div
            id="form-agendar-cita"
            className="mt-7 sm:mt-8 max-w-2xl mx-auto bg-white border border-[#E5E7EB] rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 animate-fade-slide"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#E5E7EB]">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-pizarra">
                  Agendar una Cita
                </h3>
                <p className="text-xs sm:text-sm text-grisMedio mt-0.5">
                  Completa tus datos y especifica el motivo o categoría de tu cita.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAppointmentForm(false)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-arenaDark text-carbon text-xs font-semibold hover:bg-gray-200 transition-colors"
              >
                Cerrar ✕
              </button>
            </div>

            <form onSubmit={handleSubmitAppointment} className="space-y-4">
              <div>
                <label
                  htmlFor="cita-categoria"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  Categoría
                </label>
                <input
                  id="cita-categoria"
                  type="text"
                  required
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  placeholder="Escribe la categoría o tema libremente..."
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-terracota"
                />
              </div>

              <div>
                <label
                  htmlFor="cita-codigo"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  Código asignado
                </label>
                <input
                  id="cita-codigo"
                  type="text"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value.toUpperCase())}
                  placeholder="RC-XXXX (se autocompleta si ya registraste uno)"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-arena text-base sm:text-sm text-pizarra font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-terracota"
                />
              </div>

              <div>
                <label
                  htmlFor="cita-solicitud"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  Solicitud de cita
                </label>
                <textarea
                  id="cita-solicitud"
                  rows={4}
                  required
                  value={solicitud}
                  onChange={(e) => setSolicitud(e.target.value)}
                  placeholder="Indica que deseas agendar una cita y agrega los detalles o disponibilidad..."
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-terracota"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-accent flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm"
                >
                  <i className="ph ph-check text-base" />
                  Confirmar Cita
                </button>
                <button
                  type="button"
                  onClick={() => setShowAppointmentForm(false)}
                  className="px-5 py-3 rounded-full bg-arenaDark text-carbon font-semibold text-sm hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export function ActionGuideSection({ guiaAccion, mediaMap }) {
  const pillars = guiaAccion.partA.pillars || [];
  const [activePillarId, setActivePillarId] = useState(
    pillars[0]?.id || 'pilar-01'
  );

  useEffect(() => {
    if (pillars.length > 0 && !pillars.some((p) => p.id === activePillarId)) {
      setActivePillarId(pillars[0].id);
    }
  }, [pillars, activePillarId]);

  const currentPillar =
    pillars.find((p) => p.id === activePillarId) || pillars[0];

  return (
    <section id="guia-accion" className="py-12 sm:py-16 lg:py-24 bg-fondo-pagina">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Parte A */}
        <div>
          <div className="max-w-3xl mb-7 sm:mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-salvia mb-2">
              <i className="ph ph-footprints text-base" />
              {guiaAccion.partA.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-pizarra">
              {guiaAccion.partA.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start mb-7 sm:mb-8">
            <div
              className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3"
              role="tablist"
              aria-label="Pilares de acción"
            >
              {pillars.map((pillar, index) => {
                const isActive = currentPillar && pillar.id === currentPillar.id;
                return (
                  <button
                    key={pillar.id || index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`w-full text-left p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 ${
                      isActive
                        ? 'bg-pizarra text-white border-pizarra shadow-lg'
                        : 'bg-white text-carbon border-[#E5E7EB] hover:border-salvia/50 hover:bg-salviaLight/40'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-salvia text-white'
                          : 'bg-arenaDark text-pizarra'
                      }`}
                    >
                      <i className={`ph ${pillar.icon || 'ph-star'} text-lg sm:text-xl`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span
                        className={`block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider ${
                          isActive ? 'text-salviaLight' : 'text-grisMedio'
                        }`}
                      >
                        {pillar.tag || `Pilar 0${index + 1}`}
                      </span>
                      <span className="block font-serif text-sm sm:text-lg font-bold leading-snug">
                        {pillar.title}
                      </span>
                    </div>
                    <i
                      className={`hidden sm:inline-block ph ph-caret-right text-lg ${
                        isActive ? 'text-white' : 'text-grisMedio'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {currentPillar && (
              <div
                id="pilar-contenido"
                key={currentPillar.id}
                role="tabpanel"
                className="lg:col-span-7 card-editorial p-5 sm:p-8 animate-fade-slide"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-salviaLight text-salvia flex items-center justify-center shrink-0">
                    <i
                      className={`ph ${currentPillar.icon || 'ph-star'} text-xl sm:text-2xl`}
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-salvia">
                      {currentPillar.tag}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-pizarra">
                      {currentPillar.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-grisMedio leading-relaxed mb-5">
                  {currentPillar.description}
                </p>
                <ul className="space-y-3 mb-5">
                  {(currentPillar.points || []).map((pt, i) => (
                    <li
                      key={`${currentPillar.id}-pt-${i}`}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-arena text-sm text-carbon"
                    >
                      <i className="ph ph-check-circle text-salvia text-lg shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {currentPillar.phrase && (
                  <p className="pt-4 border-t border-[#E5E7EB] font-serif italic text-sm text-pizarra">
                    “{currentPillar.phrase}”
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Debajo, tarjeta con espacios-seguros-apoyo.webp */}
          <div className="card-editorial overflow-hidden max-w-3xl mx-auto">
            <div className="aspect-[17/10] bg-arenaDark overflow-hidden">
              <SmartImage
                src={guiaAccion.partA.supportImage}
                mediaMap={mediaMap}
                alt={guiaAccion.partA.supportImageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle="Espacios seguros y apoyo en comunidad"
                fallbackIcon="ph-shield-plus"
              />
            </div>
          </div>
        </div>

        {/* Parte B */}
        <div>
          <div className="max-w-3xl mb-7 sm:mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-terracota mb-2">
              <i className="ph ph-lightbulb text-base" />
              {guiaAccion.partB.eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-pizarra">
              {guiaAccion.partB.title}
            </h2>
          </div>

          <div className="card-editorial overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 h-56 sm:h-72 lg:h-full min-h-[220px] lg:min-h-[300px] bg-arenaDark">
              <SmartImage
                src={guiaAccion.partB.exampleImage}
                mediaMap={mediaMap}
                alt={guiaAccion.partB.exampleImageAlt}
                className="w-full h-full object-cover object-top"
                fallbackTitle={guiaAccion.partB.exampleTitle}
                fallbackIcon="ph-road-horizon"
              />
            </div>
            <div className="lg:col-span-7 p-5 sm:p-10 space-y-4 sm:space-y-5">
              <h3 className="font-serif text-xl sm:text-3xl font-bold text-pizarra">
                {guiaAccion.partB.exampleTitle}
              </h3>
              <p className="text-sm sm:text-base text-grisMedio leading-relaxed">
                {guiaAccion.partB.exampleSummary}
              </p>
              <div className="space-y-3">
                {guiaAccion.partB.recommendations.map((rec, idx) => (
                  <div
                    key={rec.id || idx}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-arena border border-[#E5E7EB]/80"
                  >
                    <span className="w-7 h-7 rounded-full bg-pizarra text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-pizarra">
                        {rec.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-grisMedio mt-0.5 leading-relaxed">
                        {rec.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AnonymousChannelSection({
  activeForm,
  setActiveForm,
  registeredCode,
  showToast,
  onInboxUpdated,
}) {
  const [writeCode, setWriteCode] = useState('');
  const [writeSituation, setWriteSituation] = useState(
    'Comentarios o gestos no deseados'
  );
  const [writeMessage, setWriteMessage] = useState('');

  const [supportCode, setSupportCode] = useState('');
  const [supportType, setSupportType] = useState(
    'Orientación sobre cómo actuar'
  );
  const [supportMessage, setSupportMessage] = useState('');

  useEffect(() => {
    const saved =
      registeredCode || localStorage.getItem('redcontigo_ultimo_codigo') || '';
    if (saved) {
      setWriteCode(saved);
      setSupportCode(saved);
    }
  }, [registeredCode, activeForm]);

  const handleWriteSubmit = (e) => {
    e.preventDefault();
    const usedCode = writeCode.trim().toUpperCase() || 'ANÓNIMO';
    addAnonymousSubmission({
      tipoFormulario: 'escribir',
      codigo: usedCode,
      categoria: writeSituation,
      mensaje: writeMessage.trim(),
    });
    if (onInboxUpdated) onInboxUpdated();

    sendNotificationEmail(`Nueva Consulta / Situación (${usedCode})`, {
      Tipo: 'Escribir situación (Canal Anónimo)',
      Codigo: usedCode,
      Situacion: writeSituation,
      Mensaje: writeMessage.trim(),
      Fecha: new Date().toLocaleString('es-PE'),
    });

    setWriteMessage('');
    setActiveForm(null);
    showToast(
      `Situación enviada de forma anónima al CMS (Código: ${usedCode}).`
    );
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    const usedCode = supportCode.trim().toUpperCase() || 'ANÓNIMO';
    addAnonymousSubmission({
      tipoFormulario: 'apoyo',
      codigo: usedCode,
      categoria: supportType,
      mensaje: supportMessage.trim(),
    });
    if (onInboxUpdated) onInboxUpdated();

    sendNotificationEmail(`Nueva Solicitud de Apoyo (${usedCode})`, {
      Tipo: 'Apoyo anónimo',
      Codigo: usedCode,
      TipoDeApoyo: supportType,
      Mensaje: supportMessage.trim(),
      Fecha: new Date().toLocaleString('es-PE'),
    });

    setSupportMessage('');
    setActiveForm(null);
    showToast(
      `Solicitud de apoyo anónimo registrada en el CMS (Código: ${usedCode}).`
    );
  };

  return (
    <section
      id="canal-anonimo"
      className="py-12 sm:py-16 lg:py-24 bg-fondo-pagina-alt border-t border-pizarra/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-editorial p-5 sm:p-10 lg:p-12">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-salviaLight text-salvia text-xs font-bold mb-3">
              <i className="ph ph-lock-key text-base" />
              Atención Confidencial
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-pizarra">
              Canal Anónimo de RedContigo
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-grisMedio leading-relaxed">
              Comparte lo sucedido o solicita orientación. Cada envío queda asociado a tu código para que Claudia y Dafnhe puedan darte seguimiento.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveForm((prev) =>
                  prev === 'escribir' ? null : 'escribir'
                )
              }
              className={`inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full font-semibold text-sm sm:text-base transition-all ${
                activeForm === 'escribir'
                  ? 'btn-primary shadow-md'
                  : 'bg-arenaDark text-pizarra hover:bg-pizarra hover:text-white'
              }`}
            >
              <i className="ph ph-pencil-simple-line text-lg" />
              Escribir a RedContigo
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveForm((prev) => (prev === 'apoyo' ? null : 'apoyo'))
              }
              className={`inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full font-semibold text-sm sm:text-base transition-all ${
                activeForm === 'apoyo'
                  ? 'btn-accent shadow-md'
                  : 'bg-terracota/15 text-terracotaDark hover:bg-terracota hover:text-white'
              }`}
            >
              <i className="ph ph-hand-heart text-lg" />
              Pedir Apoyo Anónimo
            </button>
          </div>

          {/* Formulario 01 (#form-escribir — borde pizarra) */}
          {activeForm === 'escribir' && (
            <form
              id="form-escribir"
              onSubmit={handleWriteSubmit}
              className="mt-6 sm:mt-8 p-4 sm:p-8 rounded-2xl sm:rounded-3xl border-2 border-pizarra bg-arena/40 space-y-4 max-w-2xl mx-auto animate-fade-slide"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-pizarra">
                  Escribir a RedContigo
                </h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-pizarra text-white">
                  Formulario 01
                </span>
              </div>

              <div>
                <label
                  htmlFor="escribir-codigo"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  Código asignado
                </label>
                <input
                  id="escribir-codigo"
                  type="text"
                  value={writeCode}
                  onChange={(e) => setWriteCode(e.target.value.toUpperCase())}
                  placeholder="RC-XXXX (editable)"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-pizarra font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-pizarra"
                />
              </div>

              <div>
                <label
                  htmlFor="escribir-situacion"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  ¿Qué tipo de situación ocurrió?
                </label>
                <select
                  id="escribir-situacion"
                  value={writeSituation}
                  onChange={(e) => setWriteSituation(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-pizarra"
                >
                  <option value="Comentarios o gestos no deseados">
                    Comentarios o gestos no deseados
                  </option>
                  <option value="Persecución o intimidación">
                    Persecución o intimidación
                  </option>
                  <option value="Discriminación en espacio público">
                    Discriminación en espacio público
                  </option>
                  <option value="Presencié una situación como testigo">
                    Presencié una situación como testigo
                  </option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="escribir-relato"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  Cuéntanos tu situación de acoso (100% anónimo)
                </label>
                <textarea
                  id="escribir-relato"
                  rows={5}
                  required
                  value={writeMessage}
                  onChange={(e) => setWriteMessage(e.target.value)}
                  placeholder="Describe lo ocurrido con total libertad y reserva..."
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-pizarra"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-primary flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm"
                >
                  <i className="ph ph-paper-plane-tilt text-base" />
                  Enviar Situación Anónima
                </button>
                <button
                  type="button"
                  onClick={() => setActiveForm(null)}
                  className="px-5 py-3 rounded-full bg-arenaDark text-carbon font-semibold text-sm hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {/* Formulario 02 (#form-apoyo — borde terracota, sin nota de seguridad sobre llamar a servicios locales) */}
          {activeForm === 'apoyo' && (
            <form
              id="form-apoyo"
              onSubmit={handleSupportSubmit}
              className="mt-6 sm:mt-8 p-4 sm:p-8 rounded-2xl sm:rounded-3xl border-2 border-terracota bg-arena/40 space-y-4 max-w-2xl mx-auto animate-fade-slide"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-pizarra">
                  Pedir Apoyo Anónimo
                </h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-terracota text-white">
                  Formulario 02
                </span>
              </div>

              <div>
                <label
                  htmlFor="apoyo-codigo"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  Código asignado
                </label>
                <input
                  id="apoyo-codigo"
                  type="text"
                  value={supportCode}
                  onChange={(e) => setSupportCode(e.target.value.toUpperCase())}
                  placeholder="RC-XXXX (editable)"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-pizarra font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-terracota"
                />
              </div>

              <div>
                <label
                  htmlFor="apoyo-tipo"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  ¿Qué tipo de apoyo necesitas en este momento?
                </label>
                <select
                  id="apoyo-tipo"
                  value={supportType}
                  onChange={(e) => setSupportType(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-terracota"
                >
                  <option value="Orientación sobre cómo actuar">
                    Orientación sobre cómo actuar
                  </option>
                  <option value="Escucha empática y confidencial">
                    Escucha empática y confidencial
                  </option>
                  <option value="Rutas de ayuda y canales gratuitos">
                    Rutas de ayuda y canales gratuitos
                  </option>
                  <option value="Acompañamiento comunitario">
                    Acompañamiento comunitario
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="apoyo-consulta"
                  className="block text-sm font-semibold text-carbon mb-1.5"
                >
                  ¿En qué podemos ayudarte?
                </label>
                <textarea
                  id="apoyo-consulta"
                  rows={5}
                  required
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  placeholder="Cuéntanos cómo podemos orientarte o acompañarte hoy..."
                  className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-terracota"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-accent flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm"
                >
                  <i className="ph ph-heart-straight text-base" />
                  Solicitar Apoyo Anónimo
                </button>
                <button
                  type="button"
                  onClick={() => setActiveForm(null)}
                  className="px-5 py-3 rounded-full bg-arenaDark text-carbon font-semibold text-sm hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
