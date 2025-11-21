import React, { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import EmployerDashboard from './pages/EmployerDashboard';
import JobSeekerDashboard from './pages/JobSeekerDashboard';

const IntegratedJobApp = () => {
  const [currentView, setCurrentView] = useState('employer'); // 'employer' or 'jobseeker'

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />
      {/* View Toggle */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Job Portal Demo</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentView('employer')}
              className={`px-4 py-2 rounded-md transition-colors ${
                currentView === 'employer'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Employer View
            </button>
            <button
              onClick={() => setCurrentView('jobseeker')}
              className={`px-4 py-2 rounded-md transition-colors ${
                currentView === 'jobseeker'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Job Seeker View
            </button>
          </div>
        </div>
      </div>

      {/* Current Dashboard */}
      {currentView === 'employer' ? <EmployerDashboard /> : <JobSeekerDashboard />}
    </div>
  );
};

export default IntegratedJobApp;