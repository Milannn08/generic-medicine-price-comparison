import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { PriceBarChart, SavingsDoughnut } from '../components/PriceChart';
import SavingsCalculator from '../components/SavingsCalculator';
import { HiArrowLeft, HiTrendingDown, HiCheckCircle, HiCurrencyRupee } from 'react-icons/hi';

const PriceComparison = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/medicines/compare/${id}`)
      .then(res => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
    </div>
  );

  if (!data) return <div className="text-center py-20"><h2 className="text-2xl font-bold text-gray-600">Not found</h2></div>;

  const { medicine, savings, savingsPercentage, alternatives } = data;

  return (
    <div className="bg-gray-50 min-h-screen page-enter">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to={`/medicine/${id}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600">
            <HiArrowLeft /> Back to Medicine
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-black text-gray-800 mb-2">Price Comparison</h1>
        <p className="text-gray-500 mb-8">{medicine.medicine_name} — Branded vs Generic</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Side by side comparison */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-50">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Side-by-Side Comparison</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Branded */}
                <div className="rounded-2xl border-2 border-red-100 p-6 bg-red-50/50">
                  <div className="text-center">
                    <span className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold mb-4">BRANDED</span>
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{medicine.brand_name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{medicine.salt_composition}</p>
                    <p className="text-4xl font-black text-red-500 mb-2">₹{medicine.price_brand}</p>
                    <p className="text-xs text-gray-400">per unit</p>
                  </div>
                </div>

                {/* Generic */}
                <div className="rounded-2xl border-2 border-primary-200 p-6 bg-primary-50/50 relative overflow-hidden">
                  <div className="absolute top-3 right-3">
                    <HiCheckCircle className="text-primary-500 text-2xl" />
                  </div>
                  <div className="text-center">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold mb-4">GENERIC (PMBJP)</span>
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{medicine.generic_name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{medicine.salt_composition}</p>
                    <p className="text-4xl font-black text-primary-600 mb-2">₹{medicine.price_generic}</p>
                    <p className="text-xs text-gray-400">per unit</p>
                  </div>
                </div>
              </div>

              {/* Savings Banner */}
              <div className="mt-6 gradient-bg rounded-2xl p-6 text-white text-center shadow-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <HiTrendingDown className="text-2xl" />
                  <span className="text-lg font-semibold">You Save</span>
                </div>
                <p className="text-4xl font-black">₹{parseFloat(savings).toFixed(2)}</p>
                <p className="text-primary-100 mt-1 text-lg">{savingsPercentage}% savings per unit</p>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-50">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Visual Comparison</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <PriceBarChart brandPrice={medicine.price_brand} genericPrice={medicine.price_generic} medicineName={medicine.medicine_name} />
                <SavingsDoughnut brandPrice={medicine.price_brand} genericPrice={medicine.price_generic} />
              </div>
            </div>

            {/* Alternatives Table */}
            {alternatives.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-50">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Other Brands with Same Composition</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Medicine</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Brand</th>
                        <th className="text-right py-3 px-4 font-semibold text-gray-600">Brand Price</th>
                        <th className="text-right py-3 px-4 font-semibold text-gray-600">Generic Price</th>
                        <th className="text-right py-3 px-4 font-semibold text-gray-600">Savings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alternatives.map(alt => {
                        const s = alt.price_brand - alt.price_generic;
                        const sp = ((s / alt.price_brand) * 100).toFixed(0);
                        return (
                          <tr key={alt._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                            <td className="py-3 px-4 font-medium">{alt.medicine_name}</td>
                            <td className="py-3 px-4 text-gray-500">{alt.brand_name}</td>
                            <td className="py-3 px-4 text-right text-red-500 font-semibold">₹{alt.price_brand}</td>
                            <td className="py-3 px-4 text-right text-primary-600 font-semibold">₹{alt.price_generic}</td>
                            <td className="py-3 px-4 text-right"><span className="savings-badge text-[10px]">{sp}%</span></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <SavingsCalculator medicine={medicine} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceComparison;
