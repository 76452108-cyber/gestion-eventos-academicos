import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EventCard from '../components/EventCard';
import EventForm from '../components/EventForm';
import { EmptyState } from '../components/FeedbackUI';

describe('Pruebas Unitarias - Componentes UI', () => {
  it('renderiza correctamente la información de EventCard y los cupos', () => {
    const mockEvento = {
      id: '1',
      titulo: 'Taller de Microservicios',
      tipo: 'Taller',
      fecha: '2026-12-28',
      lugar: 'Lab 301',
      ponente: 'Ing. Diego Zegarra',
      capacidad: 40,
    };

    render(
      <EventCard
        evento={mockEvento}
        enrolledCount={12}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
        onOpenEnroll={vi.fn()}
        onViewEnrolled={vi.fn()}
      />
    );

    expect(screen.getByText('Taller de Microservicios')).toBeInTheDocument();
    expect(screen.getByText('Taller')).toBeInTheDocument();
    expect(screen.getByText(/Inscritos: 12 \/ 40/i)).toBeInTheDocument();
    expect(screen.getByText(/Ing. Diego Zegarra/i)).toBeInTheDocument();
  });

  it('envía los datos ingresados en EventForm al registrar un evento', () => {
    const handleSubmit = vi.fn().mockResolvedValue(true);
    render(<EventForm onSubmit={handleSubmit} editingEvent={null} onCancelEdit={vi.fn()} />);

    fireEvent.change(screen.getByLabelText(/Título del evento/i), {
      target: { value: 'Seminario de Ciberseguridad' },
    });
    fireEvent.change(screen.getByLabelText(/Tipo de evento/i), {
      target: { value: 'Seminario' },
    });
    fireEvent.change(screen.getByLabelText(/Fecha/i), {
      target: { value: '2026-12-30' },
    });
    fireEvent.change(screen.getByLabelText(/Lugar/i), {
      target: { value: 'Auditorio B' },
    });
    fireEvent.change(screen.getByLabelText(/Ponente/i), {
      target: { value: 'Dr. Luis Soto' },
    });
    fireEvent.change(screen.getByLabelText(/Capacidad/i), {
      target: { value: '80' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Registrar Evento/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      titulo: 'Seminario de Ciberseguridad',
      tipo: 'Seminario',
      fecha: '2026-12-30',
      lugar: 'Auditorio B',
      ponente: 'Dr. Luis Soto',
      capacidad: 80,
    });
  });

  it('muestra el mensaje esperado en EmptyState', () => {
    render(<EmptyState title="Sin registros" description="No hay datos disponibles." />);
    expect(screen.getByText('Sin registros')).toBeInTheDocument();
    expect(screen.getByText('No hay datos disponibles.')).toBeInTheDocument();
  });
});