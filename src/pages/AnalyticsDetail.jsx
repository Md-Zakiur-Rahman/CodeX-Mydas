import { 
  TrendingUp, TrendingDown, Calendar, 
  ArrowUpRight, ArrowDownLeft, Filter, 
  Download, PieChart as PieChartIcon, 
  BarChart3, Activity
} from 'lucide-react';
import { motion } from 'framer-motion';

const spendingData = [
  { category: 'Travel', amount: 12000, color: 'bg-blue-500', perc: 48 },
  { category: 'Food', amount: 5500, color: 'bg-orange-500', perc: 22 },
  { category: 'Lifestyle', amount: 4200, color: 'bg-purple-500', perc: 18 },
  { category: 'Utilities', amount: 2800, color: 'bg-green-500', perc: 12 },
];

export default function AnalyticsDetail() {
  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#111111]">Spending Analytics</h1>
          <p className="text-[#6B7280] font-medium mt-1">Deep dive into your financial flows on Mydas.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-[#E5E5E5] shadow-sm">
          {['1W', '1M', '3M', '1Y'].map((t) => (
            <button 
              key={t} 
              className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${t === '1M' ? 'bg-[#111111] text-white shadow-lg shadow-black/20' : 'text-[#6B7280] hover:bg-gray-50'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Stats Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#111111] p-10 rounded-[48px] text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#6C8CFF] opacity-10 blur-[120px] -mr-48 -mt-48" />
          <div className="relative z-10 flex flex-col md:flex-row justify-between gap-8 h-full">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#6C8CFF]">
                <Activity size={18} />
                <span className="text-[10px] uppercase font-bold tracking-widest">Live Flow</span>
              </div>
              <h2 className="text-5xl font-bold tracking-tight">32,740 <span className="text-xl opacity-40 font-medium">ALGO</span></h2>
              <p className="text-gray-400 font-medium text-sm">Total volume processed this month.</p>
            </div>
            
            <div className="flex flex-col justify-end gap-6 h-full min-w-[200px]">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 group cursor-pointer hover:bg-white/10 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#10B981]/20 rounded-lg flex items-center justify-center text-[#10B981]">
                    <ArrowUpRight size={16} />
                  </div>
                  <span className="text-xs font-bold">Incoming</span>
                </div>
                <span className="text-sm font-bold text-[#10B981]">+24K</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 group cursor-pointer hover:bg-white/10 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#EF4444]/20 rounded-lg flex items-center justify-center text-[#EF4444]">
                    <ArrowDownLeft size={16} />
                  </div>
                  <span className="text-xs font-bold">Outgoing</span>
                </div>
                <span className="text-sm font-bold text-[#EF4444]">-8.7K</span>
              </div>
            </div>
          </div>
        </div>

        {/* Small Pie Placeholder Card */}
        <div className="bg-white p-8 rounded-[40px] border border-[#E5E5E5] flex flex-col justify-between shadow-sm group">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-[#111111]">Categories</h4>
            <Filter size={16} className="text-[#9CA3AF] hover:text-[#111111] cursor-pointer transition-colors" />
          </div>
          <div className="relative h-40 flex items-center justify-center">
            {/* Simple CSS-based Circular Visualization Placeholder */}
            <div className="w-32 h-32 rounded-full border-[10px] border-[#6C8CFF] border-t-transparent border-r-transparent animate-[spin_3s_linear_infinite]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold">4</span>
              <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">Main Categories</span>
            </div>
          </div>
          <div className="space-y-3">
            {spendingData.slice(0, 2).map((d) => (
              <div key={d.category} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${d.color}`} />
                  <span className="text-xs font-bold text-[#6B7280]">{d.category}</span>
                </div>
                <span className="text-xs font-bold text-[#111111]">{d.perc}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Detail Spending List */}
        <div className="lg:col-span-8 bg-white p-8 rounded-[40px] border border-[#E5E5E5] space-y-8 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#6C8CFF]/10 rounded-2xl flex items-center justify-center text-[#6C8CFF]">
                <BarChart3 size={20} />
              </div>
              <h3 className="font-bold text-lg">Category Distribution</h3>
            </div>
            <button className="flex items-center gap-2 text-[#9CA3AF] font-bold text-xs hover:text-[#6C8CFF] transition-colors group">
              Export CSV
              <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="space-y-6">
            {spendingData.map((d) => (
              <div key={d.category} className="space-y-3 group cursor-pointer">
                <div className="flex justify-between items-baseline">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#111111]">{d.category}</span>
                    <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">{d.amount} ALGO</span>
                  </div>
                  <span className="text-xs font-bold text-[#6B7280]">{d.perc}%</span>
                </div>
                <div className="h-2.5 bg-gray-50 rounded-full overflow-hidden shadow-inner translate-y-0 group-hover:translate-y-[-2px] transition-transform">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${d.perc}%` }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className={`h-full ${d.color} rounded-full shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action / CTA Card */}
        <div className="lg:col-span-4 bg-[#6C8CFF] p-8 rounded-[40px] text-white flex flex-col justify-between shadow-xl relative overflow-hidden group min-h-[320px]">
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full -mr-24 -mb-24 group-hover:scale-125 transition-transform duration-700" />
          <div className="space-y-6 relative z-10">
            <div className="w-14 h-14 bg-white/20 rounded-[22px] flex items-center justify-center backdrop-blur-md group-hover:rotate-6 transition-transform">
              <Zap size={28} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Optimization Available</h3>
              <p className="text-white/70 text-sm mt-3 leading-relaxed">Our ML model identified that splitting your "Travel" expenses earlier could save you 15% in gas fees!</p>
            </div>
          </div>
          <button className="w-full py-4 bg-white text-[#6C8CFF] rounded-[24px] font-bold text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all mt-8 relative z-10">
            Apply Recommendations
          </button>
        </div>
      </div>
    </div>
  );
}
