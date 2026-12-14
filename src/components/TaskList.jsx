import TaskItem from './TaskItem';
export default function TaskList ({tasks, deleteTask}){

    return(
        <ul>
            {tasks.map ((task) => (
                <TaskItem key={task.id} 
                task = {task}
                deleteTask = {deleteTask}
                /> 
            ))}
        </ul>
    )
}