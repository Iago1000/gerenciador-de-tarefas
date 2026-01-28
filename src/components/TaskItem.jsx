import React from 'react';

const TaskItem = ({ task, toggleComplete, deleteTask }) => {
  return (
    <div className="task-item">
      <div>
        <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} />
        <span className={`task-title ${task.completed ? 'completed' : ''}`}>
          {task.title} {task.date && `- ${task.date}`} {task.time && `at ${task.time}`}
        </span>
      </div>
      <button onClick={() => deleteTask(task.id)}>🗑️</button>
    </div>
  );
};

export default TaskItem;
