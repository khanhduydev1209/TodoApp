import React from 'react';
import TodoList from '../components/TodoList';
import AddTodoForm from '../components/AddTodoForm';
import './Pages.css';

const   AllTodosPage = ({ todos, onAddTodo, onToggle, onDelete, clearCompleted, stats }) => {
  return (
    <>
      <AddTodoForm onAddTodo={onAddTodo} />
      
      <div className="todo-list-container">
        <div className="page-header">
          <h2>All Tasks</h2>
          <p>Manage all your tasks in one place</p>
        </div>
        
        <div className="todo-actions">
          {stats.completed > 0 && (
            <button 
              className="clear-completed-btn"
              onClick={clearCompleted}
            >
              Clear Completed ({stats.completed})
            </button>
          )}
        </div>
        
        <TodoList
          todos={todos}
          onToggle={onToggle}
          onDelete={onDelete}
          filter="all"
        />
      </div>
    </>
  );
};

export default AllTodosPage;