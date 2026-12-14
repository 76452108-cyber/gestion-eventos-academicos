# Plataforma Web de Gestión de Eventos Académicos — Universidad Continental

Aplicación frontend desarrollada en **React** para la gestión integral de eventos académicos universitarios (conferencias, talleres y seminarios), administración de participantes e inscripciones, integrada con una **API REST** y respaldada por pruebas automatizadas.

## Stack Tecnológico

- **Frontend:** React 19 + Vite
- **Cliente HTTP:** Axios (con interceptores de error y variables de entorno)
- **Backend REST (Mock):** JSON Server
- **Testing Automatizado:** Vitest + React Testing Library + JSDOM
- **Control de Versiones:** Git & GitHub (flujo por ramas `diego` -> `main`)

## Estructura del Proyecto

```text
gestion-eventos-academicos/
├── api/
│   └── db.json                   # Base de datos JSON para la API REST
├── src/
│   ├── components/               # Componentes reutilizables de interfaz
│   │   ├── EnrollmentModal.jsx   # Modal de inscripción y consulta de inscritos
│   │   ├── EventCard.jsx         # Tarjeta individual de evento
│   │   ├── EventForm.jsx         # Formulario de registro y edición de eventos
│   │   ├── EventList.jsx         # Listado y búsqueda en tiempo real de eventos
│   │   ├── FeedbackUI.jsx        # Componentes Loader, AlertToast y EmptyState
│   │   ├── Navbar.jsx            # Barra de navegación institucional UC
│   │   └── ParticipantManager.jsx # Gestión de participantes e inscripciones
│   ├── services/                 # Capa de integración con API REST
│   │   ├── api.js                # Instancia Axios e interceptores de error
│   │   ├── eventService.js       # Operaciones CRUD y búsqueda de eventos
│   │   └── participantService.js # Registro e inscripción de participantes
│   ├── tests/                    # Suite de pruebas automatizadas
│   │   ├── setup.js              # Configuración global de Testing Library
│   │   ├── unit.test.jsx         # Pruebas unitarias de componentes
│   │   ├── integration.test.jsx  # Pruebas de integración con mocking de API
│   │   └── functional.test.jsx   # Prueba funcional End-to-End (E2E)
│   ├── App.jsx                   # Componente raíz y gestión de estado
│   ├── App.css                   # Estilos institucionales y responsivos
│   ├── index.css                 # Reseteo global de estilos
│   └── main.jsx                  # Punto de entrada
├── .env                          # Variables de entorno (VITE_API_URL)
├── package.json
└── vite.config.js
```

## Instrucciones de Ejecución

1. **Clonar el repositorio e instalar dependencias:**

   ```bash
   git clone https://github.com/76452108-cyber/gestion-eventos-academicos.git
   cd gestion-eventos-academicos
   npm install
   ```

2. **Verificar las variables de entorno:**
   Asegurar que exista el archivo `.env` en la raíz con:

   ```env
   VITE_API_URL=http://localhost:3000
   ```

3. **Levantar el servidor Backend REST (Terminal 1):**

   ```bash
   npm run api
   ```

   Endpoints activos en `http://localhost:3000/eventos`, `http://localhost:3000/participantes` y `http://localhost:3000/inscripciones`.

4. **Levantar la aplicación Frontend (Terminal 2):**
   ```bash
   npm run dev
   ```
   Abrir `http://localhost:5173` en el navegador.

## Ejecución de Pruebas Automatizadas

Para ejecutar las pruebas unitarias, de integración y funcionales:

```bash
npm test
```
