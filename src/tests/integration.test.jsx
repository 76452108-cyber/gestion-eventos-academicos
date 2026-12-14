import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from '../App';
import { eventService } from '../services/eventService';
import { participantService } from '../services/participantService';

describe('Pruebas de Integración - Servicios API y Estado React', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('carga y muestra los eventos obtenidos desde eventService (GET)', async () => {
    vi.spyOn(eventService, 'getAll').mockResolvedValue([
      {
        id: '10',
        titulo: 'Conferencia de Inteligencia Artificial',
        tipo: 'Conferencia',
        fecha: '2026-12-25',
        lugar: 'Aula Magna',
        ponente: 'Dra. Elena Ríos',
        capacidad: 120,
      },
    ]);
    vi.spyOn(participantService, 'getAllParticipants').mockResolvedValue([]);
    vi.spyOn(participantService, 'getEnrollments').mockResolvedValue([]);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Conferencia de Inteligencia Artificial')).toBeInTheDocument();
    });
    expect(screen.getByText(/Dra. Elena Ríos/i)).toBeInTheDocument();
  });

  it('filtra dinámicamente los eventos al escribir en el buscador', async () => {
    vi.spyOn(eventService, 'getAll').mockResolvedValue([
      {
        id: '1',
        titulo: 'Taller de React',
        tipo: 'Taller',
        fecha: '2026-12-20',
        lugar: 'Lab 1',
        ponente: 'Ing. Vega',
        capacidad: 30,
      },
      {
        id: '2',
        titulo: 'Seminario de Redes',
        tipo: 'Seminario',
        fecha: '2026-12-21',
        lugar: 'Lab 2',
        ponente: 'Ing. Quispe',
        capacidad: 25,
      },
    ]);
    vi.spyOn(participantService, 'getAllParticipants').mockResolvedValue([]);
    vi.spyOn(participantService, 'getEnrollments').mockResolvedValue([]);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Taller de React')).toBeInTheDocument();
    });

    const searchInput = screen.getByLabelText(/Buscar eventos/i);
    fireEvent.change(searchInput, { target: { value: 'Redes' } });

    expect(screen.queryByText('Taller de React')).not.toBeInTheDocument();
    expect(screen.getByText('Seminario de Redes')).toBeInTheDocument();
  });

  it('muestra alerta controlada cuando la API está inactiva (manejo de errores)', async () => {
    vi.spyOn(eventService, 'getAll').mockRejectedValue(
      new Error('No se pudo conectar con el servidor API. Verifica que json-server esté activo.')
    );
    vi.spyOn(participantService, 'getAllParticipants').mockResolvedValue([]);
    vi.spyOn(participantService, 'getEnrollments').mockResolvedValue([]);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /No se pudo conectar con el servidor API/i
      );
    });
  });
});