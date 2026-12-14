import { useEffect, useState } from 'react';
import { eventService } from './services/eventService';
import { participantService } from './services/participantService';
import Navbar from './components/Navbar';
import { AlertToast, Loader } from './components/FeedbackUI';
import EventForm from './components/EventForm';
import EventList from './components/EventList';
import ParticipantManager from './components/ParticipantManager';
import EnrollmentModal from './components/EnrollmentModal';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('eventos');
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingEvent, setEditingEvent] = useState(null);
  const [modalState, setModalState] = useState({ isOpen: false, mode: 'view', evento: null });

  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4000);
  };

  const loadAllData = async () => {
    try {
      setLoading(true);
      const [evData, partData, insData] = await Promise.all([
        eventService.getAll(),
        participantService.getAllParticipants(),
        participantService.getEnrollments(),
      ]);
      setEventos(evData);
      setParticipantes(partData);
      setInscripciones(insData);
    } catch (error) {
      showAlert('error', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleSaveEvent = async (formData) => {
    try {
      if (editingEvent) {
        const updated = await eventService.update(editingEvent.id, {
          ...formData,
          id: editingEvent.id,
        });
        setEventos((prev) => prev.map((ev) => (ev.id === updated.id ? updated : ev)));
        setEditingEvent(null);
        showAlert('success', 'Evento actualizado correctamente.');
      } else {
        const created = await eventService.create(formData);
        setEventos((prev) => [...prev, created]);
        showAlert('success', 'Evento académico registrado.');
      }
      return true;
    } catch (error) {
      showAlert('error', error.message);
      return false;
    }
  };

  const handleDeleteEvent = async (id) => {
    try {
      await eventService.remove(id);
      setEventos((prev) => prev.filter((ev) => ev.id !== id));
      if (editingEvent?.id === id) setEditingEvent(null);
      showAlert('success', 'Evento eliminado correctamente.');
    } catch (error) {
      showAlert('error', error.message);
    }
  };

  const handleCreateParticipant = async (participantData) => {
    try {
      const created = await participantService.createParticipant(participantData);
      setParticipantes((prev) => [...prev, created]);
      showAlert('success', 'Participante registrado exitosamente.');
      return true;
    } catch (error) {
      showAlert('error', error.message);
      return false;
    }
  };

  const handleEnroll = async ({ eventoId, participanteId }) => {
    try {
      const targetEvent = eventos.find((ev) => String(ev.id) === String(eventoId));
      const currentCount = inscripciones.filter(
        (i) => String(i.eventoId) === String(eventoId)
      ).length;

      if (targetEvent && currentCount >= Number(targetEvent.capacidad)) {
        showAlert('error', 'El evento ya alcanzó su capacidad máxima de cupos.');
        return false;
      }

      const created = await participantService.enrollParticipant({
        eventoId,
        participanteId,
      });
      setInscripciones((prev) => [...prev, created]);
      showAlert('success', 'Inscripción registrada correctamente.');
      return true;
    } catch (error) {
      showAlert('error', error.message);
      return false;
    }
  };

  const handleRemoveEnrollment = async (inscripcionId) => {
    try {
      await participantService.removeEnrollment(inscripcionId);
      setInscripciones((prev) => prev.filter((i) => i.id !== inscripcionId));
      showAlert('success', 'Inscripción retirada.');
    } catch (error) {
      showAlert('error', error.message);
    }
  };

  const filteredEvents = eventos.filter((ev) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      ev.titulo.toLowerCase().includes(term) ||
      ev.tipo.toLowerCase().includes(term) ||
      ev.ponente.toLowerCase().includes(term) ||
      ev.lugar.toLowerCase().includes(term)
    );
  });

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        eventCount={eventos.length}
        participantCount={participantes.length}
      />

      <main className="main-content">
        <AlertToast alert={alert} onClose={() => setAlert(null)} />

        {loading ? (
          <Loader message="Conectando con la API de eventos académicos..." />
        ) : activeTab === 'eventos' ? (
          <div className="eventos-layout">
            <EventForm
              onSubmit={handleSaveEvent}
              editingEvent={editingEvent}
              onCancelEdit={() => setEditingEvent(null)}
            />
            <EventList
              eventos={filteredEvents}
              inscripciones={inscripciones}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onEdit={(ev) => setEditingEvent(ev)}
              onDelete={handleDeleteEvent}
              onOpenEnroll={(ev) => setModalState({ isOpen: true, mode: 'enroll', evento: ev })}
              onViewEnrolled={(ev) => setModalState({ isOpen: true, mode: 'view', evento: ev })}
            />
          </div>
        ) : (
          <ParticipantManager
            participantes={participantes}
            eventos={eventos}
            inscripciones={inscripciones}
            onCreateParticipant={handleCreateParticipant}
            onEnroll={handleEnroll}
          />
        )}
      </main>

      <EnrollmentModal
        modalState={modalState}
        participantes={participantes}
        inscripciones={inscripciones}
        onClose={() => setModalState({ isOpen: false, mode: 'view', evento: null })}
        onEnroll={handleEnroll}
        onRemoveEnrollment={handleRemoveEnrollment}
      />
    </div>
  );
}