import {useState} from 'react';
import './TaskList.css';
import TaskItem from './TaskItem.jsx';


export default function TaskList({ tasks, onDelete, onToggle, onEdit }) {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    if (tasks.length === 0) {
        return <p>No tasks available</p>;
    }

    const currentIndex = index % tasks.length;
    function getTask (offset) {
        const position = (currentIndex + offset + tasks.length) % tasks.length;
        return tasks[position];
    }

    function finishMove (event) {
        if (event.target !== event.currentTarget) return;
        setIndex (( currentIndex + direction + tasks.length) % tasks.length);
        setDirection(0);
    }
    return (
        <section aria-label="Tasks carousel">
            <div className = "carousel-window">
                <div 
                className = "carousel-track"
                style = {{
                    transform: `translateX(${-100 - direction *100}%)`,
                    transition: direction ? 'transform 350ms ease' : 'none',
                }}
                onTransitionEnd = {finishMove}
                >
                    {[-1, 0, 1].map((offset) => {
                        const task = getTask(offset);

                        return (
                            <div
                            className = "carousel-slide"
                            key = {offset}
                            aria-hidden = {offset !== 0}>
                            <TaskItem 
                            task={task} 
                            onDelete={onDelete} 
                            onToggle={onToggle} 
                            onEdit = {onEdit}
                            />
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className = "carousel-controls">
                <button
                type = "button"
                disabled = {direction !== 0 || tasks.length < 2}
                onClick = {() => setDirection(-1)}
                >
                    Previous
                </button>
                <span aria-live = "polite">
                    {currentIndex + 1 } / {tasks.length}
                </span>
                <button
                type = "button"
                disabled = {direction !== 0 || tasks.length < 2}
                onClick = {() => setDirection(1)}
                >
                    Next
                </button>
            </div>
        </section>
    );
}