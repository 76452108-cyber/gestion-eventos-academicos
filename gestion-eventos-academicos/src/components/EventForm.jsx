import { useEffect, useState } from 'react';

const INITIAL_STATE = {
  titulo: '',
  tipo: 'Conferencia',
  fecha: '',
  lugar: '',
  ponente: '',
  capacidad: 30,
};

export default function EventForm({ onSubmit, editingEvent, onCancelEdit }) {
  const [formData, setFormData] = useState(INITIAL_STATE);

  useEffect(() => {
    if (editingEvent) {
      setFormData({
        titulo: editingEvent.titulo,
        tipo: editingEvent.tipo,
        fecha: editingEvent.fecha,
        lugar: editingEvent.lugar,
        ponente: editingEvent.ponente,
        capacidad: editingEvent.capacidad,
      });
    } else {
      setFormData(INITIAL_STATE);
    }
  }, [editingEvent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'capacidad' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.titulo.trim() || !formData.fecha || !formData.lugar.trim() || !formData.ponente.trim()) {
      return;
    }
    const success = await onSubmit(formData);
    if (success && !editingEvent) {
      setFormData(INITIAL_STATE);
    }
  };

  return (
    <section className="card form-card">
      <h2>{editingEvent ? 'Actualizar Evento' : 'Registrar Nuevo Evento'}</h2>
      <form onSubmit={handleSubmit} className="grid-form">
        <div className="form-group full-width">
          <label htmlFor="titulo">Título del evento</label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            placeholder="Ej. Seminario de Arquitectura Cloud"
            value={formData.titulo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tipo">Tipo de evento</label>
          <select id="tipo" name="tipo" value={formData.tipo} onChange={handleChange}>
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="fecha">Fecha</label>
          <input
            id="fecha"
            name="fecha"
            type="date"
            value={formData.fecha}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lugar">Lugar / Ambiente</label>
          <input
            id="lugar"
            name="lugar"
            type="text"
            placeholder="Ej. Auditorio Principal"
            value={formData.lugar}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="ponente">Ponente</label>
          <input
            id="ponente"
            name="ponente"
            type="text"
            placeholder="Ej. Dra. Ana Paredes"
            value={formData.ponente}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="capacidad">Capacidad (cupos)</label>
          <input
            id="capacidad"
            name="capacidad"
            type="number"
            min="1"
            max="1000"
            value={formData.capacidad}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions full-width">
          <button type="submit" className="btn btn-primary">
            {editingEvent ? 'Guardar Cambios' : 'Registrar Evento'}
          </button>
          {editingEvent && (
            <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}