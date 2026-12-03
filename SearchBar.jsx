import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { HiSearch, HiX } from 'react-icons/hi';
import { FaCapsules, FaTablets, FaPrescriptionBottle } from 'react-icons/fa';

const SearchBar = ({ large = false, onSearch = null }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const ref = useRef();
  const timerRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length < 2) { setSuggestions([]); return; }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      try {
        const res = await axios.get(`/api/medicines/autocomplete?q=${query}`);
        setSuggestions(res.data);
        setShowSuggestions(true);
      } catch (e) { console.error(e); }
    }, 300);
  }, [query]);

  const handleSearch = (e) => {
    e?.preventDefault();
    if (query.trim()) {
      if (onSearch) onSearch(query);
      else navigate(`/search?q=${encodeURIComponent(query)}`);
      setShowSuggestions(false);
    }
  };

  const getCategoryIcon = (cat) => {
    switch(cat) {
      case 'capsule': return <FaCapsules className="text-primary-500" />;
      case 'syrup': return <FaPrescriptionBottle className="text-secondary-500" />;
      default: return <FaTablets className="text-primary-600" />;
    }
  };

  return (
    <div ref={ref} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSearch} className={`flex items-center gap-2 bg-white rounded-2xl border-2 border-gray-100 focus-within:border-primary-400 focus-within:shadow-lg focus-within:shadow-primary-100 transition-all duration-300 ${large ? 'p-2' : 'p-1.5'}`}>
        <HiSearch className={`ml-3 text-gray-400 flex-shrink-0 ${large ? 'text-2xl' : 'text-xl'}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search medicines, brands, or compositions..."
          className={`flex-1 outline-none bg-transparent text-gray-800 placeholder-gray-400 ${large ? 'text-lg py-3' : 'text-sm py-2'}`}
          id="medicine-search-input"
        />
        {query && (
          <button type="button" onClick={() => { setQuery(''); setSuggestions([]); }} className="p-1 hover:bg-gray-100 rounded-full transition-all">
            <HiX className="text-gray-400" />
          </button>
        )}
        <button type="submit" className={`gradient-bg text-white font-semibold rounded-xl hover:opacity-90 transition-all shadow-md ${large ? 'px-8 py-3 text-base' : 'px-5 py-2 text-sm'}`}>
          Search
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-slide-up">
          {suggestions.map((med) => (
            <button
              key={med._id}
              onClick={() => { navigate(`/medicine/${med._id}`); setShowSuggestions(false); setQuery(''); }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary-50 transition-all text-left border-b border-gray-50 last:border-none"
            >
              <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                {getCategoryIcon(med.category)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{med.medicine_name}</p>
                <p className="text-xs text-gray-400 truncate">{med.brand_name} • {med.generic_name}</p>
              </div>
              <span className="badge-green text-[10px]">{med.category}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
