export default function Toast({ message, visible, onClose }) {
  if (!visible || !message) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm bg-pizarra text-white px-5 py-4 rounded-2xl shadow-2xl border border-white/15 flex items-start gap-3 animate-fade-slide"
    >
      <i className="ph ph-check-circle text-2xl text-salviaLight shrink-0 mt-0.5" />
      <div className="text-sm font-medium leading-snug flex-1">{message}</div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar notificación"
        className="text-white/70 hover:text-white transition-colors ml-1"
      >
        <i className="ph ph-x text-base" />
      </button>
    </div>
  );
}

