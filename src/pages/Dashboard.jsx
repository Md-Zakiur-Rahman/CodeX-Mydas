import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, TrendingDown, CreditCard, 
  Scan, Users, ArrowRight, Zap, 
  BarChart3, PieChart
} from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-24 md:pb-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[#111111] to-[#6B7280] bg-clip-text text-transparent">
            Hello, Alif Reza
          </h1>
          <p className="text-[#6B7280] mt-1 font-medium">Welcome back to Mydas.</p>
        </div>
        
        {/* ML Score Placeholder */}
        <div className="bg-white border border-[#E5E5E5] p-3 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 bg-[#6C8CFF]/10 rounded-xl flex items-center justify-center text-[#6C8CFF]">
            <Zap size={20} fill="currentColor" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-[#9CA3AF] tracking-wider">Mydas Score</div>
            <div className="text-sm font-bold text-[#111111]">842 <span className="text-[#10B981] ml-1 font-medium text-xs">+12</span></div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Stats & Spend Tracker */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Spend Tracker (Cash Flow) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-[28px] border border-[#E5E5E5] space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#10B981]/10 rounded-2xl flex items-center justify-center text-[#10B981]">
                  <TrendingUp size={24} />
                </div>
                <span className="text-[#10B981] font-bold text-sm">+14.2%</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#6B7280]">Monthly Income</p>
                <h3 className="text-2xl font-bold text-[#111111]">24,500 ALGO</h3>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#10B981] w-[65%]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-[28px] border border-[#E5E5E5] space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#EF4444]/10 rounded-2xl flex items-center justify-center text-[#EF4444]">
                  <TrendingDown size={24} />
                </div>
                <span className="text-[#EF4444] font-bold text-sm">-5.8%</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#6B7280]">Monthly Spending</p>
                <h3 className="text-2xl font-bold text-[#111111]">8,240 ALGO</h3>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#EF4444] w-[42%]" />
              </div>
            </div>
          </div>

          {/* Bill Creator Actions (Core Phase 1/2) */}
          <div className="bg-[#111111] p-8 rounded-[32px] text-white overflow-hidden relative group">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#6C8CFF] opacity-10 blur-[100px] -mr-32 -mt-32" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">Bill Center</h2>
                  <p className="text-gray-400 text-sm mt-1">Split expenses and pay shares instantly on-chain.</p>
                </div>
                <button className="bg-white text-[#111111] px-5 py-2.5 rounded-2xl font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2 shadow-xl shadow-black/20">
                  <Scan size={18} />
                  Scan Receipt
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 p-5 rounded-2xl transition-all flex flex-col items-start gap-4 active:scale-95 group">
                  <div className="w-10 h-10 bg-[#6C8CFF] rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
                    <Users size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">Split Bill</div>
                    <div className="text-xs text-gray-500 mt-1">Split with group chat</div>
                  </div>
                </button>

                <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 p-5 rounded-2xl transition-all flex flex-col items-start gap-4 active:scale-95 group">
                  <div className="w-10 h-10 bg-[#10B981] rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
                    <CreditCard size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">Pay Bill</div>
                    <div className="text-xs text-gray-500 mt-1">Enter address or QR</div>
                  </div>
                </button>

                <button className="flex-1 bg-[#222] p-5 rounded-2xl transition-all flex items-center justify-center gap-4 hover:bg-[#2a2a2a] relative overflow-hidden group">
                  <div className="text-center">
                    <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Join Group</div>
                    <ArrowRight className="mx-auto mt-2 text-[#6C8CFF] group-hover:translate-x-2 transition-transform" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Analytics Placeholder */}
          <div className="bg-white p-8 rounded-[32px] border border-[#E5E5E5] shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-lg">Cash Flow Analytics</h3>
              <div className="flex bg-gray-100 p-1 rounded-xl">
                <button className="px-4 py-1.5 rounded-lg bg-white shadow-sm text-xs font-bold transition-all">Week</button>
                <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-[#6B7280]">Month</button>
              </div>
            </div>
            <div className="h-48 flex items-end justify-between gap-2">
              {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                <div key={i} className="flex-1 group relative flex flex-col items-center">
                  <div 
                    className={`w-full rounded-t-xl transition-all duration-500 ${i === 3 ? 'bg-[#6C8CFF]' : 'bg-gray-100 group-hover:bg-gray-200'}`} 
                    style={{ height: `${h}%` }} 
                  />
                  <div className="mt-4 text-[10px] font-bold text-[#9CA3AF]">Day {i+1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Cards & Wallet Details */}
        <div className="lg:col-span-4 space-y-8">
          {/* Balance Card */}
          <div className="bg-gradient-to-br from-[#6C8CFF] to-[#4A6FFF] p-8 rounded-[32px] text-white shadow-2xl relative overflow-hidden h-[240px] flex flex-col justify-between group">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mb-16 group-hover:scale-125 transition-transform duration-700" />
            <div className="flex justify-between items-start relative z-10">
              <div className="text-sm font-medium opacity-80">Total Balance</div>
              <div className="font-bold tracking-widest text-lg italic">MYDAS</div>
            </div>
            <div className="relative z-10">
              <div className="text-3xl font-bold flex items-baseline gap-2 mb-1">
                43,729.61 <span className="text-sm opacity-60">ALGO</span>
              </div>
              <div className="text-[10px] tracking-[0.2em] font-medium opacity-60">
                **** **** **** 2986
              </div>
            </div>
          </div>

          {/* Recent History Placeholder */}
          <div className="bg-white p-8 rounded-[32px] border border-[#E5E5E5] shadow-sm">
            <h3 className="font-bold text-lg mb-6">Recent Payments</h3>
            <div className="space-y-6">
              {[
                { name: 'Japan Trip', amount: '-1,200', color: 'text-red-500', icon: '✈️' },
                { name: 'Dinner', amount: '-45', color: 'text-red-500', icon: '🍲' },
                { name: 'Refund', amount: '+300', color: 'text-[#10B981]', icon: '💸' },
              ].map((tx, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                      {tx.icon}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#111111]">{tx.name}</div>
                      <div className="text-[10px] text-[#9CA3AF] uppercase font-bold tracking-tight">Completed</div>
                    </div>
                  </div>
                  <div className={`font-bold text-sm ${tx.color}`}>{tx.amount}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Rewards Placeholder Card */}
          <div className="bg-[#F3F3F3] p-6 rounded-[28px] border border-[#E5E5E5] relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-xs font-bold text-[#6B7280] mb-2">Rewards Milestone</div>
              <h4 className="text-lg font-bold text-[#111111]">34 / 50 Pts</h4>
              <p className="text-[10px] text-[#6B7280] mt-1 pr-12">Earn 16 more points and get 1 ALGO automatically deposited.</p>
              <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-[#6C8CFF] w-[68%]" />
              </div>
            </div>
            <Zap className="absolute top-1/2 -right-4 -translate-y-1/2 text-[#6C8CFF] opacity-5 w-24 h-24 rotate-12" />
          </div>
        </div>
      </div>
    </div>
  );
}
