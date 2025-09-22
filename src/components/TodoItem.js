import React from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          id={`todo-${todo.id}`}
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        <label htmlFor={`todo-${todo.id}`} className="todo-label">
          <span className="todo-text">{todo.text}</span>
          {todo.description && (
            <span className="todo-description">{todo.description}</span>
          )}
          {todo.dueDate && (
            <span className="todo-due-date">
              Due: {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
        </label>
      </div>
      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete todo"
      >
        ×
      </button>
    </div>
  );
};

export default TodoItem;