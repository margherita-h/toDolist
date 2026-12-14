export default function TaskItem ({task, deleteTask}){ // Component to render a single task item, Riceviamo attraverso le props un singolo oggetto task.

return(
    <li>
        {task.text} 
        < button onClick={() => deleteTask (task.id)}>
        </button>
    </li>
)
}