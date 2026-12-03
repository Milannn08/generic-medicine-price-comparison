import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { HiPlus, HiPencil, HiTrash, HiUpload, HiX, HiSearch, HiArrowLeft } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminMedicines = () => {
  const { API } = useAuth();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [csvFile, setCsvFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ medicine_name: '', brand_name: '', generic_name: '', salt_composition: '', category: 'tablet', price_brand: '', price_generic: '', uses: '', side_effects: '', manufacturer: 'PMBJP', dosage: '' });

  const fetchMedicines = async () => {
    try {
      const res = await API.get(`/medicines/search?q=${search}&limit=100`);
      setMedicines(res.data.medicines);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchMedicines(); }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/admin/medicines/${editId}`, form);
        toast.success('Medicine updated');
      } else {
        await API.post('/admin/medicines', form);
        toast.success('Medicine added');
      }
      setShowForm(false); setEditId(null);
      setForm({ medicine_name: '', brand_name: '', generic_name: '', salt_composition: '', category: 'tablet', price_brand: '', price_generic: '', uses: '', side_effects: '', manufacturer: 'PMBJP', dosage: '' });
      fetchMedicines();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  const handleEdit = (med) => {
    setForm(med); setEditId(med._id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this medicine?')) return;
    try { await API.delete(`/admin/medicines/${id}`); toast.success('Deleted'); fetchMedicines(); }
    catch { toast.error('Error deleting'); }
  };

  const handleCSVUpload = async () => {
    if (!csvFile) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', csvFile);
    try {
      const res = await API.post('/admin/upload-csv', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(res.data.message);
      setCsvFile(null);
      fetchMedicines();
    } catch (err) { toast.error('Upload failed'); }
    setUploading(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-3"><HiArrowLeft /> Back to Dashboard</Link>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-gray-800">Medicine Database</h1>
            <button onClick={() => { setShowForm(true); setEditId(null); setForm({ medicine_name: '', brand_name: '', generic_name: '', salt_composition: '', category: 'tablet', price_brand: '', price_generic: '', uses: '', side_effects: '', manufacturer: 'PMBJP', dosage: '' }); }}
              className="btn-primary text-sm flex items-center gap-2"><HiPlus /> Add Medicine</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* CSV Upload */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-50">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><HiUpload className="text-primary-500" /> Import CSV Dataset</h3>
          <div className="flex gap-3 items-center">
            <input type="file" accept=".csv" onChange={e => setCsvFile(e.target.files[0])} className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" id="csv-upload" />
            <button onClick={handleCSVUpload} disabled={!csvFile || uploading} className="btn-primary text-sm disabled:opacity-50">{uploading ? 'Uploading...' : 'Upload'}</button>
          </div>
          <p className="text-xs text-gray-400 mt-2">CSV columns: medicine_name, brand_name, generic_name, salt_composition, category, price_brand, price_generic, uses, side_effects, manufacturer, dosage</p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search medicines..." className="input-field pl-11" />
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600 text-xs">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600 text-xs">Brand</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600 text-xs">Category</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-600 text-xs">Brand ₹</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-600 text-xs">Generic ₹</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-600 text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map(med => (
                  <tr key={med._id} className="border-t border-gray-50 hover:bg-gray-50 transition">
                    <td className="py-3 px-4 font-medium text-xs">{med.medicine_name}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs">{med.brand_name}</td>
                    <td className="py-3 px-4"><span className="badge-green text-[10px] uppercase">{med.category}</span></td>
                    <td className="py-3 px-4 text-right text-xs">₹{med.price_brand}</td>
                    <td className="py-3 px-4 text-right text-primary-600 font-semibold text-xs">₹{med.price_generic}</td>
                    <td className="py-3 px-4 text-center">
                      <button onClick={() => handleEdit(med)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg mr-1"><HiPencil /></button>
                      <button onClick={() => handleDelete(med._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><HiTrash /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">{editId ? 'Edit Medicine' : 'Add Medicine'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-xl"><HiX /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Medicine Name *</label><input value={form.medicine_name} onChange={e => setForm({...form, medicine_name: e.target.value})} className="input-field text-sm" required /></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Brand Name</label><input value={form.brand_name} onChange={e => setForm({...form, brand_name: e.target.value})} className="input-field text-sm" /></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Generic Name *</label><input value={form.generic_name} onChange={e => setForm({...form, generic_name: e.target.value})} className="input-field text-sm" required /></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Salt Composition *</label><input value={form.salt_composition} onChange={e => setForm({...form, salt_composition: e.target.value})} className="input-field text-sm" required /></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Category</label><select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field text-sm">
                  {['tablet','capsule','syrup','injection','cream','drops','powder','gel','ointment','other'].map(c => <option key={c} value={c}>{c}</option>)}
                </select></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Manufacturer</label><input value={form.manufacturer} onChange={e => setForm({...form, manufacturer: e.target.value})} className="input-field text-sm" /></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Brand Price ₹ *</label><input type="number" step="0.01" value={form.price_brand} onChange={e => setForm({...form, price_brand: e.target.value})} className="input-field text-sm" required /></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Generic Price ₹ *</label><input type="number" step="0.01" value={form.price_generic} onChange={e => setForm({...form, price_generic: e.target.value})} className="input-field text-sm" required /></div>
              </div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Dosage</label><input value={form.dosage} onChange={e => setForm({...form, dosage: e.target.value})} className="input-field text-sm" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Uses</label><textarea value={form.uses} onChange={e => setForm({...form, uses: e.target.value})} className="input-field text-sm" rows="2" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Side Effects</label><textarea value={form.side_effects} onChange={e => setForm({...form, side_effects: e.target.value})} className="input-field text-sm" rows="2" /></div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary text-sm">Cancel</button>
                <button type="submit" className="btn-primary text-sm">{editId ? 'Update' : 'Add'} Medicine</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMedicines;
