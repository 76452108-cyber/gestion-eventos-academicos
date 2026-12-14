export default function Navbar({ activeTab, setActiveTab, eventCount, participantCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <img
            src="https://pbs.twimg.com/profile_images/1745921711617323008/88H6-ElG_400x400.jpg"
            alt="Logo Universidad Continental"
            className="uc-logo-img"
          />
          <div className="brand-text">
            <span className="uc-tag">UNIVERSIDAD CONTINENTAL</span>
            <h1>Gestión de Eventos Académicos</h1>
            <p>Plataforma Universitaria de Conferencias, Talleres y Seminarios</p>
          </div>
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
      </div>
    </header>
  );
}