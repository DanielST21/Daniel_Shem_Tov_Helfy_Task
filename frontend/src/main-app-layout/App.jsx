import { useEffect, useState } from "react";
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import TaskFilter from '../components/TaskFilter.jsx';

const API_URL = "http://localhost:4000/api/tasks";


export default function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingTask, setEditingTask] = useState(null);
    const [filter, setFilter] = useState('all');
    const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
});
    useEffect(() => {
        async function loadTasks() {
            try{
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error('Could not load Tasks');
            }
            const data = await response.json();
            setTasks(data);
        }
        catch (err) {setError(err.message);}
        finally {setLoading(false);} 
        }
        loadTasks();
    }, []); 
    
    async function addTask(values) {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(values)
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Could not add task');
        }
        const newTask = await response.json();
        setTasks((currentTasks) => [...currentTasks, newTask]);
    }
    async function deleteTask(id) {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        
        try{
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (!response.ok) {
                throw new Error('Could not delete task');
            }
            setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
        }catch (err) {
            window.alert(err.message);
        }
    }

    async function toggleTask(id) {
        try {
            const response = await fetch(`${API_URL}/${id}/toggle`, { method: 'PATCH' });
            if (!response.ok) {
                throw new Error('Could not update task');
            }
            const updatedTask = await response.json();
            setTasks((currentTasks) =>
                currentTasks.map((task) => (task.id === id ? updatedTask : task))
            );
            if (editingTask?.id === id)
            {
                setEditingTask(null);
            }
        }       
        catch (err) {
            window.alert(err.message);
        }
    }

    async function updateTask(values)
    {
        const response = await fetch(`${API_URL}/${editingTask.id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(values)
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Could not update task');
        }
        setTasks((currentTasks) =>
            currentTasks.map((task) => 
                task.id === data.id ? data : task
            )
        );
        setEditingTask(null);
    }

    return (
    <main>
        <h1>Task Manager</h1>

        <TaskForm
            key={editingTask ? editingTask.id : 'new'}
            task={editingTask}
            onAdd={editingTask ? updateTask : addTask}
            onCancel={() => setEditingTask(null)}
        />

        <TaskFilter value={filter} onChange={setFilter} />

        {loading && <p>Loading tasks...</p>}
        {error && <p role="alert">{error}</p>}

        {!loading && !error && (
            <TaskList
                key={filteredTasks.map((task) => task.id).join(',')}
                tasks={filteredTasks}
                onDelete={deleteTask}
                onToggle={toggleTask}
                onEdit={setEditingTask}
            />
        )}
    </main>
);
}
