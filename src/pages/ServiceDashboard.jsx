import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Sidebar from '../components/CommonSidebar'; // Assuming you move your service Sidebar here
import Header from '../components/service/Header';   // You can reuse or create a simpler version

import DashboardOverview from '../components/service/Dashboard/Dashboard';
import Appointments from '../components/service/Appointments/AppointmentList';
import CalendarPage from '../components/service/Calendar/CalendarPage';
import Services from '../components/service/Services/ServiceList';
import Customers from '../components/service/Customers/Customers';
import Analytics from '../components/service/Analyastic/Analystic';
import BusinessProfile from '../components/service/Profile/Profile';
import Settings from '../components/service/Settings/Settings';

const ServiceDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <Routes>
            <Route path="/" element={<DashboardOverview />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/profile" element={<BusinessProfile />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default ServiceDashboard;
