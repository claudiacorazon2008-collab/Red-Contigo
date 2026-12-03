import { useEffect, useState } from 'react';
import {
  getSubmissionsByCode,
  sendNotificationEmail,
  upsertUserRegistration,
} from '../cms/cmsStore';

function generateRandomCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `RC-${num}`;
}

function readStoredRecord(code) {
  if (!code) return null;
  try {
    const raw = localStorage.getItem(`redcontigo_registro_${code.trim().toUpperCase()}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function CodeModal({ isOpen, onClose, onRegistered, showToast }) {
  const [codigo, setCodigo] = useState('');
  const [gmail, setGmail] = useState('');
  const [nombre, setNombre] = useState('');
  const [dni, setDni] = useState('');
  const [savedRecord, setSavedRecord] = useState(null);
  const [caseMessages, setCaseMessages] = useState([]);

  useEffect(() => {
    if (!isOpen) return;

    const lastCode = localStorage.getItem('redcontigo_ultimo_codigo');
    const initialCode = lastCode || generateRandomCode();
    setCodigo(initialCode);

    const existing = readStoredRecord(initialCode);
    if (existing) {
      setGmail(existing.gmail || '');
      setNombre(existing.nombre || '');
      setDni(existing.dni || '');
      setSavedRecord(existing);
    } else {
      setGmail('');
      setNombre('');
      setDni('');
      setSavedRecord(null);
    }
    setCaseMessages(getSubmissionsByCode(initialCode));
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCodeChange = (value) => {
    const formatted = value.toUpperCase();
    setCodigo(formatted);
    const existing = readStoredRecord(formatted);
    if (existing) {
      setGmail(existing.gmail || '');
      setNombre(existing.nombre || '');
      setDni(existing.dni || '');
      setSavedRecord(existing);
    } else {
      setSavedRecord(null);
    }
    setCaseMessages(getSubmissionsByCode(formatted));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanCode = codigo.trim().toUpperCase() || generateRandomCode();
    const { record } = upsertUserRegistration({
      codigo: cleanCode,
      gmail: gmail.trim(),
      nombre: nombre.trim(),
      dni: dni.trim().slice(0, 12),
    });

    setCodigo(cleanCode);
    setSavedRecord(record);
    setCaseMessages(getSubmissionsByCode(cleanCode));
    onRegistered(cleanCode);
    sendNotificationEmail(`Nuevo Registro (${cleanCode})`, {
      Tipo: 'Registro de usuario',
      Codigo: cleanCode,
      Nombre: record.nombre || '(No especificado)',
      Gmail: record.gmail || '(No especificado)',
      DNI: record.dni || '(No especificado)',
      Fecha: new Date().toLocaleString('es-PE'),
    });
    showToast(`Código ${cleanCode} guardado y registrado en el CMS.`);
  };

  return (
    <div
      id="ventana-codigo"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-ventana-codigo"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-4 bg-pizarraDark/65 backdrop-blur-sm animate-fade-slide"
    >
      <div className="relative w-full max-w-lg bg-white border border-[#E5E7EB] rounded-3xl shadow-2xl p-5 sm:p-8 max-h-[90dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-salviaLight text-salvia text-xs font-semibold mb-2">
              <i className="ph ph-key" />
              Registro Confidencial
            </span>
            <h2
              id="titulo-ventana-codigo"
              className="font-serif text-2xl font-bold text-pizarra"
            >
              Tengo un Código
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-arenaDark text-carbon text-xs font-semibold hover:bg-gray-200 transition-colors shrink-0"
          >
            Cerrar ✕
          </button>
        </div>

        <p className="text-sm text-grisMedio mb-5 leading-relaxed">
          {savedRecord
            ? 'Tu código y registro han sido guardados correctamente.'
            : 'Guarda tu código asignado o ingresa uno existente para identificar tu registro y consultar el seguimiento de tu caso.'}
        </p>

        {!savedRecord && (
          <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="modal-codigo"
              className="block text-sm font-semibold text-carbon mb-1.5"
            >
              Código asignado (puedes cambiarlo o dejarlo así)
            </label>
            <input
              id="modal-codigo"
              type="text"
              required
              value={codigo}
              onChange={(e) => handleCodeChange(e.target.value)}
              placeholder="RC-1234"
              className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-arena text-base sm:text-sm text-pizarra font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-salvia"
            />
          </div>

          <div>
            <label
              htmlFor="modal-gmail"
              className="block text-sm font-semibold text-carbon mb-1.5"
            >
              Gmail
            </label>
            <input
              id="modal-gmail"
              type="email"
              required
              value={gmail}
              onChange={(e) => setGmail(e.target.value)}
              placeholder="tucorreo@gmail.com"
              className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-salvia"
            />
          </div>

          <div>
            <label
              htmlFor="modal-nombre"
              className="block text-sm font-semibold text-carbon mb-1.5"
            >
              Nombre completo
            </label>
            <input
              id="modal-nombre"
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ingresa tu nombre completo"
              className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-salvia"
            />
          </div>

          <div>
            <label
              htmlFor="modal-dni"
              className="block text-sm font-semibold text-carbon mb-1.5"
            >
              Número de DNI
            </label>
            <input
              id="modal-dni"
              type="text"
              inputMode="numeric"
              maxLength={12}
              required
              value={dni}
              onChange={(e) => setDni(e.target.value.slice(0, 12))}
              placeholder="Hasta 12 caracteres"
              className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-white text-base sm:text-sm text-carbon focus:outline-none focus:ring-2 focus:ring-salvia"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="btn-primary flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm shadow-sm"
            >
              <i className="ph ph-floppy-disk text-base" />
              Guardar y Registrar
            </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-full border border-[#E5E7EB] bg-arenaDark text-carbon font-semibold text-sm hover:bg-gray-200 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </form>
        )}

        {/* Cuadro de confirmación #registro-guardado-box */}
        {savedRecord && (
          <div
            id="registro-guardado-box"
            className="mt-2 p-4 rounded-2xl bg-salviaLight border border-salvia/30 text-sm animate-fade-slide"
          >
            <div className="flex items-center gap-2 text-salvia font-bold mb-2">
              <i className="ph ph-check-circle text-lg" />
              Registrado en la página:
            </div>
            <dl className="space-y-1 text-carbon">
              <div className="flex justify-between gap-3">
                <dt className="text-grisMedio">Código:</dt>
                <dd className="font-bold text-pizarra">{savedRecord.codigo}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-grisMedio">Nombre:</dt>
                <dd className="font-semibold text-right">{savedRecord.nombre}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-grisMedio">Gmail:</dt>
                <dd className="font-medium text-right break-all">{savedRecord.gmail}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-grisMedio">DNI:</dt>
                <dd className="font-medium">{savedRecord.dni}</dd>
              </div>
            </dl>
            <div className="mt-4 pt-3 border-t border-salvia/20 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-pizarra text-white font-semibold text-xs hover:bg-pizarraDark transition-colors"
              >
                Listo, cerrar
              </button>
            </div>
          </div>
        )}

        {/* Seguimiento en vivo si existen mensajes o respuestas vinculadas a este código */}
        {caseMessages.length > 0 && (
          <div className="mt-5 pt-4 border-t border-[#E5E7EB] space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-pizarra flex items-center gap-1.5">
              <i className="ph ph-chats text-salvia text-sm" />
              Seguimiento vinculado a {codigo}
            </h3>
            {caseMessages.map((msg) => (
              <div
                key={msg.id}
                className="p-3.5 rounded-2xl bg-arena border border-[#E5E7EB] text-xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-pizarra">
                    {msg.tipoFormulario === 'escribir'
                      ? 'Escribir a RedContigo'
                      : 'Pedir Apoyo Anónimo'}{' '}
                    • {msg.categoria}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-salviaLight text-salvia font-semibold">
                    {msg.estado}
                  </span>
                </div>
                <p className="text-grisMedio">{msg.mensaje}</p>
                {msg.notas && msg.notas.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-[#E5E7EB]">
                    {msg.notas.map((nota) => (
                      <div
                        key={nota.id}
                        className="p-2.5 rounded-xl bg-salviaLight/70 text-carbon"
                      >
                        <span className="font-bold text-salvia block">
                          {nota.autor} ({nota.fecha}):
                        </span>
                        <span>{nota.texto}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
