export default function EventCard({
  evento,
  enrolledCount,
  onEdit,
  onDelete,
  onOpenEnroll,
  onViewEnrolled,
}) {
  return (
    <article className="event-card">
      <div className="event-card-header">
        <span className={`badge badge-${evento.tipo.toLowerCase()}`}>{evento.tipo}</span>
        <span className="cupos-tag">
          Inscritos: {enrolledCount} / {evento.capacidad}
        </span>
      </div>

      <h3>{evento.titulo}</h3>

      <ul className="event-meta">
        <li>
          <strong>Fecha:</strong> {evento.fecha}
        </li>
        <li>
          <strong>Lugar:</strong> {evento.lugar}
        </li>
        <li>
          <strong>Ponente:</strong> {evento.ponente}
        </li>
      </ul>

      <div className="event-card-actions">
        <button type="button" className="btn btn-sm btn-primary" onClick={() => onOpenEnroll(evento)}>
          Inscribir
        </button>
        <button type="button" className="btn btn-sm btn-outline" onClick={() => onViewEnrolled(evento)}>
          Ver Inscritos
        </button>
        <button type="button" className="btn btn-sm btn-warning" onClick={() => onEdit(evento)}>
          Editar
        </button>
        <button type="button" className="btn btn-sm btn-danger" onClick={() => onDelete(evento.id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}