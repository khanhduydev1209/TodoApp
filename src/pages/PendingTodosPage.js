import React from 'react';
import TodoList from '../components/TodoList';
import './Pages.css';

const PendingTodosPage = ({ todos, onToggle, onDelete }) => {
  const pendingTodos = todos.filter(todo => !todo.completed);
  const overdueTodos = pendingTodos.filter(todo => 
    todo.dueDate && new Date(todo.dueDate) < new Date()
  );

  return (
    <div className="todo-list-container">
      <div className="page-header">
        <h2>Pending Tasks</h2>
        <p>
          {pendingTodos.length} task{pendingTodos.length !== 1 ? 's' : ''} to complete
          {overdueTodos.length > 0 && (
            <span className="overdue-notice">
              ⚠️ {overdueTodos.length} overdue
            </span>
          )}
        </p>
      </div>
      
      {overdueTodos.length > 0 && (
        <div className="overdue-section">
          <h3 className="section-title overdue-title">⚠️ Overdue Tasks</h3>
          <TodoList
            todos={overdueTodos}
            onToggle={onToggle}
            onDelete={onDelete}
            filter="pending"
          />
        </div>
      )}
      
      {pendingTodos.length > overdueTodos.length && (
        <div className="upcoming-section">
          <h3 className="section-title">📅 Upcoming Tasks</h3>
          <TodoList
            todos={pendingTodos.filter(todo => !overdueTodos.includes(todo))}
            onToggle={onToggle}
            onDelete={onDelete}
            filter="pending"
          />
        </div>
      )}
      
      {pendingTodos.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🎉</div>
          <h3>All caught up!</h3>
          <p>You have no pending tasks. Great job!</p>
        </div>
      )}
    </div>
  );
};

export default PendingTodosPage;