import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MobileNav from './MobileNav';
import NotificationPIP from './NotificationPIP';

export default function MainLayout() {
  const location = useLocation();
  const isChatView = location.pathname === '/chat' && location.search.includes('id=');

  return (
    <div className="flex h-screen bg-[#ECECEC] font-sans text-[#111111] overflow-hidden">
      {/* PC: Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col relative min-w-0">
        {/* PC: Header (Hidden in specific chat views if needed, here we keep it clean) */}
        {!isChatView && (
          <div className="hidden md:block">
            <Navbar />
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
          <Outlet />
        </main>

        {/* Global Notifications (PIP style) */}
        <NotificationPIP />

        {/* Mobile: Animated Bottom Dock (Hidden in Active Chat) */}
        {!isChatView && (
          <div className="md:hidden flex justify-center pb-6">
            <MobileNav />
          </div>
        )}
      </div>
    </div>
  );
}
