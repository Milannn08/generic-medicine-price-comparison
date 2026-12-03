import { Link } from 'react-router-dom';
import { FaTablets, FaCapsules, FaPrescriptionBottle, FaHeart, FaRegHeart } from 'react-icons/fa';
import { HiArrowRight, HiTrendingDown } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const MedicineCard = ({ medicine }) => {
  const { user, toggleFavorite } = useAuth();
  const savings = medicine.price_brand - medicine.price_generic;
  const savingsPercent = ((savings / medicine.price_brand) * 100).toFixed(0);
  const isFav = user?.favorites?.includes(medicine._id);

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.error('Please login to save favorites'); return; }
    try { await toggleFavorite(medicine._id); toast.success(isFav ? 'Removed from favorites' : 'Added to favorites'); }
    catch { toast.error('Error updating favorites'); }
  };

  const getCategoryIcon = () => {
    switch(medicine.category) {
      case 'capsule': return <FaCapsules className="text-xl" />;
      case 'syrup': return <FaPrescriptionBottle className="text-xl" />;
      default: return <FaTablets className="text-xl" />;
    }
  };

  const getCategoryColor = () => {
    switch(medicine.category) {
      case 'capsule': return 'from-blue-500 to-indigo-500';
      case 'syrup': return 'from-purple-500 to-pink-500';
      case 'cream': return 'from-orange-500 to-amber-500';
      case 'drops': return 'from-cyan-500 to-teal-500';
      default: return 'from-primary-500 to-secondary-500';
    }
  };

  return (
    <Link to={`/medicine/${medicine._id}`} className="block">
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden card-hover group border border-gray-50">
        {/* Header gradient strip */}
        <div className={`h-2 bg-gradient-to-r ${getCategoryColor()}`} />

        <div className="p-5">
          {/* Top row */}
          <div className="flex items-start justify-between mb-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getCategoryColor()} flex items-center justify-center text-white shadow-lg`}>
              {getCategoryIcon()}
            </div>
            <div className="flex items-center gap-2">
              <span className="badge-green text-[10px] uppercase tracking-wider">{medicine.category}</span>
              <button onClick={handleFavorite} className="p-1.5 hover:scale-110 transition-transform">
                {isFav ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-300 hover:text-red-400" />}
              </button>
            </div>
          </div>

          {/* Medicine info */}
          <h3 className="font-bold text-gray-800 text-base mb-1 group-hover:text-primary-700 transition-colors line-clamp-1">{medicine.medicine_name}</h3>
          <p className="text-xs text-gray-400 mb-1">Brand: <span className="font-medium text-gray-600">{medicine.brand_name}</span></p>
          <p className="text-xs text-gray-400 mb-3 line-clamp-1">Salt: {medicine.salt_composition}</p>

          {/* Price comparison */}
          <div className="bg-gray-50 rounded-xl p-3 mb-3">
            <div className="flex justify-between items-center mb-2">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">Branded</p>
                <p className="text-base font-bold text-gray-500 line-through">₹{medicine.price_brand}</p>
              </div>
              <HiTrendingDown className="text-primary-500 text-2xl" />
              <div className="text-right">
                <p className="text-[10px] text-primary-600 uppercase tracking-wider font-semibold">Generic</p>
                <p className="text-base font-bold text-primary-700">₹{medicine.price_generic}</p>
              </div>
            </div>
          </div>

          {/* Savings badge */}
          <div className="flex items-center justify-between">
            <div className="savings-badge">
              <HiTrendingDown className="mr-1" /> Save {savingsPercent}%
            </div>
            <span className="text-xs text-primary-600 font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              View Details <HiArrowRight />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MedicineCard;
