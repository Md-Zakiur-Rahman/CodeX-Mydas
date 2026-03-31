import { 
  Trophy, Gift, Zap, 
  ArrowUpRight, Star, 
  CheckCircle2, Lock
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Rewards() {
  const points = 34;
  const target = 50;

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24 md:pb-8">
      {/* Milestone Header */}
      <div className="relative bg-[#111111] p-10 rounded-[48px] text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#6C8CFF] opacity-20 blur-[120px] -mr-40 -mt-40 transition-all group-hover:opacity-30" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-[32px] flex items-center justify-center text-[#6C8CFF] shadow-inner">
            <Trophy size={48} strokeWidth={1} />
          </div>
          <div className="text-center md:text-left space-y-2 flex-1">
            <h1 className="text-3xl font-bold">Rewards Hub</h1>
            <p className="text-gray-400 font-medium max-w-sm">Complete on-chain settlements to earn XP and unlock Algorand bonuses.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#6C8CFF]">{points} <span className="text-sm text-gray-500">/ {target} Pts</span></div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mt-2">Next: 1 ALGO Drop</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-12 relative h-4 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/5 shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(points / target) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-[#6C8CFF] to-[#4A6FFF] shadow-[0_0_20px_#6C8CFF80]"
          />
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { id: 1, title: 'Speed Demon', xp: '+10 XP', status: 'Unlocked', desc: 'Pay 3 bills within 5 minutes of split.', icon: Zap, color: 'text-yellow-500' },
          { id: 2, title: 'Group Legend', xp: '+25 XP', status: 'In Progress', desc: 'Maintain a 100% split accuracy.', icon: Star, color: 'text-[#6C8CFF]' },
          { id: 3, title: 'Saver Mode', xp: '+5 XP', status: 'Locked', desc: 'Save over 1,000 ALGO monthly.', icon: Gift, color: 'text-purple-500' },
        ].map((item) => (
          <div 
            key={item.id} 
            className={`p-6 rounded-[32px] border border-[#E5E5E5] bg-white group hover:shadow-xl transition-all h-[240px] flex flex-col justify-between overflow-hidden relative ${item.status === 'Locked' ? 'grayscale opacity-60' : ''}`}
          >
            <div className="flex justify-between items-start relative z-10">
              <div className={`w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon size={24} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-widest ${item.status === 'Unlocked' ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-gray-100 text-[#9CA3AF]'}`}>{item.status}</span>
            </div>
            
            <div className="relative z-10">
              <h4 className="font-bold text-[#111111]">{item.title}</h4>
              <p className="text-xs text-[#6B7280] mt-1 pr-6 leading-relaxed">{item.desc}</p>
            </div>

            <div className="text-lg font-bold text-[#111111] relative z-10">{item.xp}</div>
            
            {item.status === 'Locked' && (
              <Lock className="absolute bottom-6 right-6 text-gray-200" size={32} />
            )}
          </div>
        ))}
      </div>

      {/* Leaderboard / Activity Header */}
      <div className="space-y-6">
        <h3 className="text-[#111111] font-bold text-xl ml-4">Monthly Badges</h3>
        <div className="bg-white rounded-[40px] border border-[#E5E5E5] p-8 flex flex-wrap gap-8 justify-around shadow-sm">
          {[1, 2, 3, 4, 5].map((b) => (
            <div key={b} className="flex flex-col items-center gap-4 group cursor-pointer">
              <div className={`w-16 h-16 ${b <= 2 ? 'bg-[#FFD700]/10 text-[#FFD700]' : 'bg-gray-100 text-gray-300'} rounded-full flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform`}>
                <Trophy size={32} strokeWidth={1} />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${b <= 2 ? 'text-[#111111]' : 'text-gray-300'}`}>Q{b} Badge</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
