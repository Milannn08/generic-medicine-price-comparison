import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import MedicineCard from '../components/MedicineCard';
import { HiHeart, HiClock, HiCurrencyRupee, HiSearch, HiTrendingDown, HiUser } from 'react-icons/hi';

const UserDashboard = () => {
  const { user, API } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('favorites');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [meRes, histRes] = await Promise.all([
          API.get('/auth/me'),
          API.get('/medicines/history')
        ]);
        setFavorites(meRes.data.favorites || []);
        setHistory(histRes.data || []);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetchData();
  }, []);

  const totalSavings = favorites.reduce((acc, med) => acc + (med.price_brand - med.price_generic), 0);

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      {/* Header */}
      <div className="gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-2xl font-black">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-black">Welcome, {user?.name}</h1>
              <p className="text-primary-200">{user?.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <DashStat icon={<HiHeart />} label="Saved Medicines" value={favorites.length} />
            <DashStat icon={<HiSearch />} label="Total Searches" value={history.length} />
            <DashStat icon={<HiCurrencyRupee />} label="Potential Savings" value={`₹${totalSavings.toFixed(0)}`} sub="per unit" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {[
            { key: 'favorites', icon: <HiHeart />, label: 'Favorites' },
            { key: 'history', icon: <HiClock />, label: 'Search History' },
            { key: 'savings', icon: <HiTrendingDown />, label: 'Savings Tracker' }
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === tab.key ? 'gradient-bg text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" /></div>
        ) : (
          <>
            {activeTab === 'favorites' && (
              <div>
                {favorites.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map(med => <MedicineCard key={med._id} medicine={med} />)}
                  </div>
                ) : (
                  <EmptyState icon={<HiHeart className="text-5xl text-gray-300" />} title="No favorites yet" desc="Search for medicines and click the heart icon to save them here." />
                )}
              </div>
            )}

            {activeTab === 'history' && (
              <div>
                {history.length > 0 ? (
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50"><tr>
                        <th className="text-left py-3 px-5 font-semibold text-gray-600">Search Query</th>
                        <th className="text-left py-3 px-5 font-semibold text-gray-600">Medicine</th>
                        <th className="text-left py-3 px-5 font-semibold text-gray-600">Date</th>
                      </tr></thead>
                      <tbody>
                        {history.map((h, i) => (
                          <tr key={i} className="border-t border-gray-50 hover:bg-gray-50 transition">
                            <td className="py-3 px-5 font-medium">{h.query}</td>
                            <td className="py-3 px-5 text-gray-500">{h.medicineId?.medicine_name || '—'}</td>
                            <td className="py-3 px-5 text-gray-400 text-xs">{new Date(h.timestamp).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState icon={<HiClock className="text-5xl text-gray-300" />} title="No search history" desc="Your recent medicine searches will appear here." />
                )}
              </div>
            )}

            {activeTab === 'savings' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white text-center shadow-lg">
                  <HiTrendingDown className="text-4xl mx-auto mb-3" />
                  <p className="text-lg font-semibold text-primary-100">Total Potential Savings (per unit)</p>
                  <p className="text-5xl font-black mt-2">₹{totalSavings.toFixed(2)}</p>
                  <p className="text-primary-100 mt-2">Based on {favorites.length} saved medicines</p>
                </div>

                {favorites.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
                    <div className="p-5 border-b border-gray-100"><h3 className="font-bold text-gray-800">Savings Breakdown</h3></div>
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50"><tr>
                        <th className="text-left py-3 px-5 font-semibold text-gray-600">Medicine</th>
                        <th className="text-right py-3 px-5 font-semibold text-gray-600">Branded</th>
                        <th className="text-right py-3 px-5 font-semibold text-gray-600">Generic</th>
                        <th className="text-right py-3 px-5 font-semibold text-gray-600">Savings</th>
                      </tr></thead>
                      <tbody>
                        {favorites.map(med => (
                          <tr key={med._id} className="border-t border-gray-50">
                            <td className="py-3 px-5 font-medium">{med.medicine_name}</td>
                            <td className="py-3 px-5 text-right text-red-500">₹{med.price_brand}</td>
                            <td className="py-3 px-5 text-right text-primary-600">₹{med.price_generic}</td>
                            <td className="py-3 px-5 text-right"><span className="savings-badge text-[10px]">₹{(med.price_brand - med.price_generic).toFixed(2)}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const DashStat = ({ icon, label, value, sub }) => (
  <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
    <div className="flex items-center gap-3">
      <div className="text-2xl text-primary-200">{icon}</div>
      <div><p className="text-2xl font-black">{value}</p><p className="text-primary-200 text-xs">{label} {sub && <span>{sub}</span>}</p></div>
    </div>
  </div>
);

const EmptyState = ({ icon, title, desc }) => (
  <div className="text-center py-16 bg-white rounded-2xl shadow border border-gray-50">
    <div className="mb-3">{icon}</div>
    <h3 className="text-lg font-bold text-gray-600 mb-1">{title}</h3>
    <p className="text-gray-400 text-sm">{desc}</p>
  </div>
);

export default UserDashboard;
