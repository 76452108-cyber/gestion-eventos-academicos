import EventCard from './EventCard';
import { EmptyState } from './FeedbackUI';

export default function EventList({
  eventos,
  inscripciones,
  searchTerm,
  onSearchChange,
  onEdit,
  onDelete,
  onOpenEnroll,
  onViewEnrolled,
}) {
  const getEnrolledCount = (eventoId) =>
    inscripciones.filter((ins) => String(ins.eventoId) === String(eventoId)).length;

  return (
    <section className="card">
      <div className="list-header">
        <h2>Eventos Académicos Programados</h2>
        <div className="search-box">
          <input
            type="search"
            aria-label="Buscar eventos"
            placeholder="Buscar por título, tipo, ponente o lugar..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      {eventos.length === 0 ? (
        <EmptyState
          title="No se encontraron eventos"
          description="Registra un nuevo evento académico o ajusta el criterio de búsqueda."
        />
      ) : (
        <div className="events-grid">
          {eventos.map((evento) => (
            <EventCard
              key={evento.id}
              evento={evento}
              enrolledCount={getEnrolledCount(evento.id)}
              onEdit={onEdit}
              onDelete={onDelete}
              onOpenEnroll={onOpenEnroll}
              onViewEnrolled={onViewEnrolled}
            />
          ))}
        </div>
      )}
    </section>
  );
}