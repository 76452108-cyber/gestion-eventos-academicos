export default function Navbar({ activeTab, setActiveTab, eventCount, participantCount }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <h1>Gestión de Eventos Académicos</h1>
        <p>Plataforma Universitaria de Conferencias, Talleres y Seminarios</p>
      </div>
      <nav className="navbar-tabs" aria-label="Navegación principal">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'eventos' ? 'active' : ''}`}
          onClick={() => setActiveTab('eventos')}
        >
          Eventos ({eventCount})
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'participantes' ? 'active' : ''}`}
          onClick={() => setActiveTab('participantes')}
        >
          Participantes e Inscripciones ({participantCount})
        </button>
      </nav>
    </header>
  );
}