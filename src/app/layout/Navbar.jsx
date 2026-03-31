import { Bell, Search, Settings as SettingsIcon } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <header className="h-20 bg-transparent flex items-center justify-between px-8 z-10">
      {/* Dynamic Title / Section Name */}
      <h2 className="text-2xl font-bold text-[#111111]">Dashboard</h2>

      {/* Action Icons */}
      <div className="flex items-center gap-6">
        {/* Search Bar (Subtle) */}
        <div className="hidden lg:flex items-center bg-white border border-[#E5E5E5] rounded-[16px] px-4 py-2 w-72 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-300">
          <Search size={18} className="text-[#6B7280] mr-2" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-[#9CA3AF]"
          />
        </div>

        {/* Action Toggle (Notifications) */}
        <button 
          className="relative p-2.5 rounded-full bg-white border border-[#E5E5E5] text-[#111111] hover:bg-gray-50 transition-all duration-300"
          onClick={() => {
            // This will toggle the global NotificationPIP if implemented with state
            // For now, we'll emit a custom event or just use the local state in a real app
            const event = new CustomEvent('toggle-notifications');
            window.dispatchEvent(event);
          }}
        >
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Identity / PFP Removed as requested, clicking logo (Sidebar) is the entry to Settings */}
      </div>
    </header>
  );
}
