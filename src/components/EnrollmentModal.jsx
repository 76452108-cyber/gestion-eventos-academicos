import { useState } from 'react';

export default function EnrollmentModal({
  modalState,
  participantes,
  inscripciones,
  onClose,
  onEnroll,
  onRemoveEnrollment,
}) {
  const [selectedParticipanteId, setSelectedParticipanteId] = useState('');

  if (!modalState.isOpen || !modalState.evento) return null;

  const { mode, evento } = modalState;

  const eventEnrollments = inscripciones.filter(
    (ins) => String(ins.eventoId) === String(evento.id)
  );

  const enrolledDetails = eventEnrollments.map((ins) => {
    const person = participantes.find(
      (p) => String(p.id) === String(ins.participanteId)
    );
    return {
      inscripcionId: ins.id,
      fechaInscripcion: ins.fechaInscripcion,
      nombre: person ? person.nombre : 'Participante eliminado',
      correo: person ? person.correo : '-',
      rol: person ? person.rol : '-',
    };
  });

  const handleQuickEnroll = async (e) => {
    e.preventDefault();
    if (!selectedParticipanteId) return;
    const ok = await onEnroll({
      eventoId: evento.id,
      participanteId: selectedParticipanteId,
    });
    if (ok) {
      setSelectedParticipanteId('');
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3>
            {mode === 'enroll'
              ? `Inscribir en: ${evento.titulo}`
              : `Inscritos en: ${evento.titulo}`}
          </h3>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Cerrar modal">
            ×
          </button>
        </div>

        {mode === 'enroll' ? (
          <form onSubmit={handleQuickEnroll} className="stack-form">
            <p className="modal-subtitle">
              Cupos ocupados: <strong>{enrolledDetails.length}</strong> de{' '}
              <strong>{evento.capacidad}</strong>
            </p>
            <div className="form-group">
              <label htmlFor="modal-participante">Selecciona un participante registrado</label>
              <select
                id="modal-participante"
                value={selectedParticipanteId}
                onChange={(e) => setSelectedParticipanteId(e.target.value)}
                required
              >
                <option value="">-- Elegir participante --</option>
                {participantes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre} - {p.rol} ({p.correo})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Inscribir Participante
              </button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancelar
              </button>
            </div>
          </form>
        ) : (
          <div>
            <p className="modal-subtitle">
              Total inscritos: <strong>{enrolledDetails.length}</strong> / {evento.capacidad}
            </p>
            {enrolledDetails.length === 0 ? (
              <p className="muted-text">Aún no hay participantes inscritos en este evento.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Rol</th>
                    <th>Fecha</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {enrolledDetails.map((item) => (
                    <tr key={item.inscripcionId}>
                      <td>{item.nombre}</td>
                      <td>{item.rol}</td>
                      <td>{item.fechaInscripcion}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => onRemoveEnrollment(item.inscripcionId)}
                        >
                          Retirar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}