import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AssetDirectory from './pages/AssetDirectory';
import OrganizationSetup from './pages/OrganizationSetup';
import AssetAllocation from './pages/AssetAllocation';
import Maintenance from './pages/Maintenance';
import Login from './pages/Login';

// Placeholder Pages
const ResourceBooking = () => <div><h1>Resource Booking</h1></div>;
const Audit = () => <div><h1>Asset Audit</h1></div>;
const Reports = () => <div><h1>Reports & Analytics</h1></div>;
const Notifications = () => <div><h1>Activity Logs & Notifications</h1></div>;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="setup" element={<OrganizationSetup />} />
          <Route path="assets" element={<AssetDirectory />} />
          <Route path="allocations" element={<AssetAllocation />} />
          <Route path="bookings" element={<ResourceBooking />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="audit" element={<Audit />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
