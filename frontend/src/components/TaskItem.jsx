export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
    return (
        <article className="task-card">
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <span className={`priority priority-${task.priority}`}>[{task.priority}]</span>
            <p>{task.completed ? 'Completed' : 'Pending'}</p>
            <button type="button" onClick={() => onToggle(task.id)}>
                {task.completed ? 'Pending' : 'Completed'}
            </button>
            <button type = "button" onClick ={()=> onEdit(task)}>Edit</button>
            <button type="button" onClick={() => onDelete(task.id)}>Delete</button>
        </article>
    );
}
