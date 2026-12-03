import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { PriceBarChart, SavingsDoughnut } from '../components/PriceChart';
import SavingsCalculator from '../components/SavingsCalculator';
import MedicineCard from '../components/MedicineCard';
import { HiArrowLeft, HiExternalLink, HiTrendingDown, HiShieldCheck, HiExclamation, HiBeaker, HiClock, HiCurrencyRupee } from 'react-icons/hi';
import { FaCapsules, FaTablets, FaPrescriptionBottle, FaHeart, FaRegHeart } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const MedicineDetail = () => {
  const { id } = useParams();
  const [medicine, setMedicine] = useState(null);
  const [alternatives, setAlternatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, toggleFavorite } = useAuth();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`/api/medicines/${id}`);
        setMedicine(res.data.medicine);
        setAlternatives(res.data.alternatives);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetch();
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
    </div>
  );

  if (!medicine) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-gray-600">Medicine not found</h2>
      <Link to="/search" className="btn-primary mt-4 inline-block">Back to Search</Link>
    </div>
  );

  const savings = medicine.price_brand - medicine.price_generic;
  const savingsPercent = ((savings / medicine.price_brand) * 100).toFixed(1);
  const isFav = user?.favorites?.includes(medicine._id);

  const handleFav = async () => {
    if (!user) { toast.error('Please login'); return; }
    try { await toggleFavorite(medicine._id); toast.success(isFav ? 'Removed' : 'Added to favorites'); } catch { toast.error('Error'); }
  };

  const getCategoryIcon = () => {
    switch(medicine.category) {
      case 'capsule': return <FaCapsules className="text-2xl" />;
      case 'syrup': return <FaPrescriptionBottle className="text-2xl" />;
      default: return <FaTablets className="text-2xl" />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      {/* Back nav */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/search" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
            <HiArrowLeft /> Back to Search
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-50">
              <div className="h-3 gradient-bg" />
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center text-white shadow-lg">
                      {getCategoryIcon()}
                    </div>
                    <div>
                      <h1 className="text-2xl md:text-3xl font-black text-gray-800">{medicine.medicine_name}</h1>
                      <p className="text-gray-500 mt-1">Generic: <span className="font-semibold text-primary-700">{medicine.generic_name}</span></p>
                    </div>
                  </div>
                  <button onClick={handleFav} className="p-3 rounded-xl hover:bg-red-50 transition-all">
                    {isFav ? <FaHeart className="text-red-500 text-xl" /> : <FaRegHeart className="text-gray-300 text-xl hover:text-red-400" />}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="badge-green uppercase text-[10px] tracking-wider">{medicine.category}</span>
                  {medicine.manufacturer && <span className="badge-blue text-[10px]">By {medicine.manufacturer}</span>}
                </div>

                {/* Price cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                    <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mb-1">Branded Price</p>
                    <p className="text-2xl font-black text-red-500">₹{medicine.price_brand}</p>
                    <p className="text-xs text-red-400 mt-1">{medicine.brand_name}</p>
                  </div>
                  <div className="bg-primary-50 rounded-xl p-4 border border-primary-100">
                    <p className="text-xs text-primary-500 font-semibold uppercase tracking-wider mb-1">Generic Price</p>
                    <p className="text-2xl font-black text-primary-600">₹{medicine.price_generic}</p>
                    <p className="text-xs text-primary-400 mt-1">PMBJP Price</p>
                  </div>
                  <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl p-4 text-white shadow-lg">
                    <p className="text-xs text-primary-100 font-semibold uppercase tracking-wider mb-1">You Save</p>
                    <p className="text-2xl font-black">₹{savings.toFixed(2)}</p>
                    <p className="text-xs text-primary-100 mt-1">{savingsPercent}% savings</p>
                  </div>
                </div>

                <Link to={`/compare/${medicine._id}`} className="btn-primary inline-flex items-center gap-2">
                  <HiCurrencyRupee /> Full Price Comparison <HiExternalLink />
                </Link>
              </div>
            </div>

            {/* Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-50">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Medicine Details</h2>
              <div className="grid gap-5">
                <DetailRow icon={<HiBeaker className="text-xl text-primary-500" />} label="Salt Composition" value={medicine.salt_composition} />
                {medicine.dosage && <DetailRow icon={<HiClock className="text-xl text-blue-500" />} label="Dosage" value={medicine.dosage} />}
                {medicine.uses && <DetailRow icon={<HiShieldCheck className="text-xl text-green-500" />} label="Uses" value={medicine.uses} />}
                {medicine.side_effects && <DetailRow icon={<HiExclamation className="text-xl text-amber-500" />} label="Side Effects" value={medicine.side_effects} />}
              </div>
            </div>

            {/* Price Chart */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-50">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Price Comparison Chart</h2>
              <div className="max-w-lg mx-auto">
                <PriceBarChart brandPrice={medicine.price_brand} genericPrice={medicine.price_generic} medicineName={medicine.medicine_name} />
              </div>
            </div>

            {/* Alternatives */}
            {alternatives.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-50">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Generic Alternatives ({alternatives.length})</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {alternatives.map(alt => <MedicineCard key={alt._id} medicine={alt} />)}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <SavingsCalculator medicine={medicine} />

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-50">
              <h3 className="font-bold text-gray-800 mb-4">Savings Breakdown</h3>
              <div className="max-w-xs mx-auto">
                <SavingsDoughnut brandPrice={medicine.price_brand} genericPrice={medicine.price_generic} />
              </div>
            </div>

            <div className="bg-primary-50 rounded-2xl p-6 border border-primary-100">
              <h3 className="font-bold text-primary-800 mb-2">💡 Did You Know?</h3>
              <p className="text-sm text-primary-700 leading-relaxed">Generic medicines contain the same active ingredients as branded medicines and are equally effective. They are 50-90% cheaper because manufacturers don't bear drug discovery costs.</p>
              <Link to="/stores" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 mt-3 hover:text-primary-700">Find Nearest Store <HiExternalLink /></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailRow = ({ icon, label, value }) => (
  <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
    <div className="flex-shrink-0 mt-0.5">{icon}</div>
    <div>
      <p className="text-sm font-semibold text-gray-700 mb-1">{label}</p>
      <p className="text-sm text-gray-600 leading-relaxed">{value}</p>
    </div>
  </div>
);

export default MedicineDetail;
