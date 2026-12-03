import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiUsers, HiBan, HiCheckCircle, HiArrowLeft, HiMail } from 'react-icons/hi';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const { API } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/users').then(res => setUsers(res.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleToggleBlock = async (userId) => {
    try {
      const res = await API.put(`/admin/users/${userId}/block`);
      setUsers(users.map(u => u._id === userId ? { ...u, blocked: res.data.user.blocked } : u));
      toast.success(res.data.message);
    } catch { toast.error('Error'); }
  };

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-3"><HiArrowLeft /> Back to Dashboard</Link>
          <h1 className="text-3xl font-black text-gray-800">User Management</h1>
          <p className="text-gray-500 mt-1">View and manage registered users</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" /></div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><HiUsers className="text-primary-500" /> All Users ({users.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-5 font-semibold text-gray-600">Name</th>
                    <th className="text-left py-3 px-5 font-semibold text-gray-600">Email</th>
                    <th className="text-left py-3 px-5 font-semibold text-gray-600">Joined</th>
                    <th className="text-left py-3 px-5 font-semibold text-gray-600">Favorites</th>
                    <th className="text-center py-3 px-5 font-semibold text-gray-600">Status</th>
                    <th className="text-center py-3 px-5 font-semibold text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id} className="border-t border-gray-50 hover:bg-gray-50 transition">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">{user.name?.charAt(0).toUpperCase()}</div>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-5 text-gray-500 flex items-center gap-1"><HiMail className="text-gray-400" />{user.email}</td>
                      <td className="py-3 px-5 text-gray-400 text-xs">{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-5 text-gray-500">{user.favorites?.length || 0}</td>
                      <td className="py-3 px-5 text-center">
                        {user.blocked ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700"><HiBan /> Blocked</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700"><HiCheckCircle /> Active</span>
                        )}
                      </td>
                      <td className="py-3 px-5 text-center">
                        <button onClick={() => handleToggleBlock(user._id)}
                          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${user.blocked ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
                          {user.blocked ? 'Unblock' : 'Block'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
