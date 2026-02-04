
import React from 'react';
import { AudiogramData } from '../types';
import { PlusCircle, FileText, ChevronRight, Calendar, User as UserIcon, Clock } from 'lucide-react';

interface DashboardProps {
  history: AudiogramData[];
  onStartTest: () => void;
  onViewResult: (res: AudiogramData) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ history, onStartTest, onViewResult }) => {
  return (
    <div className="space-y-8 pb-20 sm:pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinical Dashboard</h1>
          <p className="text-slate-500">Manage screenings and view patient reports</p>
        </div>
        <button
          onClick={onStartTest}
          className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-100 transition-all active:scale-95"
        >
          <PlusCircle className="w-5 h-5" />
          <span className="font-semibold">New Screening</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-50 p-2 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-700">Total Screenings</h3>
          </div>
          <p className="text-4xl font-bold text-slate-900">{history.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-emerald-50 p-2 rounded-lg">
              <Calendar className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-slate-700">Today's Tests</h3>
          </div>
          <p className="text-4xl font-bold text-slate-900">
            {history.filter(h => new Date(h.date).toDateString() === new Date().toDateString()).length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-50 p-2 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-semibold text-slate-700">Avg. Test Time</h3>
          </div>
          <p className="text-4xl font-bold text-slate-900">4.2<span className="text-lg font-normal text-slate-400 ml-1">min</span></p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 px-1">Recent Reports</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {history.length === 0 ? (
            <div className="p-12 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500">No screenings recorded yet.</p>
              <button onClick={onStartTest} className="text-blue-600 font-medium mt-2 hover:underline">
                Start your first test
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {history.map((record) => (
                <button
                  key={record.id}
                  onClick={() => onViewResult(record)}
                  className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-slate-100 p-2 rounded-full">
                      <UserIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{record.patientName}</p>
                      <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1">
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(record.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(record.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-blue-600">
                    <span className="text-xs font-semibold mr-2 hidden sm:block">View Details</span>
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
