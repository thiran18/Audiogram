
import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { AudiometryTest } from './components/AudiometryTest';
import { ResultsAnalysis } from './components/ResultsAnalysis';
import { Layout } from './components/Layout';
import { User, ViewState, AudiogramData } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('auth');
  const [user, setUser] = useState<User | null>(null);
  const [currentTestResults, setCurrentTestResults] = useState<AudiogramData | null>(null);
  const [history, setHistory] = useState<AudiogramData[]>([]);

  // Simulation of loading history from local storage
  useEffect(() => {
    const storedHistory = localStorage.getItem('audiogram_history');
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    setView('dashboard');
  };

  const startTest = () => {
    setView('test');
  };

  const handleTestComplete = (data: AudiogramData) => {
    const updatedHistory = [data, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('audiogram_history', JSON.stringify(updatedHistory));
    setCurrentTestResults(data);
    setView('results');
  };

  const handleSignOut = () => {
    setUser(null);
    setView('auth');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {view === 'auth' ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <Layout user={user} onSignOut={handleSignOut} onViewChange={setView}>
          {view === 'dashboard' && (
            <Dashboard 
              history={history} 
              onStartTest={startTest} 
              onViewResult={(res) => {
                setCurrentTestResults(res);
                setView('results');
              }}
            />
          )}
          {view === 'test' && (
            <AudiometryTest onComplete={handleTestComplete} onCancel={() => setView('dashboard')} />
          )}
          {view === 'results' && currentTestResults && (
            <ResultsAnalysis data={currentTestResults} onBack={() => setView('dashboard')} />
          )}
        </Layout>
      )}
    </div>
  );
};

export default App;
