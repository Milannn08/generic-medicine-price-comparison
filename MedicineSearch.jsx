import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import MedicineCard from '../components/MedicineCard';
import { HiFilter, HiSortDescending, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const MedicineSearch = () => {
  const [searchParams] = useSearchParams();
  const [medicines, setMedicines] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const categories = ['all', 'tablet', 'capsule', 'syrup', 'cream', 'drops', 'injection', 'powder', 'gel', 'ointment'];

  const fetchMedicines = async (q, cat, p) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (cat && cat !== 'all') params.set('category', cat);
      params.set('page', p);
      params.set('limit', 12);
      const res = await axios.get(`/api/medicines/search?${params}`);
      setMedicines(res.data.medicines);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => {
    fetchMedicines(query, category, page);
  }, [page, category]);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) { setQuery(q); fetchMedicines(q, category, 1); setPage(1); }
  }, [searchParams]);

  const handleSearch = (q) => {
    setQuery(q);
    setPage(1);
    fetchMedicines(q, category, 1);
  };

  return (
    <div className="page-enter bg-gray-50 min-h-screen">
      {/* Search Header */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-black text-gray-800 mb-2">Search Medicines</h1>
          <p className="text-gray-500 mb-6">Find generic alternatives and compare prices</p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
            <HiFilter className="text-primary-500" /> Filter:
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button key={cat} onClick={() => { setCategory(cat); setPage(1); fetchMedicines(query, cat, 1); }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${category === cat ? 'gradient-bg text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            {total > 0 ? `Showing ${medicines.length} of ${total} medicines` : 'No medicines found'}
            {query && <span className="font-semibold text-gray-700"> for "{query}"</span>}
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 animate-pulse">
                <div className="h-2 bg-gray-200 rounded-full mb-4" />
                <div className="flex gap-3 mb-3"><div className="w-12 h-12 bg-gray-200 rounded-xl" /><div className="flex-1"><div className="h-4 bg-gray-200 rounded mb-2 w-3/4" /><div className="h-3 bg-gray-200 rounded w-1/2" /></div></div>
                <div className="h-20 bg-gray-100 rounded-xl mb-3" />
                <div className="h-6 bg-gray-200 rounded-full w-1/3" />
              </div>
            ))}
          </div>
        ) : medicines.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {medicines.map(med => <MedicineCard key={med._id} medicine={med} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">💊</div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">No medicines found</h3>
            <p className="text-gray-400">Try different keywords or browse all medicines</p>
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-10">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="p-2.5 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-all">
              <HiChevronLeft />
            </button>
            {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${page === p ? 'gradient-bg text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
              className="p-2.5 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-40 transition-all">
              <HiChevronRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineSearch;
