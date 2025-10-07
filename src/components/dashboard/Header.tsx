import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { usePanel } from '../../contexts/PanelContext';
import { useNavigate } from 'react-router-dom'; // 👈 import navigate
import { Menu, Bell, Search, User, Briefcase } from 'lucide-react';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { user } = useAuth();
  const { activePanel, togglePanel } = usePanel();
  const navigate = useNavigate(); // 👈 navigation hook

  const handleToggle = () => {
    if (activePanel === "user") {
      togglePanel();         // update context
      navigate("/agent");    // redirect to agent dashboard
    } else {
      togglePanel();
      navigate("/dashboard"); // redirect to user dashboard
    }
  };

  return (
    <div className="sticky top-0 z-40 flex h-16 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-gray-200 lg:hidden" />

      <div className="flex flex-1 gap-x-4 lg:gap-x-6">
        {/* Search */}
        <div className="relative flex flex-1 items-center">
          <div className="relative w-full max-w-md">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              className="block w-full rounded-xl border-0 bg-gray-50 py-2 pl-10 pr-3 text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-blue-500 sm:text-sm"
              placeholder="Search properties, documents..."
              type="search"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          {/* Notifications */}
          <button
            type="button"
            className="relative -m-2.5 p-2.5 text-gray-400 hover:text-gray-500"
          >
            <Bell className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
          </button>

          {/* Panel Toggle */}
          <button
            onClick={handleToggle}
            className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 transition"
          >
            {activePanel === "user" ? (
              <>
                <User className="h-4 w-4 text-blue-600" />
                User Panel
              </>
            ) : (
              <>
                <Briefcase className="h-4 w-4 text-emerald-600" />
                Agent Panel
              </>
            )}
          </button>

          {/* Separator */}
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" />

          {/* Profile */}
          <div className="relative flex items-center gap-x-3">
            <img
              className="h-8 w-8 rounded-full bg-gray-50"
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=3b82f6&color=fff`}
              alt={user?.name}
            />
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.membershipType} Member</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
