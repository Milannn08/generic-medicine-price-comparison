import { useState } from 'react';
import { HiCalculator, HiCurrencyRupee, HiTrendingDown } from 'react-icons/hi';

const SavingsCalculator = ({ medicine }) => {
  const [dosesPerDay, setDosesPerDay] = useState(1);
  const [period, setPeriod] = useState('monthly');

  if (!medicine) return null;

  const days = period === 'yearly' ? 365 : 30;
  const totalDoses = dosesPerDay * days;
  const brandCost = totalDoses * medicine.price_brand;
  const genericCost = totalDoses * medicine.price_generic;
  const totalSavings = brandCost - genericCost;
  const savingsPercent = ((totalSavings / brandCost) * 100).toFixed(1);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-50 overflow-hidden">
      <div className="gradient-bg p-4">
        <h3 className="text-white font-bold text-lg flex items-center gap-2">
          <HiCalculator className="text-2xl" /> Savings Calculator
        </h3>
        <p className="text-primary-100 text-sm mt-1">See how much you can save by switching to generic</p>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Doses per day</label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map(d => (
              <button key={d} onClick={() => setDosesPerDay(d)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${dosesPerDay === d ? 'gradient-bg text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {d}x
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Period</label>
          <div className="flex gap-2">
            {['monthly', 'yearly'].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${period === p ? 'gradient-bg text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Branded cost ({period})</span>
            <span className="font-bold text-red-500 flex items-center"><HiCurrencyRupee />₹{brandCost.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Generic cost ({period})</span>
            <span className="font-bold text-primary-600 flex items-center"><HiCurrencyRupee />₹{genericCost.toFixed(2)}</span>
          </div>
          <hr />
          <div className="flex justify-between items-center">
            <span className="text-base font-semibold text-gray-800 flex items-center gap-1"><HiTrendingDown className="text-primary-500" /> Total Savings</span>
            <div className="text-right">
              <span className="text-2xl font-black text-primary-600">₹{totalSavings.toFixed(2)}</span>
              <span className="block text-xs text-primary-500 font-semibold">{savingsPercent}% saved</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavingsCalculator;
