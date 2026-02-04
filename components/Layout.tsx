
import React from 'react';
import { User, ViewState } from '../types';
import { LogOut, LayoutDashboard, Activity, History } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onSignOut: () => void;
  onViewChange: (v: ViewState) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onSignOut, onViewChange }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 glass-effect border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onViewChange('dashboard')}>
              <div className="bg-blue-600 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 hidden sm:block">Audiometer</span>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-600 hidden font-bold md:block"><b>Welcome </b>, {user?.name?.toUpperCase()}</span>
              <button
                onClick={onSignOut}
                className="flex items-center space-x-1 text-slate-500 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-50"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium">Exit</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 sm:hidden z-50">
        <div className="flex justify-around items-center h-16">
          <button onClick={() => onViewChange('dashboard')} className="flex flex-col items-center p-2 text-slate-600">
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] mt-1">Dashboard</span>
          </button>
          <button onClick={() => onViewChange('test')} className="flex flex-col items-center p-2 text-blue-600">
            <Activity className="w-6 h-6" />
            <span className="text-[10px] mt-1">Start Test</span>
          </button>
          <button onClick={() => onViewChange('dashboard')} className="flex flex-col items-center p-2 text-slate-600">
            <History className="w-6 h-6" />
            <span className="text-[10px] mt-1">History</span>
          </button>
        </div>
      </nav>
    </div>
  );
};
