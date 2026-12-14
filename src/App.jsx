import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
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
  return (
    <div>
      <h1>ToDo List</h1>
      <TaskForm addTask={addTask} />
      <TaskList 
      tasks={tasks} 
      deleteTask={deleteTask}
      toggleTask ={toggleTask}
      />
    </div>
  );
}

export default App;
