import { Link } from 'react-router-dom';
import { FaCapsules, FaHeart } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <FaCapsules className="text-white text-lg" />
              </div>
              <div>
                <span className="text-xl font-bold">MedCompare</span>
                <span className="block text-[10px] text-gray-400 -mt-1">PMBJP Price Comparison</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">Helping Indians find affordable generic medicines through PMBJP. Save up to 90% on your medicine expenses.</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[{ to: '/search', label: 'Search Medicines' }, { to: '/stores', label: 'Find Stores' }, { to: '/signup', label: 'Create Account' }].map(link => (
                <li key={link.to}><Link to={link.to} className="text-gray-400 hover:text-primary-400 text-sm transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              {['About PMBJP', 'Generic Medicine Guide', 'Healthcare Tips', 'FAQs'].map(item => (
                <li key={item}><a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm"><HiMail className="text-primary-400" /> support@medcompare.in</li>
              <li className="flex items-center gap-2 text-gray-400 text-sm"><HiPhone className="text-primary-400" /> 1800-XXX-XXXX (Toll Free)</li>
              <li className="flex items-center gap-2 text-gray-400 text-sm"><HiLocationMarker className="text-primary-400" /> New Delhi, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 MedCompare. All rights reserved.</p>
          <p className="text-gray-500 text-sm flex items-center gap-1">Made with <FaHeart className="text-red-500 text-xs" /> for affordable healthcare in India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
