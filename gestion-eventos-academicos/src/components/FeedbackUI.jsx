export function Loader({ message = 'Cargando datos...' }) {
  return (
    <div className="loader-box" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{message}</span>
    </div>
  );
}

export function AlertToast({ alert, onClose }) {
  if (!alert) return null;
  return (
    <div className={`alert-toast ${alert.type}`} role="alert">
      <span>{alert.message}</span>
      <button type="button" onClick={onClose} aria-label="Cerrar notificación">
        ×
      </button>
    </div>
  );
}

export function EmptyState({ title, description }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}