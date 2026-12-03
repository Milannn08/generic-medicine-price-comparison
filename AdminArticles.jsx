import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiPlus, HiPencil, HiTrash, HiX, HiArrowLeft, HiDocumentText } from 'react-icons/hi';
import toast from 'react-hot-toast';

const AdminArticles = () => {
  const { API } = useAuth();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title: '', content: '', category: 'awareness', author: 'Admin' });

  const fetchArticles = async () => {
    try {
      const res = await API.get('/articles');
      setArticles(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchArticles(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/articles/${editId}`, form);
        toast.success('Article updated');
      } else {
        await API.post('/articles', form);
        toast.success('Article created');
      }
      setShowForm(false); setEditId(null);
      setForm({ title: '', content: '', category: 'awareness', author: 'Admin' });
      fetchArticles();
    } catch (err) { toast.error('Error saving article'); }
  };

  const handleEdit = (article) => {
    setForm({ title: article.title, content: article.content, category: article.category, author: article.author });
    setEditId(article._id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this article?')) return;
    try { await API.delete(`/articles/${id}`); toast.success('Deleted'); fetchArticles(); }
    catch { toast.error('Error'); }
  };

  const categoryColors = { awareness: 'bg-blue-100 text-blue-700', guide: 'bg-green-100 text-green-700', tips: 'bg-purple-100 text-purple-700', news: 'bg-amber-100 text-amber-700' };

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-3"><HiArrowLeft /> Back to Dashboard</Link>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-gray-800">Content Management</h1>
            <button onClick={() => { setShowForm(true); setEditId(null); setForm({ title: '', content: '', category: 'awareness', author: 'Admin' }); }}
              className="btn-primary text-sm flex items-center gap-2"><HiPlus /> New Article</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" /></div>
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map(article => (
              <div key={article._id} className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden card-hover">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[article.category] || 'bg-gray-100 text-gray-700'}`}>{article.category}</span>
                    <div className="flex gap-1">
                      <button onClick={() => handleEdit(article)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><HiPencil /></button>
                      <button onClick={() => handleDelete(article._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><HiTrash /></button>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed">{article.content.substring(0, 200)}...</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400">By {article.author}</span>
                    <span className="text-xs text-gray-400">{new Date(article.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow border border-gray-50">
            <HiDocumentText className="text-5xl text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-600">No articles yet</h3>
            <p className="text-gray-400 text-sm">Create your first article to get started.</p>
          </div>
        )}
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">{editId ? 'Edit Article' : 'New Article'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-xl"><HiX /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Title *</label><input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input-field" required /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Category</label><select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field">
                  {['awareness','guide','tips','news'].map(c => <option key={c} value={c}>{c}</option>)}
                </select></div>
                <div><label className="block text-xs font-medium text-gray-600 mb-1">Author</label><input value={form.author} onChange={e => setForm({...form, author: e.target.value})} className="input-field" /></div>
              </div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Content *</label><textarea value={form.content} onChange={e => setForm({...form, content: e.target.value})} className="input-field" rows="10" required /></div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary text-sm">Cancel</button>
                <button type="submit" className="btn-primary text-sm">{editId ? 'Update' : 'Create'} Article</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminArticles;
