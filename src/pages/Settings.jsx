import { 
  User, Mail, ShieldCheck, Wallet, 
  ChevronRight, LogOut, Bell, Moon
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Settings() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-24 md:pb-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-[#111111]">Settings</h1>
        <button className="text-red-500 font-bold text-sm flex items-center gap-2 hover:bg-red-50 p-3 rounded-2xl transition-colors">
          <LogOut size={18} />
          Sign Out
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white p-8 rounded-[32px] border border-[#E5E5E5] flex flex-col md:flex-row items-center gap-8 shadow-sm">
        <div className="relative group">
          <div className="w-32 h-32 bg-[#6C8CFF] rounded-[48px] flex items-center justify-center text-white text-5xl font-bold shadow-2xl shadow-blue-500/20 group-hover:scale-105 transition-transform">
            A
          </div>
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white border border-[#E5E5E5] rounded-2xl flex items-center justify-center text-[#10B981] shadow-lg">
            <ShieldCheck size={20} fill="currentColor" fillOpacity={0.2} />
          </div>
        </div>
        
        <div className="text-center md:text-left space-y-2">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <h2 className="text-2xl font-bold text-[#111111]">Alif Reza</h2>
            <span className="bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-widest">Platinum</span>
          </div>
          <p className="text-[#6B7280] font-medium">alifreza@mydas.app</p>
          <div className="flex items-center gap-2 mt-4 bg-gray-50 px-4 py-2 rounded-xl text-xs font-bold text-[#111111] group cursor-pointer hover:bg-gray-100 transition-colors">
            <Wallet size={14} className="text-[#6C8CFF]" />
            algo_x9v...2p9k
            <ChevronRight size={12} className="ml-2 text-[#9CA3AF]" />
          </div>
        </div>
      </div>

      {/* Settings Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#9CA3AF] uppercase tracking-widest ml-4">Account Details</h3>
          <div className="bg-white rounded-[32px] border border-[#E5E5E5] overflow-hidden shadow-sm">
            {[
              { icon: User, label: 'Profile Information' },
              { icon: Mail, label: 'Email Preferences' },
              { icon: ShieldCheck, label: 'Security & Privacy' },
            ].map((item, i) => (
              <button key={i} className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors border-b last:border-0 border-[#F3F3F3]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#6B7280]">
                    <item.icon size={18} />
                  </div>
                  <span className="font-bold text-[#111111] text-sm">{item.label}</span>
                </div>
                <ChevronRight size={16} className="text-[#9CA3AF]" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-[#9CA3AF] uppercase tracking-widest ml-4">Preferences</h3>
          <div className="bg-white rounded-[32px] border border-[#E5E5E5] overflow-hidden shadow-sm">
             <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-[#F3F3F3]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#6B7280]">
                    <Bell size={18} />
                  </div>
                  <span className="font-bold text-[#111111] text-sm">Notifications</span>
                </div>
                <div className="w-12 h-6 bg-[#6C8CFF] rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
              </div>
              
              <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#6B7280]">
                    <Moon size={18} />
                  </div>
                  <span className="font-bold text-[#111111] text-sm">Dark Mode</span>
                </div>
                <div className="w-12 h-6 bg-gray-200 rounded-full relative">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
