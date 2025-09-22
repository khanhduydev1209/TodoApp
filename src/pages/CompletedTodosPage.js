import React from 'react';
import TodoList from '../components/TodoList';
import './Pages.css';

const CompletedTodosPage = ({ todos, onToggle, onDelete, clearCompleted }) => {
  const completedTodos = todos.filter(todo => todo.completed);
  const todayCompleted = completedTodos.filter(todo => {
    // Assuming completed date is when it was last modified (for demo purposes)
    return true; // In real app, you'd track completion date
  });

  return (
    <div className="todo-list-container">
      <div className="page-header">
        <h2>Completed Tasks</h2>
        <p>
          {completedTodos.length} task{completedTodos.length !== 1 ? 's' : ''} completed
          {todayCompleted.length > 0 && (
            <span className="today-notice">
              🎯 {todayCompleted.length} today
            </span>
          )}
        </p>
      </div>
      
      <div className="todo-actions">
        {completedTodos.length > 0 && (
          <>
            <button 
              className="clear-completed-btn"
              onClick={clearCompleted}
            >
              Clear All Completed ({completedTodos.length})
            </button>
          </>
        )}
      </div>
      
      {completedTodos.length > 0 ? (
        <div className="completed-section">
          <TodoList
            todos={completedTodos}
            onToggle={onToggle}
            onDelete={onDelete}
            filter="completed"
          />
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No completed tasks yet</h3>
          <p>Completed tasks will appear here once you mark them as done.</p>
        </div>
      )}
    </div>
  );
};

export default CompletedTodosPage;