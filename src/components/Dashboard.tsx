import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./dashboard/Sidebar";
import Header from "./dashboard/Header";
import Overview from "./dashboard/Overview";
import Profile from "./dashboard/Profile";
import Properties from "./dashboard/Properties";
import Wishlist from "./dashboard/Wishlist";
import Payments from "./dashboard/Payments";
import Rewards from "./dashboard/Rewards";
import Settings from "./dashboard/Settings";
import Wallet from "./dashboard/Wallet";
import UnitBookings from "./dashboard/UnitBooking";
import MyProperty from "./dashboard/Myproperties";

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        activePanel="user"
      />

      {/* Main Content */}
      <div className="flex-1 lg:pl-72 transition-all duration-300">
        <Header setSidebarOpen={setSidebarOpen} />

        <main className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Routes>
              {/* Default redirect when visiting /dashboard */}
              <Route index element={<Navigate to="overview" replace />} />

              {/* Dashboard child routes (no /dashboard prefix here) */}
              <Route path="overview" element={<Overview />} />
              <Route path="profile" element={<Profile />} />
              <Route path="properties" element={<Properties />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="payments" element={<Payments />} />
              <Route path="wallet" element={<Wallet />} />
              <Route path="properties/buy" element={<UnitBookings />} />
              <Route path="rewards" element={<Rewards />} />
              <Route path="properties/my" element={<MyProperty />} />
              <Route path="settings" element={<Settings />} />

              {/* Fallback route */}
              <Route path="*" element={<Navigate to="overview" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
