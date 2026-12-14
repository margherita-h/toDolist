export default function TaskItem({ task, deleteTask, toggleTask }) {
  // Component to render a single task item, Riceviamo attraverso le props un singolo oggetto task.

  return (
    <li className="list-group-item d-flex align-items-center gap-2">
      <input
        type="checkbox"
        className="form-check-input"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {task.completed ? (
        <del className="text-muted">{task.text}</del>
      ) : (
        <span>{task.text}</span>
      )}

      <button
        className="btn btn-outline-danger btn-sm ms-auto"
        onClick={() => deleteTask(task.id)}
      >
        Elimina
      </button>
    </li>
  );
}
