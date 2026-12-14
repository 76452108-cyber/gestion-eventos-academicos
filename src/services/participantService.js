import api from './api';

export const participantService = {
  getAllParticipants: async () => {
    const { data } = await api.get('/participantes');
    return data;
  },

  createParticipant: async (participante) => {
    const { data } = await api.post('/participantes', participante);
    return data;
  },

  getEnrollments: async () => {
    const { data } = await api.get('/inscripciones');
    return data;
  },

  enrollParticipant: async ({ eventoId, participanteId }) => {
    const { data: existentes } = await api.get('/inscripciones', {
      params: {
        eventoId: String(eventoId),
        participanteId: String(participanteId),
      },
    });

    if (existentes.length > 0) {
      throw new Error('El participante ya se encuentra inscrito en este evento.');
    }

    const nuevaInscripcion = {
      eventoId: String(eventoId),
      participanteId: String(participanteId),
      fechaInscripcion: new Date().toISOString().split('T')[0],
    };

    const { data } = await api.post('/inscripciones', nuevaInscripcion);
    return data;
  },

  removeEnrollment: async (id) => {
    await api.delete(`/inscripciones/${id}`);
    return id;
  },
};