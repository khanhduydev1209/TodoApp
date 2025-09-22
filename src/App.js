import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import AllTodosPage from './pages/AllTodosPage';
import PendingTodosPage from './pages/PendingTodosPage';
import CompletedTodosPage from './pages/CompletedTodosPage';
import useTodos from './hooks/useTodos';
import './App.css';

function App() {
  // Initial todos data
  const initialTodos = [
    {
      id: 1,
      text: 'Learn React Basics',
      description: 'Understand components, props, and state',
      completed: false,
      dueDate: '2025-09-25'
    },
    {
      id: 2,
      text: 'Build Todo App',
      description: 'Create a fully functional todo application',
      completed: false,
      dueDate: '2025-09-30'
    },
    {
      id: 3,
      text: 'Study Hooks',
      description: 'Master useState, useEffect, and custom hooks',
      completed: true,
      dueDate: '2025-09-22'
    }
  ];

  // Use custom hook for todos management
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted, stats } = useTodos(initialTodos);

  return (
    <Router>
      <Layout stats={stats}>
        <Routes>
          <Route 
            path="/" 
            element={
              <AllTodosPage 
                todos={todos}
                onAddTodo={addTodo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                clearCompleted={clearCompleted}
                stats={stats}
              />
            } 
          />
          <Route 
            path="/pending" 
            element={
              <PendingTodosPage 
                todos={todos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            } 
          />
          <Route 
            path="/completed" 
            element={
              <CompletedTodosPage 
                todos={todos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                clearCompleted={clearCompleted}
              />
            } 
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
