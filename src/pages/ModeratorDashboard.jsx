import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import CommonSidebar from '../components/CommonSidebar';
import Header from '../components/moderator/Header';
import DashboardOverview from '../components/moderator/Dashboard/Dashboard';
import TechnicianRegistrations from '../components/moderator/Registrations/TechnicianRegistrations';
import CustomerComplaints from '../components/moderator/Complaints/CustomerComplaints';
import TechnicianManagement from '../components/moderator/Technicians/TechnicianManagement';
import Reports from '../components/moderator/Reports/Reports';
import Settings from '../components/moderator/Settings/Settings';
import moderatorApi from '../services/moderatorApi';

const ModeratorDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Set up API authentication on component mount
  useEffect(() => {
    // Check if moderator is authenticated and set API headers
    const moderatorId = localStorage.getItem('moderatorId');
    const moderatorEmail = localStorage.getItem('moderatorEmail');
    
    if (moderatorId && moderatorEmail) {
      moderatorApi.setAuth(moderatorId, moderatorEmail);
    } else {
      // For demo purposes, set demo credentials
      // In production, this should redirect to login
      console.log('No moderator authentication found. Using demo credentials.');
      moderatorApi.setAuth('demo-moderator-id', 'admin@fixme.com');
    }
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <CommonSidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        role="moderator"
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <Routes>
            <Route path="/" element={<DashboardOverview />} />
            <Route path="/registrations" element={<TechnicianRegistrations />} />
            <Route path="/complaints" element={<CustomerComplaints />} />
            <Route path="/technicians" element={<TechnicianManagement />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default ModeratorDashboard;