import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from '../App';
import { eventService } from '../services/eventService';
import { participantService } from '../services/participantService';

describe('Pruebas Funcionales (E2E) - Flujo Completo de Gestión Académica', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('completa el flujo: crear evento -> registrar participante -> inscribir -> consultar inscritos', async () => {
    vi.spyOn(eventService, 'getAll').mockResolvedValue([]);
    vi.spyOn(participantService, 'getAllParticipants').mockResolvedValue([]);
    vi.spyOn(participantService, 'getEnrollments').mockResolvedValue([]);

    vi.spyOn(eventService, 'create').mockResolvedValue({
      id: '99',
      titulo: 'Workshop Full Stack',
      tipo: 'Taller',
      fecha: '2026-12-29',
      lugar: 'Laboratorio 105',
      ponente: 'Ing. Christian Vega',
      capacidad: 20,
    });

    vi.spyOn(participantService, 'createParticipant').mockResolvedValue({
      id: '50',
      nombre: 'Diego Zegarra',
      correo: 'diego@continental.edu.pe',
      rol: 'Estudiante',
    });

    vi.spyOn(participantService, 'enrollParticipant').mockResolvedValue({
      id: '77',
      eventoId: '99',
      participanteId: '50',
      fechaInscripcion: '2026-12-13',
    });

    render(<App />);

    // 1. Registrar evento nuevo
    await waitFor(() => {
      expect(screen.getByText(/Registrar Nuevo Evento/i)).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Título del evento/i), {
      target: { value: 'Workshop Full Stack' },
    });
    fireEvent.change(screen.getByLabelText(/Fecha/i), {
      target: { value: '2026-12-29' },
    });
    fireEvent.change(screen.getByLabelText(/Lugar/i), {
      target: { value: 'Laboratorio 105' },
    });
    fireEvent.change(screen.getByLabelText(/Ponente/i), {
      target: { value: 'Ing. Christian Vega' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Registrar Evento/i }));

    await waitFor(() => {
      expect(screen.getByText('Workshop Full Stack')).toBeInTheDocument();
    });

    // 2. Navegar a Participantes e Inscripciones y registrar estudiante
    fireEvent.click(screen.getByRole('button', { name: /Participantes e Inscripciones/i }));

    fireEvent.change(screen.getByLabelText(/Nombre completo/i), {
      target: { value: 'Diego Zegarra' },
    });
    fireEvent.change(screen.getByLabelText(/Correo institucional/i), {
      target: { value: 'diego@continental.edu.pe' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Registrar Participante/i }));

    await waitFor(() => {
      expect(screen.getAllByText(/Diego Zegarra/i).length).toBeGreaterThan(0);
    });

    // 3. Inscribir participante en el evento recién creado
    fireEvent.change(screen.getByLabelText(/Seleccionar Evento/i), {
      target: { value: '99' },
    });
    fireEvent.change(screen.getByLabelText(/Seleccionar Participante/i), {
      target: { value: '50' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Confirmar Inscripción/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Inscripción registrada correctamente/i);
    });

    // 4. Volver a Eventos y consultar inscritos en el modal
    fireEvent.click(screen.getByRole('button', { name: /Eventos \(1\)/i }));
    fireEvent.click(screen.getByRole('button', { name: /Ver Inscritos/i }));

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toHaveTextContent('Diego Zegarra');
      expect(screen.getByRole('dialog')).toHaveTextContent('Estudiante');
    });
  });
});