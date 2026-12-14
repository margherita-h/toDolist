# ToDo List

Applicazione web sviluppata in React per la gestione delle attività quotidiane.

## Stack tecnologico

- **JavaScript (ES6+)** — logica applicativa.
- **React** — sviluppo dell'interfaccia attraverso componenti riutilizzabili.
- **JSX** — definizione della struttura dei componenti.
- **Vite** — ambiente di sviluppo e build.
- **Bootstrap 5** — grafica e layout responsive.
- **HTML5 e CSS3** — struttura e personalizzazione dell'interfaccia.
- **localStorage** — salvataggio persistente delle attività nel browser.

## Funzionalità

- Aggiunta delle attività.
- Eliminazione delle attività.
- Modifica dello stato di completamento.
- Contatore delle attività totali, completate e rimanenti.
- Salvataggio e recupero delle attività tramite localStorage.

## Concetti React utilizzati

- Componenti funzionali.
- useState e useEffect.
- Props e callback.
- Form controllati.
- Rendering condizionale.
- One Way Data Flow.
- Immutabilità dello stato.
- Lazy Initialization.
- Derived State.

## Struttura dei componenti

- **App.jsx** — gestione centralizzata dello stato e della logica applicativa.
- **TaskForm.jsx** — inserimento delle nuove attività.
- **TaskList.jsx** — visualizzazione della lista delle attività.
- **TaskItem.jsx** — visualizzazione e gestione della singola attività.

## Architettura

Il progetto è interamente frontend, senza backend e senza database. La persistenza dei dati è gestita attraverso localStorage.