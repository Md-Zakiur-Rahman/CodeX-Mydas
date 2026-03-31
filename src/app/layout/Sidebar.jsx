import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Clock, MessageSquare, PieChart, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Home },
  { path: '/history', label: 'History', icon: Clock },
  { path: '/chat', label: 'Chat', icon: MessageSquare },
  { path: '/analytics', label: 'Analytics', icon: PieChart },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-20 h-full flex flex-col items-center bg-[#FFFFFF] border-r border-[#E5E5E5] py-8">
      {/* Branding Logo (PC Entry to Settings) */}
      <motion.div
        className="w-12 h-12 bg-[#111111] rounded-[16px] flex items-center justify-center text-white font-bold text-xl cursor-pointer mb-12 shadow-md hover:shadow-lg"
        whileTap={{ scale: 0.9, rotate: -5 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate('/settings')}
      >
        M
      </motion.div>

      {/* Primary Navigation */}
      <nav className="flex-1 flex flex-col gap-8">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `group relative p-3 rounded-2xl transition-all duration-300 ${
                isActive 
                  ? 'bg-[#6C8CFF] text-white shadow-lg shadow-blue-500/20' 
                  : 'text-[#6B7280] hover:bg-gray-100'
              }`
            }
          >
            <item.icon size={22} />
          </NavLink>
        ))}
      </nav>

      {/* Support / Help */}
      <div className="mt-auto">
        <button className="p-3 rounded-2xl text-[#6B7280] hover:bg-gray-100 transition-colors duration-300">
          <HelpCircle size={22} />
        </button>
      </div>
    </div>
  );
}
