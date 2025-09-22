import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children, stats }) => {
  const location = useLocation();

  const navigationItems = [
    {
      path: '/',
      label: 'All',
      count: stats.total,
      icon: '📋'
    },
    {
      path: '/pending',
      label: 'Pending',
      count: stats.pending,
      icon: '⏳'
    },
    {
      path: '/completed',
      label: 'Completed',
      count: stats.completed,
      icon: '✅'
    }
  ];

  return (
    <div className="App">
      <header className="app-header">
        <h1>Todo App</h1>
        <div className="app-stats">
          <span className="stat-item">
            📋 Total: {stats.total}
          </span>
          <span className="stat-item">
            ✅ Done: {stats.completed}
          </span>
          <span className="stat-item">
            ⏳ Pending: {stats.pending}
          </span>
          {stats.overdue > 0 && (
            <span className="stat-item overdue">
              ⚠️ Overdue: {stats.overdue}
            </span>
          )}
        </div>
        <div className="dark-mode-toggle">
          <span>Dark Mode</span>
          <label className="toggle-switch">
            <input type="checkbox" />
            <span className="slider"></span>
          </label>
        </div>
      </header>

      <main className="app-main">
        <div className="app-container">
          <nav className="filter-tabs">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`filter-tab ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="tab-icon">{item.icon}</span>
                <span className="tab-label">{item.label}</span>
                <span className="tab-count">({item.count})</span>
              </Link>
            ))}
          </nav>

          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;