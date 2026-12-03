import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export const PriceBarChart = ({ brandPrice, genericPrice, medicineName }) => {
  const data = {
    labels: ['Branded Price', 'Generic Price (PMBJP)'],
    datasets: [{
      data: [brandPrice, genericPrice],
      backgroundColor: ['rgba(239, 68, 68, 0.8)', 'rgba(16, 185, 129, 0.8)'],
      borderColor: ['rgb(239, 68, 68)', 'rgb(16, 185, 129)'],
      borderWidth: 2,
      borderRadius: 12,
      borderSkipped: false,
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: `Price Comparison - ${medicineName}`, font: { size: 14, family: 'Inter', weight: '600' }, color: '#1e293b' },
      tooltip: { backgroundColor: '#1e293b', titleFont: { family: 'Inter' }, bodyFont: { family: 'Inter' }, cornerRadius: 8, padding: 12, callbacks: { label: (ctx) => `₹${ctx.raw}` } }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { callback: (v) => `₹${v}`, font: { family: 'Inter' } } },
      x: { grid: { display: false }, ticks: { font: { family: 'Inter', weight: '500' } } }
    }
  };

  return <Bar data={data} options={options} />;
};

export const SavingsDoughnut = ({ brandPrice, genericPrice }) => {
  const savings = brandPrice - genericPrice;
  const data = {
    labels: ['You Pay (Generic)', 'You Save'],
    datasets: [{
      data: [genericPrice, savings],
      backgroundColor: ['rgba(16, 185, 129, 0.9)', 'rgba(20, 184, 166, 0.3)'],
      borderColor: ['rgb(16, 185, 129)', 'rgb(20, 184, 166)'],
      borderWidth: 2,
      cutout: '65%',
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { padding: 20, font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'circle' } },
      tooltip: { backgroundColor: '#1e293b', cornerRadius: 8, padding: 12, callbacks: { label: (ctx) => `₹${ctx.raw.toFixed(2)}` } }
    }
  };

  return <Doughnut data={data} options={options} />;
};

export default PriceBarChart;
