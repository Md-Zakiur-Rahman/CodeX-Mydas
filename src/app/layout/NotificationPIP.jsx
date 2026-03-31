import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCheck } from 'lucide-react';

const mockNotifications = [
  { id: 1, title: 'Payment Received', description: 'Lukmon sent 300 ALGO for Japan Trip.', time: '2m ago' },
  { id: 2, title: 'New Split Bill', description: 'Travel bill shared with 5 people.', time: '1h ago' },
  { id: 3, title: 'Reward Earned!', description: 'You earned 50 pts for on-time payment.', time: '5h ago' },
];

export default function NotificationPIP() {
  const [isOpen, setIsOpen] = useState(false);

  // Listen for the custom event to toggle (from Navbar)
  useEffect(() => {
    const handleToggle = () => setIsOpen((p) => !p);
    window.addEventListener('toggle-notifications', handleToggle);
    return () => window.removeEventListener('toggle-notifications', handleToggle);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed top-24 right-8 w-80 max-h-[480px] bg-white/70 backdrop-blur-xl border border-white/20 rounded-[28px] shadow-2xl z-[100] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Bell className="text-[#111111]" size={18} />
              <span className="font-bold text-[#111111]">Notifications</span>
            </div>
            <button className="text-xs font-semibold text-[#6C8CFF] hover:underline flex items-center gap-1 group">
              <CheckCheck size={14} className="group-hover:scale-110 transition-transform" />
              Read All
            </button>
          </div>

          {/* List (Scrollable) */}
          <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
            {mockNotifications.map((n) => (
              <div 
                key={n.id} 
                className="p-4 rounded-[20px] hover:bg-white/40 transition-colors cursor-pointer group mb-2"
              >
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-sm text-[#111111]">{n.title}</h4>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#9CA3AF]">{n.time}</span>
                </div>
                <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">
                  {n.description}
                </p>
              </div>
            ))}
          </div>

          {/* Footer (Empty Space as requested, no "View All") */}
          <div className="p-4 flex justify-center border-t border-white/10">
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 bg-gray-100 rounded-full text-[#6B7280] hover:text-[#111111] transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
