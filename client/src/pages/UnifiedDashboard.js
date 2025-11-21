import React, { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import EmployerDashboard from './EmployerDashboard';
import JobSeekerDashboard from './JobSeekerDashboard';
import AdminDashboard from './AdminDashboard';
import PostJob from '../features/employer/PostJob';

const TABS_BY_ROLE = {
  admin: ['Admin', 'Employer', 'Job Seeker'],
  employer: ['Employer', 'Job Seeker'],
  jobseeker: ['Job Seeker'],
};

export default function UnifiedDashboard() {
  const { user } = useAuth();
  const tabs = useMemo(() => TABS_BY_ROLE[user?.role] || ['Job Seeker'], [user?.role]);
  const [active, setActive] = useState(tabs[0]);

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="flex space-x-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`px-4 py-2 rounded border ${active === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {active === 'Admin' && (
        <div className="space-y-6">
          <AdminDashboard />
        </div>
      )}

      {active === 'Employer' && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-3">Post a Job</h2>
            <PostJob />
          </div>
          <EmployerDashboard />
        </div>
      )}

      {active === 'Job Seeker' && (
        <div className="space-y-6">
          <JobSeekerDashboard />
        </div>
      )}
    </div>
  );
}
