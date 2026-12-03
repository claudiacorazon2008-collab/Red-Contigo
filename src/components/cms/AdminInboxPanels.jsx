import { useState } from 'react';
import {
  addSubmissionNote,
  updateAppointmentStatus,
  updateSubmissionStatus,
} from '../../cms/cmsStore';

export function UsuariosInboxPanel({ usuarios }) {
  const [search, setSearch] = useState('');

  const filtered = usuarios.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      (u.codigo || '').toLowerCase().includes(q) ||
      (u.nombre || '').toLowerCase().includes(q) ||
      (u.gmail || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-bold text-pizarra">
            Usuarios con Código ({filtered.length})
          </h3>
          <p className="text-xs text-grisMedio">
            Registros enviados desde el modal “Tengo un Código”.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <i className="ph ph-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-grisMedio" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por código (ej. RC-7492)..."
            className="w-full pl-9 pr-4 py-2.5 rounded-full border border-[#E5E7EB] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-salvia"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 rounded-2xl bg-arena border border-[#E5E7EB] text-center text-sm text-grisMedio">
          No hay usuarios registrados que coincidan con la búsqueda.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-arenaDark text-xs font-bold uppercase tracking-wider text-pizarra">
              <tr>
                <th className="px-4 py-3">Código asignado</th>
                <th className="px-4 py-3">Nombre completo</th>
                <th className="px-4 py-3">Gmail</th>
                <th className="px-4 py-3">DNI</th>
                <th className="px-4 py-3">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filtered.map((user) => (
                <tr key={user.codigo} className="hover:bg-arena/60">
                  <td className="px-4 py-3 font-bold text-salvia">{user.codigo}</td>
                  <td className="px-4 py-3 font-semibold text-carbon">{user.nombre}</td>
                  <td className="px-4 py-3 text-grisMedio">{user.gmail}</td>
                  <td className="px-4 py-3 text-carbon">{user.dni}</td>
                  <td className="px-4 py-3 text-xs text-grisMedio">{user.fechaRegistro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const CITA_BADGES = {
  Pendiente: 'bg-terracota/15 text-terracotaDark',
  Confirmada: 'bg-salviaLight text-salvia',
  Atendida: 'bg-pizarra/15 text-pizarra',
};

export function CitasInboxPanel({ citas, onUpdateInbox, showToast }) {
  const handleStatusChange = (id, estado) => {
    const next = updateAppointmentStatus(id, estado);
    onUpdateInbox(next);
    showToast(`Estado de cita actualizado a "${estado}".`);
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-serif text-xl font-bold text-pizarra">
          Citas Agendadas ({citas.length})
        </h3>
        <p className="text-xs text-grisMedio">
          Solicitudes registradas desde “Agendar una Cita”.
        </p>
      </div>

      {citas.length === 0 ? (
        <div className="p-8 rounded-2xl bg-arena border border-[#E5E7EB] text-center text-sm text-grisMedio">
          Aún no hay citas agendadas.
        </div>
      ) : (
        <div className="space-y-3">
          {citas.map((cita) => (
            <div
              key={cita.id}
              className="p-5 rounded-2xl bg-white border border-[#E5E7EB] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-0.5 rounded-full bg-pizarra text-white text-xs font-bold">
                    {cita.codigo}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-arenaDark text-carbon text-xs font-semibold">
                    {cita.categoria}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                      CITA_BADGES[cita.estado || 'Pendiente']
                    }`}
                  >
                    {cita.estado || 'Pendiente'}
                  </span>
                  <span className="text-xs text-grisMedio ml-auto sm:ml-0">
                    {cita.fecha}
                  </span>
                </div>
                <p className="text-sm text-carbon leading-relaxed">
                  {cita.solicitud}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <label className="text-xs font-semibold text-grisMedio">
                  Estado:
                </label>
                <select
                  value={cita.estado || 'Pendiente'}
                  onChange={(e) => handleStatusChange(cita.id, e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#E5E7EB] bg-arena text-xs font-semibold text-pizarra focus:outline-none focus:ring-2 focus:ring-salvia"
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Confirmada">Confirmada</option>
                  <option value="Atendida">Atendida</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const MSG_BADGES = {
  Nuevo: 'bg-terracota/15 text-terracotaDark',
  'En acompañamiento': 'bg-pizarra/15 text-pizarra',
  Respondido: 'bg-salviaLight text-salvia',
};

export function MensajesInboxPanel({
  mensajes,
  adminName,
  onUpdateInbox,
  showToast,
}) {
  const [filterType, setFilterType] = useState('todos');
  const [noteInputs, setNoteInputs] = useState({});

  const filtered = mensajes.filter((m) =>
    filterType === 'todos' ? true : m.tipoFormulario === filterType
  );

  const handleStatusChange = (id, estado) => {
    const next = updateSubmissionStatus(id, estado);
    onUpdateInbox(next);
    showToast(`Estado del caso actualizado a "${estado}".`);
  };

  const handleAddNote = (id) => {
    const text = (noteInputs[id] || '').trim();
    if (!text) return;
    const next = addSubmissionNote(id, adminName, text);
    onUpdateInbox(next);
    setNoteInputs((prev) => ({ ...prev, [id]: '' }));
    showToast('Respuesta / nota de seguimiento guardada.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-bold text-pizarra">
            Relatos y Solicitudes Anónimas ({filtered.length})
          </h3>
          <p className="text-xs text-grisMedio">
            Casos recibidos desde “Escribir a RedContigo” y “Pedir Apoyo Anónimo”.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'todos', label: 'Todos' },
            { id: 'escribir', label: 'Escribir a RedContigo' },
            { id: 'apoyo', label: 'Pedir Apoyo Anónimo' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filterType === tab.id
                  ? 'bg-pizarra text-white'
                  : 'bg-arenaDark text-carbon hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 rounded-2xl bg-arena border border-[#E5E7EB] text-center text-sm text-grisMedio">
          No hay relatos ni solicitudes en esta categoría.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((msg) => (
            <div
              key={msg.id}
              className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-4 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold text-white ${
                      msg.tipoFormulario === 'escribir'
                        ? 'bg-pizarra'
                        : 'bg-terracota'
                    }`}
                  >
                    {msg.tipoFormulario === 'escribir'
                      ? 'Escribir a RedContigo'
                      : 'Pedir Apoyo Anónimo'}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-arenaDark text-pizarra text-xs font-bold">
                    Código: {msg.codigo}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-arena text-carbon text-xs font-medium border border-[#E5E7EB]">
                    {msg.categoria}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                      MSG_BADGES[msg.estado || 'Nuevo']
                    }`}
                  >
                    {msg.estado || 'Nuevo'}
                  </span>
                  <span className="text-xs text-grisMedio">{msg.fecha}</span>
                </div>

                <select
                  value={msg.estado || 'Nuevo'}
                  onChange={(e) => handleStatusChange(msg.id, e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#E5E7EB] bg-arena text-xs font-semibold text-pizarra self-start"
                >
                  <option value="Nuevo">Nuevo</option>
                  <option value="En acompañamiento">En acompañamiento</option>
                  <option value="Respondido">Respondido</option>
                </select>
              </div>

              <p className="text-sm text-carbon bg-arena/60 p-4 rounded-2xl border border-[#E5E7EB]/70 leading-relaxed">
                {msg.mensaje}
              </p>

              {/* Notas de seguimiento */}
              {msg.notas && msg.notas.length > 0 && (
                <div className="space-y-2 pl-3 border-l-2 border-salvia">
                  {msg.notas.map((nota) => (
                    <div
                      key={nota.id}
                      className="p-3 rounded-xl bg-salviaLight/60 text-xs text-carbon"
                    >
                      <span className="font-bold text-salvia">
                        {nota.autor} • {nota.fecha}:
                      </span>{' '}
                      <span>{nota.texto}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <input
                  type="text"
                  value={noteInputs[msg.id] || ''}
                  onChange={(e) =>
                    setNoteInputs((prev) => ({
                      ...prev,
                      [msg.id]: e.target.value,
                    }))
                  }
                  placeholder={`Responder o añadir nota vinculada al código ${msg.codigo}...`}
                  className="flex-1 px-4 py-2.5 rounded-full border border-[#E5E7EB] bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-salvia"
                />
                <button
                  type="button"
                  onClick={() => handleAddNote(msg.id)}
                  className="px-5 py-2.5 rounded-full bg-salvia text-white text-xs font-semibold hover:bg-pizarra transition-colors shrink-0"
                >
                  Guardar Respuesta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    let userEmail = '';
                    try {
                      const raw = localStorage.getItem(
                        `redcontigo_registro_${(msg.codigo || '').trim().toUpperCase()}`
                      );
                      if (raw) {
                        userEmail = JSON.parse(raw).gmail || '';
                      }
                    } catch {
                      userEmail = '';
                    }
                    const replyText =
                      (noteInputs[msg.id] || '').trim() ||
                      `Hola, te escribimos de RedContigo respecto a tu consulta (${msg.codigo}).`;
                    const subject = `Respuesta RedContigo (${msg.codigo})`;
                    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      userEmail
                    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
                      replyText
                    )}`;
                    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-terracota text-white text-xs font-semibold hover:opacity-90 transition-opacity shrink-0"
                >
                  <i className="ph ph-envelope-simple text-sm" />
                  Responder por Gmail
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

