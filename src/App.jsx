import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    // Recupera le attività salvate nel localStorage, se presenti.
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks){
      return JSON.parse(savedTasks)
    }
    return []
  });
  // Salva le attività quando lo stato cambia
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
  }

  function deleteTask(id) {
    setTasks(currentTasks => currentTasks.filter(task => task.id !== id))
  }
  function toggleTask(id) {
    setTasks(currentTasks => currentTasks.map(task => {  // aggiorno la proprietà completed dell'oggetto selezionato.
      if (task.id === id) { // confronto se l'id corrisponde a quello passato, cambio lo stato di completed, altrimenti lascio invariato. 
        return {...task, //copia le proprietà dell'oggetto task esistente (offetto originale)
          completed: !task.completed}; // successivamente sostituisco (sovrascrivo) la proprietà completed con il suo valore opposto.
      }
      return task;// se l'id non corrisponde, restituisco l'oggetto task invariato. Questa istruzione è indispensabile perché map() deve restituire un risultato per ogni elemento dell'array.
    }));
  }
  // Contatotore delle attività
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const remainingTasks = totalTasks - completedTasks;
return (
  <div className="container mt-5">
    <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: "600px" }}>

      <h1 className="text-center mb-4">ToDo List</h1>

      <TaskForm addTask={addTask} />

      <div className="d-flex justify-content-between my-4">
        <span>Totali: {totalTasks}</span>
        <span className="text-success">
          Completate: {completedTasks}
        </span>
        <span className="text-primary">
          Da fare: {remainingTasks}
        </span>
      </div>

      {tasks.length === 0 && (
        <p className="text-center text-muted">
          Nessuna attività presente
        </p>
      )}

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

    </div>
  </div>
  );
}

export default App;
