import React, { useState } from 'react';
import './styles/App.css';
import Task1_DataFetching from './components/Task1_DataFetching';
import Task2_Caching from './components/Task2_Caching';
import Task3_SearchFilter from './components/Task3_SearchFilter';
import Task4_ReactFlow from './components/Task4_ReactFlow';

function App() {
  const [activeTab, setActiveTab] = useState('task1');

  const tabs = [
    { id: 'task1', label: '📊 Data Fetching', component: Task1_DataFetching },
    { id: 'task2', label: '💾 Caching', component: Task2_Caching },
    { id: 'task3', label: '🔍 Search & Filter', component: Task3_SearchFilter },
    { id: 'task4', label: '🎯 React Flow', component: Task4_ReactFlow },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🚀 React Data Flow Application</h1>
        <p>Explore data fetching, caching, filtering, and dynamic flows</p>
      </header>

      <nav className="tab-navigation">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="main-content">
        {ActiveComponent && <ActiveComponent />}
      </main>

      <footer className="app-footer">
        <p>Built with React, React Query, and React Flow 💙</p>
      </footer>
    </div>
  );
}

export default App;