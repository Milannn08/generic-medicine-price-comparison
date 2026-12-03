import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { HiUsers, HiCollection, HiSearch, HiCurrencyRupee, HiTrendingUp, HiCog, HiDocumentText, HiDatabase, HiChartBar } from 'react-icons/hi';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const AdminDashboard = () => {
  const { API } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/analytics').then(res => setAnalytics(res.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" /></div>;

  const topMedicinesChart = {
    labels: analytics?.topMedicines?.slice(0, 7).map(m => m.medicine_name.substring(0, 15)) || [],
    datasets: [{
      label: 'Search Count',
      data: analytics?.topMedicines?.slice(0, 7).map(m => m.searchCount) || [],
      backgroundColor: 'rgba(16, 185, 129, 0.7)',
      borderColor: 'rgb(16, 185, 129)',
      borderWidth: 2,
      borderRadius: 8,
    }]
  };

  const categoryChart = {
    labels: analytics?.categoryStats?.map(c => c._id) || [],
    datasets: [{
      data: analytics?.categoryStats?.map(c => c.count) || [],
      backgroundColor: ['#10b981', '#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#eab308', '#06b6d4', '#6366f1'],
      borderWidth: 0,
    }]
  };

  const searchTrendChart = {
    labels: analytics?.recentSearches?.map(s => s._id) || [],
    datasets: [{
      label: 'Searches',
      data: analytics?.recentSearches?.map(s => s.count) || [],
      borderColor: 'rgb(16, 185, 129)',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 4,
      pointBackgroundColor: 'rgb(16, 185, 129)',
    }]
  };

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black text-gray-800">Admin Dashboard</h1>
              <p className="text-gray-500 mt-1">Monitor and manage your medicine platform</p>
            </div>
            <div className="flex gap-3">
              <Link to="/admin/medicines" className="btn-primary text-sm flex items-center gap-2"><HiDatabase /> Medicines</Link>
              <Link to="/admin/users" className="btn-secondary text-sm flex items-center gap-2"><HiUsers /> Users</Link>
              <Link to="/admin/articles" className="btn-secondary text-sm flex items-center gap-2"><HiDocumentText /> Articles</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={<HiUsers className="text-2xl" />} label="Total Users" value={analytics?.totalUsers || 0} color="from-blue-500 to-indigo-500" />
          <StatCard icon={<HiCollection className="text-2xl" />} label="Total Medicines" value={analytics?.totalMedicines || 0} color="from-primary-500 to-secondary-500" />
          <StatCard icon={<HiSearch className="text-2xl" />} label="Total Searches" value={analytics?.totalSearches || 0} color="from-purple-500 to-pink-500" />
          <StatCard icon={<HiCurrencyRupee className="text-2xl" />} label="Avg Savings" value={`₹${(analytics?.savingsData?.avgSavings || 0).toFixed(0)}`} color="from-amber-500 to-orange-500" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ChartCard title="Most Searched Medicines" icon={<HiChartBar className="text-primary-500" />}>
            <Bar data={topMedicinesChart} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false }, ticks: { font: { size: 10 } } } } }} />
          </ChartCard>
          <ChartCard title="Medicine Categories" icon={<HiCollection className="text-primary-500" />}>
            <div className="max-w-xs mx-auto">
              <Doughnut data={categoryChart} options={{ responsive: true, plugins: { legend: { position: 'bottom', labels: { padding: 15, font: { size: 11 }, usePointStyle: true, pointStyle: 'circle' } } }, cutout: '60%' }} />
            </div>
          </ChartCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Search Trends (Last 7 Days)" icon={<HiTrendingUp className="text-primary-500" />}>
            <Line data={searchTrendChart} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } } }} />
          </ChartCard>

          {/* Top Medicines Table */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center gap-2">
              <HiTrendingUp className="text-primary-500" />
              <h3 className="font-bold text-gray-800">Top Medicines by Savings</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50"><tr>
                  <th className="text-left py-2.5 px-4 font-semibold text-gray-600 text-xs">Medicine</th>
                  <th className="text-right py-2.5 px-4 font-semibold text-gray-600 text-xs">Brand ₹</th>
                  <th className="text-right py-2.5 px-4 font-semibold text-gray-600 text-xs">Generic ₹</th>
                  <th className="text-right py-2.5 px-4 font-semibold text-gray-600 text-xs">Save %</th>
                </tr></thead>
                <tbody>
                  {analytics?.topMedicines?.slice(0, 8).map(m => (
                    <tr key={m._id} className="border-t border-gray-50 hover:bg-gray-50">
                      <td className="py-2.5 px-4 font-medium text-xs">{m.medicine_name}</td>
                      <td className="py-2.5 px-4 text-right text-red-500 text-xs">₹{m.price_brand}</td>
                      <td className="py-2.5 px-4 text-right text-primary-600 text-xs">₹{m.price_generic}</td>
                      <td className="py-2.5 px-4 text-right"><span className="savings-badge text-[9px]">{((m.price_brand - m.price_generic) / m.price_brand * 100).toFixed(0)}%</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden card-hover">
    <div className={`h-1.5 bg-gradient-to-r ${color}`} />
    <div className="p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}>{icon}</div>
      <div><p className="text-2xl font-black text-gray-800">{value}</p><p className="text-xs text-gray-500">{label}</p></div>
    </div>
  </div>
);

const ChartCard = ({ title, icon, children }) => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-50 p-6">
    <div className="flex items-center gap-2 mb-4">{icon}<h3 className="font-bold text-gray-800">{title}</h3></div>
    {children}
  </div>
);

export default AdminDashboard;
