import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Readings from './pages/Readings';
import Billing from './pages/Billing';
import Reports from './pages/Reports';
import Login from './pages/Login';

export default function App(){
  return (
    <div>
      <div className="header">JEDDAH WATER MANAGEMENT</div>
      <div className="container">
        <div className="nav">
          <Link to="/">Dashboard</Link>
          <Link to="/customers">Customers</Link>
          <Link to="/readings">Readings</Link>
          <Link to="/billing">Billing</Link>
          <Link to="/reports">Reports</Link>
          <Link to="/login">Login</Link>
        </div>

        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/customers" element={<Customers/>} />
          <Route path="/readings" element={<Readings/>} />
          <Route path="/billing" element={<Billing/>} />
          <Route path="/reports" element={<Reports/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </div>
    </div>
  );
}
