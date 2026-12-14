import { useState } from "react";

function TaskForm({addTask}) {
  const [text, setText] = useState('');

  function handleSubmit (e){
    e.preventDefault()
    if (text.trim() === ''){
      return
    }
    addTask(text.trim());  //aggiunge il task alla lista
    setText('');  //reset dell'input dopo l'invio
  }

return (
  <form onSubmit={handleSubmit} className="d-flex gap-2">

    <input
      type="text"
      className="form-control"
      placeholder="Inserisci un'attività"
      value={text}
      onChange={(e) => setText(e.target.value)}
    />

    <button type="submit" className="btn btn-primary">
      Aggiungi
    </button>

  </form>
);
}

export default TaskForm;
