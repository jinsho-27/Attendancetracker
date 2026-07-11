import { useEffect, useState } from 'react';
import { Users, UserCheck, UserX, Percent } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/dashboard';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    totalStudents: 0,
    presentToday: 0,
    absentToday: 0,
    attendancePercentage: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    void fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Unable to load dashboard metrics');
      }
      const data = await response.json();
      setMetrics(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load dashboard metrics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Students',
      value: metrics.totalStudents,
      icon: <Users size={24} className="text-blue-500" />,
      bg: 'bg-blue-50',
      border: 'border-blue-100',
    },
    {
      title: 'Present Today',
      value: metrics.presentToday,
      icon: <UserCheck size={24} className="text-emerald-500" />,
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      title: 'Absent Today',
      value: metrics.absentToday,
      icon: <UserX size={24} className="text-rose-500" />,
      bg: 'bg-rose-50',
      border: 'border-rose-100',
    },
    {
      title: 'Overall Attendance',
      value: `${metrics.attendancePercentage}%`,
      icon: <Percent size={24} className="text-purple-500" />,
      bg: 'bg-purple-50',
      border: 'border-purple-100',
    },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-sm text-gray-500">Live attendance insights from your backend API.</p>
        </div>
        {loading && <div className="text-sm text-gray-500">Loading...</div>}
      </div>

      {error && (
        <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className={`glass-card p-6 ${stat.bg} ${stat.border} hover:-translate-y-1 transition-transform duration-300`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 glass-card p-8">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-2">
            <Users size={40} className="text-primary-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Welcome to Attendance Tracker</h2>
          <p className="text-gray-500 max-w-lg">
            Manage your students and track their daily attendance easily. Use the navigation menu to access the Students and Attendance modules.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
