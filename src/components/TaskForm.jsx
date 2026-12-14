import { useState } from "react";

function TaskForm({addTask}) {
  const [text, setText] = useState('');

  function handleSubmit (e){
    e.preventDefault()
    if (text.trim() === ''){
      return
    }
    addTask(text);  //aggiunge il task alla lista
    setText('');  //reset dell'input dopo l'invio
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Inserisci un'attività"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit"> Aggiungi </button>
    </form>
  );
}

export default TaskForm;
