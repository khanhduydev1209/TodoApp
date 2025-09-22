import React, { useState, useRef, useEffect } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAddTodo }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    text: '',
    description: '',
    dueDate: ''
  });

  // Refs for focusing inputs
  const quickInputRef = useRef(null);
  const modalInputRef = useRef(null);

  // Focus the modal input when modal opens
  useEffect(() => {
    if (isModalOpen && modalInputRef.current) {
      modalInputRef.current.focus();
    }
  }, [isModalOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.text.trim()) return;

    const newTodo = {
      id: Date.now(), // Simple ID generation
      text: formData.text.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate || null,
      completed: false
    };

    onAddTodo(newTodo);
    
    // Reset form
    setFormData({
      text: '',
      description: '',
      dueDate: ''
    });
    
    setIsModalOpen(false);
    
    // Focus back to quick input
    setTimeout(() => {
      if (quickInputRef.current) {
        quickInputRef.current.focus();
      }
    }, 100);
  };

  const handleCancel = () => {
    setFormData({
      text: '',
      description: '',
      dueDate: ''
    });
    setIsModalOpen(false);
    
    // Focus back to quick input
    setTimeout(() => {
      if (quickInputRef.current) {
        quickInputRef.current.focus();
      }
    }, 100);
  };

  const handleQuickAdd = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      onAddTodo({
        id: Date.now(),
        text: e.target.value.trim(),
        description: '',
        dueDate: null,
        completed: false
      });
      e.target.value = '';
    }
  };

  return (
    <>
      <div className="add-todo-section">
        <div className="add-todo-input-container">
          <input
            ref={quickInputRef}
            type="text"
            placeholder="Add a new task... (Press Enter to add quickly)"
            className="quick-add-input"
            onKeyPress={handleQuickAdd}
          />
          <button 
            className="add-detailed-btn"
            onClick={() => setIsModalOpen(true)}
          >
            Add
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Todo</h2>
              <button className="modal-close" onClick={handleCancel}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="todo-form">
              <div className="form-group">
                <label htmlFor="text">Todo Title</label>
                <input
                  ref={modalInputRef}
                  type="text"
                  id="text"
                  name="text"
                  value={formData.text}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="dueDate">Due Date</label>
                <input
                  type="date"
                  id="dueDate"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={handleCancel} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AddTodoForm;