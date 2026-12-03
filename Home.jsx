import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import MedicineCard from '../components/MedicineCard';
import { HiShieldCheck, HiCurrencyRupee, HiLocationMarker, HiSearch, HiArrowRight, HiTrendingDown, HiUserGroup } from 'react-icons/hi';
import { FaCapsules, FaHospital, FaHandHoldingMedical } from 'react-icons/fa';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [stats, setStats] = useState({ medicines: 0, stores: 0, savings: 0 });

  useEffect(() => {
    axios.get('/api/medicines/search?limit=6').then(res => setFeatured(res.data.medicines)).catch(() => {});
    axios.get('/api/stores').then(res => setStats(prev => ({ ...prev, stores: res.data.length }))).catch(() => {});
  }, []);

  useEffect(() => {
    if (featured.length) {
      const avgSavings = featured.reduce((a, m) => a + ((m.price_brand - m.price_generic) / m.price_brand * 100), 0) / featured.length;
      setStats(prev => ({ ...prev, medicines: featured.length > 5 ? '1800+' : '50+', savings: avgSavings.toFixed(0) }));
    }
  }, [featured]);

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDE0djJoLTJ2LTJoMnptMCAyMHYyaC0ydi0yaDJ6bS0yMCAwdjJIMTR2LTJoMnptMC0yMHYySDE0di0yaDJ6TTM0IDM0djJoLTJ2LTJoMnptMjAgMHYyaC0ydi0yaDJ6TTU0IDE0djJoLTJ2LTJoMnptLTIwIDB2MmgtMnYtMmgyeiIgLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-white/20">
              <FaCapsules /> Pradhan Mantri Bhartiya Janaushadhi Pariyojana
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Save Up to <span className="text-primary-300">90%</span> on Your Medicines
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Compare branded vs generic medicine prices and find affordable alternatives through India's PMBJP initiative.
            </p>
            <SearchBar large />
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              <StatPill icon={<FaCapsules />} value={stats.medicines || '1800+'} label="Medicines" />
              <StatPill icon={<FaHospital />} value={`${stats.stores || '10000'}+`} label="Jan Aushadhi Stores" />
              <StatPill icon={<HiTrendingDown />} value={`${stats.savings || '70'}%`} label="Avg. Savings" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#f8fafc] to-transparent"></div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-3">How It Works</h2>
            <p className="text-gray-500 text-lg">Find affordable medicines in 3 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard step="1" icon={<HiSearch className="text-3xl" />} title="Search Medicine" desc="Enter your branded medicine name, salt composition, or generic name" color="from-blue-500 to-indigo-500" />
            <StepCard step="2" icon={<HiCurrencyRupee className="text-3xl" />} title="Compare Prices" desc="See side-by-side price comparison of branded vs generic medicines" color="from-primary-500 to-secondary-500" />
            <StepCard step="3" icon={<HiLocationMarker className="text-3xl" />} title="Find Nearest Store" desc="Locate your nearest Jan Aushadhi Kendra to buy affordable medicines" color="from-purple-500 to-pink-500" />
          </div>
        </div>
      </section>

      {/* Featured Medicines */}
      {featured.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-2">Popular Medicines</h2>
                <p className="text-gray-500">Commonly searched medicines with maximum savings</p>
              </div>
              <Link to="/search" className="hidden md:flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                View All <HiArrowRight />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(med => <MedicineCard key={med._id} medicine={med} />)}
            </div>
            <div className="mt-8 text-center md:hidden">
              <Link to="/search" className="btn-primary inline-flex items-center gap-2">View All Medicines <HiArrowRight /></Link>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-3">Why Choose MedCompare?</h2>
            <p className="text-gray-500 text-lg">Trusted by thousands of Indians for affordable healthcare</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard icon={<HiShieldCheck className="text-3xl text-primary-600" />} title="Quality Assured" desc="All PMBJP medicines are WHO-GMP certified and NABL tested" />
            <FeatureCard icon={<HiCurrencyRupee className="text-3xl text-primary-600" />} title="Save Up to 90%" desc="Generic medicines at fraction of branded medicine costs" />
            <FeatureCard icon={<FaHandHoldingMedical className="text-3xl text-primary-600" />} title="Expert Information" desc="Detailed medicine info including uses, dosage, and side effects" />
            <FeatureCard icon={<HiUserGroup className="text-3xl text-primary-600" />} title="10,000+ Stores" desc="Find Jan Aushadhi Kendras across 743+ districts in India" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-hero">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Start Saving on Medicines Today</h2>
          <p className="text-primary-100 text-lg mb-8">Join thousands of users who save money with generic medicines</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/search" className="px-8 py-4 bg-white text-primary-700 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-xl text-lg">Search Medicines</Link>
            <Link to="/signup" className="px-8 py-4 bg-primary-400/20 text-white border-2 border-white/30 rounded-xl font-bold hover:bg-white/20 transition-all text-lg">Create Free Account</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const StatPill = ({ icon, value, label }) => (
  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-2xl border border-white/20">
    <div className="text-primary-300 text-xl">{icon}</div>
    <div><p className="font-black text-xl">{value}</p><p className="text-primary-200 text-xs">{label}</p></div>
  </div>
);

const StepCard = ({ step, icon, title, desc, color }) => (
  <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 card-hover text-center border border-gray-50">
    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white mb-5 shadow-lg`}>{icon}</div>
    <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-sm font-bold text-gray-500 mb-3">{step}</div>
    <h3 className="font-bold text-xl text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-gray-50 rounded-2xl p-6 hover:bg-primary-50 transition-all duration-300 border border-gray-100 hover:border-primary-200">
    <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm">{icon}</div>
    <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default Home;
