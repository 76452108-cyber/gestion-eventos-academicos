import { useState } from 'react';
import { EmptyState } from './FeedbackUI';

export default function ParticipantManager({
  participantes,
  eventos,
  inscripciones,
  onCreateParticipant,
  onEnroll,
}) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [rol, setRol] = useState('Estudiante');

  const [selectedEventoId, setSelectedEventoId] = useState('');
  const [selectedParticipanteId, setSelectedParticipanteId] = useState('');

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim() || !correo.trim()) return;
    const ok = await onCreateParticipant({ nombre, correo, rol });
    if (ok) {
      setNombre('');
      setCorreo('');
      setRol('Estudiante');
    }
  };

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEventoId || !selectedParticipanteId) return;
    const ok = await onEnroll({
      eventoId: selectedEventoId,
      participanteId: selectedParticipanteId,
    });
    if (ok) {
      setSelectedParticipanteId('');
    }
  };

  const getEventsForParticipant = (partId) => {
    const enrolledIds = inscripciones
      .filter((i) => String(i.participanteId) === String(partId))
      .map((i) => String(i.eventoId));
    return eventos.filter((ev) => enrolledIds.includes(String(ev.id)));
  };

  return (
    <div className="two-col-layout">
      <div className="stack-col">
        <section className="card">
          <h2>Registrar Participante</h2>
          <form onSubmit={handleRegisterSubmit} className="stack-form">
            <div className="form-group">
              <label htmlFor="part-nombre">Nombre completo</label>
              <input
                id="part-nombre"
                type="text"
                placeholder="Ej. Luis Ramírez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="part-correo">Correo institucional</label>
              <input
                id="part-correo"
                type="email"
                placeholder="Ej. luis.ramirez@continental.edu.pe"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="part-rol">Rol académico</label>
              <select id="part-rol" value={rol} onChange={(e) => setRol(e.target.value)}>
                <option value="Estudiante">Estudiante</option>
                <option value="Docente">Docente</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              Registrar Participante
            </button>
          </form>
        </section>

        <section className="card">
          <h2>Inscribir en Evento</h2>
          <form onSubmit={handleEnrollSubmit} className="stack-form">
            <div className="form-group">
              <label htmlFor="select-evento">Seleccionar Evento</label>
              <select
                id="select-evento"
                value={selectedEventoId}
                onChange={(e) => setSelectedEventoId(e.target.value)}
                required
              >
                <option value="">-- Elige un evento --</option>
                {eventos.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.titulo} ({ev.tipo})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="select-participante">Seleccionar Participante</label>
              <select
                id="select-participante"
                value={selectedParticipanteId}
                onChange={(e) => setSelectedParticipanteId(e.target.value)}
                required
              >
                <option value="">-- Elige un participante --</option>
                {participantes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre} ({p.rol})
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              Confirmar Inscripción
            </button>
          </form>
        </section>
      </div>

      <section className="card">
        <h2>Padrón de Participantes Registrados</h2>
        {participantes.length === 0 ? (
          <EmptyState
            title="Sin participantes"
            description="Registra estudiantes o docentes en el formulario izquierdo."
          />
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Eventos Inscritos</th>
                </tr>
              </thead>
              <tbody>
                {participantes.map((p) => {
                  const evs = getEventsForParticipant(p.id);
                  return (
                    <tr key={p.id}>
                      <td>{p.nombre}</td>
                      <td>{p.correo}</td>
                      <td>
                        <span className="badge badge-role">{p.rol}</span>
                      </td>
                      <td>
                        {evs.length === 0 ? (
                          <span className="muted-text">Ninguno</span>
                        ) : (
                          evs.map((e) => e.titulo).join(', ')
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}