import { MEDIA_SLOTS } from '../../cms/cmsDefaults';
import SmartImage from '../SmartImage';

function TextField({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-grisMedio mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-salvia"
      />
    </div>
  );
}

function TextAreaField({ label, value, onChange, rows = 3 }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-grisMedio mb-1.5">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-salvia"
      />
    </div>
  );
}

function ImageInputField({ label, value, onChange, mediaMap, onUploadMedia }) {
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const targetKey = (value || file.name).replace(/^\//, '');
      onUploadMedia(targetKey, reader.result);
      onChange(targetKey);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-3.5 rounded-2xl bg-arena border border-[#E5E7EB] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-pizarra">
          {label}
        </span>
        <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-pizarra hover:bg-salviaLight transition-colors">
          <i className="ph ph-upload-simple" />
          Subir / Reemplazar
          <input type="file" accept="image/*" onChange={handleFile} className="sr-only" />
        </label>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-16 h-12 rounded-xl overflow-hidden bg-white border border-[#E5E7EB] shrink-0">
          <SmartImage
            src={value}
            mediaMap={mediaMap}
            alt={label}
            className="w-full h-full object-cover"
            fallbackTitle="IMG"
          />
        </div>
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 rounded-xl border border-[#E5E7EB] bg-white text-xs font-medium text-carbon focus:outline-none focus:ring-2 focus:ring-salvia"
        />
      </div>
    </div>
  );
}

export function GeneralEditor({ draft, updateDraft, mediaMap, onUploadMedia }) {
  const g = draft.general;
  const setG = (patch) => updateDraft({ ...draft, general: { ...g, ...patch } });
  const setColor = (key, val) =>
    setG({ colors: { ...g.colors, [key]: val } });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField label="Nombre del proyecto" value={g.siteName} onChange={(v) => setG({ siteName: v })} />
        <TextField label="Subtítulo" value={g.subtitle} onChange={(v) => setG({ subtitle: v })} />
        <TextField label="Prefijo Logo" value={g.sitePrefix} onChange={(v) => setG({ sitePrefix: v })} />
        <TextField label="Resaltado Logo (Salvia)" value={g.siteHighlight} onChange={(v) => setG({ siteHighlight: v })} />
        <TextField label="Autoras (Hero)" value={g.authors} onChange={(v) => setG({ authors: v })} />
        <TextField label="Autoras (Footer)" value={g.authorsFooter} onChange={(v) => setG({ authorsFooter: v })} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ImageInputField
          label="Logotipo (logo-redcontigo.png)"
          value={g.logoImage}
          onChange={(v) => setG({ logoImage: v })}
          mediaMap={mediaMap}
          onUploadMedia={onUploadMedia}
        />
        <ImageInputField
          label="Puntero personalizado (puntero-custom.png)"
          value={g.cursorImage}
          onChange={(v) => setG({ cursorImage: v })}
          mediaMap={mediaMap}
          onUploadMedia={onUploadMedia}
        />
      </div>

      <TextAreaField
        label="Descripción del Footer"
        value={g.footerDescription}
        onChange={(v) => setG({ footerDescription: v })}
        rows={2}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField
          label="Texto de Copyright"
          value={g.copyrightText}
          onChange={(v) => setG({ copyrightText: v })}
        />
        <TextField
          label="Frase del Footer"
          value={g.footerQuote}
          onChange={(v) => setG({ footerQuote: v })}
        />
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-pizarra mb-3">
          Paleta de Colores del Sitio
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {Object.entries(g.colors || {}).map(([key, val]) => (
            <label
              key={key}
              className="p-2.5 rounded-xl bg-arena border border-[#E5E7EB] flex items-center gap-2.5 text-xs font-semibold text-carbon"
            >
              <input
                type="color"
                value={val}
                onChange={(e) => setColor(key, e.target.value)}
                className="w-7 h-7 rounded border-0 bg-transparent p-0"
              />
              <span className="truncate">{key}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroEditor({ draft, updateDraft, mediaMap, onUploadMedia }) {
  const h = draft.hero;
  const setH = (patch) => updateDraft({ ...draft, hero: { ...h, ...patch } });
  const setTrust = (patch) =>
    setH({ trustCard: { ...h.trustCard, ...patch } });

  const updateMetric = (idx, field, val) => {
    const next = h.metrics.map((m, i) => (i === idx ? { ...m, [field]: val } : m));
    setH({ metrics: next });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ImageInputField
          label="Imagen de fondo superior (fondo-inicio.jpg)"
          value={h.backgroundImage}
          onChange={(v) => setH({ backgroundImage: v })}
          mediaMap={mediaMap}
          onUploadMedia={onUploadMedia}
        />
        <ImageInputField
          label="Imagen tarjeta derecha (apoyo-de-manos.jpg)"
          value={h.trustCard.handsImage}
          onChange={(v) => setTrust({ handsImage: v })}
          mediaMap={mediaMap}
          onUploadMedia={onUploadMedia}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TextField label="Insignia superior" value={h.badge} onChange={(v) => setH({ badge: v })} />
        <TextField label="Título H1 (inicio)" value={h.titleLead} onChange={(v) => setH({ titleLead: v })} />
        <TextField label="Título H1 (salvia cursiva)" value={h.titleHighlight} onChange={(v) => setH({ titleHighlight: v })} />
      </div>

      <TextAreaField
        label="Párrafo descriptivo Hero"
        value={h.description}
        onChange={(v) => setH({ description: v })}
        rows={3}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField label="Botón primario" value={h.primaryButtonText} onChange={(v) => setH({ primaryButtonText: v })} />
        <TextField label="Botón secundario" value={h.secondaryButtonText} onChange={(v) => setH({ secondaryButtonText: v })} />
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-pizarra mb-3">
          3 Métricas Clave
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {h.metrics.map((m, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-arena border border-[#E5E7EB] space-y-2.5">
              <TextField label={`Métrica ${idx + 1} - Valor`} value={m.value} onChange={(v) => updateMetric(idx, 'value', v)} />
              <TextField label={`Métrica ${idx + 1} - Texto`} value={m.label} onChange={(v) => updateMetric(idx, 'label', v)} />
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-arena border border-[#E5E7EB] space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-pizarra">
          Tarjeta Visual de Confianza & Chat de Ejemplo
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <TextField label="Cabecera izquierda" value={h.trustCard.headerLeft} onChange={(v) => setTrust({ headerLeft: v })} />
          <TextField label="Cabecera derecha" value={h.trustCard.headerRight} onChange={(v) => setTrust({ headerRight: v })} />
          <TextField label="Código ejemplo" value={h.trustCard.chatUserCode} onChange={(v) => setTrust({ chatUserCode: v })} />
        </div>
        <TextField label="Frase de balanza SVG" value={h.trustCard.scalePhrase} onChange={(v) => setTrust({ scalePhrase: v })} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextAreaField label="Mensaje Usuario Anónimo" value={h.trustCard.chatUserMessage} onChange={(v) => setTrust({ chatUserMessage: v })} rows={2} />
          <TextAreaField label="Respuesta de Claudia & Dafnhe" value={h.trustCard.chatAdminMessage} onChange={(v) => setTrust({ chatAdminMessage: v })} rows={2} />
        </div>
      </div>
    </div>
  );
}

export function FundamentosEditor({ draft, updateDraft, mediaMap, onUploadMedia }) {
  const f = draft.fundamentos;
  const setF = (patch) => updateDraft({ ...draft, fundamentos: { ...f, ...patch } });
  const updateCard = (idx, patch) => {
    const cards = f.cards.map((c, i) => (i === idx ? { ...c, ...patch } : c));
    setF({ cards });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField label="Etiqueta sección" value={f.eyebrow} onChange={(v) => setF({ eyebrow: v })} />
        <TextField label="Título sección" value={f.title} onChange={(v) => setF({ title: v })} />
      </div>
      <TextAreaField label="Subtítulo" value={f.subtitle} onChange={(v) => setF({ subtitle: v })} rows={2} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {f.cards.map((card, idx) => (
          <div key={card.id} className="p-4 rounded-2xl bg-arena border border-[#E5E7EB] space-y-3">
            <span className="text-xs font-bold text-salvia uppercase">{card.roman}</span>
            <TextField label="Título" value={card.title} onChange={(v) => updateCard(idx, { title: v })} />
            <ImageInputField
              label="Imagen"
              value={card.image}
              onChange={(v) => updateCard(idx, { image: v })}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
            <TextAreaField label="Descripción" value={card.description} onChange={(v) => updateCard(idx, { description: v })} rows={4} />
            <TextField label="Cita destacada" value={card.quote} onChange={(v) => updateCard(idx, { quote: v })} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ConceptosEditor({ draft, updateDraft, mediaMap, onUploadMedia }) {
  const c = draft.conceptos;
  const setC = (patch) => updateDraft({ ...draft, conceptos: { ...c, ...patch } });
  const updateCard = (idx, patch) => {
    const cards = c.cards.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    setC({ cards });
  };
  const updatePillar = (idx, patch) => {
    const pillars = c.pillarsBlock.pillars.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    setC({ pillarsBlock: { ...c.pillarsBlock, pillars } });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField label="Etiqueta sección" value={c.eyebrow} onChange={(v) => setC({ eyebrow: v })} />
        <TextField label="Título sección" value={c.title} onChange={(v) => setC({ title: v })} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {c.cards.map((card, idx) => (
          <div key={card.id} className="p-4 rounded-2xl bg-arena border border-[#E5E7EB] space-y-3">
            <TextField label="Etiqueta" value={card.badge} onChange={(v) => updateCard(idx, { badge: v })} />
            <TextField label="Título" value={card.title} onChange={(v) => updateCard(idx, { title: v })} />
            <ImageInputField
              label="Imagen"
              value={card.image}
              onChange={(v) => updateCard(idx, { image: v })}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
            <TextAreaField label="Descripción" value={card.description} onChange={(v) => updateCard(idx, { description: v })} rows={4} />
          </div>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-pizarra/5 border border-pizarra/20 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Etiqueta bloque pilares"
            value={c.pillarsBlock.eyebrow}
            onChange={(v) => setC({ pillarsBlock: { ...c.pillarsBlock, eyebrow: v } })}
          />
          <TextField
            label="Título bloque pilares"
            value={c.pillarsBlock.title}
            onChange={(v) => setC({ pillarsBlock: { ...c.pillarsBlock, title: v } })}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {c.pillarsBlock.pillars.map((p, idx) => (
            <div key={p.id} className="p-3.5 rounded-xl bg-white border border-[#E5E7EB] space-y-2.5">
              <TextField label={`Pilar ${idx + 1}`} value={p.title} onChange={(v) => updatePillar(idx, { title: v })} />
              <TextAreaField label="Descripción" value={p.description} onChange={(v) => updatePillar(idx, { description: v })} rows={3} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CharlasEditor({ draft, updateDraft, mediaMap, onUploadMedia }) {
  const ch = draft.charlasYCitas;
  const setCh = (patch) => updateDraft({ ...draft, charlasYCitas: { ...ch, ...patch } });
  const updateTalk = (idx, patch) => {
    const talks = ch.talks.map((t, i) => (i === idx ? { ...t, ...patch } : t));
    setCh({ talks });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField label="Etiqueta sección" value={ch.eyebrow} onChange={(v) => setCh({ eyebrow: v })} />
        <TextField label="Título sección" value={ch.title} onChange={(v) => setCh({ title: v })} />
      </div>

      <div className="p-4 rounded-2xl bg-salviaLight/60 border border-salvia/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-bold text-sm text-pizarra block">
            Disponibilidad para Agendar Citas
          </span>
          <span className="text-xs text-grisMedio">
            Activa o pausa el botón y formulario “Agendar una Cita” en la página pública.
          </span>
        </div>
        <label className="inline-flex items-center gap-2 font-semibold text-sm text-pizarra">
          <input
            type="checkbox"
            checked={Boolean(ch.appointmentsEnabled)}
            onChange={(e) => setCh({ appointmentsEnabled: e.target.checked })}
            className="w-5 h-5 accent-salvia rounded"
          />
          Citas habilitadas
        </label>
      </div>

      <TextField
        label="Nota de disponibilidad debajo del botón"
        value={ch.availabilityNote}
        onChange={(v) => setCh({ availabilityNote: v })}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ch.talks.map((talk, idx) => (
          <div key={talk.id} className="p-4 rounded-2xl bg-arena border border-[#E5E7EB] space-y-3">
            <TextField label="Etiqueta charla" value={talk.tag} onChange={(v) => updateTalk(idx, { tag: v })} />
            <TextField label="Título charla" value={talk.title} onChange={(v) => updateTalk(idx, { title: v })} />
            <TextAreaField label="Descripción" value={talk.description} onChange={(v) => updateTalk(idx, { description: v })} rows={4} />
            <ImageInputField
              label="Imagen debajo del texto"
              value={talk.image}
              onChange={(v) => updateTalk(idx, { image: v })}
              mediaMap={mediaMap}
              onUploadMedia={onUploadMedia}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function GuiaAccionEditor({ draft, updateDraft, mediaMap, onUploadMedia }) {
  const g = draft.guiaAccion;
  const setPartA = (patch) =>
    updateDraft({ ...draft, guiaAccion: { ...g, partA: { ...g.partA, ...patch } } });
  const setPartB = (patch) =>
    updateDraft({ ...draft, guiaAccion: { ...g, partB: { ...g.partB, ...patch } } });

  const updatePillar = (idx, patch) => {
    const pillars = g.partA.pillars.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    setPartA({ pillars });
  };

  const addPillar = () => {
    const nextNum = g.partA.pillars.length + 1;
    const newPillar = {
      id: `pilar-${Date.now()}`,
      tag: `Pilar 0${nextNum}`,
      title: 'Nuevo Pilar de Acción',
      icon: 'ph-sparkle',
      description: 'Describe este pilar de convivencia y espacios seguros.',
      points: ['Acción práctica 1', 'Acción práctica 2'],
      phrase: 'Frase de cierre inspiradora.',
    };
    setPartA({ pillars: [...g.partA.pillars, newPillar] });
  };

  const removePillar = (idx) => {
    if (g.partA.pillars.length <= 1) return;
    setPartA({ pillars: g.partA.pillars.filter((_, i) => i !== idx) });
  };

  const updateRecommendation = (idx, patch) => {
    const recommendations = g.partB.recommendations.map((r, i) =>
      i === idx ? { ...r, ...patch } : r
    );
    setPartB({ recommendations });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-serif text-xl font-bold text-pizarra">
            Parte A — Pilares Interactivos (CRUD)
          </h4>
          <button
            type="button"
            onClick={addPillar}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-salvia text-white text-xs font-semibold hover:bg-pizarra transition-colors"
          >
            <i className="ph ph-plus" />
            Agregar Pilar
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField label="Etiqueta Parte A" value={g.partA.eyebrow} onChange={(v) => setPartA({ eyebrow: v })} />
          <TextField label="Título Parte A" value={g.partA.title} onChange={(v) => setPartA({ title: v })} />
        </div>

        <ImageInputField
          label="Imagen de apoyo (espacios-seguros-apoyo.webp)"
          value={g.partA.supportImage}
          onChange={(v) => setPartA({ supportImage: v })}
          mediaMap={mediaMap}
          onUploadMedia={onUploadMedia}
        />

        <div className="space-y-4">
          {g.partA.pillars.map((pillar, idx) => (
            <div key={pillar.id} className="p-4 rounded-2xl bg-arena border border-[#E5E7EB] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-salvia uppercase">
                  {pillar.tag} — {pillar.title}
                </span>
                {g.partA.pillars.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePillar(idx)}
                    className="text-xs font-semibold text-red-600 hover:underline inline-flex items-center gap-1"
                  >
                    <i className="ph ph-trash" />
                    Eliminar
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <TextField label="Etiqueta" value={pillar.tag} onChange={(v) => updatePillar(idx, { tag: v })} />
                <TextField label="Título" value={pillar.title} onChange={(v) => updatePillar(idx, { title: v })} />
                <TextField label="Ícono Phosphor" value={pillar.icon} onChange={(v) => updatePillar(idx, { icon: v })} />
              </div>

              <TextAreaField label="Descripción" value={pillar.description} onChange={(v) => updatePillar(idx, { description: v })} rows={2} />

              <TextAreaField
                label="Lista de puntos (uno por línea)"
                value={(pillar.points || []).join('\n')}
                onChange={(v) =>
                  updatePillar(idx, {
                    points: v.split('\n').filter((line) => line.trim() !== ''),
                  })
                }
                rows={3}
              />

              <TextField label="Frase de cierre" value={pillar.phrase} onChange={(v) => updatePillar(idx, { phrase: v })} />
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-[#E5E7EB] space-y-4">
        <h4 className="font-serif text-xl font-bold text-pizarra">
          Parte B — Guía Cotidiana y Ejemplo Práctico
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField label="Etiqueta Parte B" value={g.partB.eyebrow} onChange={(v) => setPartB({ eyebrow: v })} />
          <TextField label="Título Parte B" value={g.partB.title} onChange={(v) => setPartB({ title: v })} />
          <TextField label="Título tarjeta ejemplo" value={g.partB.exampleTitle} onChange={(v) => setPartB({ exampleTitle: v })} />
          <ImageInputField
            label="Imagen consejos (consejos-calle.webp)"
            value={g.partB.exampleImage}
            onChange={(v) => setPartB({ exampleImage: v })}
            mediaMap={mediaMap}
            onUploadMedia={onUploadMedia}
          />
        </div>
        <TextAreaField label="Resumen del ejemplo" value={g.partB.exampleSummary} onChange={(v) => setPartB({ exampleSummary: v })} rows={2} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {g.partB.recommendations.map((rec, idx) => (
            <div key={rec.id} className="p-3.5 rounded-2xl bg-arena border border-[#E5E7EB] space-y-2.5">
              <TextField label={`Consejo ${idx + 1} - Título`} value={rec.title} onChange={(v) => updateRecommendation(idx, { title: v })} />
              <TextAreaField label="Descripción" value={rec.description} onChange={(v) => updateRecommendation(idx, { description: v })} rows={3} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RecursosEditor({ draft, updateDraft }) {
  const rr = draft.recursosYReferencias;
  const setRR = (patch) =>
    updateDraft({ ...draft, recursosYReferencias: { ...rr, ...patch } });

  const addResource = () =>
    setRR({
      resources: [
        ...rr.resources,
        { id: `res-${Date.now()}`, name: 'Nuevo Recurso', description: 'Descripción del servicio.', href: '#' },
      ],
    });

  const updateResource = (idx, patch) =>
    setRR({
      resources: rr.resources.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
    });

  const removeResource = (idx) =>
    setRR({ resources: rr.resources.filter((_, i) => i !== idx) });

  const addReference = () =>
    setRR({
      references: [
        ...rr.references,
        { id: `ref-${Date.now()}`, org: 'Nueva Institución', detail: 'Detalle del respaldo.', url: 'https://' },
      ],
    });

  const updateReference = (idx, patch) =>
    setRR({
      references: rr.references.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
    });

  const removeReference = (idx) =>
    setRR({ references: rr.references.filter((_, i) => i !== idx) });

  return (
    <div className="space-y-8">
      <TextField
        label="Insignia inferior del Footer"
        value={rr.badgeText}
        onChange={(v) => setRR({ badgeText: v })}
      />

      {/* CRUD Líneas de Ayuda */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-serif text-lg font-bold text-pizarra">
            Recursos y Líneas de Ayuda (CRUD)
          </h4>
          <button
            type="button"
            onClick={addResource}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-salvia text-white text-xs font-semibold"
          >
            <i className="ph ph-plus" /> Agregar Línea
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rr.resources.map((res, idx) => (
            <div key={res.id} className="p-4 rounded-2xl bg-arena border border-[#E5E7EB] space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-pizarra">Recurso #{idx + 1}</span>
                <button type="button" onClick={() => removeResource(idx)} className="text-xs text-red-600 font-semibold">
                  Eliminar
                </button>
              </div>
              <TextField label="Nombre" value={res.name} onChange={(v) => updateResource(idx, { name: v })} />
              <TextField label="Enlace (tel: o https:)" value={res.href} onChange={(v) => updateResource(idx, { href: v })} />
              <TextAreaField label="Descripción" value={res.description} onChange={(v) => updateResource(idx, { description: v })} rows={2} />
            </div>
          ))}
        </div>
      </div>

      {/* CRUD Referencias */}
      <div className="space-y-3 pt-4 border-t border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <h4 className="font-serif text-lg font-bold text-pizarra">
            Referencias Institucionales (CRUD)
          </h4>
          <button
            type="button"
            onClick={addReference}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pizarra text-white text-xs font-semibold"
          >
            <i className="ph ph-plus" /> Agregar Referencia
          </button>
        </div>

        <div className="space-y-3">
          {rr.references.map((ref, idx) => (
            <div key={ref.id} className="p-4 rounded-2xl bg-arena border border-[#E5E7EB] space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-salvia">Referencia #{idx + 1}</span>
                <button type="button" onClick={() => removeReference(idx)} className="text-xs text-red-600 font-semibold">
                  Eliminar
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label="Organización" value={ref.org} onChange={(v) => updateReference(idx, { org: v })} />
                <TextField label="URL" value={ref.url} onChange={(v) => updateReference(idx, { url: v })} />
              </div>
              <TextAreaField label="Detalle" value={ref.detail} onChange={(v) => updateReference(idx, { detail: v })} rows={2} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MediaManagerEditor({ mediaMap, onUploadMedia, onRemoveMedia }) {
  const handleFileChange = (slotKey, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUploadMedia(slotKey, reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-salviaLight border border-salvia/30 text-sm text-pizarra">
        Sube o reemplaza cualquiera de las imágenes de la web sin tocar código. Los cambios se guardan en el almacenamiento persistente del navegador y se reflejan de inmediato en la vista previa y en el sitio publicado.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MEDIA_SLOTS.map((slot) => {
          const hasCustom = Boolean(mediaMap[slot.key]);
          return (
            <div
              key={slot.key}
              className="p-4 rounded-2xl bg-white border border-[#E5E7EB] flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-salvia block">
                    {slot.section}
                  </span>
                  <h5 className="font-bold text-sm text-pizarra">{slot.label}</h5>
                  <code className="text-[11px] text-grisMedio">{slot.key}</code>
                </div>
                {hasCustom && (
                  <span className="px-2 py-0.5 rounded-full bg-terracota/15 text-terracotaDark text-[10px] font-bold">
                    Personalizada
                  </span>
                )}
              </div>

              <div className="h-32 rounded-xl overflow-hidden bg-arena border border-[#E5E7EB]">
                <SmartImage
                  src={slot.key}
                  mediaMap={mediaMap}
                  alt={slot.label}
                  className="w-full h-full object-cover"
                  fallbackTitle={slot.label}
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-pizarra text-white text-xs font-semibold hover:bg-pizarraDark transition-colors">
                  <i className="ph ph-upload-simple" />
                  Reemplazar
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(slot.key, e)}
                    className="sr-only"
                  />
                </label>
                {hasCustom && (
                  <button
                    type="button"
                    onClick={() => onRemoveMedia(slot.key)}
                    className="px-3 py-2 rounded-full bg-arenaDark text-carbon text-xs font-semibold hover:bg-gray-200"
                    title="Restaurar archivo original"
                  >
                    Restaurar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

