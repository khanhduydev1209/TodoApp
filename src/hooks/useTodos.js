import { useState, useEffect } from 'react';

const useTodos = (initialTodos = []) => {
  const [todos, setTodos] = useState(initialTodos);

  // Log whenever todos change
  useEffect(() => {
    console.log('📝 Todos updated:', {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length,
      todos: todos.map(t => ({ id: t.id, text: t.text, completed: t.completed }))
    });
  }, [todos]);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos);
        setTodos(parsedTodos);
        console.log('📦 Loaded todos from localStorage:', parsedTodos.length, 'items');
      } catch (error) {
        console.error('Error loading todos from localStorage:', error);
      }
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
    console.log('💾 Saved todos to localStorage');
  }, [todos]);

  const addTodo = (newTodo) => {
    setTodos(prevTodos => {
      const updatedTodos = [...prevTodos, newTodo];
      console.log('➕ Added new todo:', newTodo.text);
      return updatedTodos;
    });
  };

  const toggleTodo = (id) => {
    setTodos(prevTodos => {
      const updatedTodos = prevTodos.map(todo => {
        if (todo.id === id) {
          const updatedTodo = { ...todo, completed: !todo.completed };
          console.log(
            `${updatedTodo.completed ? '✅' : '⏳'} Toggled todo:`, 
            updatedTodo.text, 
            `(${updatedTodo.completed ? 'completed' : 'pending'})`
          );
          return updatedTodo;
        }
        return todo;
      });
      return updatedTodos;
    });
  };

  const deleteTodo = (id) => {
    setTodos(prevTodos => {
      const todoToDelete = prevTodos.find(t => t.id === id);
      const updatedTodos = prevTodos.filter(todo => todo.id !== id);
      console.log('🗑️ Deleted todo:', todoToDelete?.text);
      return updatedTodos;
    });
  };

  const clearCompleted = () => {
    setTodos(prevTodos => {
      const completedCount = prevTodos.filter(t => t.completed).length;
      const updatedTodos = prevTodos.filter(todo => !todo.completed);
      console.log(`🧹 Cleared ${completedCount} completed todos`);
      return updatedTodos;
    });
  };

  const editTodo = (id, updatedData) => {
    setTodos(prevTodos => {
      const updatedTodos = prevTodos.map(todo => {
        if (todo.id === id) {
          const updatedTodo = { ...todo, ...updatedData };
          console.log('✏️ Edited todo:', updatedTodo.text);
          return updatedTodo;
        }
        return todo;
      });
      return updatedTodos;
    });
  };

  // Computed values
  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length,
    overdue: todos.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    editTodo,
    stats
  };
};

export default useTodos;