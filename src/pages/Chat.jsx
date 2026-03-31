import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Smile, Paperclip, Mic, 
  Send, Camera, Wallet, ChevronLeft, 
  MoreVertical, GripVertical, Users, ArrowRight
} from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const EMOJIS = ['🚀', '💎', '💸', '🔥', '🙌', '🤝', '💯', '✅', '✨', '🌍', '⚡', '💡', '💰', '📉', '📈', '🤝', '🔔', '🛡️', '🔑', '🎯', '❤️', '👍', '🙏', '🎉', '👏', '😂', '🔥', '🤔', '👀', '😎'];

const recentPayments = [
  { id: 1, name: 'Lukmon', avatar: 'L', color: 'bg-orange-500' },
  { id: 2, name: 'Hope', avatar: 'H', color: 'bg-blue-500' },
  { id: 3, name: 'Olabode', avatar: 'O', color: 'bg-purple-500' },
  { id: 4, name: 'Dara', avatar: 'D', color: 'bg-green-500' },
];

export default function Chat() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeChatId = searchParams.get('id');
  
  const [message, setMessage] = useState('');
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isEmojiOpen, setIsEmojiOpen] = useState(false);

  const toggleGrid = () => {
    if (isEmojiOpen) setIsEmojiOpen(false);
    setIsGridOpen(!isGridOpen);
  };

  const toggleEmoji = () => {
    if (isGridOpen) setIsGridOpen(false);
    setIsEmojiOpen(!isEmojiOpen);
  };

  const handleSelectEmoji = (emoji) => {
    setMessage(prev => prev + emoji);
  };

  // Back button handler
  const handleBack = () => {
    navigate('/chat');
  };

  if (!activeChatId) {
    return (
      <div className="max-w-4xl mx-auto h-full flex flex-col pt-4">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#111111]">Mydas Chats</h1>
          <div className="flex gap-4">
            <button className="p-2 border border-[#E5E5E5] rounded-full bg-white">
              <Search size={22} className="text-[#111111]" />
            </button>
          </div>
        </div>

        {/* Global Recent Payments Bar (White Header, Black Pill for groups) */}
        <div className="bg-white p-6 rounded-[32px] border border-[#E5E5E5] flex items-center gap-6 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="text-[10px] uppercase font-bold text-[#9CA3AF] tracking-tighter whitespace-nowrap rotate-180 [writing-mode:vertical-lr]">Recent Groups</div>
          <div className="flex-1 flex gap-4 overflow-x-auto no-scrollbar py-1">
            <div className="bg-[#111111] rounded-full p-2 flex gap-3 px-4 shadow-xl">
              {recentPayments.map((p) => (
                <div key={p.id} className="relative group cursor-pointer">
                  <div className={`w-10 h-10 ${p.color} rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-[#111111] group-hover:scale-105 transition-transform`}>
                    {p.avatar}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Extended Avatars */}
            <div className="flex gap-4">
               {[...Array(5)].map((_, i) => (
                 <div key={i} className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-[#9CA3AF] border-2 border-white">
                   <Users size={16} />
                 </div>
               ))}
            </div>
          </div>
          
          {/* PC Header Search Integration */}
          <div className="hidden md:flex items-center bg-gray-50 rounded-full px-4 py-2 w-48 transition-all focus-within:w-64">
            <Search size={14} className="text-[#9CA3AF] mr-2" />
            <input type="text" placeholder="Search chats" className="bg-transparent border-none outline-none text-xs w-full" />
          </div>
        </div>

        {/* Chat List */}
        <div className="mt-8 space-y-4 overflow-y-auto">
          {[1, 2, 3, 4, 5].map((id) => (
            <div 
              key={id} 
              className="bg-white p-5 rounded-[28px] border border-[#E5E5E5] flex items-center gap-5 hover:border-[#6C8CFF] cursor-pointer transition-all group"
              onClick={() => navigate(`/chat?id=${id}`)}
            >
              <div className="w-14 h-14 bg-gray-100 rounded-[22px] flex items-center justify-center text-2xl font-bold group-hover:scale-105 transition-transform">
                {id === 1 ? 'L' : 'H'}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-[#111111]">{id === 1 ? 'Lukmon' : 'Hope (Group)'}</h3>
                  <span className="text-[10px] text-[#9CA3AF] font-bold">12:30 PM</span>
                </div>
                <p className="text-sm text-[#6B7280] line-clamp-1">Did you send the receipt for Japan summer trip?</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Active Chat UI (Immersive, Mobile Nav Hides)
  return (
    <div className="h-screen fixed inset-0 bg-[#ECECEC] z-[150] flex flex-col md:relative md:inset-auto md:h-full md:bg-transparent">
      
      {/* Header (Black in Mobile, Clean Header in PC) */}
      <div className="bg-[#111111] md:bg-white p-6 md:px-0 flex items-center justify-between md:mb-6 md:rounded-3xl md:border md:border-[#E5E5E5]">
        <div className="flex items-center gap-4">
          <button onClick={handleBack} className="p-2 text-white md:text-[#111111] hover:bg-white/10 md:hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#6C8CFF] rounded-full flex items-center justify-center text-white font-bold">L</div>
            <div>
              <div className="font-bold text-white md:text-[#111111]">Lukmon</div>
              <div className="text-[10px] md:text-[#9CA3AF] text-green-400 font-bold uppercase tracking-widest">Active Now</div>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          {/* Removed Delete Button as requested */}
          <button className="text-white md:text-[#111111]"><MoreVertical size={20} /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
        <div className="flex justify-end">
          <div className="bg-[#111111] text-white p-4 rounded-3xl rounded-tr-none max-w-[80%] shadow-lg">
            Hey, here is the QR for the Japan Summer Trip expenses!
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-white text-[#111111] p-4 rounded-3xl rounded-tl-none max-w-[80%] shadow-md border border-gray-100">
            Thanks Alif! Splitting it with the group now.
          </div>
        </div>
      </div>

      {/* Action Grid (Black Shelf) */}
      <div className="relative pb-safe">
        {/* Toggleable Action Grid Component */}
        <AnimatePresence>
          {isGridOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200, duration: 1 }}
              className="bg-[#111111] mx-4 rounded-[40px] px-8 py-8 mb-4 grid grid-cols-4 gap-6 origin-bottom shadow-2xl"
            >
              {[
                { icon: Camera, color: 'bg-blue-500/20 text-blue-400', label: 'Camera' },
                { icon: Wallet, color: 'bg-green-500/20 text-green-400', label: 'Pay' },
                { icon: Paperclip, color: 'bg-purple-500/20 text-purple-400', label: 'Files' },
                { icon: Mic, color: 'bg-red-500/20 text-red-400', label: 'Voice' },
              ].map((item, i) => (
                <motion.button
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                  className="flex flex-col items-center gap-3 active:scale-95 group"
                >
                  <div className={`w-14 h-14 ${item.color} rounded-[22px] flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg`}>
                    <item.icon size={24} />
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{item.label}</span>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Emoji Library (Swipeable) */}
        <AnimatePresence>
          {isEmojiOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              className="bg-[#111111] mx-4 rounded-[40px] px-8 py-8 mb-4 origin-bottom shadow-2xl flex flex-col items-center"
            >
              <div className="w-full overflow-x-auto no-scrollbar scroll-smooth snap-x">
                <div className="flex gap-4 w-fit px-2 pb-4">
                   {EMOJIS.map((emoji, index) => (
                     <motion.button
                       key={index}
                       whileTap={{ scale: 0.8 }}
                       onClick={() => handleSelectEmoji(emoji)}
                       className="text-4xl p-2 snap-center hover:scale-110 transition-transform"
                     >
                       {emoji}
                     </motion.button>
                   ))}
                </div>
              </div>
              <div className="w-8 h-1 bg-white/20 rounded-full mt-2" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input Bar */}
        <div className="px-6 py-6 bg-white md:bg-white/50 md:backdrop-blur-xl md:rounded-[40px] md:mb-6 md:mx-6 flex items-center gap-3 shadow-xl">
          <motion.button 
            whileTap={{ scale: 0.8 }}
            onClick={toggleGrid}
            className={`p-3 rounded-full transition-colors ${isGridOpen ? 'bg-[#111111] text-white' : 'text-[#6B7280] hover:bg-gray-100'}`}
          >
            <GripVertical size={24} className={isGridOpen ? 'rotate-90 transition-transform' : ''} />
          </motion.button>
          
          <motion.button 
            whileTap={{ scale: 0.8 }}
            onClick={toggleEmoji}
            className={`p-3 rounded-full transition-colors ${isEmojiOpen ? 'bg-[#111111] text-white' : 'text-[#6B7280] hover:bg-gray-100'}`}
          >
            <Smile size={24} />
          </motion.button>

          <div className="flex-1 bg-gray-100 rounded-full px-6 py-3 flex items-center shadow-inner group">
            <input 
              type="text" 
              placeholder="Type message..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full font-medium"
            />
            {/* Send Button INSIDE typing pill on right */}
            <motion.button 
              whileTap={{ scale: 0.85 }}
              className={`${message.trim() ? 'bg-[#6C8CFF]' : 'bg-gray-300'} p-1.5 rounded-full text-white ml-2 transition-all shadow-md active:shadow-inner`}
            >
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
