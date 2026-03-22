/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import MealReport from './components/MealReport';
import Log from './components/Log';
import Trends from './components/Trends';
import Recipes from './components/Recipes';
import QuickAdd from './components/QuickAdd';
import SettingsModal from './components/SettingsModal';
import { LogEntry } from './types';
import { LanguageProvider } from './contexts/LanguageContext';
import { SettingsProvider } from './contexts/SettingsContext';

export default function App() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <AppContent />
      </SettingsProvider>
    </LanguageProvider>
  );
}

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>(() => {
    const saved = localStorage.getItem('vitality_logs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('vitality_logs', JSON.stringify(logs));
  }, [logs]);

  const handleAddEntry = (entry: Omit<LogEntry, 'id' | 'timestamp'>) => {
    const newEntry: LogEntry = {
      ...entry,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    setLogs([newEntry, ...logs]);
  };

  const handleDeleteEntry = (id: string) => {
    setLogs(logs.filter(log => log.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard logs={logs} />;
      case 'meals':
        return <MealReport logs={logs} onDelete={handleDeleteEntry} />;
      case 'log':
        return <Log logs={logs} />;
      case 'trends':
        return <Trends />;
      case 'recipes':
        return <Recipes />;
      default:
        return <Dashboard logs={logs} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-soft">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onAddClick={() => setIsQuickAddOpen(true)}
        onSettingsClick={() => setIsSettingsOpen(true)}
      />
      
      <div className="flex flex-col min-h-screen">
        <TopBar />
        <main className="flex-1">
          {renderContent()}
        </main>
      </div>

      <QuickAdd 
        isOpen={isQuickAddOpen} 
        onClose={() => setIsQuickAddOpen(false)} 
        onAdd={handleAddEntry}
      />

      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

