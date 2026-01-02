import { useState } from 'react';
import { Home, Users, Calendar, History, Settings as SettingsIcon } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Pets } from './components/Pets';
import { Schedule } from './components/Schedule';
import { FeedingHistory } from './components/FeedingHistory';
import { Settings } from './components/Settings';

type TabType = 'dashboard' | 'pets' | 'schedule' | 'history' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const tabs = [
    { id: 'dashboard' as TabType, label: 'Dashboard', icon: Home },
    { id: 'pets' as TabType, label: 'Pets', icon: Users },
    { id: 'schedule' as TabType, label: 'Schedule', icon: Calendar },
    { id: 'history' as TabType, label: 'History', icon: History },
    { id: 'settings' as TabType, label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground">🐾</span>
              </div>
              <div>
                <h1 className="text-foreground">PetFeeder Pro</h1>
                <p className="text-xs text-muted-foreground">Smart Feeding System</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'pets' && <Pets />}
        {activeTab === 'schedule' && <Schedule />}
        {activeTab === 'history' && <FeedingHistory />}
        {activeTab === 'settings' && <Settings />}
      </main>
    </div>
  );
}
