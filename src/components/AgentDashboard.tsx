import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './dashboard/Sidebar';
import Header from './dashboard/Header';
import AgentOverview from '../components/dashboard/AgentOverview';
import AgentBookings from './dashboard/AgentBookings';
import AgentClients from './dashboard/AgentClients';
import AgentEarnings from './dashboard/AgentEarnings';
import AgentProfile from './dashboard/AgentProfile';
import AgentProperties from './dashboard/AgentProperties';
import AgentSettings from './dashboard/AgentSettings';
import AgentLeads from './dashboard/AgentLeads';
import AgentWallet from './dashboard/AgentWallet';
import AgentPayments from './dashboard/AgentPayments';
import AgentRewards from './dashboard/AgentRewards';


const AgentDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} activePanel={'user'} />
      
      <div className="lg:pl-72">
        <Header setSidebarOpen={setSidebarOpen} />
        
        <main className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="/overview" element={<AgentOverview />} />
              <Route path="/profile" element={<AgentProfile />} />
               <Route path="/leads" element={<AgentLeads />} />
               <Route path="/wallet" element={<AgentWallet />} />
               <Route path="/payments" element={<AgentPayments />} />
               <Route path="/rewards" element={<AgentRewards />} />
              <Route path="/properties" element={<AgentProperties />} />
              <Route path="/bookings" element={<AgentBookings />} />
              <Route path="/earnings" element={<AgentEarnings />} />
              <Route path="/clients" element={<AgentClients />} />
              <Route path="/settings" element={<AgentSettings />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AgentDashboard;
