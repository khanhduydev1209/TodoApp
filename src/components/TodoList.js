import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ todos, onToggle, onDelete, filter = 'all' }) => {
  // Filter todos based on the filter prop
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'completed':
        return todo.completed;
      case 'pending':
        return !todo.completed;
      default:
        return true;
    }
  });

  if (filteredTodos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>
          {filter === 'completed' && 'No completed tasks yet!'}
          {filter === 'pending' && 'No pending tasks!'}
          {filter === 'all' && 'No tasks yet. Add one above!'}
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <div className="todo-stats">
        <span>
          {filteredTodos.length} {filter === 'all' ? 'total' : filter} task{filteredTodos.length !== 1 ? 's' : ''}
        </span>
        {filter === 'all' && (
          <span className="completion-stats">
            ({todos.filter(t => t.completed).length} completed, {todos.filter(t => !t.completed).length} pending)
          </span>
        )}
      </div>
      <div className="todo-items">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;