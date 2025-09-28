import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import PatientManagement from './components/PatientManagement';
import StaffManagement from './components/StaffManagement';
import AppointmentManagement from './components/AppointmentManagement';
import ServiceManagement from './components/ServiceManagement';
import BillingManagement from './components/BillingManagement';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <div className="App" data-theme="hospital">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="patients" element={<PatientManagement />} />
            <Route path="staff" element={<StaffManagement />} />
            <Route path="appointments" element={<AppointmentManagement />} />
            <Route path="services" element={<ServiceManagement />} />
            <Route path="billing" element={<BillingManagement />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
