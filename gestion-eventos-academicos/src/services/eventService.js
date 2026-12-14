import api from './api';

export const eventService = {
  getAll: async () => {
    const { data } = await api.get('/eventos');
    return data;
  },

  search: async (query) => {
    const { data } = await api.get('/eventos');
    if (!query || !query.trim()) return data;
    const term = query.toLowerCase();
    return data.filter(
      (ev) =>
        ev.titulo.toLowerCase().includes(term) ||
        ev.tipo.toLowerCase().includes(term) ||
        ev.ponente.toLowerCase().includes(term) ||
        ev.lugar.toLowerCase().includes(term)
    );
  },

  create: async (evento) => {
    const { data } = await api.post('/eventos', evento);
    return data;
  },

  update: async (id, evento) => {
    const { data } = await api.put(`/eventos/${id}`, evento);
    return data;
  },

  remove: async (id) => {
    await api.delete(`/eventos/${id}`);
    return id;
  },
};