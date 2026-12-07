import {useState} from 'react';
export default function TaskForm({ onAdd, task, onCancel }) {
    const [title, setTitle] = useState(task?.title ?? '');
    const [description, setDescription] = useState(task?.description ?? '');
    const [priority, setPriority] = useState(task?.priority ?? 'low');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);
    
    async function handleSubmit(event){
        event.preventDefault();
    setSaving(true);
    setError('');
    try{
        await onAdd({title: title.trim(), description, priority});
    setTitle('');
    setDescription('');
    setPriority('low');
    }catch(err){
        setError(err.message);
    }finally{
        setSaving(false);
    }
}

return (
    <form onSubmit={handleSubmit}>
        <label>Title:
        <input
        value = {title}
        onChange={(event) => setTitle(event.target.value)}
        required
        />
        </label>
        <label>Description:
        <textarea
        value = {description}
        onChange={(event) => setDescription(event.target.value)}
        />
        </label>
        <label>Priority:
        <select value = {priority}
        onChange={(event) => setPriority(event.target.value)}
        >
            <option value = "low">Low</option>
            <option value = "medium">Medium</option>
            <option value = "high">High</option>             
        </select>
        </label>
        {error && <p role = "alert">{error}</p>}
        <button type = "submit" disabled = {saving}>
            {saving ? 'Saving...' : task ? 'Save changes' : 'Add Task'}
            </button>
            {task &&(
                <button type = "button" onClick = {onCancel} disabled={saving}>
                    Cancel
                </button>
            )}
        </form>
    );
}
