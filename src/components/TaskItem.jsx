export default function TaskItem ({task, deleteTask, toggleTask}){ // Component to render a single task item, Riceviamo attraverso le props un singolo oggetto task.

return(
    <li>
        < input 
        type = "checkbox"
        checked = {task.completed}
        onChange = {() => toggleTask(task.id)}
        />
        {task.completed ? (
            <del> {task.text} </del>) :
            ( <span>{task.text}</span>
        )} 
        < button onClick={() => deleteTask (task.id)}>
        Elimina 
        </button>
    </li>
)
}