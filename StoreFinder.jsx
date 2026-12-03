import { useState, useEffect } from 'react';
import axios from 'axios';
import StoreMap from '../components/StoreMap';
import { HiLocationMarker, HiSearch, HiPhone, HiClock } from 'react-icons/hi';

const StoreFinder = () => {
  const [stores, setStores] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [loading, setLoading] = useState(true);
  const [states, setStates] = useState([]);

  useEffect(() => {
    axios.get('/api/stores').then(res => {
      setStores(res.data);
      setFiltered(res.data);
      const uniqueStates = [...new Set(res.data.map(s => s.state))].sort();
      setStates(uniqueStates);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleSearch = () => {
    let result = stores;
    if (city) result = result.filter(s => s.city.toLowerCase().includes(city.toLowerCase()));
    if (state) result = result.filter(s => s.state.toLowerCase().includes(state.toLowerCase()));
    setFiltered(result);
  };

  useEffect(() => { handleSearch(); }, [city, state]);

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-black text-gray-800 mb-2">Find Jan Aushadhi Store</h1>
          <p className="text-gray-500">Locate your nearest Pradhan Mantri Bhartiya Jan Aushadhi Kendra</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" value={city} onChange={e => setCity(e.target.value)} placeholder="Search by city..." className="input-field pl-11" id="store-city-search" />
            </div>
            <select value={state} onChange={e => setState(e.target.value)} className="input-field" id="store-state-filter">
              <option value="">All States</option>
              {states.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => { setCity(''); setState(''); }} className="btn-secondary">Clear Filters</button>
          </div>
          <p className="text-sm text-gray-400 mt-3">Showing {filtered.length} of {stores.length} stores</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Map View</h2>
            {!loading && filtered.length > 0 && <StoreMap stores={filtered} />}
            {!loading && filtered.length === 0 && (
              <div className="bg-white rounded-2xl p-12 text-center shadow-lg border border-gray-50">
                <HiLocationMarker className="text-5xl text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No stores found. Try different filters.</p>
              </div>
            )}
          </div>

          {/* Store List */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Store List</h2>
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {loading ? (
                [...Array(4)].map((_, i) => <div key={i} className="bg-white rounded-xl p-5 animate-pulse"><div className="h-4 bg-gray-200 rounded w-3/4 mb-2" /><div className="h-3 bg-gray-200 rounded w-full mb-2" /><div className="h-3 bg-gray-200 rounded w-1/2" /></div>)
              ) : filtered.map(store => (
                <div key={store._id} className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all border border-gray-50 card-hover">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                      <HiLocationMarker />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-sm">{store.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{store.address}</p>
                      <p className="text-xs text-primary-600 font-medium mt-1">{store.city}, {store.state} - {store.pincode}</p>
                      <div className="flex flex-wrap gap-4 mt-2">
                        {store.phone && <span className="flex items-center gap-1 text-xs text-gray-400"><HiPhone className="text-primary-500" />{store.phone}</span>}
                        {store.timings && <span className="flex items-center gap-1 text-xs text-gray-400"><HiClock className="text-primary-500" />{store.timings}</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreFinder;
